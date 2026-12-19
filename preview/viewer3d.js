/* HeySVGs 3D viewer — dependency-free GLB renderer.
   One shared off-screen WebGL context renders every model and blits the result
   into each visible <canvas> (2D), so a page can show dozens of live 3D previews
   without ever hitting the browser's WebGL-context limit.

   Supports: POSITION, optional NORMAL (computed when missing), optional
   TEXCOORD_0 + embedded PNG/JPEG baseColorTexture, baseColorFactor, indices.
   Sources: base64 GLB string or a URL ending in .glb (fetched on demand).

   Usage: const ctrl = HeyViewer3D.create(canvas, source, { url?: auto, autoRotate, drag, speed, yaw, pitch, observe });
   ctrl.ok, ctrl.ready (Promise<boolean>), ctrl.yaw, ctrl.pitch, ctrl.auto, ctrl.dispose(). */
(function () {
  'use strict';
  var PI = Math.PI;

  function perspective(fovY, aspect, near, far) {
    var f = 1 / Math.tan(fovY / 2), nf = 1 / (near - far);
    return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
  }
  function lookAt(eye, center, up) {
    var zx = eye[0] - center[0], zy = eye[1] - center[1], zz = eye[2] - center[2];
    var l = Math.hypot(zx, zy, zz) || 1; zx /= l; zy /= l; zz /= l;
    var xx = up[1] * zz - up[2] * zy, xy = up[2] * zx - up[0] * zz, xz = up[0] * zy - up[1] * zx;
    l = Math.hypot(xx, xy, xz) || 1; xx /= l; xy /= l; xz /= l;
    var yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    return new Float32Array([
      xx, yx, zx, 0,
      xy, yy, zy, 0,
      xz, yz, zz, 0,
      -(xx * eye[0] + xy * eye[1] + xz * eye[2]), -(yx * eye[0] + yy * eye[1] + yz * eye[2]), -(zx * eye[0] + zy * eye[1] + zz * eye[2]), 1,
    ]);
  }

  /* ── GLB parsing ── */
  function base64ToBuffer(b64) {
    var bin = atob(b64), n = bin.length, u = new Uint8Array(n);
    for (var i = 0; i < n; i++) u[i] = bin.charCodeAt(i);
    return u.buffer;
  }
  function parseGlb(buffer, opts) {
    opts = opts || {};
    var dv = new DataView(buffer);
    if (dv.getUint32(0, true) !== 0x46546c67) throw new Error('Not a GLB file');
    var off = 12, json = null, bin = null, binStart = 0;
    while (off + 8 <= dv.byteLength) {
      var len = dv.getUint32(off, true), type = dv.getUint32(off + 4, true);
      if (type === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, off + 8, len)));
      else if (type === 0x004e4942) { bin = buffer.slice(off + 8, off + 8 + len); binStart = off + 8; }
      off += 8 + len;
    }
    if (!json || !bin) throw new Error('Incomplete GLB');
    var COMP = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
    function readView(i) {
      var acc = json.accessors[i], bv = json.bufferViews[acc.bufferView];
      var start = (bv.byteOffset || 0) + (acc.byteOffset || 0);
      var comps = COMP[acc.type] || 1, ct = acc.componentType, count = acc.count * comps, out = null;
      if (ct === 5126) out = new Float32Array(bin, start, count);
      else if (ct === 5123) out = new Uint16Array(bin, start, count);
      else if (ct === 5125) out = new Uint32Array(bin, start, count);
      else if (ct === 5121) out = new Uint8Array(bin, start, count);
      else if (ct === 5122) out = new Int16Array(bin, start, count);
      if (!out) throw new Error('Unsupported accessor component type ' + ct);
      return out;
    }
    function smoothNormals(pos, idx, vcount) {
      var nrm = new Float32Array(vcount * 3);
      for (var t = 0; t + 2 < idx.length; t += 3) {
        var a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3;
        var ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2];
        var vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
        var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        nrm[a] += nx; nrm[a + 1] += ny; nrm[a + 2] += nz;
        nrm[b] += nx; nrm[b + 1] += ny; nrm[b + 2] += nz;
        nrm[c] += nx; nrm[c + 1] += ny; nrm[c + 2] += nz;
      }
      for (var i = 0; i < nrm.length; i += 3) {
        var l = Math.hypot(nrm[i], nrm[i + 1], nrm[i + 2]) || 1;
        nrm[i] /= l; nrm[i + 1] /= l; nrm[i + 2] /= l;
      }
      return nrm;
    }
    var images = {};
    function imageView(index) {
      if (images[index] !== undefined) return images[index];
      var tex = json.textures && json.textures[index];
      var img = tex && json.images && json.images[tex.source];
      var bv = img && img.bufferView !== undefined ? json.bufferViews[img.bufferView] : null;
      if (!bv) { images[index] = null; return null; }
      images[index] = { bytes: new Uint8Array(bin, bv.byteOffset || 0, bv.byteLength), mime: img.mimeType || 'image/png' };
      return images[index];
    }
    // Normalise every primitive into a shared unit box (max half extent ≈ 0.94) so
    // models generated at any scale fill the fixed camera nicely.
    var primsRaw = [];
    (json.meshes || []).forEach(function (mesh) {
      (mesh.primitives || []).forEach(function (p) {
        if (p.mode !== undefined && p.mode !== 4) return;
        if (p.attributes.POSITION === undefined) return;
        var pos = new Float32Array(readView(p.attributes.POSITION));
        var vcount = pos.length / 3;
        var idx = p.indices !== undefined ? readView(p.indices) : null;
        if (!idx) { idx = new Uint32Array(vcount); for (var k = 0; k < vcount; k++) idx[k] = k; }
        var idxArr = idx instanceof Uint32Array ? idx : Uint32Array.from(idx);
        // WebGL1 only guarantees 16-bit indices; the ComfyUI meshes stay below 65,536 vertices.
        if (vcount <= 65535) idxArr = Uint16Array.from(idxArr);
        var idxType = idxArr instanceof Uint32Array ? 5125 : 5123;
        var nrm = p.attributes.NORMAL !== undefined ? readView(p.attributes.NORMAL) : smoothNormals(pos, idxArr, vcount);
        var uv = p.attributes.TEXCOORD_0 !== undefined ? readView(p.attributes.TEXCOORD_0) : null;
        var m = (json.materials && json.materials[p.material]) || {};
        var pbr = m.pbrMetallicRoughness || {};
        var texIndex = pbr.baseColorTexture && pbr.baseColorTexture.index !== undefined ? pbr.baseColorTexture.index : null;
        primsRaw.push({
          pos: pos, nrm: nrm, idx: idxArr, idxType: idxType, uv: uv, vcount: vcount,
          color: (pbr.baseColorFactor || [0.6, 0.6, 0.8, 1]).slice(0, 3),
          rough: pbr.roughnessFactor === undefined ? 0.45 : pbr.roughnessFactor,
          metal: pbr.metallicFactor === undefined ? 0.15 : pbr.metallicFactor,
          image: texIndex !== null ? imageView(texIndex) : null,
        });
      });
    });
    if (!primsRaw.length) return [];
    var min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
    primsRaw.forEach(function (p) {
      for (var i = 0; i < p.pos.length; i += 3) {
        for (var a = 0; a < 3; a++) { if (p.pos[i + a] < min[a]) min[a] = p.pos[i + a]; if (p.pos[i + a] > max[a]) max[a] = p.pos[i + a]; }
      }
    });
    var center = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2];
    var half = Math.max((max[0] - min[0]) / 2, (max[1] - min[1]) / 2, (max[2] - min[2]) / 2, 1e-6);
    var s = 0.94 / half;
    primsRaw.forEach(function (p) {
      for (var i = 0; i < p.pos.length; i += 3) {
        p.pos[i] = (p.pos[i] - center[0]) * s;
        p.pos[i + 1] = (p.pos[i + 1] - center[1]) * s;
        p.pos[i + 2] = (p.pos[i + 2] - center[2]) * s;
      }
    });
    return primsRaw;
  }

  /* ── shaders ── */
  var VS = 'attribute vec3 aPos; attribute vec3 aNrm; attribute vec2 aUv; uniform mat4 uModel, uView, uProj; uniform mat3 uNrmM; varying vec3 vN; varying vec3 vP; varying vec2 vUv;' +
    'void main(){ vec4 wp = uModel * vec4(aPos, 1.0); vP = wp.xyz; vN = uNrmM * aNrm; vUv = aUv; gl_Position = uProj * uView * wp; }';
  var FS = 'precision mediump float; varying vec3 vN; varying vec3 vP; varying vec2 vUv; uniform vec3 uColor; uniform float uRough; uniform float uMetal; uniform float uUseTex; uniform sampler2D uTex;' +
    'void main(){ vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N; vec3 V = normalize(vec3(0.0, 0.3, 4.25) - vP);' +
    ' vec3 base = uColor; if (uUseTex > 0.5) base *= texture2D(uTex, vUv).rgb;' +
    ' vec3 L1 = normalize(vec3(0.55, 0.85, 0.75)); vec3 L2 = normalize(vec3(-0.7, 0.15, 0.45));' +
    ' float wrap = max(dot(N, L1) * 0.5 + 0.5, 0.0);' +
    ' float diff = wrap * 0.72 + max(dot(N, L2), 0.0) * 0.22 + 0.2;' +
    ' float spec = pow(max(dot(N, normalize(L1 + V)), 0.0), mix(64.0, 12.0, uRough)) * (0.8 - uRough * 0.55) * (1.0 - uUseTex * 0.6);' +
    ' float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0) * 0.24;' +
    ' vec3 col = base * diff + mix(vec3(1.0), base, uMetal) * spec + vec3(0.55, 0.7, 1.0) * rim;' +
    ' gl_FragColor = vec4(pow(clamp(col, 0.0, 1.0), vec3(0.4545)), 1.0); }';

  function compile(gl, type, src) {
    var sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { gl.deleteShader(sh); return null; }
    return sh;
  }

  /* ── shared off-screen WebGL renderer (created lazily, once per page) ── */
  var shared = null;
  function getShared() {
    if (shared !== null) return shared;
    try {
      var glc = document.createElement('canvas');
      var gl = glc.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: false }) || glc.getContext('experimental-webgl');
      if (!gl) { shared = false; return false; }
      gl.getExtension('OES_element_index_uint');
      var vs = compile(gl, gl.VERTEX_SHADER, VS), fs = compile(gl, gl.FRAGMENT_SHADER, FS);
      if (!vs || !fs) { shared = false; return false; }
      var prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { shared = false; return false; }
      shared = {
        canvas: glc, gl: gl, prog: prog,
        loc: {
          aPos: gl.getAttribLocation(prog, 'aPos'), aNrm: gl.getAttribLocation(prog, 'aNrm'), aUv: gl.getAttribLocation(prog, 'aUv'),
          uModel: gl.getUniformLocation(prog, 'uModel'), uView: gl.getUniformLocation(prog, 'uView'), uProj: gl.getUniformLocation(prog, 'uProj'),
          uNrmM: gl.getUniformLocation(prog, 'uNrmM'), uColor: gl.getUniformLocation(prog, 'uColor'), uRough: gl.getUniformLocation(prog, 'uRough'),
          uMetal: gl.getUniformLocation(prog, 'uMetal'), uUseTex: gl.getUniformLocation(prog, 'uUseTex'), uTex: gl.getUniformLocation(prog, 'uTex'),
        },
      };
    } catch (err) { shared = false; }
    return shared;
  }

  var DEFAULT_YAW = -0.6;
  var GLB_URL_RE = /\.glb(\?.*)?$/i;

  function create(canvas, source, opts) {
    opts = opts || {};
    var ctrl = {
      ok: false, yaw: opts.yaw !== undefined ? opts.yaw : DEFAULT_YAW, pitch: opts.pitch !== undefined ? opts.pitch : 0.26,
      auto: opts.autoRotate !== false, drag: !!opts.drag, speed: opts.speed || 0.00042, visible: true, disposed: false,
      raf: 0, last: 0, dragState: { active: false, x: 0, y: 0 },
      setVisible: function (v) { if (ctrl.visible === v) return; ctrl.visible = v; if (v) start(); else stop(); },
      dispose: dispose,
    };
    var R = getShared();
    if (!R) { ctrl.ready = Promise.resolve(false); return ctrl; }
    var gl = R.gl, loc = R.loc;
    var ctx = null;
    try { ctx = canvas.getContext('2d'); } catch (err) { ctx = null; }
    if (!ctx) { ctrl.ready = Promise.resolve(false); return ctrl; }
    // Optimistic: the WebGL pipeline is available; ctrl.ready resolves false if the GLB fails to load.
    ctrl.ok = true;

    var glPrims = [];
    var loaded = false;

    function upload(prims, objectUrls) {
      var pending = [];
      prims.forEach(function (p) {
        var bp = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bp); gl.bufferData(gl.ARRAY_BUFFER, p.pos, gl.STATIC_DRAW);
        var bn = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bn); gl.bufferData(gl.ARRAY_BUFFER, p.nrm, gl.STATIC_DRAW);
        var bu = null;
        if (p.uv) { bu = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bu); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(p.uv), gl.STATIC_DRAW); }
        var bi = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bi); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, p.idx, gl.STATIC_DRAW);
        var entry = { bp: bp, bn: bn, bu: bu, bi: bi, count: p.idx.length, idxType: p.idxType || 5123, color: p.color, rough: p.rough, metal: p.metal, tex: null, useTex: false };
        glPrims.push(entry);
        if (p.image) {
          pending.push(new Promise(function (resolve) {
            var url = URL.createObjectURL(new Blob([p.image.bytes], { type: p.image.mime }));
            if (objectUrls) objectUrls.push(url);
            var img = new Image();
            img.onload = function () {
              try {
                var tex = gl.createTexture();
                gl.bindTexture(gl.TEXTURE_2D, tex);
                gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
                entry.tex = tex; entry.useTex = true;
              } catch (err) { /* keep untextured colour */ }
              resolve();
            };
            img.onerror = function () { resolve(); };
            img.src = url;
          }));
        }
      });
      return Promise.all(pending).then(function () {
        loaded = true; ctrl.ok = true; if (ctrl.visible || !ctrl._io) start(); return true;
      }, function () { ctrl.ok = false; return false; });
    }

    var isUrl = opts.url === true || (typeof source === 'string' && GLB_URL_RE.test(source));
    if (isUrl) {
      ctrl.ready = fetch(source, { mode: 'cors' }).then(function (res) {
        if (!res.ok) throw new Error('GLB fetch failed: ' + res.status);
        return res.arrayBuffer();
      }).then(function (buf) {
        if (ctrl.disposed) return false;
        var prims = parseGlb(buf);
        if (!prims.length) return false;
        return upload(prims, false);
      }).catch(function () { ctrl.ok = false; return false; });
    } else {
      ctrl.ready = Promise.resolve(false);
      try {
        var primsSync = parseGlb(base64ToBuffer(source));
        if (primsSync.length) ctrl.ready = upload(primsSync, true);
        else ctrl.ok = false;
      } catch (err) { ctrl.ok = false; ctrl.ready = Promise.resolve(false); }
    }

    function draw() {
      if (ctrl.disposed || !loaded) return;
      var w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var cw = Math.max(2, Math.round(w * dpr)), ch = Math.max(2, Math.round(h * dpr));
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
      var glc = R.canvas;
      if (glc.width !== cw || glc.height !== ch) { glc.width = cw; glc.height = ch; }

      gl.viewport(0, 0, cw, ch);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.disable(gl.CULL_FACE);
      gl.useProgram(R.prog);
      var proj = perspective(32 * PI / 180, w / h, 0.1, 30);
      var view = lookAt([0, 0.3, 4.25], [0, 0, 0], [0, 1, 0]);
      var cy = Math.cos(ctrl.yaw), sy = Math.sin(ctrl.yaw), cp = Math.cos(ctrl.pitch), sp = Math.sin(ctrl.pitch);
      var model = new Float32Array([cy, 0, -sy, 0, sy * sp, cp, cy * sp, 0, sy * cp, -sp, cy * cp, 0, 0, 0, 0, 1]);
      var nrm = new Float32Array([cy, 0, -sy, sy * sp, cp, cy * sp, sy * cp, -sp, cy * cp]);
      gl.uniformMatrix4fv(loc.uModel, false, model);
      gl.uniformMatrix4fv(loc.uView, false, view);
      gl.uniformMatrix4fv(loc.uProj, false, proj);
      gl.uniformMatrix3fv(loc.uNrmM, false, nrm);
      gl.enableVertexAttribArray(loc.aPos);
      gl.enableVertexAttribArray(loc.aNrm);
      if (loc.aUv >= 0) gl.enableVertexAttribArray(loc.aUv);
      gl.activeTexture(gl.TEXTURE0);
      gl.uniform1i(loc.uTex, 0);
      for (var i = 0; i < glPrims.length; i++) {
        var p = glPrims[i];
        gl.bindBuffer(gl.ARRAY_BUFFER, p.bp); gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, p.bn); gl.vertexAttribPointer(loc.aNrm, 3, gl.FLOAT, false, 0, 0);
        if (loc.aUv >= 0) {
          gl.bindBuffer(gl.ARRAY_BUFFER, p.bu || p.bp);
          if (p.bu) gl.vertexAttribPointer(loc.aUv, 2, gl.FLOAT, false, 0, 0);
          else gl.disableVertexAttribArray(loc.aUv);
        }
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, p.bi);
        gl.uniform3f(loc.uColor, p.color[0], p.color[1], p.color[2]);
        gl.uniform1f(loc.uRough, p.rough);
        gl.uniform1f(loc.uMetal, p.metal);
        if (p.useTex && p.tex) {
          gl.bindTexture(gl.TEXTURE_2D, p.tex);
          gl.uniform1f(loc.uUseTex, 1);
        } else {
          gl.uniform1f(loc.uUseTex, 0);
        }
        gl.drawElements(gl.TRIANGLES, p.count, p.idxType, 0);
      }
      // blit the shared WebGL frame into this canvas (same task → no buffer needed)
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(glc, 0, 0, cw, ch);
    }

    function frame(now) {
      if (ctrl.disposed) return;
      var dt = Math.min(64, now - (ctrl.last || now)); ctrl.last = now;
      if (!ctrl.dragState.active && ctrl.auto) ctrl.yaw += dt * ctrl.speed;
      draw();
      ctrl.raf = requestAnimationFrame(frame);
    }
    function start() { if (ctrl.disposed || ctrl.raf || !loaded) return; ctrl.last = 0; ctrl.raf = requestAnimationFrame(frame); }
    function stop() { if (ctrl.raf) { cancelAnimationFrame(ctrl.raf); ctrl.raf = 0; } }

    function dispose() {
      if (ctrl.disposed) return;
      ctrl.disposed = true; stop();
      try {
        glPrims.forEach(function (p) {
          gl.deleteBuffer(p.bp); gl.deleteBuffer(p.bn); gl.deleteBuffer(p.bi);
          if (p.bu) gl.deleteBuffer(p.bu);
          if (p.tex) gl.deleteTexture(p.tex);
        });
      } catch (err) { /* ignore */ }
      if (ctrl._io) { ctrl._io.disconnect(); ctrl._io = null; }
    }

    /* drag to rotate */
    if (ctrl.drag) {
      canvas.style.touchAction = 'none';
      canvas.addEventListener('pointerdown', function (e) {
        ctrl.dragState = { active: true, x: e.clientX, y: e.clientY };
        try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        canvas.classList.add('dragging');
      });
      canvas.addEventListener('pointermove', function (e) {
        if (!ctrl.dragState.active) return;
        ctrl.yaw += (e.clientX - ctrl.dragState.x) * 0.011;
        ctrl.pitch = Math.max(-1.15, Math.min(1.2, ctrl.pitch + (e.clientY - ctrl.dragState.y) * 0.009));
        ctrl.dragState.x = e.clientX; ctrl.dragState.y = e.clientY;
      });
      var end = function (e) { ctrl.dragState.active = false; canvas.classList.remove('dragging'); try { canvas.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ } };
      canvas.addEventListener('pointerup', end);
      canvas.addEventListener('pointercancel', end);
    }

    /* only animate while visible */
    if (opts.observe !== false && 'IntersectionObserver' in window) {
      ctrl._io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { ctrl.visible = en.isIntersecting; if (en.isIntersecting) start(); else stop(); });
      }, { rootMargin: '120px 0px' });
      ctrl._io.observe(canvas);
    } else {
      if (loaded) start();
    }
    return ctrl;
  }

  window.HeyViewer3D = { create: create, parseGlb: parseGlb };
})();

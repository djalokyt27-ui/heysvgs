// Loads the ComfyUI-generated 3D collection (objects.json + models3d/*.glb).
// Parses each GLB (header, JSON chunk, POSITION bounds, texture info) so the
// catalog is always in sync with the actual binary files on disk.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

export const MODEL_CATEGORY_NAMES = {
  productivity: 'Productivity',
  commerce: 'Commerce',
  communication: 'Communication',
  lifestyle: 'Lifestyle',
  devices: 'Devices',
  finance: 'Finance',
  symbols: 'Symbols',
};

export function readGlbInfo(buf, id = 'model') {
  if (buf.readUInt32LE(0) !== 0x46546c67 || buf.readUInt32LE(4) !== 2 || buf.readUInt32LE(8) !== buf.length) {
    throw new Error(`invalid GLB header for ${id}`);
  }
  const jsonLen = buf.readUInt32LE(12);
  let gltf;
  try { gltf = JSON.parse(buf.slice(20, 20 + jsonLen).toString('utf8')); } catch (e) { throw new Error(`invalid GLB JSON chunk for ${id}: ${e.message}`); }
  const prims = [];
  for (const mesh of gltf.meshes || []) for (const p of mesh.primitives || []) prims.push(p);
  let vertices = 0, triangles = 0;
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  const attrs = new Set();
  for (const p of prims) {
    for (const a of Object.keys(p.attributes || {})) attrs.add(a);
    const posAcc = gltf.accessors[p.attributes.POSITION];
    const idxAcc = p.indices !== undefined ? gltf.accessors[p.indices] : null;
    vertices += posAcc.count;
    triangles += idxAcc ? Math.round(idxAcc.count / 3) : Math.round(posAcc.count / 3);
    if (posAcc.min && posAcc.max) for (let i = 0; i < 3; i++) { min[i] = Math.min(min[i], posAcc.min[i]); max[i] = Math.max(max[i], posAcc.max[i]); }
  }
  const materials = [];
  for (const m of gltf.materials || []) {
    const pbr = m.pbrMetallicRoughness || {};
    const hasTex = !!(pbr.baseColorTexture && pbr.baseColorTexture.index !== undefined);
    let textureSize = 0;
    if (hasTex) {
      const tex = gltf.textures?.[pbr.baseColorTexture.index];
      const img = tex && gltf.images?.[tex.source];
      const bv = img && img.bufferView !== undefined ? gltf.bufferViews[img.bufferView] : null;
      // PNG: IHDR width/height are big-endian at byte 16 / 20 of the file; bin chunk starts at 20 + jsonLen + 8.
      if (bv && img.mimeType === 'image/png') {
        const binStart = 20 + jsonLen + 8 + (bv.byteOffset || 0);
        if (buf.readUInt32BE(binStart) === 0x89504e47) textureSize = buf.readUInt32BE(binStart + 16);
      }
    }
    materials.push({
      name: hasTex ? 'Baked base-colour texture' : 'Solid PBR material',
      color: '#ffffff',
      roughness: pbr.roughnessFactor ?? 1,
      metallic: pbr.metallicFactor ?? 0,
      texture: hasTex,
      ...(textureSize ? { textureSize } : {}),
    });
  }
  return {
    triangles, vertices,
    bounds: [max[0] - min[0], max[1] - min[1], max[2] - min[2]].map((v) => Math.round(v * 100) / 100),
    hasNormals: attrs.has('NORMAL'), hasUv: attrs.has('TEXCOORD_0'), textured: attrs.has('TEXCOORD_0') && materials.some((m) => m.texture),
    materials, meshes: (gltf.meshes || []).length, primitives: prims.length, generator: gltf.asset?.generator || '',
  };
}

/** Returns model records for every object whose GLB exists in models3d/. */
export function loadComfyModels(root) {
  const objects = JSON.parse(fs.readFileSync(path.join(here, 'objects.json'), 'utf8'));
  const models = [];
  const missing = [];
  for (const obj of objects) {
    const rel = `models3d/${obj.file}.glb`;
    const abs = path.join(root, rel);
    if (!fs.existsSync(abs)) { missing.push(obj.file); continue; }
    const buf = fs.readFileSync(abs);
    const info = readGlbInfo(buf, obj.file);
    models.push({
      id: obj.file,
      slug: obj.slug,
      name: obj.name,
      category: obj.category,
      categoryLabel: MODEL_CATEGORY_NAMES[obj.category] || obj.category,
      desc: obj.desc,
      tags: obj.tags,
      format: 'glb',
      file: rel,
      url: `/${rel}`,
      bytes: buf.length,
      triangles: info.triangles,
      vertices: info.vertices,
      bounds: info.bounds,
      textured: info.textured,
      materials: info.materials,
      source: 'ComfyUI · Qwen-Image 2.1 (turnaround sheet) → Pixal3D multi-view + TRELLIS.2 shape & texture',
      pipeline: 'tools/comfy/build3d.mjs',
      sheet: `tools/comfy/sheets/${obj.slug}.png`,
      workflow: `tools/comfy/workflow-${obj.slug}.json`,
      prompt: obj.subject,
      generator: info.generator || 'ComfyUI',
    });
  }
  const order = Object.keys(MODEL_CATEGORY_NAMES);
  const categories = order
    .map((id) => ({ id, name: MODEL_CATEGORY_NAMES[id], count: models.filter((m) => m.category === id).length }))
    .filter((c) => c.count > 0);
  return { models, categories, missing };
}

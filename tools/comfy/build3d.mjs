// Batch driver: turns 2x2 Qwen-Image turnaround sheets into textured GLBs with
// Pixal3D (multi-view) + TRELLIS.2 shape/texture through the ComfyUI HTTP API.
//
// Usage: node tools/comfy/build3d.mjs [slug ...]
// Requires ComfyUI Desktop running at http://127.0.0.1:8188 (COMFY_URL to override).
// Output: models3d/<file>.glb ; provenance sheet copied to tools/comfy/sheets/<slug>.png
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const base = process.env.COMFY_URL || 'http://127.0.0.1:8188';
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const COMFY_OUT = process.env.COMFY_OUTPUT || 'C:/Users/asus/AppData/Local/Comfy-Desktop/ComfyUI-Shared/output';
const COMFY_IN = process.env.COMFY_INPUT || 'C:/Users/asus/AppData/Local/Comfy-Desktop/ComfyUI-Shared/input';
const objects = JSON.parse(fs.readFileSync(path.join(here, 'objects.json'), 'utf8'));
const only = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function pixalWorkflow(sheet, prefix, { steps = 12, targetRes = 1024, decimate = 45000, tex = 1024 } = {}) {
  return {
    '10': { class_type: 'LoadImage', inputs: { image: sheet } },
    '11': { class_type: 'ImageCropV2', inputs: { image: ['10', 0], crop_region: { x: 0, y: 0, width: 512, height: 512 } } },
    '12': { class_type: 'ImageCropV2', inputs: { image: ['10', 0], crop_region: { x: 512, y: 0, width: 512, height: 512 } } },
    '13': { class_type: 'ImageCropV2', inputs: { image: ['10', 0], crop_region: { x: 0, y: 512, width: 512, height: 512 } } },
    '14': { class_type: 'ImageCropV2', inputs: { image: ['10', 0], crop_region: { x: 512, y: 512, width: 512, height: 512 } } },
    '20': { class_type: 'LoadBackgroundRemovalModel', inputs: { bg_removal_name: 'birefnet.safetensors' } },
    '21': { class_type: 'RemoveBackground', inputs: { bg_removal_model: ['20', 0], image: ['11', 0] } },
    '22': { class_type: 'RemoveBackground', inputs: { bg_removal_model: ['20', 0], image: ['12', 0] } },
    '23': { class_type: 'RemoveBackground', inputs: { bg_removal_model: ['20', 0], image: ['13', 0] } },
    '24': { class_type: 'RemoveBackground', inputs: { bg_removal_model: ['20', 0], image: ['14', 0] } },
    '31': { class_type: 'ImageCropToMask', inputs: { images: ['11', 0], masks: ['21', 0], width: 1024, height: 1024, pad_factor: 1.1, grow_mask: 0, background: '#000000' } },
    '32': { class_type: 'ImageCropToMask', inputs: { images: ['12', 0], masks: ['22', 0], width: 1024, height: 1024, pad_factor: 1.1, grow_mask: 0, background: '#000000' } },
    '33': { class_type: 'ImageCropToMask', inputs: { images: ['13', 0], masks: ['23', 0], width: 1024, height: 1024, pad_factor: 1.1, grow_mask: 0, background: '#000000' } },
    '34': { class_type: 'ImageCropToMask', inputs: { images: ['14', 0], masks: ['24', 0], width: 1024, height: 1024, pad_factor: 1.1, grow_mask: 0, background: '#000000' } },
    '40': { class_type: 'UNETLoader', inputs: { unet_name: 'pixal3d_multiview_int8_convrot.safetensors', weight_dtype: 'default' } },
    '41': { class_type: 'CLIPVisionLoader', inputs: { clip_name: 'dino_v3_L_naf_fp32.safetensors' } },
    '42': { class_type: 'VAELoader', inputs: { vae_name: 'trellis_2_shape_vae_bf16.safetensors' } },
    '43': { class_type: 'VAELoader', inputs: { vae_name: 'trellis_2_texture_vae_bf16.safetensors' } },
    '50': { class_type: 'Pixal3DMultiViewConditioning', inputs: { clip_vision_model: ['41', 0], fov: 20, front: ['31', 0], right: ['32', 0], back: ['33', 0], left: ['34', 0] } },
    '60': { class_type: 'EmptyTrellis2LatentStructure', inputs: { batch_size: 1 } },
    '61': { class_type: 'CFGOverride', inputs: { model: ['40', 0], cfg: 1, start_percent: 0.667, end_percent: 1 } },
    '62': { class_type: 'RescaleCFG', inputs: { model: ['61', 0], multiplier: 0.7 } },
    '63': { class_type: 'ModelSamplingSD3', inputs: { model: ['62', 0], shift: 5 } },
    '64': { class_type: 'KSampler', inputs: { model: ['63', 0], seed: 42, steps, cfg: 7.5, sampler_name: 'euler', scheduler: 'normal', positive: ['50', 0], negative: ['50', 1], latent_image: ['60', 0], denoise: 1 } },
    '65': { class_type: 'VaeDecodeStructureTrellis2', inputs: { samples: ['64', 0], vae: ['42', 0], resolution: '32' } },
    '66': { class_type: 'Trellis2ShapeStage', inputs: { positive: ['50', 0], negative: ['50', 1], voxel: ['65', 0] } },
    '70': { class_type: 'CFGOverride', inputs: { model: ['40', 0], cfg: 1, start_percent: 0.769, end_percent: 1 } },
    '71': { class_type: 'RescaleCFG', inputs: { model: ['70', 0], multiplier: 0.5 } },
    '72': { class_type: 'KSampler', inputs: { model: ['71', 0], seed: 42, steps: 20, cfg: 7.5, sampler_name: 'euler', scheduler: 'normal', positive: ['66', 0], negative: ['66', 1], latent_image: ['66', 2], denoise: 1 } },
    '80': { class_type: 'Trellis2UpsampleStage', inputs: { positive: ['66', 0], negative: ['66', 1], shape_latent: ['72', 0], vae: ['42', 0], target_resolution: targetRes } },
    '81': { class_type: 'KSampler', inputs: { model: ['62', 0], seed: 42, steps, cfg: 7.5, sampler_name: 'euler', scheduler: 'simple', positive: ['80', 0], negative: ['80', 1], latent_image: ['80', 2], denoise: 1 } },
    '82': { class_type: 'VaeDecodeShapeTrellis', inputs: { samples: ['81', 0], vae: ['42', 0] } },
    '90': { class_type: 'Trellis2TextureStage', inputs: { positive: ['80', 0], negative: ['80', 1], shape_latent: ['81', 0] } },
    '91': { class_type: 'KSampler', inputs: { model: ['40', 0], seed: 43, steps, cfg: 1, sampler_name: 'euler', scheduler: 'normal', positive: ['90', 0], negative: ['90', 1], latent_image: ['90', 2], denoise: 1 } },
    '92': { class_type: 'VaeDecodeTextureTrellis', inputs: { samples: ['91', 0], vae: ['43', 0], shape_subdivides: ['82', 1] } },
    '100': { class_type: 'DecimateMesh', inputs: { mesh: ['82', 0], target_face_count: decimate, placement_mode: 'midpoint' } },
    '101': { class_type: 'MeshSmoothNormals', inputs: { mesh: ['100', 0], crease_angle: 180 } },
    '102': { class_type: 'UnwrapMesh', inputs: { mesh: ['101', 0], segmenter: 'pec', resolution: tex, padding: 1, weld_distance: 0 } },
    '103': { class_type: 'BakeTextureFromVoxel', inputs: { mesh: ['102', 0], voxel_colors: ['92', 0], reference_mesh: ['82', 0], texture_size: tex } },
    '104': { class_type: 'ApplyTextureToMesh', inputs: { mesh: ['102', 0], base_color: ['103', 0] } },
    '105': { class_type: 'SaveGLB', inputs: { mesh: ['104', 0], filename_prefix: prefix } },
  };
}

// Quality/speed knobs (defaults = full quality): COMFY_STEPS, COMFY_RES, COMFY_DECIMATE, COMFY_TEX
const QUALITY = {
  steps: parseInt(process.env.COMFY_STEPS || '12', 10),
  targetRes: parseInt(process.env.COMFY_RES || '1024', 10),
  decimate: parseInt(process.env.COMFY_DECIMATE || '45000', 10),
  tex: parseInt(process.env.COMFY_TEX || '1024', 10),
};

async function runOne(obj) {
  const target = path.join(root, 'models3d', obj.file + '.glb');
  const sheetOut = fs.readdirSync(path.join(COMFY_OUT, 'heysvgs3d_sheets')).find((f) => f.startsWith(obj.slug + '_') && f.endsWith('.png'));
  if (!sheetOut) { console.log(`[${obj.slug}] no sheet yet, skipping`); return false; }
  const sheetSrc = path.join(COMFY_OUT, 'heysvgs3d_sheets', sheetOut);
  fs.mkdirSync(path.join(root, 'tools/comfy/sheets'), { recursive: true });
  fs.copyFileSync(sheetSrc, path.join(root, 'tools/comfy/sheets', obj.slug + '.png'));
  const inName = path.basename(sheetSrc);
  fs.mkdirSync(path.join(COMFY_IN, 'heysvgs3d'), { recursive: true });
  fs.copyFileSync(sheetSrc, path.join(COMFY_IN, 'heysvgs3d', inName));

  const prefix = `heysvgs3d/${obj.file}`;
  const wf = pixalWorkflow(`heysvgs3d/${inName}`, prefix, QUALITY);
  fs.writeFileSync(path.join(root, 'tools/comfy/workflow-' + obj.slug + '.json'), JSON.stringify(wf, null, 1));
  const t0 = Date.now();
  const q = await fetch(base + '/prompt', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: wf, client_id: 'heysvgs-build3d' }) });
  const qb = await q.json().catch(() => null);
  if (q.status !== 200) { console.log(`[${obj.slug}] QUEUE ERROR`, JSON.stringify(qb).slice(0, 1200)); return false; }
  const id = qb.prompt_id;
  console.log(`[${obj.slug}] queued ${id} (${QUALITY.steps} steps, res ${QUALITY.targetRes}, tex ${QUALITY.tex}, decimate ${QUALITY.decimate})`);
  for (let i = 0; i < 900; i++) {
    await sleep(3000);
    const h = await (await fetch(base + '/history/' + id)).json();
    if (h && h[id]) {
      const st = h[id].status;
      if (st.status_str !== 'success') { console.log(`[${obj.slug}] FAILED in ${((Date.now() - t0) / 1000).toFixed(0)}s`, JSON.stringify(st.messages || []).slice(-900)); return false; }
      const glbName = obj.file + '_00001_.glb';
      const src = path.join(COMFY_OUT, 'heysvgs3d', glbName);
      if (!fs.existsSync(src)) { console.log(`[${obj.slug}] success but GLB missing at ${src}`, JSON.stringify(h[id].outputs).slice(0, 500)); return false; }
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.copyFileSync(src, target);
      console.log(`[${obj.slug}] DONE in ${((Date.now() - t0) / 1000).toFixed(0)}s -> ${path.relative(root, target)} (${(fs.statSync(target).size / 1048576).toFixed(2)} MB)`);
      return true;
    }
    if (i % 20 === 0) console.log(`[${obj.slug}] running… ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  console.log(`[${obj.slug}] timeout`);
  return false;
}

for (const obj of objects) {
  if (only.length && !only.includes(obj.slug)) continue;
  const target = path.join(root, 'models3d', obj.file + '.glb');
  if (fs.existsSync(target) && !process.env.FORCE) { console.log(`[${obj.slug}] GLB exists, skipping`); continue; }
  await runOne(obj);
}
console.log('BUILD3D FINISHED');

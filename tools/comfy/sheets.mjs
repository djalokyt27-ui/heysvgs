// Generates 2x2 turnaround sheets with Qwen-Image 2.1 (ComfyUI text-to-image)
// for every object in tools/comfy/objects.json that does not have a sheet yet.
// Output: ComfyUI output dir -> heysvgs3d_sheets/<slug>_00001_.png
// Usage: node tools/comfy/sheets.mjs [slug ...]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const base = process.env.COMFY_URL || 'http://127.0.0.1:8188';
const here = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.COMFY_OUTPUT || 'C:/Users/asus/AppData/Local/Comfy-Desktop/ComfyUI-Shared/output';
const objects = JSON.parse(fs.readFileSync(path.join(here, 'objects.json'), 'utf8'));
const only = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function sheetPrompt(subject) {
  return `A clean 3D turnaround sheet on a pure white background, arranged as a 2 by 2 grid of four equal square panels with no borders and no text: top-left shows the FRONT view, top-right shows the RIGHT side view, bottom-left shows the BACK view, bottom-right shows the LEFT side view of the same object. The object is ${subject}, friendly modern 3D app-icon style, soft studio lighting, subtle contact shadow, centered and large in each panel, identical size and position in every panel.`;
}

async function runOne(obj, seed) {
  const wf = {
    '1': { class_type: 'UNETLoader', inputs: { unet_name: 'qwen_image_2.1_int8_convrot.safetensors', weight_dtype: 'default' } },
    '2': { class_type: 'CLIPLoader', inputs: { clip_name: 'qwen3vl_8b_int8_convrot.safetensors', type: 'qwen_image', device: 'default' } },
    '3': { class_type: 'VAELoader', inputs: { vae_name: 'qwen_image_2.1_vae_bf16.safetensors' } },
    '4': { class_type: 'TextEncodeQwenImage21', inputs: { clip: ['2', 0], prompt: sheetPrompt(obj.subject), negative_prompt: '', resolution: 1024 } },
    '5': { class_type: 'EmptyLatentImage', inputs: { width: 1024, height: 1024, batch_size: 1 } },
    '6': { class_type: 'KSampler', inputs: { model: ['1', 0], seed, steps: 25, cfg: 1.0, sampler_name: 'euler', scheduler: 'simple', positive: ['4', 0], negative: ['4', 1], latent_image: ['5', 0], denoise: 1.0 } },
    '7': { class_type: 'VAEDecode', inputs: { samples: ['6', 0], vae: ['3', 0] } },
    '8': { class_type: 'SaveImage', inputs: { images: ['7', 0], filename_prefix: `heysvgs3d_sheets/${obj.slug}` } },
  };
  const t0 = Date.now();
  const q = await fetch(base + '/prompt', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: wf, client_id: 'heysvgs-sheets' }) });
  const qb = await q.json().catch(() => null);
  if (q.status !== 200) { console.log(`[${obj.slug}] QUEUE ERROR`, JSON.stringify(qb).slice(0, 600)); return null; }
  const id = qb.prompt_id;
  for (let i = 0; i < 400; i++) {
    await sleep(2000);
    const h = await (await fetch(base + '/history/' + id)).json();
    if (h && h[id]) {
      const st = h[id].status;
      const img = h[id].outputs?.['8']?.images?.[0];
      console.log(`[${obj.slug}] ${st.status_str} in ${((Date.now() - t0) / 1000).toFixed(0)}s -> ${img ? img.subfolder + '/' + img.filename : 'no output'}`);
      if (st.status_str !== 'success') console.log('   ', JSON.stringify(st.messages || []).slice(-600));
      return img || null;
    }
  }
  console.log(`[${obj.slug}] timeout`);
  return null;
}

const results = {};
for (let i = 0; i < objects.length; i++) {
  const obj = objects[i];
  if (only.length && !only.includes(obj.slug)) continue;
  const existing = fs.existsSync(OUT_DIR) ? fs.readdirSync(path.join(OUT_DIR, 'heysvgs3d_sheets')).filter((f) => f.startsWith(obj.slug + '_')) : [];
  if (existing.length && !process.env.FORCE) { console.log(`[${obj.slug}] sheet exists, skipping (${existing[0]})`); results[obj.slug] = 'heysvgs3d_sheets/' + existing[0]; continue; }
  const img = await runOne(obj, 1200 + i * 7);
  if (img) results[obj.slug] = `${img.subfolder}/${img.filename}`;
}
fs.writeFileSync(path.join(here, 'sheets-map.json'), JSON.stringify(results, null, 2));
console.log('DONE sheets', JSON.stringify(results, null, 1));

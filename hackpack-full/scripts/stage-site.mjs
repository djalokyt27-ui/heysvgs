#!/usr/bin/env node
// Copy the public site files into dist/ for deployment.
// Usage: node scripts/stage-site.mjs

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');

const PUBLIC = [
  'index.html',
  'site.css',
  'site.js',
  'catalog.js',
  'favicon.svg',
  'assets',
  'svg',
  'hackpack-svg-pack.zip',
  'README.md',
  'AGENTS.md',
  'api.json',
  'styles',
  'docs',
];

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const name of PUBLIC) {
  const from = path.join(ROOT, name);
  if (!fs.existsSync(from)) {
    console.error(`Missing public file: ${name}`);
    process.exit(1);
  }
  fs.cpSync(from, path.join(DIST, name), { recursive: true });
}

let files = 0;
let bytes = 0;
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else {
      files += 1;
      bytes += fs.statSync(full).size;
    }
  }
};
walk(DIST);
console.log(`Staged ${files} files (${(bytes / 1024 / 1024).toFixed(2)} MB) into dist/`);

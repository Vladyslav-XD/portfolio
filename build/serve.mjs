#!/usr/bin/env node
// Local preview of dist/ with the headers and the 404 of the Vercel deployment.
// Run `npm run build` first, then: node build/serve.mjs   (PORT=8000 by default)

import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from './lib/server.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(ROOT, 'dist');
if (!existsSync(dist)) {
  console.error('dist/ is missing. Run `npm run build` first.');
  process.exit(1);
}
const config = JSON.parse(readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
const { url } = await serve({ root: dist, config, port: Number(process.env.PORT) || 8000 });
console.log(`dist/ is served at ${url}  (Ctrl+C stops it)`);

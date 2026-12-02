// File: app/frontend/scripts/validateResponsiveImages.ts
// Ensures homepage service-card responsive image derivatives stay synchronized
// with the Entity-First Knowledge Graph. The derivatives are committed assets;
// this check prevents a future graph mutation from shipping a broken srcset.
import fs from 'node:fs';
import path from 'node:path';
import { KCROC_GRAPH } from '../src/data/graph.js';

const publicDir = path.resolve(process.cwd(), 'public');

const required = new Set<string>([
  '/images/kcroc-pc-doctor-windows-repair-services.w768.webp',
  '/images/gallery/macbook-pro-retina-13-inch-opened-on-repair-bench.webp',
  '/images/gallery/macbook-pro-retina-13-inch-opened-on-repair-bench.w640.webp',
  '/logo-mark.w96.webp',
]);

for (const service of KCROC_GRAPH.services) {
  const source = service.contentImages?.[0]?.src;
  if (!source || !source.endsWith('.webp')) continue;
  // Gallery images ship a verified 640 px thumbnail; service images ship 480 px.
  const derivative = source.startsWith('/images/gallery/') ? '.w640.webp' : '.w480.webp';
  required.add(source.replace(/\.webp$/, derivative));
}

const missing = [...required].filter((publicPath) => {
  const absolute = path.join(publicDir, publicPath.replace(/^\//, ''));
  return !fs.existsSync(absolute);
});

if (missing.length) {
  console.error('❌ Missing responsive image derivatives:');
  for (const file of missing) console.error(`   ${file}`);
  process.exit(1);
}

console.log(`✅ Responsive image validation passed (${required.size} assets).`);

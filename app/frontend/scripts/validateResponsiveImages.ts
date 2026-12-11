// File: app/frontend/scripts/validateResponsiveImages.ts
// Ensures homepage service-card responsive image derivatives stay synchronized
// with the Entity-First Knowledge Graph. The derivatives are committed assets;
// this check prevents a future graph mutation from shipping a broken srcset.
import fs from 'node:fs';
import path from 'node:path';
import { KCROC_GRAPH } from '../src/data/graph.js';
import { homepageServiceImage } from '../src/components/home/homeImagePlan.js';
import { homeHeroImage } from '../src/components/home/homeHeroImage.js';

const publicDir = path.resolve(process.cwd(), 'public');

const required = new Set<string>([
  homeHeroImage.small,
  homeHeroImage.src,
  '/logo-mark.w96.webp',
]);

for (const service of KCROC_GRAPH.services) {
  const source = service.contentImages?.[0]?.src;
  if (!source || !source.endsWith('.webp')) continue;
  // Gallery images ship a verified 640 px thumbnail; service images ship 480 px.
  const derivative = source.startsWith('/images/gallery/') ? '.w640.webp' : '.w480.webp';
  required.add(source.replace(/\.webp$/, derivative));
}

// Catch image allocation collisions before bundling and SSG. Expanded cards
// are included, not just the six visible on initial render.
const allocated = new Map([[homeHeroImage.src, 'homepage hero']]);
const allocationErrors: string[] = [];
for (const service of KCROC_GRAPH.services) {
  const image = homepageServiceImage(service.id);
  const label = 'service:' + service.id;
  if (!image?.src || !image.alt?.trim()) {
    allocationErrors.push(label + ': missing photograph or alt text');
    continue;
  }
  const previous = allocated.get(image.src);
  if (previous) allocationErrors.push(label + ': duplicate photograph also used by ' + previous);
  allocated.set(image.src, label);
  required.add(image.src);
}
if (allocationErrors.length) {
  console.error('Homepage image allocation failed:\\n' + allocationErrors.join('\\n'));
  process.exit(1);
}
console.log('Homepage image allocation passed: ' + allocated.size + ' unique hero and service card photos.');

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

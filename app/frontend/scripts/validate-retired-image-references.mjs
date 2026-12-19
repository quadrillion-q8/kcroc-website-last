// Check retired asset references before any module imports the business graph.
import { readdir, readFile } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const retired = [
  'computer-repair-shop-hawalli-kuwait',
  'kcroc-technician-portrait-computer-repair-kuwait',
  'kcroc-technician-at-repair-workstation-hawalli-kuwait',
  'kcroc-imran-natiq-laptop-repair-workshop-owner',
  'kcroc-computer-repair-technician-team',
  'kcroc-computer-parts-shop-interior-shelves',
  'laptop-dc-power-jack-connector-replacement-kuwait-1000',
  'kcroc-lead-technician-laptop-repair-workbench',
  'kcroc-laptop-repair-technicians-hawalli-kuwait',
  'silver-laptop-charger-on-car-seat-pickup-delivery-kuwait',
];
const retiredAlias = /\bIMAGES\s*\.\s*brand\s*\.\s*leadTechnician\b|\bIMAGES\s*\.\s*brand\s*\[\s*['"]leadTechnician['"]\s*\]/;
const extensions = new Set(['.ts','.tsx','.js','.jsx','.mjs','.css','.html','.xml','.json','.svg','.txt']);
const failures = [];
let scanned = 0;
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) { await walk(path); continue; }
    if (!entry.isFile()) continue;
    if (retired.some(stem => entry.name.toLowerCase().includes(stem))) failures.push(relative(root,path)+': retired asset filename');
    if (!extensions.has(extname(entry.name))) continue;
    scanned++;
    const source = await readFile(path,'utf8');
    if (retiredAlias.test(source)) failures.push(relative(root,path)+': retired image alias');
    for (const stem of retired) if (source.toLowerCase().includes(stem)) failures.push(relative(root,path)+': retired image reference '+stem);
  }
}
await walk(join(root,'src'));
await walk(join(root,'public'));
if(failures.length){
  console.error('Retired image source validation failed:\n'+failures.join('\n'));
  process.exit(1);
}
console.log('Retired image source validation passed: '+scanned+' text files; public assets checked.');

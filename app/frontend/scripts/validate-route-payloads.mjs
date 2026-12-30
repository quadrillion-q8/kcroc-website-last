// Measure the entry module, preloads and HTML together so moving article data
// into the hydration script cannot hide a regression in first-visit bytes.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const read = file => readFileSync('dist/' + file, 'utf8');
const manifests = readdirSync('dist').filter(file => /^static-loader-data-manifest-.*\.json$/.test(file));
assert.equal(manifests.length, 1, 'Expected one static loader manifest');
const manifest = JSON.parse(read(manifests[0]));
const cached = new Map();
function scriptBytes(file) {
  if (!cached.has(file)) cached.set(file, gzipSync(read(file)).length);
  return cached.get(file);
}

const indexes = new Map([
  ['/', 335_000], ['/ar', 335_000],
  ['/blog', 290_000], ['/guides', 290_000], ['/news', 290_000],
]);
let articles = 0;
let peak = 0;
for (const path of indexes.keys()) assert.ok(manifest[path], 'Missing index ' + path);
for (const [path, dataFile] of Object.entries(manifest)) {
  if (!indexes.has(path) && !/^\/(blog|news|guides)\//.test(path)) continue;
  const html = read((path === '/' ? 'index' : path.slice(1)) + '.html');
  const scripts = new Set([...html.matchAll(/(?:src|href)="\/(assets\/[^"]+\.js)"/g)].map(match => match[1]));
  const data = JSON.parse(read(dataFile));
  const posts = Object.values(data).filter(value => value?.slug);
  if (!indexes.has(path)) {
    if (!posts.length && ![...scripts].some(file => file.startsWith('assets/BlogPostTemplate-'))) continue;
    assert.equal(posts.length, 1, path + ' must load one article');
    assert.equal(posts[0].slug, path.split('/').at(-1), path + ' has the wrong article');
    const state = html.match(/window\.__staticRouterHydrationData = JSON\.parse\((.*?)\);<\/script>/s);
    assert.ok(state, 'Missing hydration state on ' + path);
    assert.deepEqual(JSON.parse(JSON.parse(state[1])).loaderData, data, path + ' navigation data differs from HTML');
    articles++;
  }
  assert.ok(scripts.size, 'Missing initial JavaScript on ' + path);
  const bytes = gzipSync(html).length + [...scripts].reduce((sum, file) => sum + scriptBytes(file), 0);
  const limit = indexes.get(path) ?? 360_000;
  assert.ok(bytes <= limit, path + ' loads ' + bytes + ' gzip bytes, budget ' + limit);
  peak = Math.max(peak, bytes);
}
assert.ok(articles > 0, 'No article routes checked');
console.log('Route budgets passed for ' + indexes.size + ' indexes and ' + articles + ' articles. Peak gzip bytes ' + peak);

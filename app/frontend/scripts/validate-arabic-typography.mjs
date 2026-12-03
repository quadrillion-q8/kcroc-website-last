// KCROC Arabic typography contract: self-hosted fonts, bilingual isolation and SSG delivery.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import normalizeArabicHeadingSelectors from './normalize-arabic-heading-selectors.mjs';

// Exercise the same plugin used by the production PostCSS pipeline.
const malformed = ':lang(ar)h1, :lang(ar)h2 { line-height: 1.4; }';
const valid = 'h3:lang(ar), h4:lang(ar), :lang(ar) .example, h2:lang(en) { line-height: 1.5; }';
const repaired = await postcss([normalizeArabicHeadingSelectors()]).process(malformed + '\n' + valid, { from: undefined });
assert.equal(repaired.css, 'h1:lang(ar), h2:lang(ar) { line-height: 1.4; }\n' + valid,
  'PostCSS must repair malformed Arabic headings without changing valid selector scopes');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
const stylesheet = read('src/index.css');
const layout = read('src/core/components/layout/RootLayout.tsx');
const tailwind = read('tailwind.config.js');
const entrypoint = read('src/main.tsx');
const fontRoot = path.join(root, 'public', 'fonts');
const weights = [400, 500, 600, 700];
const subsets = ['arabic', 'latin'];
const faceCount = (stylesheet.match(/@font-face\s*\{/g) ?? []).length;

assert.equal(faceCount, 8, 'Each Arabic/Latin subset requires four genuine font weights');
assert.match(entrypoint, /import ['"]\.\/index\.css['"]/, 'Global typography stylesheet must load');
assert.match(layout, /lang=\{isArabicRoute \? 'ar-KW' : 'en-KW'\}/, 'Shared header, footer, CTA and main need route-correct language');
assert.match(tailwind, /sans:\s*\["Plus Jakarta Sans"/, 'Preserve English font family');
assert.match(tailwind, /arabic:\s*\["IBM Plex Sans Arabic"/, 'Expose the Arabic font token');
assert.match(stylesheet, /:lang\(ar\)\s*\{/, 'Arabic font must apply to nested components');
assert.match(stylesheet, /h1:lang\(ar\),\s*h2:lang\(ar\),\s*h3:lang\(ar\),\s*h4:lang\(ar\)\s*\{[^}]*font-weight:\s*700;[^}]*\}/, 'Arabic heading weights required');
assert.match(stylesheet, /h1:lang\(ar\),\s*h2:lang\(ar\)\s*\{\s*line-height:\s*1\.4;/, 'Arabic primary heading line heights required');
assert.match(stylesheet, /h3:lang\(ar\),\s*h4:lang\(ar\)\s*\{\s*line-height:\s*1\.5;/, 'Arabic secondary heading line heights required');
assert.match(stylesheet, /:lang\(ar\)\.font-black/, 'Arabic black-weight normalization required');
assert.match(stylesheet, /font-display:\s*swap/, 'Use non-blocking webfont loading');
assert.doesNotMatch(stylesheet, /fonts\.googleapis\.com|fonts\.gstatic\.com/, 'No third-party font dependency');
assert.match(read('src/index.css'), /font-family: 'Plus Jakarta Sans'/, 'Existing English typography must remain unchanged');

// Signature 5.0: prevent synthetic Arabic faces and preserve directional navigation.
assert.match(stylesheet, /:lang\(ar\)\s*\{[^}]*font-synthesis:\s*none;/, 'Arabic typography must use genuine faces');
const premium = read('src/styles/kcroc-premium.css');
assert.ok(premium.includes('#main-content[data-site-locale="ar"] :is(h1,h2,h3,h4):lang(ar)'), 'Scoped Arabic heading refinement missing');
const mobileMenu = read('src/core/components/layout/MobileMenu.tsx');
const desktopMenu = read('src/core/components/layout/DesktopMegaMenu.tsx');
assert.ok(mobileMenu.includes('localizeMenuCopy(link.megaMenuId, getMenuCopy(link.megaMenuId), isArabicRoute)'), 'Mobile menu Arabic copy must use shared localization');
assert.ok(desktopMenu.includes('localizeMenuCopy(config.id, getMeta(config.id), isArabicPath(pathname))'), 'Desktop menu Arabic copy must use shared localization');
assert.ok(mobileMenu.includes('<bdi dir="ltr">{phoneDisplay}</bdi>'), 'International phone number must retain LTR order');
assert.ok(mobileMenu.includes('rtl:rotate-180') && desktopMenu.includes('rtl:rotate-180'), 'RTL directional navigation icons must mirror');

const license = read('public/fonts/IBM-Plex-Sans-Arabic-OFL.txt');
assert.match(license, /SIL OPEN FONT LICENSE Version 1\.1/, 'Keep the upstream redistribution license');

for (const subset of subsets) {
  for (const weight of weights) {
    const filename = `ibm-plex-sans-arabic-${subset}-${weight}-normal.woff2`;
    const file = path.join(fontRoot, filename);
    const bytes = fs.readFileSync(file);
    assert.ok(bytes.length > 10_000, `WOFF2 asset is suspiciously small: ${filename}`);
    assert.equal(bytes.toString('ascii', 0, 4), 'wOF2', `Invalid WOFF2 font: ${filename}`);
    const style = [...stylesheet.matchAll(/@font-face\s*\{[^}]*\}/g)].map((face) => face[0]).find((face) => face.includes(filename));
    assert.ok(style, `Missing @font-face for ${filename}`);
    assert.ok(style.includes(`font-weight: ${weight};`), `Wrong font weight for ${filename}`);
    assert.ok(style.includes('unicode-range:'), `Missing Unicode subset guard for ${filename}`);
  }
}

if (process.argv.includes('--dist')) {
  const dist = path.join(root, 'dist');
  const expected = ['ar.html', 'ar/computer-repair-hawalli.html', 'ar/laptop-repair-kuwait.html'];
  for (const file of expected) {
    const html = fs.readFileSync(path.join(dist, file), 'utf8');
    assert.ok(html.includes('data-site-locale="ar"'), `Arabic SSG route missing locale marker: ${file}`);
    assert.ok(html.includes('lang="ar-KW"'), `Arabic SSG route missing language: ${file}`);
  }
  const english = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  assert.ok(english.includes('data-site-locale="en"'), 'English home must retain locale isolation');

  for (const subset of subsets) for (const weight of weights) {
    const filename = `ibm-plex-sans-arabic-${subset}-${weight}-normal.woff2`;
    assert.ok(fs.statSync(path.join(dist, 'fonts', filename)).size > 10_000, `Font missing from SSG output: ${filename}`);
  }
  const generatedCss = fs.readdirSync(path.join(dist, 'assets'))
    .filter((name) => name.endsWith('.css'))
    .some((name) => fs.readFileSync(path.join(dist, 'assets', name), 'utf8').includes('ibm-plex-sans-arabic-arabic-700-normal.woff2'));
  assert.ok(generatedCss, 'Built CSS must reference the self-hosted Arabic family');
  for (const name of fs.readdirSync(path.join(dist, 'assets')).filter(name => name.endsWith('.css'))) {
    const css = fs.readFileSync(path.join(dist, 'assets', name), 'utf8');
    const malformedHeading = css.match(/:lang\(ar\)h[1-4]\b/);
    assert.ok(!malformedHeading, 'Invalid Arabic heading selector in ' + name + ': ' + (malformedHeading?.[0] ?? ''));
  }
}

console.log(`Arabic typography: ${faceCount} WOFF2 faces (4 weights × 2 subsets), OFL license, language isolation${process.argv.includes('--dist') ? ', and SSG delivery' : ''} verified.`);

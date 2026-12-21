import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const articlePath = path.join(
  process.cwd(),
  'dist',
  'news',
  'windows-11-26h2-iso-released.html',
);

let html;
try {
  html = readFileSync(articlePath, 'utf8');
} catch {
  throw new Error(
    'Windows 11 26H2 SSG validation failed: expected prerendered page at ' +
      articlePath,
  );
}

const faqStart = html.indexOf('id="faq"');
const officialSourcesStart = html.indexOf('id="official-sources"', faqStart);
assert.ok(faqStart >= 0, 'Windows 11 26H2 FAQ heading is missing from prerendered HTML');
assert.ok(
  officialSourcesStart > faqStart,
  'Official Microsoft Sources should follow the FAQ block',
);

const visibleFaq = html.slice(faqStart, officialSourcesStart);
const addedQuestions = [
  'What is the difference between the Windows 11 26H2 enablement package and the full ISO?',
  'Will installing the Windows 11 26H2 ISO delete my files?',
  'Why does my NVMe SSD disappear during Windows 11 26H2 clean-install setup?',
  'Why does Windows 11 26H2 ask for a BitLocker recovery key after a BIOS update?',
  'Can I use the standard Windows 11 26H2 x64 ISO on a Snapdragon X Elite or other Arm laptop?',
  'How much free disk space should I have before installing Windows 11 26H2?',
  'What does error 0xC1900101 mean during a Windows 11 26H2 upgrade?',
  'Should I bring my laptop for diagnosis if Windows 11 26H2 setup keeps freezing?',
  'Which Windows 11 editions receive the December 8, 2026 KB5135566 update?',
  'Why is Go back unavailable after upgrading to Windows 11 26H2?',
];

for (const question of addedQuestions) {
  assert.ok(
    visibleFaq.includes(question),
    'Added FAQ question is missing from the initial static HTML: ' + question,
  );
}

const visibleQuestionCount = (visibleFaq.match(/<h3\b/gi) ?? []).length;
assert.equal(
  visibleQuestionCount,
  18,
  'Expected 18 visible FAQ question headings in static HTML; found ' + visibleQuestionCount,
);
assert.ok(
  !/<details\b/i.test(visibleFaq),
  'The 26H2 FAQ should be statically visible, not hidden in disclosure elements',
);

const faqSchemaQuestionCount = (html.match(/"@type"\s*:\s*"Question"/g) ?? []).length;
assert.equal(
  faqSchemaQuestionCount,
  18,
  'FAQPage JSON-LD should contain the same 18 FAQ questions',
);
assert.ok(html.includes('"@type":"FAQPage"') || html.includes('"@type": "FAQPage"'), 'FAQPage JSON-LD is missing');
assert.ok(html.includes('"TechArticle"') && html.includes('"NewsArticle"'), 'NewsArticle/TechArticle JSON-LD types are missing');
assert.ok(html.includes('reviewedBy'), 'Technical reviewer reference is missing from JSON-LD');
assert.ok(html.includes('KB5132061'), 'November 10 cumulative update reference is missing from prerendered HTML');
assert.ok(html.includes('KB5132057') && html.includes('26300.10075'), 'November preview build is missing');
assert.ok(html.includes('November 18') && html.includes('november-known-issues'), 'Rollout milestone or known-issues section missing');
assert.ok(html.includes('windows-26h2-install-path.svg') && html.includes('windows-26h2-storage-triage.svg'), 'Original technical illustrations missing');
assert.ok(html.indexOf('id="iso-download"') < html.indexOf('id="should-install-or-wait"'), 'Official ISO instructions must precede installation analysis');
assert.ok(html.includes('26300.9974'), 'November 2026 26H2 build number is missing from prerendered HTML');
assert.ok(html.includes('October 13, 2026'), '24H2 Home/Pro end-of-updates clarification is missing');
assert.ok(html.includes('Windows.old') && html.includes('$windows.~bt'), 'Rollback-file requirements are missing');
assert.ok(html.includes('December 21, 2026'), 'Updated technical review date is missing from prerendered HTML');
// This article is explicitly marked as global editorial news. Its canonical URL
// remains on the existing domain, but the page must not emit local-business identity
// or Kuwait-specific Open Graph metadata.
assert.ok(
  html.includes('"inLanguage":"en"') || html.includes('"inLanguage": "en"'),
  'Global English article language metadata is missing',
);
assert.ok(
  !html.includes('https://www.computerrepairkuwait.com/#business'),
  'Global Windows 11 26H2 news must not emit the KCROC LocalBusiness entity reference',
);
assert.ok(
  !html.includes('property="og:locale"'),
  'Global Windows 11 26H2 news must not emit the Kuwait-specific Open Graph locale',
);

for (const token of ['KB5135566', '26300.10248', 'KB5143579', '26300.10251', 'KB5143899', '26300.10253', 'id="december-update-error-0x800f081f"', 'Reinstall now']) {
  assert.ok(html.slice(0, faqStart).includes(token), 'Missing December guidance before FAQ: ' + token);
}

const decisionStart = html.indexOf('id="decision-tree"');
assert.ok(decisionStart >= 0, 'Seven-step installation decision tree is missing');
const decisionTree = html.slice(decisionStart, faqStart);
const stepCount = (decisionTree.match(/<li\b/gi) ?? []).length;
assert.equal(stepCount, 7, 'Expected exactly seven semantic decision-tree steps; found ' + stepCount);
assert.ok(
  /<ol[^>]*list-none/i.test(decisionTree),
  'Decision tree should suppress default markers so custom step badges do not duplicate numbering',
);

assert.ok((html.match(/<table[\s>]/gi) ?? []).length >= 5, 'Expected the four existing comparison tables plus the setup error-code matrix');
assert.ok(html.includes('Common Windows 11 26H2 Setup and Update Error Codes'), 'Setup error-code matrix caption is missing');
for (const code of [
  '0xC1900101',
  '0x80070070',
  '0xC1900200 / 0xC1900202',
  '0x80070002 / 0x80070003',
  '0x8007025D / 0x80070570',
]) {
  assert.ok(html.includes(code), 'Setup error code missing from prerendered HTML: ' + code);
}

for (const command of [
  'Get-FileHash -Path $iso -Algorithm SHA256',
  'DISM.exe /Online /Cleanup-Image /RestoreHealth',
  'sfc /scannow',
]) {
  assert.ok(html.includes(command), 'PowerShell verification command missing from prerendered HTML: ' + command);
}
assert.ok(html.includes('Intel Rapid Storage Technology (IRST/VMD)'), 'Intel VMD/IRST installation note is missing');
assert.ok(
  html.includes('canonical') &&
    html.includes('https://www.computerrepairkuwait.com/news/windows-11-26h2-iso-released'),
  'The existing canonical article URL is missing',
);

// Keep the three contextual links that are present in the current global article.
// Do not require retired or unrelated Kuwait service/guide destinations.
for (const route of [
  '/guides/windows-11-update-problems',
  '/blog/windows-11-100-disk-usage-causes-solutions',
  '/guides/bitlocker-recovery-key-after-bios-update',
]) {
  assert.ok(html.includes(route), 'Current contextual internal route is missing: ' + route);
}
// The historical blog-prefix link was corrected in PR #479. Test the actual
// rendered href, not merely a URL mentioned in article text or serialized data.
const bitlockerGuide = '/guides/bitlocker-recovery-key-after-bios-update';
assert.ok(html.includes('href="' + bitlockerGuide + '"'), 'Canonical BitLocker guide link is missing');
assert.ok(!html.includes('href="/blog/bitlocker-recovery-key-after-bios-update"'), 'Retired BitLocker blog href must not be rendered');
const sitemap = readFileSync(path.join(process.cwd(), 'dist', 'sitemap.xml'), 'utf8');
assert.ok(sitemap.includes('<loc>https://www.computerrepairkuwait.com' + bitlockerGuide + '</loc>'), 'BitLocker guide must be a canonical sitemap destination');

// Global editorial news intentionally omits the local KCROC service-card module.
assert.ok(
  !html.includes('id="graph-related-services"'),
  'Global Windows 11 26H2 news must not render the local KCROC service-card module',
);

assert.ok(
  html.includes('Windows 11 26H2 ISO Download &amp; December 2026 Updates') ||
    html.includes('Windows 11 26H2 ISO Download & December 2026 Updates'),
  'Updated December 2026 SEO title is missing from the rendered page',
);
assert.ok(html.includes('max-image-preview:large'), 'Discover preview robots directive is missing');

console.log(
  'Windows 11 26H2 SSG validation passed: 18 visible FAQ answers and matching FAQPage JSON-LD, seven semantic decision-tree steps, December servicing and rollback guidance, five comparison tables, setup error codes, PowerShell checks, Intel VMD guidance, canonical URL and internal links are present in prerendered HTML.',
);

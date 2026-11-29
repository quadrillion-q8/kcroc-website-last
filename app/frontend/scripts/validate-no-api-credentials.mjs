import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const prohibited=/\b(?:[A-Z][A-Z0-9_]*_API_KEY|SERPAPI_KEY|META_APP_SECRET|WHATSAPP_(?:VERIFY_TOKEN|ACCESS_TOKEN|TOKEN)|META_ACCESS_TOKEN|UPSTASH_REDIS_REST_(?:URL|TOKEN)|[A-Z][A-Z0-9_]*_CLIENT_SECRET)\b|api\.openai\.com|graph\.facebook\.com|serpapi\.com\/search|@upstash\/(?:redis|ratelimit)|@metagptx\/web-sdk|@google\/genai/;
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const sources=['src','api','scripts'].flatMap(dir=>walk(path.join(root,dir))).filter(p=>/\.(?:[cm]?[jt]sx?|json)$/.test(p)&&!p.endsWith('validate-no-api-credentials.mjs')&&!p.endsWith('.generated.ts'));
for(const p of sources)assert.ok(!prohibited.test(fs.readFileSync(p,'utf8')),'Credential-dependent integration found: '+path.relative(root,p));
for(const name of ['package.json','.env.example','vite.config.ts'])assert.ok(!prohibited.test(fs.readFileSync(path.join(root,name),'utf8')),'Credential dependency in '+name);
for(const name of ['scripts/check-gbp-rating.ts','../../.github/workflows/check-gbp-rating.yml'])assert.ok(!fs.existsSync(path.join(root,name)),'Retired API-dependent job returned: '+name);
for(const name of ['api/book.ts','api/whatsapp-webhook.ts']){
  const source=fs.readFileSync(path.join(root,name),'utf8');
  assert.ok(source.includes('status(410)')&&!/\bfetch\s*\(|process\.env|req\.body/.test(source),'Retired endpoint must fail closed: '+name);
}
for(const name of ['src/pages/BookingPage.tsx','src/pages/ArabicBookingPage.tsx']){
  const source=fs.readFileSync(path.join(root,name),'utf8');
  assert.ok(source.includes('handoffWhatsApp(')&&!source.includes('/api/book'),'Direct WhatsApp booking required: '+name);
}
console.log('KCROC zero-credential policy passed: '+sources.length+' source files checked; booking handoff preserved; retired endpoints closed.');

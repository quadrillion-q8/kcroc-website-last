import { specialistRepairs } from '../data/specialistRepairs';
import React from 'react';
import { Link } from 'react-router-dom';
import { localizedSitePath } from '../utils/locale';
import './RepairExpansionPage.css';

type Pair = [string, string];
const inbound: Record<string, string[]> = {
  "pc-power-supply-replacement-kuwait": [
    "/desktop-pc-repair-kuwait",
    "/gaming-pc-repair-kuwait",
    "/guides/gaming-pc-not-turning-on-kuwait",
    "/location/hawalli"
  ],
  "laptop-charger-replacement-kuwait": [
    "/laptop-repair-kuwait",
    "/macbook-repair-kuwait",
    "/laptop-charging-port-repair-kuwait",
    "/macbook-charging-port-repair-kuwait",
    "/battery-replacement-kuwait",
    "/motherboard-repair-kuwait"
  ],
  "windows-installation-kuwait": [
    "/laptop-repair-kuwait",
    "/desktop-pc-repair-kuwait",
    "/windows-wont-boot-kuwait",
    "/ssd-ram-upgrade-kuwait"
  ],
  "macbook-keyboard-trackpad-replacement-kuwait": [
    "/macbook-repair-kuwait",
    "/macbook-battery-replacement-kuwait",
    "/macbook-liquid-damage-repair-kuwait",
    "/laptop-keyboard-replacement-kuwait"
  ],
  "gaming-pc-cleaning-kuwait": [
    "/gaming-pc-repair-kuwait",
    "/desktop-pc-repair-kuwait",
    "/pc-power-supply-replacement-kuwait",
    "/gaming-laptop-cleaning-kuwait"
  ]
};
const LABELS: Record<string,Pair> = {
  ...Object.fromEntries(specialistRepairs.map(item => [item.slug, [item.title, item.arabicTitle]])),
  'valorant-tpm-secure-boot-fix-kuwait': ['VALORANT blocked on Windows 11? Check TPM and Secure Boot', 'فالورانت ما تفتح على ويندوز 11؟ افحص السكيور بوت ووحدة الحماية'],
  "pc-power-supply-replacement-kuwait": ["Desktop & gaming PC power supply testing and replacement","فحص وتبديل باور سبلاي الكمبيوتر المكتبي والبي سي قيمنق"],
  "laptop-charger-replacement-kuwait": ["Laptop & MacBook charger testing","فحص وتبديل شاحن لابتوب وماك بوك"],
  'windows-installation-kuwait':['Windows installation, formatting and OS repair','فورمات كمبيوتر وتنزيل ويندوز'],
  'macbook-keyboard-trackpad-replacement-kuwait':['MacBook keyboard and trackpad replacement','تبديل كيبورد وتراك باد ماك بوك'],
  'gaming-pc-cleaning-kuwait':['Gaming PC cleaning and thermal service','تنظيف وتبريد بي سي قيمنق'],
  'macbook-liquid-damage-repair-kuwait':['MacBook water and coffee spill repair','فحص وتصليح الماك بوك عقب انسكاب ماي أو قهوة']
};
export function ExpansionContextLinks({ pathname, ar }: { pathname: string; ar: boolean }) {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const clean = localizedSitePath(normalized, 'en');
  // The spill page renders its keyboard handoff with its other repair links.
  if (clean === '/macbook-liquid-damage-repair-kuwait') return null;
  const links = Object.entries(inbound)
    .filter(([, routes]) => routes.includes(clean) || clean === '/computer-repair-kuwait')
    .map(([slug]) => slug);
  if (['/', '/ar', '/computer-repair-kuwait', '/macbook-repair-kuwait', '/laptop-liquid-damage-repair-kuwait',
    '/motherboard-repair-kuwait', '/location/hawalli', '/location/salmiya', '/spilled-water-on-laptop'].includes(clean)) {
    links.unshift('macbook-liquid-damage-repair-kuwait');
  }
  // Surra also serves Jabriya. Its former standalone route is inactive.
  if (['/gaming-laptop-repair-kuwait', '/location/hawalli', '/location/salmiya',
    '/location/kuwait-city', '/location/surra', '/location/farwaniya', '/location/jahra',
    '/location/sabah-al-salem'].includes(clean)) {
    links.push('valorant-tpm-secure-boot-fix-kuwait');
  }
  for (const item of specialistRepairs) {
    const boardReferral = item.id === 'srv-macbook-motherboard' && [
      '/', '/ar', '/motherboard-repair-kuwait', '/location/hawalli', '/laptop-wont-turn-on',
      '/laptop-plugged-in-not-charging', '/macbook-charging-port-repair-kuwait', '/spilled-water-on-laptop',
    ].includes(clean);
    const upgradeReferral = item.id === 'srv-gaming-upgrade' && [
      '/ssd-ram-upgrade-kuwait', '/pc-power-supply-replacement-kuwait', '/location/hawalli',
      '/valorant-tpm-secure-boot-fix-kuwait', '/gaming-pc-cleaning-kuwait', '/pricing',
      '/guides/windows-gaming-performance-stutter-fix', '/guides/windows-gaming-frame-time-stutter',
      '/guides/gaming-pc-optimization-2026', '/blog/gaming-pc-cooling'
    ].includes(clean);
    const touchpadReferral = item.id === 'srv-touchpad' && [
      '/laptop-keyboard-replacement-kuwait', '/battery-replacement-kuwait', '/windows-installation-kuwait',
      '/spilled-water-on-laptop', '/location/hawalli'
    ].includes(clean);
    if (touchpadReferral || upgradeReferral || boardReferral || item.parent === clean || (clean === '/motherboard-repair-kuwait' && item.related.includes('srv-motherboard'))) {
      links.push(item.slug);
    }
  }
  if (!links.length) return null;
  return <section className="kcroc-expansion-inbound" data-expansion-inbound="true" aria-labelledby="expansion-inbound-title" dir={ar ? 'rtl' : 'ltr'}>
    <h2 id="expansion-inbound-title">{ar ? 'خدمات متخصصة مرتبطة بجهازك' : 'Related specialist repair services'}</h2>
    <div>{links.map((slug) => <Link key={slug} to={localizedSitePath('/'+slug, ar ? 'ar' : 'en')}>{slug === 'laptop-touchpad-replacement-kuwait' ? (ar ? 'التاتش باد مرتفع أو ما يستجيب؟ فحص وتصليح لوحة لمس لابتوب ويندوز' : 'Raised or unresponsive touchpad? Windows laptop touchpad repair') : slug === 'gaming-pc-upgrade-kuwait' ? (ar ? 'جهازك شغّال؟ تأكد من توافق القطع وطوّر أداء بي سي القيمنق' : 'PC working? Check gaming desktop upgrades, cooling and tuning') : LABELS[slug][ar ? 1 : 0]}</Link>)}</div>
  </section>;
}

// File: app/frontend/src/pages/GuidesIndex.tsx
// The guide index derives its content metadata from KCROC_GRAPH + BLOG_POSTS
// so the sitemap, navigation and index cannot drift into separate inventories.
import React, { useState } from 'react';
import './KCROCEditorialRollout.css';
import './GuidesDiagnosticHub.css';
import { Link } from 'react-router-dom';
import { BatteryWarning, Cpu, HardDrive, Gamepad2, Shield, Power, Settings2, ChevronRight, MonitorUp, Wifi, Globe2, RefreshCcw, Search, ArrowRight, BookOpen, Thermometer, Languages } from 'lucide-react';
import { SEOEngine } from '../core/components/SEOEngine';
import { KCROC_GRAPH } from '../data/graph';
import { BLOG_POSTS } from '../constants/blogPosts';
import { getContentRoute } from '../constants/routes';
import { buildWhatsAppLink } from '../utils/whatsappIntent';
import { getWarrantyLabel } from '../constants/businessPolicy';

interface GuideLink {
  slug: string;
  title: string;
  description: string;
  icon: React.ElementType;
  readTime?: string;
}

const GUIDE_ORDER = [
  'guides/windows-troubleshooting-complete-guide',
  'guides/why-is-my-laptop-so-hot',
  'guides/laptop-wont-turn-on',
  'guides/dell-laptop-overheating',
  'guides/laptop-battery-warning-signs',
  'guides/bios-uefi-recovery-kuwait',
  'guides/windows-11-wifi-keeps-disconnecting',
  'guides/windows-11-connected-to-wifi-but-no-internet',
  'guides/windows-11-100-cpu-usage',
  'guides/ssd-not-detected-windows-11',
  'guides/windows-11-update-problems',
  'guides/gaming-pc-optimization-2026',
  'guides/windows-gaming-performance-stutter-fix',
  'guides/gamebar-presence-writer-fix',
  'guides/windows-gaming-frame-time-stutter',
  'guides/shader-compilation-stutter-windows',
  'guides/dpc-latency-gaming-stutter',
  'guides/windows-10-end-of-support',
  'guides/windows-11-background-services-audit',
  'guides/windows-11-settings-tweaks',
];

const ICON_BY_SLUG: Record<string, React.ElementType> = {
  'guides/windows-troubleshooting-complete-guide': Settings2,
  'guides/laptop-wont-turn-on': Power,
  'guides/dell-laptop-overheating': Cpu,
  'guides/laptop-battery-warning-signs': BatteryWarning,
  'guides/bios-uefi-recovery-kuwait': HardDrive,
  'guides/windows-11-wifi-keeps-disconnecting': Wifi,
  'guides/windows-11-connected-to-wifi-but-no-internet': Globe2,
  'guides/windows-11-100-cpu-usage': Cpu,
  'guides/ssd-not-detected-windows-11': HardDrive,
  'guides/windows-11-update-problems': RefreshCcw,
  'guides/gaming-pc-optimization-2026': Gamepad2,
  'guides/windows-gaming-performance-stutter-fix': Gamepad2,
  'guides/gamebar-presence-writer-fix': Gamepad2,
  'guides/windows-gaming-frame-time-stutter': Gamepad2,
  'guides/shader-compilation-stutter-windows': Settings2,
  'guides/dpc-latency-gaming-stutter': Cpu,
  'guides/windows-10-end-of-support': MonitorUp,
  'guides/windows-11-background-services-audit': Shield,
  'guides/windows-11-settings-tweaks': Settings2,
};

const normalizeRoute = (route: string) => (route.startsWith('/') ? route : `/${route}`).replace(/\/$/, '');

// Metadata comes from the same graph/content sources that power sitemap and
// navigation. This page owns only presentation order and icon selection.
const guideByRoute = new Map<string, GuideLink>();

for (const page of KCROC_GRAPH.pages ?? []) {
  const route = normalizeRoute(page.slug);
  if (!route.startsWith('/guides/')) continue;
  guideByRoute.set(route, {
    slug: route.slice(1),
    title: page.title,
    description: page.description,
    icon: ICON_BY_SLUG[route.slice(1)] ?? HardDrive,
  });
}

for (const post of BLOG_POSTS.filter((entry) => entry.contentType === 'guide')) {
  const route = normalizeRoute(getContentRoute(post.slug, 'guide'));
  const readTime = 'readTime' in post && typeof post.readTime === 'string' ? post.readTime : undefined;
  const existing = guideByRoute.get(route);
  if (existing) {
    if (readTime) existing.readTime = readTime;
    continue;
  }
  guideByRoute.set(route, {
    slug: route.slice(1),
    title: post.title,
    description: post.description ?? post.excerpt,
    readTime,
    icon: ICON_BY_SLUG[route.slice(1)] ?? HardDrive,
  });
}

const GUIDES: GuideLink[] = [
  ...GUIDE_ORDER.map((route) => guideByRoute.get(`/${route}`)).filter((guide): guide is GuideLink => Boolean(guide)),
  ...[...guideByRoute.entries()]
    .filter(([route]) => !GUIDE_ORDER.includes(route.slice(1)))
    .sort((a, b) => a[1].title.localeCompare(b[1].title))
    .map(([, guide]) => guide),
];



const business = KCROC_GRAPH.business!;
const phoneDigits = business.telephone.replace(/\D/g, '').replace(/^965/, '');
const displayPhone = `+965 ${phoneDigits}`;

const TITLE = 'Technical Troubleshooting Guides: Laptop, Windows 11, BIOS & Gaming PC | KCROC';
const DESCRIPTION = 'Technician-written hardware and Windows troubleshooting guides from KCROC Hardware Engineering Lab. Diagnose no-power laptops, overheating, BIOS failures, SSD detection, and gaming frame-time stutter.';

const TRACKS = [
  { id: 'power', label: 'Power & motherboard', title: 'Power, Motherboard & Battery Diagnostics', intro: 'Isolate no-power, charging, shutdown and no-display symptoms before replacing parts.', icon: Power, slugs: ['laptop-wont-turn-on','laptop-battery-warning-signs','gaming-pc-not-turning-on-kuwait','gaming-pc-random-shutdown-kuwait','gaming-pc-black-screen-no-display-kuwait'], terms: 'no power dead not turning on won’t turn on battery charging psu post black screen' },
  { id: 'thermal', label: 'Thermals & fans', title: 'Overheating, Fans & Thermal Management', intro: 'Understand temperatures, airflow, fan faults and thermal throttling with model-aware checks.', icon: Thermometer, slugs: ['why-is-my-laptop-so-hot','dell-laptop-overheating'], terms: 'hot heat overheating cooling fan noise thermal paste throttling temperature' },
  { id: 'firmware', label: 'BIOS & storage', title: 'BIOS, UEFI, BitLocker & Storage', intro: 'Distinguish firmware recovery, encryption prompts and storage-detection faults safely.', icon: HardDrive, slugs: ['bios-uefi-recovery-kuwait','bitlocker-recovery-key-after-bios-update','ssd-not-detected-windows-11'], terms: 'bios firmware uefi ssd nvme bitlocker storage boot recovery' },
  { id: 'windows', label: 'Windows & boot', title: 'Windows 11 Stability, Updates & Connectivity', intro: 'Trace Windows errors, update failures, high CPU usage and connection problems using safe diagnostic steps.', icon: Settings2, slugs: ['windows-troubleshooting-complete-guide','windows-11-100-cpu-usage','windows-11-update-problems','windows-11-wifi-keeps-disconnecting','windows-11-connected-to-wifi-but-no-internet','windows-11-background-services-audit','windows-11-settings-tweaks','windows-10-end-of-support'], terms: 'windows boot bsod 0x0000 stop code error blue screen wifi internet update slow' },
  { id: 'gaming', label: 'Gaming & frame-time', title: 'PC Gaming Frame-Time, Stutter & GPU Diagnostics', intro: 'Measure frame-time spikes, driver latency and graphics symptoms before changing settings or hardware.', icon: Gamepad2, slugs: ['gaming-pc-optimization-2026','windows-gaming-performance-stutter-fix','windows-gaming-frame-time-stutter','shader-compilation-stutter-windows','dpc-latency-gaming-stutter','gamebar-presence-writer-fix','gaming-gpu-artifacts-repair-kuwait'], terms: 'fps stutter hitch lag frame time latency gpu artifacting flicker' },
  { id: 'arabic', label: 'العربية', title: 'أدلة التشخيص التقني باللغة العربية', intro: 'أدلة تقنية بالعربي تساعدك تحدد سبب العطل وتعرف متى يحتاج الجهاز فحص متخصص.', icon: Languages, slugs: [], terms: 'عربي تصليح لابتوب حرارة بيوس' },
  { id: 'other', label: 'More topics', title: 'Additional Technical Guides', intro: 'Explore newly added troubleshooting topics.', icon: BookOpen, slugs: [], terms: '' },
];

const trackFor = (guide: GuideLink) => {
  if (guide.slug.startsWith('guides/ar/') || /[\u0600-\u06ff]/.test(guide.title)) return 'arabic';
  return TRACKS.find(track => track.slugs.includes(guide.slug.replace(/^guides\//, '')))?.id ?? 'other';
};
const groups = TRACKS.map(track => ({
  ...track,
  guides: GUIDES.filter(guide => trackFor(guide) === track.id).sort((a,b) =>
    track.slugs.indexOf(a.slug.replace(/^guides\//,'')) - track.slugs.indexOf(b.slug.replace(/^guides\//,''))),
})).filter(track => track.guides.length > 0);
const orderedGuides = groups.flatMap(track => track.guides);
const featured = [
  ['guides/laptop-wont-turn-on', '01 / Power diagnosis', 'Start with no-power and charging checks.'],
  ['guides/bios-uefi-recovery-kuwait', '02 / Firmware recovery', 'Separate firmware failure from hardware faults.'],
  ['guides/gaming-pc-optimization-2026', '03 / Performance lab', 'Measure FPS, frame-time and latency before tuning.'],
].flatMap(([slug, label, intro]) => {
  const guide = GUIDES.find(item => item.slug === slug);
  return guide ? [{ guide, label, intro }] : [];
});
// Aliases belong to individual symptoms, not every guide in a track.
const SYMPTOM_ALIASES: Record<string,string> = {
  'guides/laptop-wont-turn-on': 'dead laptop no power not turning on wont turn on no charging light',
  'guides/gaming-pc-not-turning-on-kuwait': 'dead pc no power not turning on wont turn on no post',
  'guides/gaming-pc-random-shutdown-kuwait': 'randomly turns off crashes while gaming',
  'guides/gaming-pc-black-screen-no-display-kuwait': 'black screen blank screen no signal no post',
  'guides/laptop-battery-warning-signs': 'swollen battery drains fast battery health charging',
  'guides/why-is-my-laptop-so-hot': 'overheat hot fan noise cooling thermal paste',
  'guides/dell-laptop-overheating': 'dell hot fan noise 2000 0511 0512',
  'guides/windows-troubleshooting-complete-guide': 'bsod blue screen stop code 0x0000 boot error',
  'guides/windows-11-update-problems': 'failed update error code 0x0000 restart loop',
  'guides/windows-gaming-frame-time-stutter': 'hitch lag microstutter frame time',
  'guides/windows-gaming-performance-stutter-fix': 'hitch lag microstutter fps drops',
  'guides/bios-uefi-recovery-kuwait': 'bios black screen firmware recovery failed update',
};
const normalizeSearch = (value: string) => value.toLowerCase().replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

export default function GuidesIndex() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('all');
  const words = normalizeSearch(query).split(' ').filter(Boolean);
  const matches = (guide: GuideLink, track: typeof groups[number]) =>
    (active === 'all' || active === track.id) &&
    words.every(word => normalizeSearch([guide.title, guide.description, guide.slug, SYMPTOM_ALIASES[guide.slug] ?? ''].join(' ')).includes(word));
  const count = groups.reduce((sum, track) => sum + track.guides.filter(guide => matches(guide, track)).length, 0);
  const isFiltered = active !== 'all' || words.length > 0;
  const clear = () => { setQuery(''); setActive('all'); };

  return (
    <>
      <SEOEngine entityId="page-guides" collection={{
        title: TITLE, description: DESCRIPTION,
        name: 'Technical Troubleshooting Guides',
        items: orderedGuides.map(guide => ({ name: guide.title, path: '/' + guide.slug })),
      }} />
      <div className="kcroc-guide-hub min-h-screen pt-24 sm:pt-28 pb-24" data-kcroc-rollout="guides-index">
        <div className="gh-container">
          <nav aria-label="Breadcrumb" className="gh-breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">Guides</span></nav>
          <header className="gh-hero">
            <div className="gh-hero-copy">
              <p className="gh-kicker">KCROC / Diagnostic knowledge base</p>
              <h1>Technical Troubleshooting Guides</h1>
              <p className="gh-lead">Step-by-step hardware, firmware, and Windows diagnostics written from the KCROC engineering bench.</p>
              <p>Find a symptom, follow safe checks, and identify the likely cause before replacing hardware or changing critical settings.</p>
              <div className="gh-stats"><span><strong>{GUIDES.length}</strong> guides</span><span><strong>{groups.filter(track => !['arabic','other'].includes(track.id)).length}</strong> diagnostic tracks</span><span><strong>EN / AR</strong> resources</span></div>
            </div>
            <figure className="gh-hero-image">
              <img src="/images/laptop-motherboard-diagnostic-bench-repair.webp" alt="Laptop motherboard on the diagnostics bench" loading="eager" decoding="async" fetchPriority="high" />
              <figcaption>KCROC diagnostic bench · Hawalli, Kuwait</figcaption>
            </figure>
          </header>

          <section className="gh-search" aria-labelledby="guide-search-title">
            <h2 id="guide-search-title">Find your diagnostic path</h2>
            <label htmlFor="guide-symptom">Search by symptom, error or topic</label>
            <div className="gh-search-field">
              <Search size={21} aria-hidden="true" />
              <input id="guide-symptom" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="e.g. won't turn on, BIOS, stutter, battery" />
              <button type="button" onClick={clear}>Reset</button>
            </div>
            <div className="gh-filters" role="group" aria-label="Filter by topic">
              <button type="button" aria-pressed={active === 'all'} onClick={() => setActive('all')}>All ({GUIDES.length})</button>
              {groups.map(track => <button key={track.id} type="button" lang={track.id === 'arabic' ? 'ar' : undefined} aria-pressed={active === track.id} onClick={() => setActive(track.id)}>{track.label} ({track.guides.length})</button>)}
            </div>
            <p className="gh-result" role="status" aria-live="polite">{count} of {GUIDES.length} guides shown</p>
            {count === 0 && <p>No matching guides. Try a shorter symptom or <button type="button" className="gh-inline-button" onClick={clear}>reset all filters</button>.</p>}
          </section>

          <section className="gh-featured" aria-labelledby="guide-featured-title" hidden={isFiltered}>
            <p className="gh-kicker">Start here</p>
            <h2 id="guide-featured-title">Featured diagnostic bench</h2>
            <div className="gh-feature-grid">
              {featured.map(({guide,label,intro}) => <article key={guide.slug} className="gh-feature-card">
                <p className="gh-kicker">{label}</p>
                <h3><Link to={'/' + guide.slug}>{guide.title}</Link></h3>
                <p>{intro}</p><ArrowRight size={22} aria-hidden="true" />
              </article>)}
            </div>
          </section>

          <div className="gh-tracks">
            {groups.map((track, index) => {
              const Icon = track.icon;
              const arabic = track.id === 'arabic';
              return <section key={track.id} id={'guide-track-' + track.id} data-guide-track={track.id} aria-labelledby={'guide-heading-' + track.id} hidden={!track.guides.some(guide => matches(guide,track))} lang={arabic ? 'ar' : undefined} dir={arabic ? 'rtl' : undefined} className="gh-track">
                <header className="gh-track-head"><span className="gh-track-icon"><Icon size={25} aria-hidden="true" /></span><div>
                  <p className="gh-kicker">{arabic ? 'الأدلة العربية' : 'Diagnostic track ' + String(index + 1).padStart(2,'0')}</p>
                  <h2 id={'guide-heading-' + track.id}>{track.title}</h2><p>{track.intro}</p>
                </div></header>
                <div className="gh-card-grid">
                  {track.guides.map(guide => <article key={guide.slug} data-guide-card={guide.slug} className="gh-card" hidden={!matches(guide,track)}>
                    <div className="gh-card-meta"><span>{arabic ? 'دليل تشخيص' : track.label}</span>{guide.readTime && <span>{guide.readTime}</span>}</div>
                    <h3><Link to={'/' + guide.slug}>{guide.title}</Link></h3>
                    <p>{guide.description}</p>
                    <span className="gh-card-arrow" aria-hidden="true"><ArrowRight size={20} /></span>
                  </article>)}
                </div>
                {arabic && <p className="gh-arabic-link"><Link to="/ar">خدمات تصليح الكمبيوتر في الكويت</Link></p>}
              </section>;
            })}
          </div>

          <section className="gh-method" aria-labelledby="guide-method-title">
            <p className="gh-kicker">Editorial method</p>
            <h2 id="guide-method-title">Diagnosis before replacement</h2>
            <p>Our approach uses symptom isolation, safe checks, hardware measurements where appropriate, thermal diagnostics and operating-system telemetry. The guides explain what a result can establish, where uncertainty remains and when to stop troubleshooting.</p>
            <p>KCROC Hardware Engineering Lab · Hawalli, Kuwait. <Link to="/author/imran">Imran Natiq — Founder &amp; Lead Technician</Link>.</p>
          </section>

          <section className="gh-conversion" aria-labelledby="guide-repair-title">
            <p className="gh-kicker">For customers in Kuwait</p>
            <h2 id="guide-repair-title">Confirmed a motherboard, charging, thermal or BIOS fault?</h2>
            <p>If your checks suggest a hardware failure, our Hawalli lab can inspect the device and confirm the repair scope before paid work. Free initial diagnosis and pickup &amp; delivery across Kuwait, No Fix, No Fee, and a {getWarrantyLabel()} on covered completed repairs.</p>
            <div className="gh-actions"><a href={buildWhatsAppLink('Hi KCROC, I read your troubleshooting guides and would like to arrange a hardware diagnosis.')} className="gh-primary">WhatsApp Diagnosis ({displayPhone})</a><Link to="/book" className="gh-secondary">Book Free Pickup</Link></div>
            <div className="gh-service-links"><Link to="/laptop-repair-kuwait">Laptop Repair</Link><Link to="/motherboard-repair-kuwait">Motherboard Repair</Link><Link to="/macbook-repair-kuwait">MacBook Repair</Link><Link to="/gaming-pc-repair-kuwait">Gaming PC Repair</Link></div>
          </section>
        </div>
      </div>
    </>
  );
}

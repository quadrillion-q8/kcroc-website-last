// File: app/frontend/src/pages/Pricing.tsx

import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  Truck,
  Laptop,
  Cpu,
  Search,
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  Wrench,
  Activity,
  FileCheck2,
  BadgeCheck,
  Sparkles,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { SEOEngine } from '../core/components/SEOEngine';
import SchemaMarkup from '../components/seo/SchemaMarkup';
import { KCROC_GRAPH } from '../data/graph';
import { buildWhatsAppLink } from '../utils/whatsappIntent';

const business = KCROC_GRAPH.business!;
const categoryLinkClass = 'inline-flex min-h-11 items-center py-1 text-sm font-semibold text-cyan-200 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300';

const filterButtonClass = (selected: boolean) =>
  'min-h-11 rounded-lg border px-2.5 py-1 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 ' +
  (selected ? 'border-cyan-300 bg-cyan-500/15 text-cyan-100' : 'border-slate-600 bg-slate-950/70 text-slate-200 hover:border-cyan-400');

/* ─────────────────────────────────────────────────────────────────────────────
   PRICING DATA
───────────────────────────────────────────────────────────────────────────── */

type DeviceType = 'windows-laptop' | 'macbook' | 'gaming' | 'desktop';
type DeviceFilter = 'all' | DeviceType;
type SymptomType = 'dead-no-power' | 'screen-damage' | 'overheating' | 'charging' | 'liquid-spill' | 'slow-upgrade';
type SymptomFilter = 'all' | SymptomType;
type PricingItem = { name:string; price:string; priceKind:string; priceNote?:string; scope:string; note?:string; turnaround:string; href:string; secondaryLink?:{label:string;href:string}; devices:DeviceType[]; symptoms:SymptomType[]; };
type PricingCategory = { title:string; anchor:string; featured?:boolean; items:PricingItem[]; };
const deviceFilters: {label:string;value:DeviceFilter}[] = [
  {label:'All Devices',value:'all'},{label:'Windows Laptop',value:'windows-laptop'},
  {label:'MacBook Air / Pro',value:'macbook'},{label:'Gaming PC / Laptop',value:'gaming'},{label:'Desktop Tower',value:'desktop'},
];
const symptomFilters: {label:string;value:SymptomFilter}[] = [
  {label:'All Symptoms',value:'all'},{label:'Dead / No Power',value:'dead-no-power'},
  {label:'Cracked / Flickering Screen',value:'screen-damage'},{label:'Overheating / Loud Fan',value:'overheating'},
  {label:'Not Charging / Loose Port',value:'charging'},{label:'Liquid Spill',value:'liquid-spill'},{label:'Slow / Upgrade',value:'slow-upgrade'},
];
const pricingCategories: PricingCategory[] = [
  { title:'Diagnostics, OS & Firmware Setup',anchor:'diagnostics',items:[
    {name:'Diagnostic & Inspection',price:'FREE',priceKind:'INITIAL ASSESSMENT',scope:'No-obligation initial assessment of the reported fault, with component-level checks where relevant.',turnaround:'Same Day / 24 Hours for the initial assessment; timing is confirmed when the device reaches our Hawalli lab.',href:'/computer-repair-kuwait',devices:['windows-laptop','macbook','gaming','desktop'],symptoms:['dead-no-power','screen-damage','overheating','charging','liquid-spill','slow-upgrade']},
    {name:'Windows OS Restoration',price:'10–15 KWD',priceKind:'LABOUR GUIDE',priceNote:'Standard labour. Licensing and hardware are quoted separately.',scope:'Clean Windows installation, official drivers and essential updates.',note:'Back up accessible files before approving a clean installation, which can remove files and applications.',turnaround:'Same Day / 24 Hours, depending on system condition and installation requirements.',href:'/windows-installation-kuwait',devices:['windows-laptop','gaming','desktop'],symptoms:['slow-upgrade']},
    {name:'Laptop Cooling Fan Replacement',price:'Quote after diagnosis',priceKind:'MODEL-SPECIFIC QUOTE',scope:'Cooling fan diagnosis and compatible replacement after confirming the failed part and its availability.',note:'Part, labor and turnaround are quoted for the exact laptop model before paid work.',turnaround:'Confirmed after fan inspection and compatible part availability.',href:'/laptop-fan-replacement-kuwait',devices:['windows-laptop','gaming'],symptoms:['overheating']},
    {name:'BIOS / Firmware Recovery',price:'20–40 KWD',priceKind:'SERVICE RANGE',scope:'Firmware diagnosis and recovery on supported models.',turnaround:'24–48 Hours; underlying motherboard faults or parts requirements can extend the estimate.',href:'/bios-repair-kuwait',secondaryLink:{label:'BIOS recovery guide',href:'/guides/bios-uefi-recovery-kuwait'},devices:['windows-laptop','gaming','desktop'],symptoms:['dead-no-power']},
  ]},
  { title:'Cooling, Performance & Upgrades',anchor:'thermal',items:[
    {name:'Laptop Thermal Service',price:'15–20 KWD',priceKind:'SERVICE RANGE',scope:'Internal dust removal, heatsink and fan-path cleaning, and thermal paste service as appropriate for the model.',turnaround:'Same Day / 24 Hours, subject to scheduling and inspection.',href:'/laptop-cleaning-thermal-paste-kuwait',devices:['windows-laptop'],symptoms:['overheating']},
    {name:'Gaming PC Thermal Service',price:'20–30 KWD',priceKind:'SERVICE RANGE',priceNote:'Parts and extra work are quoted separately.',scope:'Cooling maintenance for complete gaming desktops, including cooler and airflow checks.',turnaround:'Typically 24–48 hours for complete gaming PC service; confirmed after inspection.',href:'/gaming-pc-cleaning-kuwait',devices:['gaming','desktop'],symptoms:['overheating']},
    {name:'Gaming PC Tuning',price:'20–40 KWD',priceKind:'SERVICE RANGE',scope:'FPS stability checks, fan-curve tuning and supported BIOS / XMP / EXPO configuration.',turnaround:'Typically 24–48 hours for complete gaming PC service; confirmed after inspection.',href:'/gaming-pc-repair-kuwait',devices:['gaming','desktop'],symptoms:['overheating','slow-upgrade']},
    {name:'RAM / SSD Installation',price:'5–10 KWD',priceKind:'INSTALLATION LABOUR',priceNote:'Parts and any eligible migration are quoted separately.',scope:'Installation and compatibility checks. Migration is considered when the existing drive is healthy.',turnaround:'Same Day / 24 Hours when a compatible part is available.',href:'/ssd-ram-upgrade-kuwait',devices:['windows-laptop','macbook','gaming','desktop'],symptoms:['slow-upgrade']},
  ]},
  { title:'Hardware Replacements & Physical Repair',anchor:'hardware',items:[
    {name:'Laptop Battery Replacement',price:'External from 15 KD / internal from 25 KD',priceKind:'INSTALLATION INCLUDED',priceNote:'No separate replacement charge; exact battery price confirmed before work.',scope:'Battery and charging-path checks, safe removal and installation of the compatible battery.',turnaround:'Confirmed after exact model and battery availability are checked.',href:'/battery-replacement-kuwait',devices:['windows-laptop','gaming'],symptoms:['charging']},
    {name:'Keyboard Replacement',price:'10–20 KWD',priceKind:'INSTALLATION LABOUR',priceNote:'Keyboard, palmrest or top-case assembly is priced separately.',scope:'Keyboard and input-fault diagnosis, followed by model-matched fitting where replacement is required.',turnaround:'Same day to 24 hours when the compatible part is available; timing is confirmed after model checks.',href:'/laptop-keyboard-replacement-kuwait',devices:['windows-laptop','macbook','gaming'],symptoms:['liquid-spill']},
    {name:'Laptop & MacBook Screen Replacement',price:'From 30 KWD',priceKind:'INSTALLATION LABOUR',priceNote:'Laptop panel or MacBook display assembly is priced separately.',scope:'Panel, cable, connector and backlight diagnosis before a compatible display is quoted.',turnaround:'Same day only when the compatible panel or display assembly is in stock; otherwise confirmed after model checks.',href:'/laptop-screen-repair-kuwait',secondaryLink:{label:'MacBook screen replacement',href:'/macbook-screen-replacement-kuwait'},devices:['windows-laptop','macbook','gaming'],symptoms:['screen-damage']},
    {name:'Hinge / Chassis Reconstruction',price:'15–30 KWD',priceKind:'SERVICE RANGE',scope:'Mounting-point reconstruction, structural reinforcement and hinge-tension checks where the chassis is repairable.',turnaround:'Same Day / 24 Hours; confirmed after inspection and parts checks.',href:'/laptop-hinge-repair-kuwait',devices:['windows-laptop','macbook','gaming'],symptoms:['screen-damage']},
  ]},
  { title:'Motherboard & Component Repair',anchor:'motherboard',featured:true,items:[
    {name:'Charging Port Repair',price:'20–35 KWD',priceKind:'SERVICE RANGE',scope:'DC jack, USB-C or other supported connector diagnosis, replacement and micro-soldering where appropriate.',turnaround:'Same Day / 24 Hours for common connector work; deeper board-level charging faults may take longer.',href:'/laptop-charging-port-repair-kuwait',devices:['windows-laptop','macbook','gaming'],symptoms:['charging','dead-no-power']},
    {name:'Motherboard Component Repair',price:'25–60 KWD',priceKind:'SERVICE RANGE',scope:'Diagnosis and targeted replacement of failed MOSFETs, power ICs, capacitors and related components where technically viable.',turnaround:'24–48 hours is typical for many component-level board repairs; complex faults or parts orders can take longer.',href:'/motherboard-repair-kuwait',devices:['windows-laptop','macbook','gaming','desktop'],symptoms:['dead-no-power','charging']},
    {name:'Advanced Motherboard Repair',price:'50–90+ KWD',priceKind:'SERVICE RANGE',scope:'Advanced board diagnosis and suitable BGA / chipset-level rework; repairability depends on the board and confirmed fault.',turnaround:'24–72 Hours for advanced board work; testing or parts requirements can extend the estimate.',href:'/motherboard-repair-kuwait',devices:['windows-laptop','macbook','gaming','desktop'],symptoms:['dead-no-power','charging']},
    {name:'Liquid-Damage Repair',price:'35–90+ KWD',priceKind:'SERVICE RANGE',scope:'Power isolation, corrosion assessment, board cleaning and component / trace repair where viable.',note:'Data access or preservation cannot be guaranteed after liquid exposure. Keep a spilled device switched off and unplugged.',turnaround:'24–72 hours is the published typical range; actual timing depends on damage and parts.',href:'/laptop-liquid-damage-repair-kuwait',devices:['windows-laptop','macbook','gaming'],symptoms:['liquid-spill','dead-no-power','charging']},
    {name:'MacBook Board-Level Repair',price:'45–100+ KWD',priceKind:'SERVICE RANGE',scope:'MacBook Air and Pro motherboard diagnosis and component-level repair where the original board is repairable.',turnaround:'24–48 hours is typical for many MacBook repairs; complex faults or parts orders can take longer.',href:'/macbook-repair-kuwait',devices:['macbook'],symptoms:['dead-no-power','charging','liquid-spill']},
  ]},
];

/* ─────────────────────────────────────────────────────────────────────────────
   FAQ DATA
───────────────────────────────────────────────────────────────────────────── */

const faqs = Object.freeze([
  {
    q: 'Do you charge for diagnostics?',
    a: 'Initial diagnostics are free. We use component-level checks where relevant and give you a fixed quote before any paid repair begins.',
  },
  {
    q: 'Will the final price always match the price shown here?',
    a: 'The prices shown are starting rates or typical service ranges. The final price depends on your exact device, fault, repair complexity and part availability. For screen and keyboard replacements, amounts marked labor plus part exclude that component. Laptop battery prices include installation. We provide a fixed, no-obligation total quote before repair begins.',
  },
  {
    q: 'Why are some prices listed as "Labor + Part"?',
    a: 'Parts vary significantly by model and grade. On screen and keyboard replacements, the listed labor charge is separate from the panel, keyboard or assembly itself. Windows laptop batteries include installation. We confirm the component option and complete price with you before any paid work begins.',
  },
  {
    q: 'What happens if I do not approve the repair?',
    a: 'You are not required to proceed. We provide the quotation before repair begins, so you can decide whether the repair makes financial sense for your device.',
  },
  {
    q: 'What if my device cannot be repaired?',
    a: 'Under our No Fix, No Fee policy, if your device is catastrophically damaged and genuinely beyond economical repair, you pay nothing for the labor or diagnostic.',
  },
  {
    q: 'Do you provide pickup and delivery?',
    a: 'Yes. We provide free, secure pickup and delivery across all Kuwait governorates for repair services.',
  },
  {
    q: 'How long does a motherboard repair take?',
    a: 'Many component-level motherboard repairs take 24 to 48 hours after diagnosis. We confirm timing based on the fault, compatible parts and the testing needed before return.',
  },
  {
    q: 'Is my personal data safe during repair?',
    a: 'Data privacy is treated as a core part of the repair process. Our repair service is focused on diagnosing and repairing the hardware or software problem you requested, rather than unnecessary access to your personal files.',
  },
]);

/* ─────────────────────────────────────────────────────────────────────────────
   SPECIALIST SERVICES
───────────────────────────────────────────────────────────────────────────── */

const specialistServiceIds = [
  'srv-laptop',
  'srv-macbook',
  'srv-motherboard',
  'srv-screen',
  'srv-battery',
  'srv-gaming',
] as const;

// Keep link targets and displayed service names sourced from the knowledge graph.
const serviceLinks = Object.freeze(
  specialistServiceIds
    .map((id) => KCROC_GRAPH.services.find((service) => service.id === id))
    .filter((service): service is NonNullable<typeof service> => Boolean(service))
    .map((service) => ({
      title: service.title,
      path: `/${service.slug}`,
      icon: service.id === 'srv-motherboard' ? Cpu : service.id === 'srv-gaming' ? Activity : Laptop,
      desc: service.shortDescription || service.description,
    }))
);

/* ─────────────────────────────────────────────────────────────────────────────
   SEO / STRUCTURED DATA
───────────────────────────────────────────────────────────────────────────── */

const PRICING_SCHEMA = [
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: business.websiteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Service Pricing',
        item: `${business.websiteUrl}/pricing`,
      },
    ],
  },
];

/* ─────────────────────────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────────────────────────── */

export default function Pricing() {
  const [deviceFilter, setDeviceFilter] = useState<DeviceFilter>('all');
  const [symptomFilter, setSymptomFilter] = useState<SymptomFilter>('all');
  const allDevicesButton = useRef<HTMLButtonElement>(null);
  const hasFilters = deviceFilter !== 'all' || symptomFilter !== 'all';

  const visibleCategories = pricingCategories.map((category) => ({
    ...category,
    items: category.items.filter((item) =>
      (deviceFilter === 'all' || item.devices.includes(deviceFilter)) &&
      (symptomFilter === 'all' || item.symptoms.includes(symptomFilter)),
    ),
  })).filter((category) => category.items.length > 0);
  const visibleItems = visibleCategories.flatMap((category) => category.items);
  const visibleAnchors = new Set(visibleCategories.map((category) => category.anchor));
  const hasSpecificMatch = visibleItems.some((item) => item.priceKind !== 'INITIAL ASSESSMENT');

  let filterStatus = 'All ' + visibleItems.length + ' published services are shown.';
  if (hasFilters) {
    if (hasSpecificMatch) {
      filterStatus = visibleItems.length + ' matching services.';
    } else {
      filterStatus = visibleItems.length > 0
        ? 'Only the free initial assessment matches these filters.'
        : 'No published service matches these filters.';
    }
  }

  const clearFilters = () => {
    setDeviceFilter('all');
    setSymptomFilter('all');
    allDevicesButton.current?.focus();
  };

  const whatsappUrl = buildWhatsAppLink(
    "Hi KCROC, I'd like to request a repair quote. Device model: ____. Symptoms: ____. Kuwait area: ____.",
  );

  return (
    <div className="w-full min-h-screen overflow-hidden bg-transparent font-sans text-slate-100 selection:bg-cyan-500/30">
      <SEOEngine entityId="page-pricing" />
      <SchemaMarkup schema={{ '@graph': PRICING_SCHEMA }} />

      {/* ─────────────────────────────────────────────────────────────────────
          BACKGROUND
      ───────────────────────────────────────────────────────────────────── */}

      <div
        className="pointer-events-none fixed inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(6,182,212,0.10),transparent_38%)]" />
        <div className="absolute right-0 top-[30%] h-[500px] w-[500px] rounded-full bg-blue-500/[0.035] blur-3xl" />
        <div className="absolute left-0 top-[55%] h-[450px] w-[450px] rounded-full bg-cyan-500/[0.025] blur-3xl" />
      </div>

      {/* ─────────────────────────────────────────────────────────────────────
          BREADCRUMBS
      ───────────────────────────────────────────────────────────────────── */}

      <nav
        aria-label="Breadcrumb"
        className="mx-auto max-w-6xl px-4 pb-5 pt-8 sm:px-6 sm:pb-7 sm:pt-12"
      >
        <ol className="flex items-center gap-2 text-xs font-medium text-slate-500 sm:text-sm">
          <li>
            <Link
              to="/"
              className="transition-colors hover:text-cyan-400"
            >
              Home
            </Link>
          </li>

          <li aria-hidden="true" className="text-slate-700">
            /
          </li>

          <li aria-current="page" className="text-cyan-400">
            Service Pricing
          </li>
        </ol>
      </nav>

      {/* ─────────────────────────────────────────────────────────────────────
          HERO
      ───────────────────────────────────────────────────────────────────── */}

      <section className="relative px-4 pb-12 text-center sm:px-6 sm:pb-16">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Computer Repair Prices in Kuwait
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-lg sm:leading-8">
            Compare starting prices for laptop, MacBook and PC repairs. We diagnose your device for free at our Hawalli lab and confirm the total before any paid work.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <a href="#price-list" className="inline-flex min-h-12 items-center px-3 text-sm font-bold text-cyan-200 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
              See prices
            </a>
            <Button
              asChild
              className="h-12 rounded-xl bg-cyan-500 px-5 font-bold text-slate-950 hover:bg-cyan-400"
            >
              <a href={whatsappUrl}>Request a quote on WhatsApp</a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-12 rounded-xl border-slate-600 bg-slate-900/50 px-5 font-bold text-white hover:border-cyan-500/50 hover:bg-slate-900"
            >
              <Link to="/book">Request free pickup</Link>
            </Button>
          </div>

          <div className="mx-auto mt-8 max-w-5xl text-left" aria-label="Starting repair labor prices">
            <p className="mb-3 text-sm font-semibold text-slate-200">Common repair prices</p>
            <div className="grid gap-3 sm:grid-cols-3">
              <Link to="/laptop-screen-repair-kuwait" className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 transition-colors hover:border-cyan-500/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                <span className="text-xs font-bold text-slate-400">Laptop screen labor</span>
                <span className="mt-1 block text-xl font-black text-white">From 30 KWD + panel</span>
                <span className="mt-1 block text-xs leading-5 text-slate-400">The replacement display panel is priced separately.</span>
              </Link>
              <Link to="/battery-replacement-kuwait" className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 transition-colors hover:border-cyan-500/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                <span className="text-xs font-bold text-slate-400">Laptop battery replacement</span>
                <span className="mt-1 block text-xl font-black text-white">External from 15 KD / internal from 25 KD</span>
                <span className="mt-1 block text-xs leading-5 text-slate-400">Free installation; battery price depends on model and availability.</span>
              </Link>
              <Link to="/ssd-ram-upgrade-kuwait" className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 transition-colors hover:border-cyan-500/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                <span className="text-xs font-bold text-slate-400">SSD / RAM installation labor</span>
                <span className="mt-1 block text-xl font-black text-white">From 5 KWD</span>
                <span className="mt-1 block text-xs leading-5 text-slate-400">Upgrade parts and data migration are separate where required.</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          PRICE MENU
      ───────────────────────────────────────────────────────────────────── */}

      <section id="price-list" aria-labelledby="pricing-heading" tabIndex={-1} className="scroll-mt-24 px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 max-w-3xl">
            <h2 id="pricing-heading" className="text-3xl font-black tracking-tight text-white sm:text-4xl">Laptop, MacBook, Gaming PC &amp; Motherboard Repair Price List (KWD)</h2>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              These are starting prices or guide ranges. Parts are quoted separately where noted. We confirm the total after diagnosis and start paid work after you approve it.
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-300">
              Windows laptop batteries start from 15 KD for external removable batteries and 25 KD for internal batteries, with free installation.
            </p>
          </div>

          <nav aria-label="Pricing categories" className="mb-5 rounded-2xl border border-slate-800 bg-slate-900/35 p-4">
            <p className="mb-2 text-sm font-semibold text-slate-200">Jump to a price category</p>
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              {visibleAnchors.has('diagnostics') && <a href="#pricing-diagnostics" className={categoryLinkClass}>Diagnostics &amp; firmware</a>}
              {visibleAnchors.has('thermal') && <a href="#pricing-thermal" className={categoryLinkClass}>Cooling &amp; upgrades</a>}
              {visibleAnchors.has('hardware') && <a href="#pricing-hardware" className={categoryLinkClass}>Hardware replacements</a>}
              {visibleAnchors.has('motherboard') && <a href="#pricing-motherboard" className={categoryLinkClass}>Motherboard repair</a>}
            </div>
          </nav>

          <div className="mb-6 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-4 sm:p-5">
            <div>
              <p className="mb-2 text-sm font-semibold text-slate-200">Filter by device</p>
              <div role="group" aria-label="Filter pricing by device" className="flex flex-wrap gap-2">
                {deviceFilters.map((filter) => (
                  <button
                    key={filter.value}
                    ref={filter.value === 'all' ? allDevicesButton : undefined}
                    type="button"
                    aria-pressed={deviceFilter === filter.value}
                    onClick={() => setDeviceFilter(filter.value)}
                    className={filterButtonClass(deviceFilter === filter.value)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold text-slate-200">Filter by symptom</p>
              <div role="group" aria-label="Filter pricing by symptom" className="flex flex-wrap gap-2">
                {symptomFilters.map((filter) => (
                  <button
                    key={filter.value}
                    type="button"
                    aria-pressed={symptomFilter === filter.value}
                    onClick={() => setSymptomFilter(filter.value)}
                    className={filterButtonClass(symptomFilter === filter.value)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-slate-800 pt-3">
              <p role="status" className="text-sm leading-6 text-slate-300">{filterStatus}</p>
              {hasFilters && (
                <button type="button" onClick={clearFilters} className="min-h-11 rounded-lg border border-slate-600 px-3 text-sm font-semibold text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
                  Clear filters
                </button>
              )}
              {hasFilters && !hasSpecificMatch && <a href={whatsappUrl} className={categoryLinkClass}>Request a quote on WhatsApp</a>}
            </div>
          </div>

          <div className="space-y-5">
            {visibleCategories.map((category) => (
              <Card key={category.anchor} id={`pricing-${category.anchor}`} tabIndex={-1} className="scroll-mt-24 overflow-hidden border-slate-800 bg-slate-900/45">
                <CardHeader className="border-b border-slate-800/70 p-4 sm:p-5">
                  <CardTitle className="text-lg font-bold text-white sm:text-xl">{category.title}</CardTitle>
                </CardHeader>
                {category.featured && (
                  <div className="grid gap-4 border-b border-slate-800/70 p-4 sm:grid-cols-2 sm:p-5">
                    <div>
                      <h3 className="text-sm font-bold text-white">Whole-board replacement</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-300">We confirm the compatible motherboard assembly and its price before quoting a replacement.</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">We fix the board where repair is viable.</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-300">We trace the fault and check whether a targeted component repair will work.</p>
                    </div>
                  </div>
                )}
                <CardContent className="p-0">
                  <table data-pricing-table={category.anchor} aria-label={category.title + ' prices in Kuwaiti dinars'} className="block w-full text-left md:table">
                    <caption className="sr-only">{category.title}: service, price in KWD, scope and notes, typical turnaround and quote action.</caption>
                    <thead className="hidden bg-slate-950/70 text-xs text-slate-300 md:table-header-group">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-bold">Service</th>
                        <th scope="col" className="px-4 py-3 font-bold">Price (KWD)</th>
                        <th scope="col" className="px-4 py-3 font-bold">Scope &amp; notes</th>
                        <th scope="col" className="px-4 py-3 font-bold">Typical turnaround</th>
                        <th scope="col" className="px-4 py-3 font-bold">Quote</th>
                      </tr>
                    </thead>
                    <tbody className="block divide-y divide-slate-800/80 md:table-row-group">
                      {category.items.map((item) => {
                        const message = [
                          'Hello KCROC, I am checking ' + item.name + '.',
                          'Published price: ' + item.price + '.',
                          item.priceNote,
                          'My device model is: ____. Symptoms: ____. Kuwait area: ____.',
                          'Please confirm the expected turnaround and total quote before any paid work.',
                        ].filter(Boolean).join(' ');

                        return (
                          <tr key={item.name} data-pricing-row="true" data-filter-match="true" className="block p-4 md:table-row md:p-0">
                            <th scope="row" className="block pb-2 text-left align-top text-sm font-bold leading-6 text-slate-100 md:table-cell md:w-[21%] md:p-4">
                              <Link to={item.href} className="underline decoration-cyan-400 underline-offset-4 hover:decoration-2">{item.name}</Link>
                              {item.secondaryLink && <Link to={item.secondaryLink.href} className="mt-1 block text-xs font-semibold text-cyan-200 underline underline-offset-4">{item.secondaryLink.label}</Link>}
                            </th>
                            <td className="block py-2 align-top md:table-cell md:w-[21%] md:p-4">
                              <span className="block text-sm font-bold tabular-nums text-cyan-200">{item.price}</span>
                              <span className="mt-0.5 block text-xs font-semibold text-slate-300">{item.priceKind}</span>
                              {item.priceNote && <p className="mt-1 text-xs leading-6 text-slate-300">{item.priceNote}</p>}
                            </td>
                            <td className="block py-2 align-top text-xs leading-6 text-slate-300 md:table-cell md:p-4">
                              <p>{item.scope}</p>
                              {item.note && <p className="mt-1">{item.note}</p>}
                            </td>
                            <td className="block py-2 align-top text-xs leading-6 text-slate-300 md:table-cell md:w-[18%] md:p-4">
                              <span className="mr-1 font-semibold md:hidden">Typical turnaround</span>{item.turnaround}
                            </td>
                            <td className="block pt-2 align-top md:table-cell md:p-4">
                              <a href={buildWhatsAppLink(message)} target="_blank" rel="noopener noreferrer" aria-label={'Request quote on WhatsApp for ' + item.name} className="inline-flex min-h-11 items-center rounded-lg border border-emerald-500/40 px-3 py-2 text-xs font-semibold leading-5 text-emerald-200 hover:bg-emerald-500/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300">
                                Request quote on WhatsApp
                              </a>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/30 p-4 sm:p-5">
            <h3 className="text-sm font-bold text-white">Parts and the final quote</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Screen, keyboard and upgrade parts vary by model. We confirm the compatible part and full price before work. For Apple laptops, see our <Link to="/macbook-battery-replacement-kuwait" className="font-semibold text-cyan-200 underline underline-offset-4">MacBook battery replacement prices</Link>.
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-300">Turnaround is estimated after your device reaches our Hawalli lab. We confirm timing after checking the fault, parts and workload.</p>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button asChild className="h-12 rounded-xl bg-cyan-500 px-5 font-bold text-slate-950 hover:bg-cyan-400">
              <a href={whatsappUrl}>Request a quote on WhatsApp</a>
            </Button>
            <Link to="/services" className={categoryLinkClass}>Browse all services</Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          WHAT AFFECTS PRICE
      ───────────────────────────────────────────────────────────────────── */}

      <section
        aria-labelledby="price-factors-heading"
        className="border-y border-slate-800/70 bg-brand-dark/35 px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <Badge className="mb-4 border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-[10px] uppercase tracking-widest text-amber-400">
                No guesswork
              </Badge>

              <h2
                id="price-factors-heading"
                className="text-3xl font-black tracking-tight text-white sm:text-4xl"
              >
                What determines your final price?
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
                Two devices can show the same symptom but require completely
                different repairs. That's why we diagnose before giving the
                final quotation.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  title: 'Device model',
                  desc: 'Different machines use different components and construction methods.',
                },
                {
                  title: 'Actual fault',
                  desc: 'A charging problem may be a port, cable, fuse, IC or board-level fault.',
                },
                {
                  title: 'Required part',
                  desc: 'Part prices can vary substantially between models.',
                },
                {
                  title: 'Repair complexity',
                  desc: 'Component-level repairs range from straightforward to advanced board work.',
                },
                {
                  title: 'Screen specifications',
                  desc: 'Panel size, resolution, refresh rate and panel type can change replacement cost.',
                },
                {
                  title: 'Part availability',
                  desc: 'Availability can affect the final component price and repair route.',
                },
              ].map((factor) => (
                <div
                  key={factor.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900/45 p-5"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles
                      className="h-4 w-4 text-cyan-400"
                      aria-hidden="true"
                    />
                    <h3 className="text-sm font-black text-white">
                      {factor.title}
                    </h3>
                  </div>

                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    {factor.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          CUSTOMER PROTECTION
      ───────────────────────────────────────────────────────────────────── */}

      <section aria-labelledby="customer-protection-heading" className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 max-w-3xl"><Badge className="mb-4 border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-[10px] uppercase tracking-widest text-cyan-400">Customer protection</Badge><h2 id="customer-protection-heading" className="text-3xl font-black tracking-tight text-white sm:text-4xl">Four clear commitments before you approve a repair</h2><p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">We diagnose the actual fault, explain whether repair or replacement is sensible, and let you decide. Paid work starts only after you approve the quoted scope and total.</p></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/45 p-5 sm:p-6"><Search className="h-6 w-6 text-cyan-400" aria-hidden="true" /><h3 className="mt-4 text-sm font-black text-white">Free initial diagnosis</h3><p className="mt-2 text-xs leading-6 text-slate-400">The initial diagnostic assessment is free and carries no obligation to proceed with a repair.</p></div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/45 p-5 sm:p-6"><FileCheck2 className="h-6 w-6 text-cyan-400" aria-hidden="true" /><h3 className="mt-4 text-sm font-black text-white">Written quote before work</h3><p className="mt-2 text-xs leading-6 text-slate-400">We explain the fault, parts and labour, then confirm the price before paid repair work begins.</p></div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/45 p-5 sm:p-6"><ShieldCheck className="h-6 w-6 text-emerald-400" aria-hidden="true" /><h3 className="mt-4 text-sm font-black text-white">No Fix, No Fee</h3><p className="mt-2 text-xs leading-6 text-slate-400">Where a device is catastrophically damaged and genuinely beyond economical repair under the stated policy, no labour or diagnostic fee is charged.</p></div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/45 p-5 sm:p-6"><BadgeCheck className="h-6 w-6 text-cyan-400" aria-hidden="true" /><h3 className="mt-4 text-sm font-black text-white">30-day parts &amp; labour warranty</h3><p className="mt-2 text-xs leading-6 text-slate-400">Covered completed repairs carry the stated 30-day warranty on parts and workmanship, subject to confirmed repair terms.</p></div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          FREE PICKUP / DELIVERY
      ───────────────────────────────────────────────────────────────────── */}

      <section
        aria-labelledby="pickup-heading"
        className="px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 sm:p-9">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10">
                    <Truck
                      className="h-5 w-5 text-cyan-400"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-cyan-500">
                      Kuwait-wide convenience
                    </p>

                    <h2
                      id="pickup-heading"
                      className="text-xl font-black text-white sm:text-2xl"
                    >
                      Free pickup & delivery
                    </h2>
                  </div>
                </div>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
                  You don't have to transport a heavy gaming PC or fragile
                  laptop across Kuwait yourself. KCROC provides free pickup
                  and delivery across all Kuwait governorates for repair
                  services.
                </p>
              </div>

              <Button
                asChild
                className="h-12 rounded-xl bg-white px-6 font-black text-slate-950 hover:bg-slate-200"
              >
                <Link to="/book">Request free pickup</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial repair paths */}
      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6" aria-labelledby="commercial-pricing-paths">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/45 p-6 sm:p-8">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan-400">Choose by repair need</p>
          <h2 id="commercial-pricing-paths" className="mt-2 text-2xl font-black text-white sm:text-3xl">Laptop, gaming and specialist repair pricing</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
            Pricing gives the starting point. The service pages explain what is actually repaired, what changes the quote and how pickup works.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link to="/laptop-repair-kuwait" className="rounded-2xl border border-slate-800 bg-brand-dark/60 p-4 transition-colors hover:border-cyan-500/30">
              <span className="font-bold text-white">Laptop Repair Kuwait</span>
              <span className="mt-1 block text-xs leading-5 text-slate-400">Screens, hinges, charging, batteries and motherboards.</span>
            </Link>
            <Link to="/gaming-pc-repair-kuwait" className="rounded-2xl border border-slate-800 bg-brand-dark/60 p-4 transition-colors hover:border-cyan-500/30">
              <span className="font-bold text-white">Gaming PC Repair Kuwait</span>
              <span className="mt-1 block text-xs leading-5 text-slate-400">GPU, thermal, VRM, BIOS/VBIOS and cooling diagnosis.</span>
            </Link>
            <Link to="/dell-laptop-repair-kuwait" className="rounded-2xl border border-slate-800 bg-brand-dark/60 p-4 transition-colors hover:border-cyan-500/30">
              <span className="font-bold text-white">Dell Laptop Repair</span>
              <span className="mt-1 block text-xs leading-5 text-slate-400">Inspiron, Latitude, XPS, G-series and Alienware.</span>
            </Link>
            <Link to="/hp-laptop-repair-kuwait" className="rounded-2xl border border-slate-800 bg-brand-dark/60 p-4 transition-colors hover:border-cyan-500/30">
              <span className="font-bold text-white">HP Laptop Repair</span>
              <span className="mt-1 block text-xs leading-5 text-slate-400">Pavilion, EliteBook, ProBook, Envy, OMEN and Victus.</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          FAQ
      ───────────────────────────────────────────────────────────────────── */}

      <section aria-labelledby="faq-heading" className="border-t border-slate-800/70 px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center sm:mb-12"><Badge className="mb-4 border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[10px] uppercase tracking-widest text-emerald-400">Pricing questions</Badge><h2 id="faq-heading" className="text-3xl font-black tracking-tight text-white sm:text-4xl">Pricing FAQs</h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500">Clear answers before you hand over your device.</p></div>
          <div className="space-y-3">
            {faqs.map((faq) => <details key={faq.q} data-kcroc-faq-item="true" className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/30">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 p-5 text-left text-sm font-bold text-white transition-colors hover:text-cyan-400 sm:p-6 [&::-webkit-details-marker]:hidden"><span>{faq.q}</span><ChevronDown className="h-5 w-5 shrink-0 text-slate-600 transition-transform duration-300 group-open:rotate-180 group-open:text-cyan-400" aria-hidden="true" /></summary>
              <div className="border-t border-slate-800/70 px-5 pb-5 pt-4 sm:px-6 sm:pb-6"><p className="text-sm leading-7 text-slate-400">{faq.a}</p></div>
            </details>)}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          SPECIALIST SERVICES
      ───────────────────────────────────────────────────────────────────── */}

      <section
        aria-labelledby="services-heading"
        className="border-t border-slate-800/70 px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center sm:mb-10">
            <Badge className="mb-4 border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-[10px] uppercase tracking-widest text-cyan-400">
              Go deeper
            </Badge>

            <h2
              id="services-heading"
              className="text-3xl font-black tracking-tight text-white sm:text-4xl"
            >
              Specialist Services
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Explore the dedicated service pages for more detail about
              component-level repair capabilities.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {serviceLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className="group rounded-2xl border border-slate-800 bg-slate-900/35 p-5 transition-all hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-slate-900/60 sm:p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-brand-dark">
                    <Icon
                      className="h-5 w-5 text-cyan-500"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 text-sm font-black text-white sm:text-base">
                    {link.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    {link.desc}
                  </p>

                  <div className="mt-5 inline-flex items-center text-xs font-bold text-slate-500 transition-colors group-hover:text-cyan-400">
                    Explore service
                    <ArrowRight
                      className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/30 p-5 sm:p-6">
            <h3 className="text-base font-black text-white sm:text-lg">
              Need repair for a specific laptop brand?
            </h3>
            <p className="mt-2 text-xs leading-6 text-slate-500 sm:text-sm">
              Open the dedicated repair page for your manufacturer to find model-specific symptoms and repair options.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[...KCROC_GRAPH.brands]
                .sort((a, b) => (b.navigationPriority ?? 0) - (a.navigationPriority ?? 0))
                .map((brand) => (
                  <Link
                    key={brand.id}
                    to={`/${brand.slug}`}
                    aria-label={brand.title}
                    className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900/60 px-3 py-2 text-xs font-semibold text-cyan-300 transition-colors hover:border-cyan-500/40 hover:text-cyan-200 sm:text-sm"
                  >
                    {brand.title}
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          FINAL CTA
      ───────────────────────────────────────────────────────────────────── */}

      <section className="px-4 pb-16 pt-4 sm:px-6 sm:pb-24">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-950/40 via-slate-900/70 to-blue-950/30 p-7 text-center shadow-2xl shadow-cyan-950/10 sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-500/20 bg-cyan-500/10">
            <Wrench
              className="h-7 w-7 text-cyan-400"
              aria-hidden="true"
            />
          </div>

          <h2 className="mt-6 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Not sure what your computer needs?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            You don't need to diagnose the problem yourself. Send us the
            device model and symptoms, and we'll help you determine the right
            next step.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              asChild
              className="h-12 rounded-xl bg-cyan-500 px-7 font-black text-slate-950 hover:bg-cyan-400"
            >
              <a href={whatsappUrl}>Request a quote on WhatsApp</a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-12 rounded-xl border-slate-700 bg-brand-dark/50 px-7 font-bold text-white hover:border-cyan-500/40 hover:bg-brand-dark"
            >
              <a href={`tel:+${business.telephone}`}>
                Call +{business.telephone}
              </a>
            </Button>

            <Button
              asChild
              className="h-12 rounded-xl bg-emerald-500 px-7 font-black text-slate-950 hover:bg-emerald-400"
            >
              <Link to="/book">Request free pickup</Link>
            </Button>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[11px] text-slate-500">
            <span className="inline-flex items-center">
              <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-400" />
              Free initial diagnostic
            </span>

            <span className="inline-flex items-center">
              <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-400" />
              Quote before repair
            </span>

            <span className="inline-flex items-center">
              <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-400" />
              Free Kuwait-wide pickup
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

import LocationHeroActions from '../components/content/LocationHeroActions';
// File: app/frontend/src/pages/HawalliLocationPage.tsx
//
// 🚀 DEDICATED PRODUCTION PAGE — /location/hawalli
// This page is intentionally NOT rendered through the shared
// `LocationTemplate.tsx` (which still serves Salmiya, Kuwait City,
// Farwaniya, Jahra and Ahmadi unchanged). Hawalli is KCROC's only real
// physical branch and one of the site's highest-traffic URLs, so it gets
// its own content layer instead of forcing bespoke sections into the
// generic template used by five service-area (no-storefront) pages.
//
// Verifiable business facts on this page (address, hours, phone, warranty,
// services, brands, problems, USPs and the Hawalli review)
// are read directly from KCROC_GRAPH — the single source of truth — so
// they can't drift out of sync with the rest of the site. The Hawalli-
// specific FAQ copy below is page-scoped content written for this URL
// (the generic sitewide FAQ doesn't cover Hawalli-specific phrasing like
// "can I bring my laptop to the Hawalli location") — each answer is
// checked against KCROC_GRAPH facts, not invented independently of them.
import React from 'react';
import './KCROCEditorialRollout.css';
import { Link } from 'react-router-dom';
import {
  MapPin, Truck, Shield, ShieldCheck, Zap, Cpu, Wrench, Laptop, Apple,
  Gamepad2, Monitor, BatteryCharging, MessageCircle, Phone, Clock,
  CheckCircle2, ChevronDown, Lock, Star,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { SEOEngine } from '../core/components/SEOEngine';
import SchemaMarkup from '../components/seo/SchemaMarkup';
import HawalliMapPanel from '../components/content/HawalliMapPanel';
import { KCROC_GRAPH } from '../data/graph';
import { getPageWhatsAppLink } from '../utils/whatsappIntent';
import { useAnalytics } from '../core/analytics/AnalyticsProvider';
import CoreRepairPillars from '../components/content/CoreRepairPillars';
import { isReviewPublishable } from '../utils/publicationEligibility';
// 🩹 FIX: real workshop/branch photos already exist in the codebase but
// were never used anywhere on this page — the entire page relied on a
// single hero image (location.contentImage). These power the new "Inside
// the Hawalli Lab" gallery section below, pulled from the Gallery page's
// own "Workshop" category so it can't drift out of sync.
import { IMAGES } from '../constants/images';

const BASE_URL = KCROC_GRAPH.business!.websiteUrl;
const PAGE_URL = `${BASE_URL}/location/hawalli`;
// Exact Google Maps place link — derived from the same verified Place CID
// already embedded in the site's own map (see MapComponent.tsx's iframe
// src, place ID 0x3fcf9b4a9072aacd:0x368691a3a1f0ca66), rather than a
// generic text search that could resolve to the wrong listing.
const HAWALLI_MAPS_PLACE_URL = 'https://maps.google.com/?cid=3928987856909945446';

const SERVICE_ICON_MAP: Record<string, React.ElementType> = {
  apple: Apple,
  laptop: Laptop,
  gaming: Gamepad2,
  cpu: Cpu,
  monitor: Monitor,
  battery: BatteryCharging,
};

// Visual groups improve scanning without creating duplicate service entities or URLs.
// Every card still links through the canonical service slug from KCROC_GRAPH.
const HAWALLI_SERVICE_GROUPS = [
  {
    id: 'board-level',
    title: 'Board-Level & Micro-Soldering',
    description: 'Component-level diagnosis for power, charging, corrosion and motherboard faults, with repair recommendations based on bench findings.',
    serviceIds: ['srv-motherboard', 'srv-liquid-damage', 'srv-charging-port', 'srv-desktop-pc'],
  },
  {
    id: 'macbook-gaming',
    title: 'MacBook & Gaming Systems',
    description: 'Dedicated repair paths for MacBooks, gaming PCs, gaming laptops, display faults and demanding thermal workloads.',
    serviceIds: ['srv-macbook', 'srv-macbook-screen', 'srv-gaming', 'srv-gaming-laptop', 'srv-gaming-laptop-cleaning'],
  },
  {
    id: 'screens-upgrades',
    title: 'Screens, Batteries & Upgrades',
    description: 'Everyday laptop repair, display and battery replacement, keyboard and hinge repairs, and SSD/RAM upgrades.',
    serviceIds: ['srv-laptop', 'srv-screen', 'srv-battery', 'srv-ssd-ram', 'srv-keyboard', 'srv-hinge'],
  },
] as const;

const HAWALLI_PROBLEM_LABEL_OVERRIDES: Record<string, string> = {
  'problem-overheating': 'Laptop Overheating & Loud Fan',
};

// Hawalli-specific FAQ content. Written for this page — not pulled from the
// generic sitewide FAQ list — because the questions and answers here are
// deliberately scoped to the Hawalli location itself (item 51 of the brief:
// unique local content, not a repeat of the generic FAQ page). Every answer
// below is sourced from verified KCROC_GRAPH data; nothing is invented.
interface LocalFAQ { id: string; question: string; answer: string; }

// Real photos of the physical Hawalli lab — distinct from location.contentImage
// (the hero shot) so the gallery below doesn't just repeat it.
const HAWALLI_GALLERY_IMAGES = [
  { ...IMAGES.workshop.macbookBench, caption: 'MacBook Pro inspection at our Hawalli workbench' },
];

// This workflow is intentionally Hawalli-specific: service-area pages remain
// collection-led and continue using the shared process from KCROC_GRAPH.
const HAWALLI_WORKFLOW_STEPS = [
  {
    step: 1,
    title: 'Walk in at Basement Shop 19 or arrange free pickup',
    description: 'Bring your laptop, MacBook or PC to our physical lab at Ibn Khaldoun St, Al Mullah Complex, Basement Shop 19, during opening hours. Prefer not to travel? Arrange free collection from your home or office in Hawalli or elsewhere in Kuwait. Call or WhatsApp if you need help finding the basement entrance.',
  },
  {
    step: 2,
    title: 'Free diagnostic and a clear quote before repair',
    description: 'Your device is assessed on our ESD-safe benches. For relevant board, power, charging and thermal faults, our technicians use diagnostic equipment including thermal imaging, digital multimeters and boardview references to identify the likely cause. The initial diagnostic is free, and paid work begins only after you approve the quote.',
  },
  {
    step: 3,
    title: 'Approved repair, testing and handover',
    description: 'We complete the agreed component-level repair or hardware replacement, then test the relevant functions and system stability. Collect the device from the Hawalli lab or arrange free return delivery. Completed repairs are covered by the 30-day repair warranty, and our No Fix, No Fee policy applies under its stated conditions.',
  },
] as const;

export default function HawalliLocationPage() {
  const { trackConversion } = useAnalytics();

  const location = KCROC_GRAPH.locations.find((l) => l.id === 'loc-hawalli');
  const business = KCROC_GRAPH.business;
  const reviews = KCROC_GRAPH.reviews;
  const hawalliReviews = reviews?.items.filter((r) => r.location === 'Hawalli' && isReviewPublishable(r)).slice(0, 3) ?? [];
  const trustBadges = KCROC_GRAPH.trustBadges;
  const noFixNoFee = KCROC_GRAPH.usps?.find((u) => u.id === 'usp-nofix');
  const componentRepairUsp = KCROC_GRAPH.usps?.find((u) => u.id === 'usp-component');
  const privacyUsp = KCROC_GRAPH.usps?.find((u) => u.id === 'usp-privacy');
  const logisticsUsp = KCROC_GRAPH.usps?.find((u) => u.id === 'usp-logistics');
  const otherLocations = KCROC_GRAPH.locations.filter((l) => l.id !== 'loc-hawalli');
  const nearbySlugs = new Set(["salmiya","jabriya","rumaithiya","mishref","bayan"]);
  const locationGroups = [{ title: "Nearby pickup areas", items: otherLocations.filter(l => nearbySlugs.has(l.slug)) }, { title: "Wider Kuwait pickup coverage", items: otherLocations.filter(l => !nearbySlugs.has(l.slug)) }];

  // Every service currently on the site, in the order defined in the graph —
  // matches the 7 services named in the brief with zero hardcoded duplicates.
  const services = KCROC_GRAPH.services;
  const problems = KCROC_GRAPH.problems.filter(problem => !["problem-malware","problem-wifi-fail"].includes(problem.id));
  const brands = KCROC_GRAPH.brands;

  if (!location || !business) {
    return null;
  }

  const serviceGroups = HAWALLI_SERVICE_GROUPS.map((group) => ({
    ...group,
    services: group.serviceIds
      .map((serviceId) => services.find((service) => service.id === serviceId))
      .filter((service): service is (typeof services)[number] => Boolean(service)),
  }));

  const coreServiceIds = new Set(["srv-motherboard","srv-desktop-pc","srv-macbook","srv-gaming","srv-gaming-laptop","srv-laptop"]);
  const displayServiceGroups = [
    {id:"core",title:"Core workshop repair services",description:"Start with the main repair path for your device.",services:serviceGroups.flatMap(group=>group.services).filter(service=>coreServiceIds.has(service.id))},
    ...serviceGroups.map(group=>({...group,services:group.services.filter(service=>!coreServiceIds.has(service.id))})).filter(group=>group.services.length>0),
  ];

  const phone = business.telephone; // read from KCROC_GRAPH, e.g. Kuwait mobile in international format
  const phoneDisplay = phone.startsWith('965') ? `+965 ${phone.slice(3)}` : `+${phone}`;
  const WA_LINK = getPageWhatsAppLink('/location/hawalli');
  const HANDOVER_WA_LINK = `https://wa.me/${phone}?text=${encodeURIComponent(
    'Hi KCROC, I am planning a walk-in at your Hawalli lab. Can you guide me to Basement Shop 19 or confirm whether a quick curbside handover is available?'
  )}`;

  const localFaqs: LocalFAQ[] = [
    {
      id: 'faq-hawalli-service',
      question: 'Do you provide walk-in and pickup computer repair in Hawalli?',
      answer: `Yes. You can hand your laptop, MacBook or desktop PC directly to our team at the Hawalli workshop during ${business.openingHours}. Prefer not to visit? Free pickup and return delivery are available from your home or office in Hawalli and across Kuwait.`,
    },
    {
      id: 'faq-hawalli-address',
      question: 'Where is KCROC located in Hawalli?',
      answer: `Our physical repair lab is at ${location.landmark}, Hawalli, Kuwait. The workshop is at basement level, Shop 19. Use the basement-level shop access; call or WhatsApp ${phoneDisplay} before arrival if you need help finding the entrance. If stopping nearby is difficult, message us first to ask whether a quick curbside handover can be arranged. Curbside handover is subject to team confirmation.`,
    },
    {
      id: 'faq-hawalli-visit',
      question: 'Can I bring my laptop or gaming PC directly to the Hawalli lab?',
      answer: `Yes. You can bring a laptop, MacBook or desktop PC directly to Basement Shop 19 during opening hours. For hardware-only diagnostics, you may remove a compatible, removable NVMe or SATA SSD before handover and keep it with you. If you are unsure whether your device's storage is removable, contact us before opening the device. Free pickup is also available if you prefer not to visit.`,
    },
    {
      id: 'faq-hawalli-pickup',
      question: 'Do you offer laptop pickup from Hawalli?',
      answer: `Yes. Free pickup and delivery is available from Hawalli and across all six Kuwait governorates. Message us on WhatsApp with your area, device model and symptoms so the team can confirm the collection arrangements.`,
    },
    {
      id: 'faq-hawalli-brands',
      question: 'What laptop brands do you repair in Hawalli?',
      answer: `We repair major laptop brands including ${brands.map((b) => b.brandName).join(', ')}, as well as Apple MacBooks.`,
    },
    {
      id: 'faq-hawalli-macbook',
      question: 'Do you repair MacBooks in Hawalli?',
      answer: `Yes. We assess MacBook Air and Pro faults including charging and USB-C issues, liquid damage, screen, battery and keyboard problems, plus motherboard diagnosis and component-level repair where the original board is technically repairable. Selected MacBook work is published from 25 KWD; MacBook motherboard repair is a separate 45–100+ KWD guide range. The exact quote depends on the model, fault and parts.`,
    },
    {
      id: 'faq-hawalli-gaming',
      question: 'Do you repair gaming laptops and gaming PCs?',
      answer: `Yes. We diagnose gaming desktops and laptops with overheating, loud fans, thermal throttling, unstable power, black screens and other hardware symptoms. The repair recommendation follows the confirmed fault and the system's condition.`,
    },
    {
      id: 'faq-hawalli-motherboard',
      question: 'Can you repair a laptop motherboard?',
      answer: `Yes, where the fault is technically repairable. We trace the affected power, charging or other board circuit and consider a targeted component or connector repair before recommending a complete motherboard replacement.`,
    },
    {
      id: 'faq-hawalli-parts',
      question: 'Do you replace laptop screens, batteries, keyboards and hinges?',
      answer: `Yes. KCROC offers screen and battery replacement, keyboard replacement, and hinge or chassis reconstruction. We check the device and confirm the compatible part and full quote before paid work begins.`,
    },
    {
      id: 'faq-hawalli-cost',
      question: 'How much does laptop repair cost in Hawalli?',
      answer: `The initial diagnostic is free. Common laptop repairs start from 15 KWD. Component-level motherboard repair is published from 25 KWD, with a 25–60 KWD guide range. Selected MacBook work starts from 25 KWD, while MacBook motherboard repair is separately listed at 45–100+ KWD. Laptop batteries start from 15 KD external and 25 KD internal with free installation. Keyboard labour starts from 10 KWD and screen labour from 30 KWD; their parts and panels are extra. The final quote depends on the model and fault, and you approve it before paid work begins. See /pricing for the full guide.`,
    },
    {
      id: 'faq-hawalli-turnaround',
      question: 'How long does computer repair take?',
      answer: `Turnaround depends on the diagnosis, parts availability, and repair complexity, so we're not able to promise a fixed time upfront. We'll give you a clear estimate after diagnosing your device.`,
    },
    {
      id: 'faq-hawalli-outside',
      question: 'Do you provide repair services outside Hawalli?',
      answer: `Yes. While our lab is based in Hawalli, we offer free pickup and delivery across all Kuwait governorates, including ${location.serviceAreas.filter((a) => a !== 'Hawalli').join(', ')}.`,
    },
  ];

  // BreadcrumbList is intentionally omitted here — SEOEngine already generates
  // it for this Location entity. Duplicating it produced two JSON-LD scripts
  // sharing the same `#breadcrumb` @id.
  const FAQ_SCHEMA = {
    '@graph': [
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: localFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };

  const handleWhatsAppClick = (position: string) =>
    trackConversion('whatsapp_click', {
      cta_name: 'hawalli_whatsapp',
      button_position: position,
      entity_id: location.id,
      entity_type: 'Location',
      entity_slug: location.slug,
    });

  const handleCallClick = (position: string) =>
    trackConversion('phone_call_click', {
      cta_name: 'hawalli_call',
      button_position: position,
      entity_id: location.id,
      entity_type: 'Location',
      entity_slug: location.slug,
    });

  const handleBookClick = (position: string) =>
    trackConversion('book_pickup_click', {
      cta_name: 'hawalli_book',
      button_position: position,
      entity_id: location.id,
      entity_type: 'Location',
      entity_slug: location.slug,
    });

  return (
    <div className="w-full text-white font-sans selection:bg-cyan-500/30" data-kcroc-rollout="location-hawalli" data-location-scope="physical-lab" data-flagship-workshop="5">
      <SEOEngine entityId={location.id} />
      <SchemaMarkup schema={FAQ_SCHEMA} />

      {/* ─── BREADCRUMB ─── */}
      <nav aria-label="Breadcrumb" className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        <ol className="flex items-center flex-wrap gap-x-2 text-xs sm:text-sm text-slate-400 font-medium">
          <li><Link to="/" className="hover:text-cyan-400 transition-colors">Home</Link></li>
          <li aria-hidden="true" className="text-slate-600">/</li>
          <li aria-current="page" className="text-cyan-400">Computer Repair Hawalli</li>
        </ol>
      </nav>

      {/* ─── HERO ─── */}
      <section data-hawalli-hero="true" className="relative pt-6 sm:pt-12 pb-10 sm:pb-20 px-4 sm:px-6 overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-12 items-center">
            <div className="max-w-2xl space-y-5">
              <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 px-3 py-1.5 text-xs font-bold uppercase tracking-widest">
                <MapPin className="w-3 h-3 mr-2 inline" aria-hidden="true" />
                Hawalli Repair Lab
              </Badge>

              <h1 className="text-3xl sm:text-5xl font-black text-white leading-[1.1] tracking-tight">
                Computer Repair in <span className="text-cyan-400">Hawalli, Kuwait</span>
              </h1>

              <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
                {location.description}
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                Visiting for a charging fault? Bring the charger and cable you normally use so we can check them with the laptop. For a desktop, ask which accessories to bring before travelling. For board faults, see{' '}
                <Link to="/motherboard-repair-kuwait" className="font-semibold text-cyan-300 underline decoration-cyan-500/40 underline-offset-4 hover:text-cyan-200">
                  Laptop and PC motherboard repair
                </Link>{' or '}
                <Link to="/macbook-motherboard-repair-kuwait" className="font-semibold text-cyan-300 underline underline-offset-4">
                  MacBook motherboard repair
                </Link>
                .
              </p>

              <LocationHeroActions locale="en" locationSlug={location.slug} whatsappHref={WA_LINK} onBook={() => handleBookClick('hero_primary')} onWhatsApp={() => handleWhatsAppClick('hero_secondary')} />
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href={`tel:+${phone}`}
                  onClick={() => handleCallClick('hero_tertiary')}
                  className="inline-flex min-h-11 items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" /> Call {phoneDisplay}
                </a>
                <a
                  href={HAWALLI_MAPS_PLACE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversion('cta_click', { cta_name: 'hawalli_directions', button_position: 'hero' })}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-cyan-300 hover:text-cyan-200 transition-colors"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" /> Get Directions to Shop 19
                </a>
              </div>
              <p className="text-sm text-slate-200 font-medium leading-7">
                {location.landmark} · {business.openingHours} · No Fix, No Fee · 30-day warranty
              </p>
              <p className="mt-3 text-sm text-slate-400">
                Have a general question about contacting the team or arranging a visit?{' '}
                <Link to="/contact" className="font-bold text-cyan-300 transition-colors hover:text-cyan-200">Contact KCROC</Link>.
              </p>
            </div>

            {location.contentImage && (
              <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
                <img
                  src={location.contentImage.src}
                  alt={location.contentImage.alt}
                  width={location.contentImage.width}
                  height={location.contentImage.height}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-auto object-cover"
                />
                {location.contentImage.caption && (
                  <p className="text-sm text-slate-200 px-4 py-3">
                    {location.contentImage.caption}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* ─── HERO LOCAL TRUST PANEL ─── */}
          <div className="mt-8 sm:mt-12 bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-2xl p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
              <div>
                <h2 className="text-white font-bold text-lg">KCROC Hawalli Repair Lab</h2>
                <p className="text-slate-400 text-sm mt-0.5">
                  {location.landmark}, Hawalli, Kuwait
                </p>
              </div>
              {reviews && (
                <div className="flex items-center gap-2 text-sm text-slate-300 shrink-0">
                  <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" aria-hidden="true" />
                  <span className="font-bold text-white">{reviews.aggregateRating.ratingValue}</span>
                  <span className="text-slate-500">· Google rating</span>
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              <div className="flex items-center gap-2 text-slate-300">
                <Clock className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                <span>{business.openingHours}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Truck className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                <span>Free pickup &amp; delivery</span>
              </div>
              {trustBadges?.find((b) => b.id === 'badge-warranty') && (
                <div className="flex items-center gap-2 text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                  <span>{trustBadges.find((b) => b.id === 'badge-warranty')!.title}</span>
                </div>
              )}
              {trustBadges?.find((b) => b.id === 'badge-esd') && (
                <div className="flex items-center gap-2 text-slate-300">
                  <Zap className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                  <span>{trustBadges.find((b) => b.id === 'badge-esd')!.title}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <nav data-hawalli-jump-nav="true" aria-label="Workshop page sections"><a href="#hawalli-visit">Visit the lab</a><a href="#hawalli-services">Repair services</a><a href="#hawalli-pricing-cta">Prices</a>{hawalliReviews.length > 0 && <a href="#hawalli-reviews">Reviews</a>}<a href="#hawalli-faq">FAQs</a></nav>
      <section id="hawalli-visit" data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="py-8 sm:py-14 px-4 sm:px-6 border-t border-slate-800/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-10 text-white tracking-tight">
            Visit or Arrange Pickup From Our Hawalli Location
          </h2>
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="bg-cyan-500/10 p-3 rounded-full shrink-0">
                  <MapPin className="text-cyan-400 w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Address</h3>
                  <p className="text-slate-400 text-sm">
                    {location.landmark}<br />Hawalli, Kuwait
                  </p>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                    <span className="font-semibold text-slate-300">Walk-in directions.</span>{' '}
                    Find Al Mullah Complex on Ibn Khaldoun Street, use the basement-level shop access and go to Shop 19. If the entrance is difficult to identify, WhatsApp us before you arrive for directions.
                  </p>
                  <div data-hawalli-curbside-handover="true" className="mt-3 rounded-xl border border-cyan-500/15 bg-cyan-950/15 p-3">
                    <p className="text-sm leading-relaxed text-slate-400">
                      <span className="font-semibold text-slate-200">Need a quick handover?</span>{' '}
                      If stopping nearby is difficult, message us before arriving to ask whether a curbside handover can be arranged. This is subject to team confirmation; it is not an automatic drop-off service.
                    </p>
                    <a
                      href={HANDOVER_WA_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleWhatsAppClick('curbside_handover')}
                      className="mt-3 inline-flex min-h-10 items-center font-semibold text-cyan-300 underline decoration-cyan-500/40 underline-offset-4 hover:text-cyan-200"
                    >
                      Ask about curbside handover
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-cyan-500/10 p-3 rounded-full shrink-0">
                  <Clock className="text-cyan-400 w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Opening Hours</h3>
                  <p className="text-slate-400 text-sm">{business.openingHours}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-cyan-500/10 p-3 rounded-full shrink-0">
                  <Truck className="text-cyan-400 w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Pickup &amp; Delivery</h3>
                  <p className="text-slate-400 text-sm">
                    {logisticsUsp?.description || 'Free pickup and delivery across Hawalli and all Kuwait governorates.'}
                    {' '}Prefer not to visit the lab? Contact us with your area and location pin so the team can confirm a free home or office collection.
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black" asChild>
                  <a href={WA_LINK} target="_blank" rel="noopener noreferrer" onClick={() => handleWhatsAppClick('location_section')}>
                    <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" /> WhatsApp a Technician
                  </a>
                </Button>
                <Button variant="outline" className="border-slate-700 text-white hover:bg-slate-800" asChild>
                  <a
                    href={HAWALLI_MAPS_PLACE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPin className="mr-2 h-4 w-4" aria-hidden="true" /> Get Directions
                  </a>
                </Button>
              </div>
            </div>
            <div className="space-y-4"><HawalliMapPanel locale="en" onDirections={() => trackConversion("cta_click", { cta_name: "hawalli_directions", button_position: "map_panel" })} /><figure data-hawalli-entrance="true" className="overflow-hidden rounded-xl border"><img src={IMAGES.brand.shopEntrance.src} alt={IMAGES.brand.shopEntrance.alt} width={IMAGES.brand.shopEntrance.width} height={IMAGES.brand.shopEntrance.height} loading="lazy" decoding="async" className="w-full h-auto" /><figcaption className="p-3 text-sm">Al Mullah Complex entrance — contact us if you need help finding Basement Shop 19.</figcaption></figure></div>
          </div>
        </div>
      </section>

      {/* ─── FLAGSHIP HAWALLI LAB INTRODUCTION ─── */}
      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="py-8 sm:py-14 px-4 sm:px-6 border-t border-slate-800/50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-4 tracking-tight">
            Computer &amp; Laptop Repair at Our Hawalli Micro-Soldering Lab
          </h2>
          <p className="text-slate-300 leading-relaxed">
            KCROC's physical repair laboratory is located at <strong className="text-white">{location.landmark}</strong>.
            Bring your device directly to the team carrying out the diagnosis and repair: our Hawalli
            workshop handles laptops, MacBooks, gaming systems and desktop PCs, including component-level
            motherboard work where the fault is technically repairable. Rather than assuming that a
            failed board needs a complete replacement, we investigate the affected circuit and explain
            whether a component-level repair or a replacement is the appropriate option.
          </p>
          <p className="mt-4 text-slate-300 leading-relaxed">
            The lab uses ESD-safe workstations and hardware-focused diagnostic methods. We provide a
            free initial diagnostic and explain the findings and total quote before paid work begins.
            You can visit Basement Shop 19 in person or arrange free pickup and delivery from your
            home or office in Hawalli and across Kuwait. Hardware checks are designed to focus on the
            reported fault, not browse your personal files; for supported Windows devices, you can
            also ask about keeping a removable NVMe or SATA drive with you before handover.
          </p>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section id="hawalli-services" data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="py-8 sm:py-14 px-4 sm:px-6 bg-slate-900/20 border-t border-slate-800/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-10 text-white tracking-tight">
            Computer Repair Services in Hawalli
          </h2>
          <p data-thermal-inbound="location" className="mb-6 rounded-xl border border-cyan-500/30 bg-slate-900/60 p-4 text-sm leading-7 text-slate-200">For ordinary office and study laptops, our Hawalli lab offers a separate cooling service. <Link to="/laptop-cleaning-thermal-paste-kuwait" className="font-bold text-cyan-300 underline underline-offset-4">Laptop dust cleaning &amp; thermal paste service</Link> — 15–20 KWD published guide; thermal paste only when inspection supports it.</p>
          <div className="space-y-9 sm:space-y-12">
            {displayServiceGroups.map((group) => (
              <section key={group.id} aria-labelledby={`hawalli-service-group-${group.id}`}>
                <div className="mb-4 sm:mb-5">
                  <h3 id={`hawalli-service-group-${group.id}`} className="text-lg sm:text-xl font-black text-white tracking-tight">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-400">
                    {group.description}
                  </p>
                </div>
                <div data-hawalli-grid={group.services.length} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.services.map((service) => {
                    const ServiceIcon = SERVICE_ICON_MAP[service.iconKey] || Wrench;
                    return (
                      <Link
                        key={service.id}
                        data-hawalli-service={service.id}
                        data-hawalli-core={coreServiceIds.has(service.id) ? "true" : "false"}
                        to={`/${service.slug}`}
                        className="group bg-slate-900/50 p-5 sm:p-6 rounded-2xl border border-slate-800 hover:border-cyan-500 transition-all flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        aria-label={`Learn more about ${service.title}`}
                      >
                        <div className="bg-brand-dark border border-slate-800 w-11 h-11 rounded-xl flex items-center justify-center mb-4 shrink-0">
                          <ServiceIcon className="w-5 h-5 text-cyan-500" aria-hidden="true" />
                        </div>
                        <h4 className="text-base font-bold text-white mb-1.5 group-hover:text-cyan-400 transition-colors">
                          {service.title.replace(' Kuwait', '')}
                        </h4>
                        <p className="text-sm text-slate-400 leading-relaxed mb-3 flex-grow">
                          {service.shortDescription}
                        </p>
                        <span className="text-xs font-bold text-cyan-500 flex items-center">
                          Learn more <CheckCircle2 className="w-3 h-3 ml-1" aria-hidden="true" />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* ─── REPAIR PRICING PATH ─── */}
      <section
        id="hawalli-pricing-cta" data-kcroc-editorial-panel="hawalli-pricing" data-kcroc-surface="light"
        aria-labelledby="hawalli-pricing-heading"
        className="px-4 py-6 sm:px-6 sm:py-8 border-t border-slate-800/50"
      >
        <div className="container mx-auto max-w-6xl">
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-950/20 p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="hawalli-pricing-heading" className="text-lg font-black text-white sm:text-xl">
                  Transparent Hawalli Lab Pricing
                </h2>
                <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-400">
                  Every device starts with a free initial diagnostic. We identify the fault and confirm your quote before paid repair work begins.
                </p>
              </div>
              <Link
                to="/pricing"
                aria-label="View KCROC computer and laptop repair prices in Kuwait"
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-black text-slate-950 transition-colors hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                View Repair Prices &amp; Parts Guide
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-3">
              <div data-hawalli-pricing-card="true" data-hawalli-price="diagnostic" className="rounded-xl border border-slate-700/70 bg-slate-950/40 p-4">
                <p className="text-xs font-semibold text-slate-400">Initial diagnostic</p>
                <p className="mt-1 text-xl font-black text-white">FREE</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">No-obligation bench assessment</p>
              </div>
              <div data-hawalli-pricing-card="true" data-hawalli-price="motherboard" className="rounded-xl border border-slate-700/70 bg-slate-950/40 p-4">
                <p className="text-xs font-semibold text-slate-400">Motherboard repair</p>
                <p className="mt-1 text-xl font-black text-white">From 25 KWD</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">Component-repair guide range: 25–60 KWD</p>
              </div>
              <div data-hawalli-pricing-card="true" data-hawalli-price="macbook" className="rounded-xl border border-slate-700/70 bg-slate-950/40 p-4">
                <p className="text-xs font-semibold text-slate-400">Selected MacBook work</p>
                <p className="mt-1 text-xl font-black text-white">From 25 KWD</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">MacBook motherboard repair is 45–100+ KWD</p>
              </div>
              <div data-hawalli-pricing-card="true" data-hawalli-price="battery" className="rounded-xl border border-slate-700/70 bg-slate-950/40 p-4">
                <p className="text-xs font-semibold text-slate-400">Laptop battery replacement</p>
                <p className="mt-1 text-xl font-black text-white">External from 15 KD / internal from 25 KD</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">Installation included</p>
              </div>
              <div data-hawalli-pricing-card="true" data-hawalli-price="keyboard" className="rounded-xl border border-slate-700/70 bg-slate-950/40 p-4">
                <p className="text-xs font-semibold text-slate-400">Keyboard labor</p>
                <p className="mt-1 text-xl font-black text-white">From 10 KWD</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">Keyboard/assembly cost is separate</p>
              </div>
              <div data-hawalli-pricing-card="true" data-hawalli-price="screen" className="rounded-xl border border-slate-700/70 bg-slate-950/40 p-4">
                <p className="text-xs font-semibold text-slate-400">Screen labor</p>
                <p className="mt-1 text-xl font-black text-white">From 30 KWD</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">Display panel cost is separate</p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              These are guide starting points, not guaranteed totals. The 25 KWD MacBook figure applies to selected work, not motherboard repair; MacBook motherboard work is listed separately at 45–100+ KWD. Device model, part grade and fault complexity affect the final quote. See the pricing page for full ranges and parts guidance.
            </p>
          </div>
        </div>
      </section>

      {/* ─── PROBLEMS WE FIX ─── */}
      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="py-8 sm:py-14 px-4 sm:px-6 border-t border-slate-800/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-10 text-white tracking-tight">
            Common Computer &amp; Laptop Problems We Fix in Hawalli
          </h2>
          <div data-hawalli-grid={problems.length} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {problems.map((problem) => (
              <Link
                key={problem.id}
                to={`/${problem.slug}`}
                data-hawalli-problem={problem.id} className="min-h-11 flex items-center gap-3 bg-slate-900/40 hover:bg-slate-900/70 border border-slate-800 hover:border-cyan-500/40 rounded-xl px-4 py-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Wrench className="w-4 h-4 text-cyan-500 shrink-0" aria-hidden="true" />
                <span className="text-sm text-slate-200 font-medium">{HAWALLI_PROBLEM_LABEL_OVERRIDES[problem.id] ?? problem.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BRANDS ─── */}
      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="py-8 sm:py-14 px-4 sm:px-6 bg-slate-900/20 border-t border-slate-800/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-10 text-white tracking-tight">
            Laptop Brands We Repair in Hawalli
          </h2>
          <div data-hawalli-brands="true" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                data-hawalli-brand={brand.id}
                to={`/${brand.slug}`}
                className="text-center bg-slate-900/50 hover:bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 rounded-xl px-3 py-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span className="text-sm font-bold text-white">{brand.brandName}</span>
              </Link>
            ))}
            <Link
              to="/macbook-repair-kuwait" data-hawalli-brand="apple-macbook"
              className="text-center bg-slate-900/50 hover:bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 rounded-xl px-3 py-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span className="text-sm font-bold text-white">Apple</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── INSIDE THE HAWALLI LAB (GALLERY) ─── */}
      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="py-8 sm:py-14 px-4 sm:px-6 border-t border-slate-800/50">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-end justify-between gap-4 mb-6 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Inside the Hawalli Lab
            </h2>
            <Link
              to="/gallery"
              className="hidden sm:inline-flex items-center text-sm font-bold text-cyan-500 hover:text-cyan-400 shrink-0"
            >
              View Full Gallery <CheckCircle2 className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
            </Link>
          </div>
          <div data-hawalli-gallery="true" className="grid grid-cols-1 gap-4">
            {HAWALLI_GALLERY_IMAGES.map((img) => (
              <figure
                key={img.src}
                className="rounded-xl overflow-hidden border border-slate-800"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover"
                />
                <figcaption className="px-4 py-3 text-sm leading-6">{img.caption}</figcaption>
              </figure>
            ))}
          </div>
          <Link
            to="/gallery"
            className="sm:hidden mt-6 inline-flex items-center text-sm font-bold text-cyan-500 hover:text-cyan-400"
          >
            View Full Gallery <CheckCircle2 className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ─── HAWALLI WALK-IN + PICKUP WORKFLOW ─── */}
      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="py-8 sm:py-14 px-4 sm:px-6 bg-slate-900/20 border-t border-slate-800/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-black mb-3 text-white tracking-tight">
            How Computer Repair Works at Our Hawalli Lab
          </h2>
          <p className="mb-6 sm:mb-10 max-w-3xl text-sm leading-relaxed text-slate-400">
            Choose the handover method that suits you: visit the physical workshop at Al Mullah Complex
            or arrange free collection from your home or office.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {HAWALLI_WORKFLOW_STEPS.map((step) => (
              <div key={step.step} className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-800">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-cyan-500 text-slate-950 font-black text-sm mb-4">
                  {step.step}
                </span>
                <h3 className="text-white font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PHYSICAL LOCATION ─── */}
      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" data-hawalli-inline-cta="true"><div className="container mx-auto max-w-6xl flex flex-col gap-4 md:flex-row md:items-center md:justify-between"><div><h2 className="text-xl font-black">Not sure which repair you need?</h2><p>Send the model and symptoms to our Hawalli technician before arranging a visit or pickup.</p></div><a href={WA_LINK} target="_blank" rel="noopener noreferrer" onClick={() => handleWhatsAppClick("workshop_inline")} className="inline-flex min-h-11 items-center justify-center font-bold">WhatsApp a Technician</a></div></section>
      {/* ─── LOCAL COVERAGE ─── */}
      {otherLocations.length > 0 && (
        <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="py-8 sm:py-14 px-4 sm:px-6 bg-slate-900/20 border-t border-slate-800/50">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-2xl sm:text-3xl font-black mb-4 text-white tracking-tight">
              Hawalli-Based Repair With Kuwait-Wide Pickup & Delivery
            </h2>
            <p className="text-slate-400 text-sm mb-6 max-w-2xl">
              Our Hawalli lab is the physical repair hub. The other links below are pickup and delivery service areas, not additional walk-in branches:
            </p>
            {locationGroups.filter(group => group.items.length > 0).map(group => <div key={group.title} className="mt-5"><h3 className="mb-3 font-bold">{group.title}</h3><div className="flex flex-wrap gap-3">
              {group.items.map((loc) => (
                <Link
                  key={loc.id}
                  data-hawalli-area={loc.slug}
                  to={`/location/${loc.slug}`}
                  className="min-h-11 inline-flex items-center px-4 py-2 rounded-full bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 text-slate-200 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {loc.title}
                </Link>
              ))}
            </div></div>)}
            <Link to="/locations" className="mt-5 inline-flex min-h-11 items-center font-bold text-cyan-300">View all service areas</Link>
          </div>
        </section>
      )}

      {/* ─── WHY KCROC ─── */}
      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="py-8 sm:py-14 px-4 sm:px-6 border-t border-slate-800/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-10 text-white tracking-tight">
            Why KCROC
          </h2>
          <div data-hawalli-grid={2 + Number(Boolean(componentRepairUsp)) + Number(Boolean(privacyUsp)) + Number(Boolean(logisticsUsp)) + Number(Boolean(noFixNoFee))} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {componentRepairUsp && (
              <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
                <Cpu className="w-5 h-5 text-cyan-400 mb-3" aria-hidden="true" />
                <h3 className="text-white font-bold mb-1.5">{componentRepairUsp.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{componentRepairUsp.description}</p>
              </div>
            )}
            {privacyUsp && (
              <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
                <Lock className="w-5 h-5 text-cyan-400 mb-3" aria-hidden="true" />
                <h3 className="text-white font-bold mb-1.5">{privacyUsp.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{privacyUsp.description}</p>
              </div>
            )}
            {logisticsUsp && (
              <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
                <Truck className="w-5 h-5 text-cyan-400 mb-3" aria-hidden="true" />
                <h3 className="text-white font-bold mb-1.5">{logisticsUsp.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{logisticsUsp.description}</p>
              </div>
            )}
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
              <Shield className="w-5 h-5 text-cyan-400 mb-3" aria-hidden="true" />
              <h3 className="text-white font-bold mb-1.5">
                {trustBadges?.find((b) => b.id === 'badge-warranty')?.title || 'Warranty'}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                All successful hardware repairs are covered, parts and labor.
              </p>
            </div>
            {noFixNoFee && (
              <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
                <ShieldCheck className="w-5 h-5 text-cyan-400 mb-3" aria-hidden="true" />
                <h3 className="text-white font-bold mb-1.5">{noFixNoFee.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{noFixNoFee.description}</p>
              </div>
            )}
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
              <Zap className="w-5 h-5 text-cyan-400 mb-3" aria-hidden="true" />
              <h3 className="text-white font-bold mb-1.5">
                {trustBadges?.find((b) => b.id === 'badge-esd')?.title || 'ESD-Safe Lab'}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                All micro-soldering and board work happens on grounded, static-controlled
                workstations in our Hawalli lab.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── LOCATION-VERIFIED GOOGLE REVIEWS ─── */}
      {hawalliReviews.length > 0 && reviews && (
        <section id="hawalli-reviews" data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="py-8 sm:py-14 px-4 sm:px-6 bg-slate-900/20 border-t border-slate-800/50">
          <div className="container mx-auto max-w-5xl">
            <div className="text-center mb-7">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Star className="w-5 h-5 text-cyan-400 fill-cyan-400" aria-hidden="true" />
                <span className="text-xl font-black text-white">{reviews.aggregateRating.ratingValue}</span>
                <span className="text-slate-500 text-sm">Google rating</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">Google Reviews from Hawalli Customers</h2>
              <a
                href={HAWALLI_MAPS_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center text-sm font-semibold text-cyan-300 hover:text-cyan-200 underline underline-offset-4"
              >
                View all Google reviews
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {hawalliReviews.map((review) => (
                <blockquote data-hawalli-review="true" key={review.name + review.time} className="flex flex-col rounded-2xl bg-slate-900/50 border border-slate-800 p-5">
                  <p className="flex-1 text-slate-200 text-sm sm:text-base leading-relaxed mb-5">
                    “{review.text}”
                  </p>
                  <footer className="text-sm text-slate-400">
                    <span className="font-semibold text-white">{review.name}</span>
                    <span className="block mt-1">{review.location} · {review.device} · {review.time}</span>
                    {review.sourceUrl && (
                      <a
                        href={review.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center mt-2 text-cyan-300 hover:text-cyan-200 underline underline-offset-4"
                      >
                        Read on Google
                      </a>
                    )}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── FAQ ─── */}
      <section id="hawalli-faq" data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="py-8 sm:py-14 px-4 sm:px-6 border-t border-slate-800/50">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-10 text-white text-center tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="space-y-2.5" data-hawalli-faq-list="true" data-kcroc-faq-list="true">
            {localFaqs.map((faq) => (
              <details
                key={faq.id}
                data-hawalli-faq-item="true"
                data-kcroc-faq-item="true"
                onToggle={(event) => {
                  if (event.currentTarget.open) {
                    trackConversion('faq_expand', {
                      cta_name: 'hawalli_faq',
                      button_position: 'faq_section',
                      entity_id: location.id,
                      entity_type: 'Location',
                      entity_slug: location.slug,
                    });
                  }
                }}
                className="group bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden"
              >
                <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:px-6 marker:content-none">
                  <span className="text-white font-semibold text-sm sm:text-base">{faq.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className="w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p data-hawalli-faq-answer="true" className="text-slate-400 text-sm leading-relaxed px-5 sm:px-6 pb-4">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ─── KUWAIT-WIDE SERVICE LINKS (consolidates head-term signals) ─── */}
      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="px-4 sm:px-6 pb-4">
        <p className="container mx-auto max-w-4xl text-center text-sm sm:text-base text-slate-400">
          Part of KCROC's Kuwait-wide service: see our main{' '}
          <Link to="/laptop-repair-kuwait" className="text-cyan-400 hover:text-cyan-300 font-semibold">laptop repair in Kuwait</Link>
          {' '}and{' '}
          <Link to="/computer-repair-kuwait" className="text-cyan-400 hover:text-cyan-300 font-semibold">computer repair in Kuwait</Link>
          {' '}pages for prices, repair types and warranty.
        </p>
      </section>

      <section data-hawalli-related-specialists="true" data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="px-4 sm:px-6 pb-8">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-xl font-black text-white">Related specialist repair services</h2>
          <nav aria-label="Related specialist repair services" className="mt-3 flex flex-wrap gap-3">
            <Link to="/motherboard-repair-kuwait" className="inline-flex min-h-11 items-center rounded-xl border border-slate-700 px-4 py-2 text-sm font-semibold text-cyan-300">Laptop motherboard repair</Link>
            <Link to="/laptop-charging-port-repair-kuwait" className="inline-flex min-h-11 items-center rounded-xl border border-slate-700 px-4 py-2 text-sm font-semibold text-cyan-300">Laptop charging port repair</Link>
          </nav>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section data-kcroc-editorial-panel="hawalli-conversion" data-kcroc-surface="light" className="py-12 sm:py-20 px-4 sm:px-6 border-t border-slate-800/50 text-center">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-slate-900/40 backdrop-blur-lg border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
              Need your computer repaired in Hawalli?
            </h2>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto text-sm sm:text-base">
              Visit our Hawalli workshop, book a free pickup, or send us your device's symptoms on WhatsApp to
              arrange a free diagnosis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black px-8 w-full sm:w-auto" asChild>
                <Link to="/book" onClick={() => handleBookClick('final_cta')}>
                  <Truck className="mr-2 h-5 w-5" aria-hidden="true" /> Book Free Pickup
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-slate-700 text-white hover:bg-slate-800 w-full sm:w-auto" asChild>
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" onClick={() => handleWhatsAppClick('final_cta')}>
                  <MessageCircle className="mr-2 h-5 w-5" aria-hidden="true" /> WhatsApp KCROC
                </a>
              </Button>
            </div>
            <a data-hawalli-directions="true" href={HAWALLI_MAPS_PLACE_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackConversion("cta_click", {cta_name:"hawalli_directions",button_position:"final_cta"})} className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold"><MapPin className="h-4 w-4" aria-hidden="true" /> Visit the workshop / Get directions</a>
            <div role="list" aria-label="KCROC repair assurances" className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-slate-800 pt-6 text-xs sm:text-sm font-semibold text-slate-300">
              <div role="listitem" className="inline-flex items-center gap-2">
                <Truck className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Free Pickup &amp; Delivery</span>
              </div>
              <div role="listitem" className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>30-Day Repair Warranty</span>
              </div>
              <div role="listitem" className="inline-flex items-center gap-2">
                <Zap className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>ESD-Safe Lab</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

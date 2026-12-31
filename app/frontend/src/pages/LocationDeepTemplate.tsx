import { repairRequestFor } from '../utils/whatsappIntent';
import LocationHeroActions from '../components/content/LocationHeroActions';
// File: app/frontend/src/pages/LocationDeepTemplate.tsx
//
// 🚀 RICH SERVICE-AREA LOCATION PAGE — shared by all non-physical
// /location/:slug service-area pages (Hawalli has its own dedicated branch page).
//
// Built to match the depth and layout of HawalliLocationPage.tsx (KCROC's
// single physical branch), but data-driven off a `:slug` route param so all
// five service-area locations share one file instead of five near-duplicate
// ones. Every fact on this page (opening hours, phone, warranty, services,
// brands, problems, USPs, process steps, and location-specific reviews
// are read from KCROC_GRAPH, so nothing here
// can drift out of sync with the rest of the site.
//
// Unlike Hawalli, service-area locations are NOT physical branches — KCROC's
// only walk-in lab is in Hawalli. So this template is honest about that:
// no street address is presented as a local shop, "Get Directions" points
// to the central Hawalli workshop where devices are actually repaired, and
// the copy leads with free pickup & delivery rather than a storefront visit.
import React, { useState } from 'react';
import './KCROCEditorialRollout.css';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  MapPin, Truck, Shield, ShieldCheck, Zap, Cpu, Wrench, Laptop, Apple,
  Gamepad2, Monitor, BatteryCharging, MessageCircle, Phone, Clock,
  CheckCircle2, ChevronDown, Lock, Star, Building2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { SEOEngine } from '../core/components/CommercialSEO';
import SchemaMarkup from '../components/seo/SchemaMarkup';
import MapComponent from '../components/MapComponent';
import { COMMERCIAL as KCROC_GRAPH } from '../data/commercial.generated';
import { useDetail } from '../data/commercialRoute';
import { useAnalytics } from '../core/analytics/AnalyticsProvider';
import { IMAGES } from '../constants/images';
import CoreRepairPillars from '../components/content/CoreRepairPillars';
import { isReviewPublishable } from '../utils/publicationEligibility';

const BASE_URL = KCROC_GRAPH.business!.websiteUrl;

const KUWAIT_CITY_PROTOCOL_LABELS = [
  'OFFICE PICKUP',
  'REPAIR TIMING',
  'STORAGE PRIVACY',
  'AREAS COVERED',
  'HAWALLI REPAIR LAB',
] as const;

const KUWAIT_CITY_POSTAL_PRIORITY = new Set(['Sharq', 'Qibla / Jibla', 'Mirqab', 'Dasman', 'Bneid Al-Gar', 'Safat']);

const KUWAIT_CITY_BRAND_FAMILIES: Record<string, string> = {
  dell: 'Latitude / XPS',
  lenovo: 'ThinkPad / Yoga',
  hp: 'EliteBook / ProBook',
  asus: 'ROG / TUF',
  acer: 'TravelMate / Aspire',
  msi: 'Modern / Gaming',
};

const KUWAIT_CITY_GALLERY_TAGS = [
  'WORKSHOP INTERIOR',
  'DEVICE DIAGNOSTICS',
  'REPLACEMENT COMPONENTS',
];

// Service areas that have a dedicated Arabic page (hreflang-linked in graph.ts).
const ARABIC_LOCATION_PAGES: Record<string, string> = {
  salmiya: '/ar/computer-repair-salmiya',
  farwaniya: '/ar/computer-repair-farwaniya',
  'kuwait-city': '/ar/computer-repair-kuwait-city',
  jahra: '/ar/computer-repair-jahra',
  ahmadi: '/ar/computer-repair-ahmadi',
  fahaheel: '/ar/computer-repair-fahaheel',
  mangaf: '/ar/computer-repair-mangaf',
};

const SERVICE_ICON_MAP: Record<string, React.ElementType> = {
  apple: Apple,
  laptop: Laptop,
  gaming: Gamepad2,
  cpu: Cpu,
  monitor: Monitor,
  battery: BatteryCharging,
};

// Keep the Salmiya problem card specific to local gaming intent while linking to
// the existing overheating problem entity (no duplicate problem URL is created).
const LOCATION_PROBLEM_LABEL_OVERRIDES: Record<string, Record<string, string>> = {
  salmiya: {
    'problem-overheating': 'Gaming Laptop Overheating, Loud Fans, or GPU Black Screen',
  },
  kaifan: {
    'problem-overheating': 'Laptop Overheating, Thermal Throttling & Shutdowns',
  },
};

interface LocalFAQ { id: string; question: string; answer: string; }

// Real photos of KCROC's central Hawalli workshop — this is where every
// device collected from these service areas is actually diagnosed and
// repaired, so the gallery is honest about location while still giving
// visitors a look at the team and lab behind the pickup.
const WORKSHOP_GALLERY_IMAGES = [
  { ...IMAGES.workshop.macbookBench, caption: 'Inside our central repair workshop' },
  { ...IMAGES.brand.technicians, caption: 'Technicians diagnosing a device' },
  { ...IMAGES.brand.inventory, caption: 'Tested replacement components, checked for model compatibility' },
];

export default function LocationDeepTemplate() {
  const { slug } = useParams<{ slug: string }>();
  const { trackConversion } = useAnalytics();
  const isKuwaitCityPage = slug === 'kuwait-city';
  const [towerHandover, setTowerHandover] = useState({
    district: 'Sharq',
    building: '',
    floor: '',
    contact: '',
    model: '',
    fault: '',
  });
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const location = useDetail('Location');
  const business = KCROC_GRAPH.business;

  // Not a known location, or someone hits this route for the physical
  // Hawalli branch (which has its own dedicated page) — bounce safely.
  if (!location || !business || location.isPhysicalLocation || location.isActive === false) {
    return <Navigate to="/404" replace />;
  }

  const PAGE_URL = `${BASE_URL}/location/${location.slug}`;

  const process = KCROC_GRAPH.processes?.find((p) => p.id === 'proc-standard');
  const reviews = KCROC_GRAPH.reviews;
  const localReview = reviews?.items.find((r) => r.location === location.title && isReviewPublishable(r));
  const centralLabReviews = location.reviewAttribution === 'central-hawalli-lab'
    ? (reviews?.items ?? []).filter((review) => review.location === 'Hawalli' && isReviewPublishable(review)).slice(0, 3)
    : [];
  const trustBadges = KCROC_GRAPH.trustBadges;
  const noFixNoFee = KCROC_GRAPH.usps?.find((u) => u.id === 'usp-nofix');
  const componentRepairUsp = KCROC_GRAPH.usps?.find((u) => u.id === 'usp-component');
  const privacyUsp = KCROC_GRAPH.usps?.find((u) => u.id === 'usp-privacy');
  const logisticsUsp = KCROC_GRAPH.usps?.find((u) => u.id === 'usp-logistics');
  const otherLocations = KCROC_GRAPH.locations.filter((l) => l.id !== location.id && l.isActive !== false);
  const nearbyAreas = location.serviceAreas.filter((a) => a !== location.title);
  const postalZoneOptions = (location.additionalAreaPostalCodes ?? [])
    .filter((area) => KUWAIT_CITY_POSTAL_PRIORITY.has(area.name));
  const selectedPostalCode = towerHandover.district === 'Al-Sawaber' ? '15300' : postalZoneOptions.find((area) => area.name === towerHandover.district)?.postalCode ?? '';
  const updateTowerHandover = (field: keyof typeof towerHandover, value: string) => {
    setTowerHandover((current) => ({ ...current, [field]: value }));
  };

  // Phase 4: location topology now lives in KCROC_GRAPH so the UI and graph
  // validator operate on the same service/problem/brand/location relationships.
  const services = (location.relatedServiceIds ?? [])
    .map((id) => KCROC_GRAPH.services.find((service) => service.id === id))
    .filter(Boolean);
  const problems = (location.relatedProblemIds ?? [])
    .map((id) => KCROC_GRAPH.problems.find((problem) => problem.id === id))
    .filter(Boolean);
  const brands = (location.relatedBrandIds ?? [])
    .map((id) => KCROC_GRAPH.brands.find((brand) => brand.id === id))
    .filter(Boolean);
  const graphRelatedLocations = (location.relatedLocationIds ?? []).flatMap((id) => {
    const related = KCROC_GRAPH.locations.find((loc) => loc.id === id);
    return related && related.id !== location.id && related.isActive !== false ? [related] : [];
  });
  const prioritizedOtherLocations = (graphRelatedLocations.length > 0 ? graphRelatedLocations : otherLocations
    .filter((loc) => nearbyAreas.includes(loc.title) || location.serviceAreas.includes(loc.title)))
    .slice(0, 5);
  const displayedOtherLocations = prioritizedOtherLocations.length > 0
    ? prioritizedOtherLocations
    : otherLocations.slice(0, 5);

  const phone = business.telephone; // read from KCROC_GRAPH, e.g. Kuwait mobile in international format
  const phoneDisplay = '+965 ' + phone.slice(3);
  const whatsappMessage = location.slug === 'mishref'
    ? 'Hi KCROC, I need free pickup in Mishref / West Mishref / Mubarak Al-Abdullah. Device / model: ____. Issue: ____. Block / street / building: ____. I can share my WhatsApp location pin. Please confirm a collection window.'
    : location.slug === 'farwaniya'
      ? 'Hi KCROC, I need free pickup in Farwaniya. Device / model: ____. Issue: ____. Area / block: ____. Please confirm a collection slot.'
      : location.slug === 'mangaf'
        ? 'Hi KCROC, I need free pickup in Mangaf / Fahaheel / Abu Halifa / Ahmadi. Device / model: ____. Issue: ____. Area / block / street / building: ____. I can share my WhatsApp location pin. Preferred pickup window (10 AM–10 PM): ____. Please confirm an available collection slot.'
        : location.slug === 'fahaheel'
          ? 'Hi KCROC, I need free pickup from Fahaheel / Fintas / Mangaf / Abu Halifa / Sabah Al-Ahmad Sea City. Device / model: ____. Issue / symptoms: ____. Area / block / street / building: ____. I can share my WhatsApp location pin. Preferred pickup window (10 AM–10 PM): ____. Please confirm an available collection slot.'
          : location.slug === 'ahmadi'
            ? 'Hi KCROC, I need free pickup from Ahmadi / Fahaheel / Mangaf / Mahboula / Sabahiya. Device type and exact model: ____. Issue / symptoms: ____. Area / block / street / building: ____. For a gaming PC, main components and cooling type: ____. I can share my WhatsApp location pin. Preferred pickup window (10 AM–10 PM): ____. Please confirm an available collection slot.'
            : repairRequestFor(`/location/${location.slug}`) ?? ('Hi KCROC, I am in ' + location.title + ' and need a device repaired. Can we arrange a pickup?');
  const WA_LINK = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(whatsappMessage);
  const towerHandoverMessage = [
    'Hi KCROC, I would like to arrange a free Kuwait City office pickup.',
    '- District & postal code: ' + towerHandover.district + (selectedPostalCode ? ' (' + selectedPostalCode + ')' : ''),
    '- District / street / block: ' + (towerHandover.building || '____'),
    '- Tower / building & floor / suite: ' + (towerHandover.floor || '____'),
    '- Reception / IT contact: ' + (towerHandover.contact || '____'),
    '- Laptop model: ' + (towerHandover.model || '____'),
    '- Fault / symptoms: ' + (towerHandover.fault || '____'),
    'I can share the WhatsApp location pin. Please confirm an agreed handover point and collection window.',
  ].join('\n');
  const towerHandoverWaLink = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(towerHandoverMessage);

  // Most locations use shared commercial/logistics FAQs. Priority pages with
  // distinct service mixes use dedicated questions so local intent and booking
  // details are not diluted by generic copy.
  const usesDedicatedLocationFaqs = ['abdullah-al-salem', 'shamiya', 'nuzha', 'adailiya', 'kuwait-city', 'salmiya', 'surra', 'farwaniya', 'qortuba'].includes(location.slug) || location.slug === 'kaifan' || location.slug === 'mahboula';
  const isConciergeCollectionArea = ['shuwaikh-residential', 'abdullah-al-salem', 'kaifan', 'shamiya', 'nuzha', 'adailiya'].includes(location.slug);
  const sharedLocationFaqs: LocalFAQ[] = [
    {
      id: isConciergeCollectionArea ? `faq-${location.slug}-collection` : `faq-${location.slug}-shop`,
      question: isConciergeCollectionArea
        ? `How does KCROC serve customers in ${location.title}?`
        : `Do you have a repair shop in ${location.title}?`,
      answer: isConciergeCollectionArea
        ? `Book free doorstep collection from ${location.title}. We log the device for workshop intake, complete diagnosis and approved repair at our Hawalli lab, then arrange free return delivery. You do not need to travel to Hawalli for drop-off.`
        : `We don't operate a walk-in branch in ${location.title} itself. Our repair lab is based in Hawalli, and we bring the service to you: free pickup from ${location.title}, repair at our lab, and free delivery back.`,
    },
    {
      id: `faq-${location.slug}-pickup`,
      question: `Do you offer laptop pickup from ${location.title}?`,
      answer: `Yes. Free pickup and delivery is available from ${location.title}${nearbyAreas.length ? ` and nearby areas including ${nearbyAreas.join(', ')}` : ''}. Message us on WhatsApp with your area and device symptoms to arrange a collection time.`,
    },
    {
      id: `faq-${location.slug}-cost`,
      question: `How much does laptop repair cost for ${location.title} customers?`,
      answer: location.slug === 'mishref'
        ? 'The initial diagnostic and pickup/return delivery are free. Selected common laptop and desktop repairs start from 15 KWD; external laptop batteries start from 15 KD and internal from 25 KD with free installation, keyboard labour from 10 KWD plus the part, and screen labour from 30 KWD plus the panel. Component-level motherboard repair is published from 25 KWD (25–60 KWD guide range). Selected MacBook work starts from 25 KWD, but MacBook motherboard repair is separately listed at 45–100+ KWD. We confirm the exact quote before paid work begins.'
        : ['fahaheel', 'ahmadi'].includes(location.slug)
          ? 'Selected common laptop repairs start from 15 KWD, screen-replacement labour from 30 KWD plus the panel, and component-level motherboard repair from 25 KWD. These are guide prices: the final cost depends on the exact model, fault and compatible parts. We explain the inspection scope, any applicable charges and the full quote before paid work begins. Under our No Fix, No Fee policy, repair charges are not applied when we cannot complete the repair, subject to the policy terms.'
          : `Diagnostics are free. Common laptop repairs start from 15 KWD, screen-replacement labor from 30 KWD plus the panel, and component-level motherboard repair from 25 KWD. The final price depends on the device, fault and parts. You receive the confirmed quote before paid work begins, and under our No Fix, No Fee policy you pay nothing if we cannot fix it.`,
    },
    {
      id: `faq-${location.slug}-turnaround`,
      question: `How long does a repair take for ${location.title} customers?`,
      answer: location.slug === 'mishref'
        ? 'Turnaround depends on the fault, diagnostic findings, parts availability and workload at the Hawalli lab. We confirm a realistic repair estimate after the device is collected and assessed; collection timing is also confirmed with the team before dispatch.'
        : `Many repairs are completed within 24-48 hours of us receiving the device, same-day service is possible for some screen and battery jobs when the part is in stock, and component-level motherboard work typically takes 24-72 hours. We confirm a realistic estimate after diagnosis, because parts availability and the exact fault decide the timing.`,
    },
  ];
  const localFaqs: LocalFAQ[] = [
    ...(usesDedicatedLocationFaqs ? [] : sharedLocationFaqs),
    ...(location.localFaqs ?? []).flatMap((faq) => faq.id && faq.question && faq.answer ? [{ id: faq.id, question: faq.question, answer: faq.answer }] : []),
  ];


  const renderLocalHighlightCard = (
    item: NonNullable<typeof location.localHighlights>[number],
    index: number,
  ) => {
    const citySpan = isKuwaitCityPage && (index === 0 || index === 4)
      ? 'xl:col-span-6'
      : isKuwaitCityPage
        ? 'xl:col-span-2'
        : '';

    return (
      <article
        key={item.title}
        data-capital-protocol-card={isKuwaitCityPage ? String(index + 1) : undefined}
        className={'rounded-2xl border border-slate-800 bg-slate-900/45 p-5 ' + citySpan + (isKuwaitCityPage ? ' group relative overflow-hidden shadow-[0_12px_40px_rgba(2,8,23,0.28)]' : '')}
      >
        {isKuwaitCityPage && (
          <div className="mb-3 inline-flex rounded-md border border-cyan-400/20 bg-cyan-400/[0.07] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.12em] text-cyan-300">
            {KUWAIT_CITY_PROTOCOL_LABELS[index]}
          </div>
        )}
        <h3 className="font-bold text-white">{item.title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-400">{item.description}</p>
        {isKuwaitCityPage && index === 3 && postalZoneOptions.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Kuwait City pickup postal zones">
            {postalZoneOptions.map((zone) => (
              <button
                key={zone.name}
                type="button"
                onClick={() => updateTowerHandover('district', zone.name)}
                aria-pressed={towerHandover.district === zone.name}
                className={'inline-flex min-h-9 items-center rounded-full border px-3 py-1.5 font-mono text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ' + (towerHandover.district === zone.name
                  ? 'border-cyan-300 bg-cyan-300 text-slate-950'
                  : 'border-slate-700 bg-slate-950/60 text-slate-200 hover:border-cyan-400/60 hover:text-cyan-200')}
              >
                {zone.postalCode} {zone.name}
              </button>
            ))}
          </div>
        )}
      </article>
    );
  };

  const renderLocalPricingAnchors = (className: string) => (
    <section
      aria-labelledby="location-local-pricing-anchors"
      data-location-pricing-section="true"
      data-kcroc-editorial-panel="location-pricing-anchors"
      className={className}
    >
      <div className="container mx-auto max-w-6xl">
        <h3 id="location-local-pricing-anchors" className="text-lg font-black text-white">
          {location.localPricingHeading || 'Published repair price anchors'}
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          Starting rates and ranges are indicative; the final quote depends on the device and diagnosis.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {(location.localPricingAnchors ?? []).map((item) => (
            <article
              key={item.label}
              data-local-pricing-anchor="true"
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-4"
            >
              <h4 className="text-sm font-semibold text-slate-300">{item.label}</h4>
              <p className="mt-1 text-xl font-black text-cyan-300">{item.price}</p>
              <p className="mt-2 text-xs leading-5 text-slate-400">{item.note}</p>
            </article>
          ))}
        </div>
        <Link
          to="/pricing"
          className="mt-3 inline-flex min-h-10 items-center text-sm font-bold text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
        >
          View full KCROC pricing
        </Link>
      </div>
    </section>
  );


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
      cta_name: `${location.slug}_whatsapp`,
      button_position: position,
      entity_id: location.id,
      entity_type: 'Location',
      entity_slug: location.slug,
    });

  const handleCallClick = (position: string) =>
    trackConversion('phone_call_click', {
      cta_name: `${location.slug}_call`,
      button_position: position,
      entity_id: location.id,
      entity_type: 'Location',
      entity_slug: location.slug,
    });

  const handleBookClick = (position: string) =>
    trackConversion('book_pickup_click', {
      cta_name: `${location.slug}_book`,
      button_position: position,
      entity_id: location.id,
      entity_type: 'Location',
      entity_slug: location.slug,
    });

  return (
    <div className="w-full text-white font-sans selection:bg-cyan-500/30" data-kcroc-rollout="location-area" data-location-scope="pickup-only">
      <SEOEngine entityId={location.id} />
      <SchemaMarkup schema={FAQ_SCHEMA} />

      {/* ─── BREADCRUMB ─── */}
      <nav aria-label="Breadcrumb" className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        <ol className="flex items-center flex-wrap gap-x-2 text-xs sm:text-sm text-slate-400 font-medium">
          <li><Link to="/" className="hover:text-cyan-400 transition-colors">Home</Link></li>
          <li aria-hidden="true" className="text-slate-600">/</li>
          <li aria-current="page" className="text-cyan-400">Computer Repair {location.title}</li>
        </ol>
        {ARABIC_LOCATION_PAGES[location.slug] && (
          <Link
            to={ARABIC_LOCATION_PAGES[location.slug]}
            hrefLang="ar-KW"
            lang="ar"
            className="mt-3 inline-block text-sm font-bold text-cyan-400 hover:text-cyan-300"
          >
            هذه الصفحة بالعربية
          </Link>
        )}
      </nav>

      {/* ─── HERO ─── */}
      <section className={'relative pt-6 sm:pt-12 pb-10 sm:pb-20 px-4 sm:px-6 overflow-hidden' + (isKuwaitCityPage ? ' bg-slate-950' : '')}>
        <div className="container relative z-10 mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-12 items-center">
            <div className="max-w-2xl space-y-5">
              <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 px-3 py-1.5 text-xs font-bold uppercase tracking-widest">
                <MapPin className="w-3 h-3 mr-2 inline" aria-hidden="true" />
                {location.heroBadge || `Now Serving ${location.title}`}
              </Badge>

              <h1 className={isKuwaitCityPage ? 'text-3xl sm:text-5xl font-bold text-white leading-tight tracking-tight' : 'text-3xl sm:text-5xl font-black text-white leading-[1.1] tracking-tight'}>
                {location.heroHeadline || <>Computer Repair in <span className="text-cyan-400">{location.title}, Kuwait</span></>}
              </h1>

              <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
                {location.description}
              </p>
              {location.slug === 'jabriya' && (
                <Link lang="ar" dir="rtl" to="/ar/computer-repair-jabriya" className="inline-flex min-h-11 items-center font-semibold text-cyan-300 underline underline-offset-4">
                  فني كمبيوتر بالجابرية؟ شوف تفاصيل الاستلام بالعربي
                </Link>
              )}
              {isKuwaitCityPage && (
                <p className="text-sm leading-6 text-slate-400">
                  For free pickup from home or work, send your district and building name. For office towers, confirm the entrance and whether reception can hand over the device.
                  We confirm collection availability, diagnose the fault at our Hawalli workshop,
                  and provide the price before repair. No separate Kuwait City walk-in branch.
                </p>
              )}
              {['mishref', 'qortuba'].includes(location.slug) && (
                <p className="text-sm leading-relaxed text-slate-400">
                  Prefer to hand over your device in person?{' '}
                  <Link
                    to="/location/hawalli"
                    className="font-semibold text-cyan-300 underline decoration-cyan-500/40 underline-offset-4 hover:text-cyan-200"
                  >
                    Visit our central Hawalli Repair Lab at Al Mullah Complex, Basement Shop 19
                  </Link>.
                </p>
              )}

              <LocationHeroActions locale="en" locationSlug={location.slug} whatsappHref={WA_LINK} onBook={() => handleBookClick('hero_primary')} onWhatsApp={() => handleWhatsAppClick('hero_secondary')} />
              <a
                href={`tel:+${phone}`}
                onClick={() => handleCallClick('hero_tertiary')}
                className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" /> Call {phoneDisplay}
              </a>
              <p className="text-xs sm:text-sm text-slate-400 font-medium">
                Free pickup from {location.title} · No Fix, No Fee · 30-day warranty · Hawalli lab open daily 10 AM to 10 PM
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
                  className={isKuwaitCityPage ? 'block w-full h-auto object-contain' : 'w-full h-56 sm:h-72 lg:h-[420px] object-cover'}
                />
                {location.contentImage.caption && (
                  <p className={isKuwaitCityPage ? 'border-t border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-300' : 'absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-dark/90 to-transparent text-xs text-slate-200 px-4 py-3'}>
                    {location.contentImage.caption}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* ─── HERO LOCAL TRUST PANEL ─── */}
          <div data-kuwait-city-proof-ribbon={isKuwaitCityPage ? 'true' : undefined} className={'mt-8 sm:mt-12 bg-slate-900/40 backdrop-blur-md border rounded-2xl p-5 sm:p-6' + (isKuwaitCityPage ? ' border-slate-700' : ' border-slate-800')}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
              <div>
                <h2 className="text-white font-bold text-lg">KCROC — Serving {location.title}</h2>
                <p className="text-slate-400 text-sm mt-0.5">
                  Free pickup &amp; delivery · Repaired at our central Hawalli workshop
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
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-sm">
              <div className="flex items-center gap-2 text-slate-300">
                <Clock className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                <span>{business.openingHours}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Truck className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                <span>Free pickup &amp; delivery</span>
              </div>
              {privacyUsp && (
                <div className="flex items-center gap-2 text-slate-300">
                  <Lock className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                  <span>Hardware-only privacy</span>
                </div>
              )}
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

      {/* ─── LOCAL VALUE PROPOSITION ─── */}
      <section data-kcroc-editorial-panel="location-content" className="py-8 sm:py-14 px-4 sm:px-6 border-t border-slate-800/50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-4 tracking-tight">
            {location.localValueHeading || `Computer & Laptop Repair for ${location.title}`}
          </h2>
          <p className="text-slate-300 leading-relaxed">
            {location.localIntro || <>
              KCROC brings genuine component-level diagnosis and repair to {location.title} — not
              just part-swapping — without you needing to visit a shop. We collect your device with
              a free pickup, repair it at our central Hawalli workshop, and deliver it straight back
              to you. Our technicians work on laptops, MacBooks, gaming PCs, and motherboards,
              tracing faults down to the individual component wherever that's possible, and we do it
              with a privacy-conscious, hardware-only diagnostic process so your files stay
              untouched.
            </>}
          </p>
          {location.localEmergencyProtocol && (
            <section
              aria-labelledby="local-emergency-protocol"
              data-kcroc-surface="dark"
              className="mt-7 rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] p-5 sm:p-6"
            >
              <h3 id="local-emergency-protocol" className="text-lg font-black text-amber-200">
                {location.localEmergencyProtocol.heading}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                {location.localEmergencyProtocol.intro}
              </p>
              <ol className="mt-5 grid gap-4 sm:grid-cols-3">
                {location.localEmergencyProtocol.steps.map((step, index) => (
                  <li key={step.title} className="rounded-xl border border-amber-500/20 bg-slate-950/40 p-4">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-sm font-black text-slate-950">
                      {index + 1}
                    </span>
                    <h4 className="mt-3 font-bold text-white">{step.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{step.description}</p>
                  </li>
                ))}
              </ol>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsAppClick('local_emergency_protocol')}
                className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-amber-300 px-4 py-2.5 text-sm font-black text-slate-950 transition hover:bg-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                Send spill details on WhatsApp
              </a>
            </section>
          )}
          {(location.localPricingAnchors ?? []).length > 0 &&
            location.localPricingAnchorsPlacement !== 'after-services' &&
            renderLocalPricingAnchors('mt-7')}
          {location.localPricingTable && (
            <section aria-labelledby="local-pricing-table-heading" data-kcroc-editorial-panel="local-pricing" className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/45 p-4 sm:p-6">
              <div className="mb-4">
                <h3 id="local-pricing-table-heading" className="text-xl sm:text-2xl font-black text-white">
                  {location.localPricingTable.heading}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{location.localPricingTable.intro}</p>
              </div>
              <div className="overflow-x-auto rounded-xl border border-slate-800">
                <table className="w-full min-w-[900px] border-collapse text-left text-sm" data-farwaniya-pricing-table="true">
                  <caption className="sr-only">KCROC published repair guide prices and typical turnaround for Farwaniya customers</caption>
                  <thead className="bg-slate-800/80 text-xs uppercase tracking-wide text-slate-300">
                    <tr>
                      <th scope="col" className="px-4 py-3">Service</th>
                      <th scope="col" className="px-4 py-3">Starting price / range</th>
                      <th scope="col" className="px-4 py-3">Typical turnaround</th>
                      <th scope="col" className="px-4 py-3">What is included</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {location.localPricingTable.rows.map((row) => (
                      <tr key={row.service} data-farwaniya-pricing-row="true" className="align-top">
                        <th scope="row" className="px-4 py-4 font-semibold text-white">{row.service}</th>
                        <td className="px-4 py-4 whitespace-nowrap font-black text-cyan-200">{row.startingPrice}</td>
                        <td className="px-4 py-4 leading-6 text-slate-300">{row.typicalTurnaround}</td>
                        <td className="px-4 py-4 leading-6 text-slate-400">{row.includes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-xs leading-5 text-slate-400">{location.localPricingTable.note}</p>
              <Link to="/pricing" className="mt-3 inline-flex min-h-10 items-center text-sm font-bold text-cyan-300 underline underline-offset-4 hover:text-cyan-200">
                View full KCROC pricing
              </Link>
            </section>
          )}
          {(location.localHighlights ?? []).length > 0 && (
            isKuwaitCityPage ? (
              <>
                <div className="mt-8 grid gap-4 xl:grid-cols-6">
                  {(location.localHighlights ?? []).slice(0, 1).map((item, index) => renderLocalHighlightCard(item, index))}
                </div>

                <section
                  aria-labelledby="kuwait-city-tower-handover-heading"
                  data-tower-handover-generator="true"
                  data-kcroc-surface="light"
                  data-kcroc-form="true"
                  className="mt-5 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="max-w-xl">
                      <span className="inline-flex rounded-md bg-orange-50 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-amber-900">
                        Sharq · Qibla · Mirqab · Dasman · Bneid Al-Gar
                      </span>
                      <h3 id="kuwait-city-tower-handover-heading" className="mt-2 text-xl font-black text-slate-950 sm:text-2xl">
                        Arrange office pickup in Kuwait City
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
                        Share the building, device and contact details to prepare a WhatsApp pickup request.
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-semibold text-amber-900">
                      Free pickup &amp; delivery
                    </span>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-semibold text-slate-900">
                      District
                      <select
                        value={towerHandover.district}
                        onChange={(event) => updateTowerHandover('district', event.target.value)}
                        className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-500 bg-white px-3 text-base text-slate-950 outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20"
                      >
                        {postalZoneOptions.map((zone) => (
                          <option key={zone.name} value={zone.name}>{zone.name} ({zone.postalCode})</option>
                        ))}
                        <option value="Al-Sawaber">Al-Sawaber (15300)</option>
                      </select>
                    </label>
                    <label className="block text-sm font-semibold text-slate-900">
                      Street / block / building
                      <input
                        value={towerHandover.building}
                        onChange={(event) => updateTowerHandover('building', event.target.value)}
                        placeholder="Building name, street or block"
                        className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-500 bg-white px-3 text-base text-slate-950 placeholder:text-slate-600 outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20"
                      />
                    </label>
                    <label className="block text-sm font-semibold text-slate-900">
                      Tower / floor / suite
                      <input
                        value={towerHandover.floor}
                        onChange={(event) => updateTowerHandover('floor', event.target.value)}
                        placeholder="Tower, floor or suite"
                        className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-500 bg-white px-3 text-base text-slate-950 placeholder:text-slate-600 outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20"
                      />
                    </label>
                    <label className="block text-sm font-semibold text-slate-900">
                      Reception / IT contact
                      <input
                        value={towerHandover.contact}
                        onChange={(event) => updateTowerHandover('contact', event.target.value)}
                        placeholder="Contact person or extension"
                        className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-500 bg-white px-3 text-base text-slate-950 placeholder:text-slate-600 outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20"
                      />
                    </label>
                    <label className="block text-sm font-semibold text-slate-900">
                      Device / laptop model
                      <input
                        value={towerHandover.model}
                        onChange={(event) => updateTowerHandover('model', event.target.value)}
                        placeholder="Brand and exact model"
                        className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-500 bg-white px-3 text-base text-slate-950 placeholder:text-slate-600 outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20"
                      />
                    </label>
                    <label className="block text-sm font-semibold text-slate-900">
                      Fault / symptoms
                      <input
                        value={towerHandover.fault}
                        onChange={(event) => updateTowerHandover('fault', event.target.value)}
                        placeholder="No power, screen, charging..."
                        className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-500 bg-white px-3 text-base text-slate-950 placeholder:text-slate-600 outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20"
                      />
                    </label>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a
                      href={towerHandoverWaLink}
                      data-kcroc-action="primary"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleWhatsAppClick('tower_handover_generator')}
                      className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-orange-400 px-4 py-2.5 text-sm font-black text-slate-950 transition hover:bg-orange-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 sm:w-auto"
                    >
                      Send pickup request on WhatsApp
                    </a>
                    <a
                      href={'tel:+' + phone}
                      data-kcroc-action="secondary"
                      onClick={() => handleCallClick('tower_handover_generator')}
                      className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-slate-500 bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 sm:w-auto"
                    >
                      Call KCROC: {phoneDisplay}
                    </a>
                  </div>
                </section>

                <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
                  {(location.localHighlights ?? []).slice(1).map((item, index) => renderLocalHighlightCard(item, index + 1))}
                </div>
              </>
            ) : (
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {(location.localHighlights ?? []).map((item, index) => renderLocalHighlightCard(item, index))}
              </div>
            )
          )}
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section data-kcroc-editorial-panel="location-content" className="py-8 sm:py-14 px-4 sm:px-6 bg-slate-900/20 border-t border-slate-800/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-10 text-white tracking-tight">
            {location.localServicesHeading || `Computer Repair Services in ${location.title}`}
          </h2>
          {['salmiya','kuwait-city','farwaniya','jahra','ahmadi'].includes(location.slug) && (<p data-thermal-inbound="location" className="mb-6 rounded-xl border border-cyan-500/30 bg-slate-900/60 p-4 text-sm leading-7 text-slate-200">Free pickup and delivery from this area; work takes place at our Hawalli laboratory. <Link to="/laptop-cleaning-thermal-paste-kuwait" className="font-bold text-cyan-300 underline underline-offset-4">Laptop dust cleaning &amp; thermal paste service</Link> — 15–20 KWD published guide; thermal paste only when inspection supports it.</p>)}
          {location.localServiceCards?.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {location.localServiceCards.map((card, index) => {
                const previousCategory = location.localServiceCards?.[index - 1]?.category;
                const linkedServices = card.serviceIds.flatMap((serviceId) => {
                  const linked = KCROC_GRAPH.services.find(
                    (service) => service.id === serviceId && service.isActive
                  );
                  return linked ? [linked] : [];
                });
                const cityPricePill = card.serviceIds.includes('srv-screen')
                  ? 'From 30 KWD + Panel'
                  : card.serviceIds.includes('srv-motherboard')
                    ? 'From 25 KWD'
                    : card.serviceIds.includes('srv-macbook')
                      ? 'From 45 KWD'
                      : 'Free Diagnosis';
                return (
                  <React.Fragment key={card.title}>
                    {card.category && card.category !== previousCategory && (
                      <div
                        data-location-service-group={card.category}
                        className="sm:col-span-2 border-b border-slate-800 pb-2 pt-2"
                      >
                        <h3 className="text-lg font-black text-cyan-200">{card.category}</h3>
                      </div>
                    )}
                    <article
                      data-location-service-card="true"
                      data-service-category={card.category ?? 'uncategorized'}
                      className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6 flex flex-col"
                    >
                      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                        <h3 className="text-lg font-bold text-white">{card.title}</h3>
                        {isKuwaitCityPage && (
                          <span className="inline-flex shrink-0 rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-3 py-1 font-mono text-xs font-bold text-cyan-200">
                            {cityPricePill}
                          </span>
                        )}
                      </div>
                      {card.summary && (
                        <p className="mb-4 text-sm leading-6 text-slate-400">{card.summary}</p>
                      )}
                      <div className="space-y-3 text-sm leading-6">
                        <p className="text-slate-300">
                          <span className={'font-bold ' + (isKuwaitCityPage ? 'text-amber-300' : 'text-cyan-400')}>Problem: </span>{card.problem}
                        </p>
                        <p className="text-slate-300">
                          <span className={'font-bold ' + (isKuwaitCityPage ? 'text-cyan-300' : 'text-cyan-400')}>Diagnostic expertise: </span>{card.expertise}
                        </p>
                        <p className="text-slate-300">
                          <span className={'font-bold ' + (isKuwaitCityPage ? 'text-emerald-300' : 'text-cyan-400')}>What to expect: </span>{card.solution}
                        </p>
                      </div>
                      {linkedServices.length > 0 && (
                        <div className="mt-5 pt-4 border-t border-slate-800 flex flex-wrap gap-2">
                          {linkedServices.map((service) => (
                            <Link
                              key={service.id}
                              to={'/' + service.slug}
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                            >
                              {service.title.replace(' Kuwait', '')}
                              <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </article>
                  </React.Fragment>
                );
              })}
            </div>
          ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((service) => {
              const ServiceIcon = SERVICE_ICON_MAP[service.iconKey] || Wrench;
              return (
                <Link
                  key={service.id}
                  to={`/${service.slug}`}
                  className="group bg-slate-900/50 p-5 sm:p-6 rounded-2xl border border-slate-800 hover:border-cyan-500 transition-all flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  aria-label={`Learn more about ${service.title}`}
                >
                  <div className="bg-brand-dark border border-slate-800 w-11 h-11 rounded-xl flex items-center justify-center mb-4 shrink-0">
                    <ServiceIcon className="w-5 h-5 text-cyan-500" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-1.5 group-hover:text-cyan-400 transition-colors">
                    {service.title.replace(' Kuwait', '')}
                  </h3>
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
          )}
        </div>
      </section>

      {isKuwaitCityPage && (
        <section
          aria-labelledby="kuwait-city-repair-economics-heading"
          data-repair-economics-matrix="true"
          data-kcroc-editorial-panel="location-economics"
          className="border-t border-slate-800/50 bg-slate-950/75 px-4 py-8 sm:px-6 sm:py-12"
        >
          <div className="container mx-auto max-w-6xl">
            <div className="mb-5 max-w-3xl">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-300">COST / RISK / WORKFLOW</span>
              <h2 id="kuwait-city-repair-economics-heading" className="mt-2 text-2xl font-black text-white sm:text-3xl">Repair Costs & Approval: What to Compare</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">Compare the complete repair path—not only the headline price—before approving work.</p>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-slate-800">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <caption className="sr-only">Repair approach, logistics, storage handling and quote clarity for Kuwait City computer repairs</caption>
                <thead className="bg-slate-900 text-xs uppercase tracking-wide text-slate-300">
                  <tr>
                    <th scope="col" className="w-[19%] px-4 py-4">Decision factor</th>
                    <th scope="col" className="w-[38%] px-4 py-4">Questions to ask before choosing a repair option</th>
                    <th scope="col" className="px-4 py-4 text-cyan-200">KCROC component-level lab · Hawalli Shop 19</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  <tr className="align-top">
                    <th scope="row" className="px-4 py-4 font-bold text-white">Repair approach</th>
                    <td className="px-4 py-4 leading-6 text-slate-400">Is the recommendation a component-level repair, or a complete motherboard / assembly replacement? What fault evidence supports it?</td>
                    <td className="px-4 py-4 leading-6 text-slate-200">We trace the affected hardware path and assess component-level repair where the board is technically suitable.</td>
                  </tr>
                  <tr className="align-top">
                    <th scope="row" className="px-4 py-4 font-bold text-white">Kuwait City logistics</th>
                    <td className="px-4 py-4 leading-6 text-slate-400">Who arranges collection and return, and are those costs included in the quote?</td>
                    <td className="px-4 py-4 leading-6 text-slate-200">Free office, agreed reception or residential pickup and return delivery across the stated service area.</td>
                  </tr>
                  <tr className="align-top">
                    <th scope="row" className="px-4 py-4 font-bold text-white">Storage &amp; privacy</th>
                    <td className="px-4 py-4 leading-6 text-slate-400">Can a removable NVMe / SATA drive be retained, and how are customer files handled during diagnosis?</td>
                    <td className="px-4 py-4 leading-6 text-slate-200">Hardware-only diagnostics. Removable drive retention can be requested for supported Windows models; confirm the exact model and keep a separate backup.</td>
                  </tr>
                  <tr className="align-top">
                    <th scope="row" className="px-4 py-4 font-bold text-white">Price &amp; approval</th>
                    <td className="px-4 py-4 leading-6 text-slate-400">Does the quote separate labour, parts and any additional fees, and can you approve it before paid work begins?</td>
                    <td className="px-4 py-4 leading-6 text-slate-200">Initial diagnostics and pickup / return are free. Motherboard repair starts from 25 KWD, screen labour from 30 KWD plus panel, and MacBook board repair from 45 KWD. Quote confirmed before paid work.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-500">Starting prices are indicative. The final quote depends on the exact model, fault, board condition and compatible-part availability.</p>
          </div>
        </section>
      )}

      {location.localPricingAnchorsPlacement === 'after-services' &&
        (location.localPricingAnchors ?? []).length > 0 &&
        renderLocalPricingAnchors('py-8 sm:py-10 px-4 sm:px-6 border-t border-slate-800/50')}

      {/* Kuwait City-only search intent: describe the real service instead of dumping keyword variants. */}
      {isKuwaitCityPage && (
        <section
          aria-labelledby="kuwait-city-repair-options-heading"
          data-kuwait-city-search-intent="hardware-only"
          data-kcroc-editorial-panel="location-search-intent"
          className="border-t border-slate-800/50 bg-slate-950 px-4 py-10 sm:px-6 sm:py-14"
        >
          <div className="container mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-cyan-300">
                Local hardware repair · Kuwait City
              </span>
              <h2 id="kuwait-city-repair-options-heading" className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">
                Computer Repair Pickup from Kuwait City Homes & Offices
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                If your laptop in Sharq, desktop PC in Qibla (Jibla), or MacBook in Mirqab needs
                repair, arrange free pickup rather than making a workshop trip. We also serve Dasman,
                Safat, Al-Sawaber and Bneid Al-Gar. Diagnosis and approved repair take place at our
                Hawalli lab, with free return delivery. Send your building name and location pin for
                a confirmed collection window.
              </p>
            </div>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
                <h3 className="text-lg font-bold text-white">Laptop repair &amp; service</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Windows laptop repairs for Dell, HP, Lenovo, ASUS, Acer and MSI: charging
                  ports, broken screens, overheating, hinges, batteries and no-power faults.
                  We test the hardware before proposing a replacement.
                </p>
                <Link to="/laptop-repair-kuwait" className="mt-4 inline-flex min-h-10 items-center text-sm font-bold text-cyan-300 underline underline-offset-4 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                  Laptop repair in Kuwait
                </Link>
              </article>
              <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
                <h3 className="text-lg font-bold text-white">Desktop PC repair</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Desktop computer repair for hardware faults including power failure,
                  startup issues, cooling problems and motherboard diagnostics. Arrange
                  collection for an office PC or home computer in Kuwait City.
                </p>
                <Link to="/desktop-pc-repair-kuwait" className="mt-4 inline-flex min-h-10 items-center text-sm font-bold text-cyan-300 underline underline-offset-4 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                  Desktop and PC repair
                </Link>
              </article>
              <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
                <h3 className="text-lg font-bold text-white">Apple MacBook repair</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Independent MacBook Air and MacBook Pro hardware service for power,
                  charging, screen and motherboard faults, including component-level
                  diagnosis where technically appropriate.
                </p>
                <Link to="/macbook-repair-kuwait" className="mt-4 inline-flex min-h-10 items-center text-sm font-bold text-cyan-300 underline underline-offset-4 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                  MacBook repair in Kuwait
                </Link>
              </article>
            </div>
            <p className="mt-6 max-w-4xl text-sm leading-7 text-slate-400">
              KCROC is an independent computer and laptop repair provider, not an
              Apple-authorized or Dell-authorized service center. Kuwait City is a collection
              area, not a separate walk-in laptop repair center. Our physical repair shop is
              <Link to="/location/hawalli" className="ml-1 font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-200">in Hawalli</Link>,
              open daily 10:00 AM–10:00 PM; pickup appointments depend on confirmed availability.
              For broader coverage, see <Link to="/computer-repair-kuwait" className="font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-200">computer repair across Kuwait</Link>.
            </p>
          </div>
        </section>
      )}

      {/* ─── PROBLEMS WE FIX ─── */}
      <section data-kcroc-editorial-panel="location-content" className="py-8 sm:py-14 px-4 sm:px-6 border-t border-slate-800/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-10 text-white tracking-tight">
            Common Computer &amp; Laptop Problems We Fix in {location.title}
          </h2>
          {location.localProblemDiagnostics?.length ? (
            <div className="overflow-x-auto rounded-2xl border border-slate-800">
              <table className="w-full min-w-[1040px] border-collapse text-left text-sm" data-farwaniya-triage-table="true">
                <caption className="sr-only">Common Farwaniya laptop symptoms, possible hardware causes, lab checks and guide rates</caption>
                <thead className="bg-slate-900/80 text-xs uppercase tracking-wide text-slate-300">
                  <tr>
                    <th scope="col" className="px-4 py-3">Symptom</th>
                    <th scope="col" className="px-4 py-3">Likely hardware cause</th>
                    <th scope="col" className="px-4 py-3">How our Hawalli lab checks it</th>
                    <th scope="col" className="px-4 py-3">Guide rate</th>
                    <th scope="col" className="px-4 py-3">Quick action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {location.localProblemDiagnostics.map((item) => {
                    const linkedProblem = problems.find((problem) => problem.id === item.problemId);
                    const symptomMessage = `Hi KCROC, I am in Farwaniya and need free pickup. Device / model: ____. Symptom: ${item.symptom}. Area / block: ____. Please arrange collection and advise the diagnostic next step.`;
                    const symptomWhatsApp = `https://wa.me/${phone}?text=${encodeURIComponent(symptomMessage)}`;
                    return (
                      <tr key={item.problemId} data-farwaniya-triage-row="true" className="align-top">
                        <th scope="row" className="px-4 py-4 font-semibold text-white">
                          {item.symptom}
                          {linkedProblem && (
                            <Link to={`/${linkedProblem.slug}`} className="mt-2 block text-xs font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-200">
                              Troubleshooting guide
                            </Link>
                          )}
                        </th>
                        <td className="px-4 py-4 leading-6 text-slate-300">{item.likelyCause}</td>
                        <td className="px-4 py-4 leading-6 text-slate-400">{item.labCheck}</td>
                        <td className="px-4 py-4 leading-6 font-semibold text-cyan-200">{item.startingRate}</td>
                        <td className="px-4 py-4">
                          <a
                            href={symptomWhatsApp}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => handleWhatsAppClick('symptom_triage')}
                            className="inline-flex min-h-10 items-center justify-center rounded-lg bg-cyan-500 px-3 py-2 text-xs font-black text-slate-950 transition hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                          >
                            WhatsApp this symptom
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="scroll-row gap-3 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-3">
              {problems.map((problem) => (
                <Link
                  key={problem.id}
                  to={`/${problem.slug}`}
                  data-location-problem-link="true"
                  className="scroll-row-item w-[80%] sm:w-auto flex items-center gap-3 bg-slate-900/40 hover:bg-slate-900/70 border border-slate-800 hover:border-cyan-500/40 rounded-xl px-4 py-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {isKuwaitCityPage && (
                    <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.55)] motion-safe:animate-pulse" aria-hidden="true" />
                  )}
                  <Wrench className="w-4 h-4 text-cyan-500 shrink-0" aria-hidden="true" />
                  <span className="text-sm text-slate-200 font-medium">{LOCATION_PROBLEM_LABEL_OVERRIDES[location.slug]?.[problem.id] ?? problem.title}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── BRANDS ─── */}
      <section data-kcroc-editorial-panel="location-content" className="py-8 sm:py-14 px-4 sm:px-6 bg-slate-900/20 border-t border-slate-800/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-10 text-white tracking-tight">
            Laptop Brands We Repair for {location.title} Customers
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                to={`/${brand.slug}`}
                data-location-brand-link="true"
                className="text-center bg-slate-900/50 hover:bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 rounded-xl px-3 py-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span className="block text-sm font-bold text-white">{brand.brandName}</span>
                {isKuwaitCityPage && KUWAIT_CITY_BRAND_FAMILIES[brand.brandName.toLowerCase()] && (
                  <span className="mt-1 block font-mono text-[10px] text-slate-500">
                    {KUWAIT_CITY_BRAND_FAMILIES[brand.brandName.toLowerCase()]}
                  </span>
                )}
              </Link>
            ))}
            <Link
              to="/macbook-repair-kuwait"
              data-premium-light-card="true"
              className="text-center bg-slate-900/50 hover:bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 rounded-xl px-3 py-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span className="block text-sm font-bold text-white">Apple</span>
              {isKuwaitCityPage && (
                <span className="mt-1 block font-mono text-[10px] text-slate-500">MacBook Air / Pro</span>
              )}
            </Link>
          </div>
        </div>
      </section>

      {/* ─── INSIDE OUR WORKSHOP (GALLERY) ─── */}
      <section data-kcroc-editorial-panel="location-content" className="py-8 sm:py-14 px-4 sm:px-6 border-t border-slate-800/50">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-end justify-between gap-4 mb-6 sm:mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Where Your {location.title} Repair Happens
              </h2>
              <p className="text-slate-400 text-sm mt-2 max-w-2xl">
                Devices collected from {location.title} are repaired at our central Hawalli
                workshop by the same team, then delivered back to you free of charge.
              </p>
            </div>
            <Link
              to="/gallery"
              className="hidden sm:inline-flex items-center text-sm font-bold text-cyan-500 hover:text-cyan-400 shrink-0"
            >
              View Full Gallery <CheckCircle2 className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {WORKSHOP_GALLERY_IMAGES.map((original, index) => {
              const img = original.src === location.contentImage?.src
                ? { ...IMAGES.brand.shopEntrance, caption: 'Entrance to the central Hawalli workshop' }
                : original;
              return (
              <div
                key={img.src}
                className="group relative rounded-xl overflow-hidden border border-slate-800 aspect-[4/3]"
              >
                {isKuwaitCityPage && (
                  <span className="absolute left-2 top-2 z-10 rounded-md border border-cyan-300/25 bg-slate-950/85 px-2 py-1 font-mono text-[9px] font-bold tracking-[0.12em] text-cyan-200 backdrop-blur">
                    {KUWAIT_CITY_GALLERY_TAGS[index]}
                  </span>
                )}
                <img
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <p className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-dark/90 to-transparent text-[11px] sm:text-xs text-slate-200 px-3 py-2">
                  {img.caption}
                </p>
              </div>
              );
            })}
          </div>
          <Link
            to="/gallery"
            className="sm:hidden mt-6 inline-flex items-center text-sm font-bold text-cyan-500 hover:text-cyan-400"
          >
            View Full Gallery <CheckCircle2 className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      {process && (
        <section data-kcroc-editorial-panel="location-content" className="py-8 sm:py-14 px-4 sm:px-6 bg-slate-900/20 border-t border-slate-800/50">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-10 text-white tracking-tight">
              How Computer Repair Works in {location.title}
            </h2>
            {isKuwaitCityPage && (
              <div
                aria-label="Collection and repair flow: Kuwait City pickup, Hawalli Shop 19, and return delivery"
                className="mb-6 grid gap-3 rounded-xl border border-cyan-400/15 bg-slate-950/70 p-4 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center"
              >
                <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-cyan-200">01 / KUWAIT CITY COLLECTION</span>
                <span className="hidden h-px w-10 bg-gradient-to-r from-cyan-400/80 to-cyan-400/20 motion-safe:animate-pulse sm:block" aria-hidden="true" />
                <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-cyan-200">02 / HAWALLI SHOP 19</span>
                <span className="hidden h-px w-10 bg-gradient-to-r from-cyan-400/80 to-cyan-400/20 motion-safe:animate-pulse sm:block" aria-hidden="true" />
                <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-cyan-200">03 / RETURN DELIVERY</span>
                <div className="col-span-full h-px origin-left bg-gradient-to-r from-cyan-400/80 via-cyan-300/35 to-transparent motion-safe:animate-pulse sm:hidden" aria-hidden="true" />
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {process.steps.map((step) => (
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
      )}

      {/* ─── PICKUP COVERAGE ─── */}
      <section data-kcroc-editorial-panel="location-content" className="py-8 sm:py-14 px-4 sm:px-6 border-t border-slate-800/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-10 text-white tracking-tight">
            {location.localPickupHeading || `Free Pickup From ${location.title} — Repaired in Hawalli`}
          </h2>
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="bg-cyan-500/10 p-3 rounded-full shrink-0">
                  <Building2 className="text-cyan-400 w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">
                    {location.slug === 'mahboula' ? 'Doorstep Collection Along the Southern Coastal Corridor' : 'No Shop Visit Needed'}
                  </h3>
                  <p className="text-slate-400 text-sm">
                    {location.slug === 'mahboula' ? (
                      <>Book free collection from Mahboula and nearby coastal districts, then receive the repaired and tested device back at your door. Your device is processed at our Hawalli laboratory: {location.landmark.replace(/^Mobile Dispatch Area\s*\([^:]*:\s*/, '').replace(/\)\s*$/, '')}.</>
                    ) : (
                      <>
                        KCROC does not operate a walk-in storefront in {location.title}. We arrange free collection from {location.serviceAreas.join(', ')} and return the repaired device after testing. All physical diagnosis and repair take place at our central Hawalli lab: Ibn Khaldoun St, Al Mullah Complex, Basement Shop 19. Share your block, street or building details and WhatsApp location pin so the team can confirm the collection point and window.
                      </>
                    )}
                  </p>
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
                    {logisticsUsp?.description || `Free pickup and delivery across ${location.title} and all Kuwait governorates.`}
                  </p>
                </div>
              </div>
              {nearbyAreas.length > 0 && (
                <div className="flex items-start gap-4">
                  <div className="bg-cyan-500/10 p-3 rounded-full shrink-0">
                    <MapPin className="text-cyan-400 w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">Areas We Cover Near {location.title}</h3>
                    <p className="text-slate-400 text-sm">{nearbyAreas.join(', ')}</p>
                  </div>
                </div>
              )}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black" asChild>
                  <a href={WA_LINK} target="_blank" rel="noopener noreferrer" onClick={() => handleWhatsAppClick('coverage_section')}>
                    <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" /> WhatsApp a Technician
                  </a>
                </Button>
                <Button variant="outline" className="border-slate-700 text-white hover:bg-slate-800" asChild>
                  <Link to="/book" onClick={() => handleBookClick('coverage_section')}>
                    <Truck className="mr-2 h-4 w-4" aria-hidden="true" /> Book Free Pickup
                  </Link>
                </Button>
              </div>
              <p className="text-sm text-slate-500">
                Looking for a computer repair technician near you?{' '}
                <Link to="/near-me" className="font-semibold text-cyan-300 hover:text-cyan-200 underline underline-offset-2">
                  See computer repair near me options
                </Link>.
              </p>
            </div>
            <MapComponent />
          </div>
        </div>
      </section>

      {/* ─── OTHER AREAS WE SERVE ─── */}
      {displayedOtherLocations.length > 0 && (
        <section data-kcroc-editorial-panel="location-content" className="py-8 sm:py-14 px-4 sm:px-6 bg-slate-900/20 border-t border-slate-800/50">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-2xl sm:text-3xl font-black mb-4 text-white tracking-tight">
              Free Pickup &amp; Delivery Across Kuwait
            </h2>
            <p className="text-slate-400 text-sm mb-6 max-w-2xl">
              {location.slug === 'mishref' ? (
                <>If your pickup address is in Bayan, see our{' '}
                  <Link to="/location/bayan" className="font-semibold text-cyan-300 hover:text-cyan-200 underline underline-offset-2">
                    Bayan computer repair page
                  </Link>. Our Hawalli workshop also offers pickup in these areas:</>
              ) : (
                <>{location.title} is one of many areas we serve from our central Hawalli workshop, including:</>
              )}
            </p>
            <div className="flex flex-wrap gap-3">
              {displayedOtherLocations.map((loc) => (
                <Link
                  key={loc.id}
                  to={`/location/${loc.slug}`}
                  className="px-4 py-2 rounded-full bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 text-slate-200 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {loc.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── WHY KCROC ─── */}
      <section data-kcroc-editorial-panel="location-content" className="py-8 sm:py-14 px-4 sm:px-6 border-t border-slate-800/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-10 text-white tracking-tight">
            Why KCROC
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
              <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 sm:col-span-2 lg:col-span-2">
                <ShieldCheck className="w-5 h-5 text-cyan-400 mb-3" aria-hidden="true" />
                <h3 className="text-white font-bold mb-1.5">{noFixNoFee.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{noFixNoFee.description}</p>
              </div>
            )}
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 sm:col-span-2 lg:col-span-2">
              <Zap className="w-5 h-5 text-cyan-400 mb-3" aria-hidden="true" />
              <h3 className="text-white font-bold mb-1.5">
                {trustBadges?.find((b) => b.id === 'badge-esd')?.title || 'ESD-Safe Lab'}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                All micro-soldering and board work happens on grounded, static-controlled
                workstations at our Hawalli workshop.
              </p>
            </div>
          </div>
        </div>
      </section>

      {location.localScopeNotice && (
        <section aria-labelledby="local-scope-notice-heading" data-kcroc-editorial-panel="location-scope" className="px-4 sm:px-6 pb-8">
          <div className="container mx-auto max-w-6xl rounded-2xl border border-slate-700 bg-slate-900/45 p-5 sm:p-6">
            <h2 id="local-scope-notice-heading" className="text-lg font-black text-white">
              {location.localScopeNotice.heading}
            </h2>
            <p className="mt-2 max-w-5xl text-sm leading-6 text-slate-400">{location.localScopeNotice.body}</p>
          </div>
        </section>
      )}

      {/* ─── REVIEWS / SOCIAL PROOF (only if a review exists for this location) ─── */}
      {localReview && reviews && (
        <section data-kcroc-editorial-panel="location-content" className="py-8 sm:py-14 px-4 sm:px-6 bg-slate-900/20 border-t border-slate-800/50">
          <div className="container mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Star className="w-5 h-5 text-cyan-400 fill-cyan-400" aria-hidden="true" />
              <span className="text-xl font-black text-white">{reviews.aggregateRating.ratingValue}</span>
              <span className="text-slate-500 text-sm">
                · Google rating · view current reviews
              </span>
            </div>
            <blockquote className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8">
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed mb-4">
                &ldquo;{localReview.text}&rdquo;
              </p>
              <footer className="text-sm text-slate-500">
                — {localReview.name}, {localReview.location} · {localReview.device}
              </footer>
            </blockquote>
          </div>
        </section>
      )}

      {!localReview && location.reviewAttribution === 'central-hawalli-lab' && centralLabReviews.length > 0 && reviews && (
        <section
          data-central-lab-reviews="true"
          data-kcroc-editorial-panel="location-reviews"
          className="py-8 sm:py-14 px-4 sm:px-6 bg-slate-900/20 border-t border-slate-800/50"
        >
          <div className="container mx-auto max-w-5xl">
            <div className="mb-7 text-center">
              <div className="mb-2 flex items-center justify-center gap-2">
                <Star className="h-5 w-5 fill-cyan-400 text-cyan-400" aria-hidden="true" />
                <span className="text-xl font-black text-white">{reviews.aggregateRating.ratingValue}</span>
                <span className="text-sm text-slate-500">Google rating</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Google Reviews for Our Central Hawalli Repair Lab
              </h2>
              <p className="mx-auto mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                These verified reviews describe the Hawalli workshop that handles Mishref pickups; they are not presented as testimonials from Mishref customers.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {centralLabReviews.map((review) => (
                <blockquote
                  key={review.name + review.time}
                  data-central-lab-review="true"
                  className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
                >
                  <p className="flex-1 text-sm leading-relaxed text-slate-200">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <footer className="mt-5 text-sm text-slate-400">
                    <span className="font-semibold text-white">{review.name}</span>
                    <span className="mt-1 block">{review.location} · {review.device} · {review.time}</span>
                    {review.sourceUrl && (
                      <a
                        href={review.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex min-h-10 items-center text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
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
      <section data-kcroc-editorial-panel="location-content" className="py-8 sm:py-14 px-4 sm:px-6 border-t border-slate-800/50">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-10 text-white text-center tracking-tight">
            Frequently Asked Questions
          </h2>
          <div data-kcroc-faq-list="true" className="space-y-2.5">
            {localFaqs.map((faq) => {
              if (isKuwaitCityPage) {
                return (
                  <details
                    key={faq.id}
                    id={faq.id}
                    data-kuwait-city-faq="true"
                    data-kcroc-faq-item="true"
                    className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 open:border-cyan-400/25"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-left marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400 sm:px-6 [&::-webkit-details-marker]:hidden">
                      <span className="text-sm font-semibold text-white sm:text-base">{faq.question}</span>
                      <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <div className="px-5 pb-4 text-sm leading-relaxed text-slate-400 sm:px-6">
                      {faq.answer}
                    </div>
                  </details>
                );
              }

              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} data-kcroc-faq-item="true" className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    id={`${faq.id}-trigger`}
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-panel`}
                    onClick={() => {
                      const nextOpen = isOpen ? null : faq.id;
                      setOpenFaqId(nextOpen);
                      if (nextOpen) {
                        trackConversion('faq_expand', {
                          cta_name: `${location.slug}_faq`,
                          button_position: 'faq_section',
                          entity_id: location.id,
                          entity_type: 'Location',
                          entity_slug: location.slug,
                        });
                      }
                    }}
                    className="w-full flex items-center justify-between gap-3 text-left px-5 sm:px-6 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-2xl"
                  >
                    <span className="text-white font-semibold text-sm sm:text-base">{faq.question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {/* Keep answers in the prerendered DOM; hidden controls only visual expansion.
                      FAQPage JSON-LD above is generated from the same localFaqs array. */}
                  <div
                    id={`${faq.id}-panel`}
                    role="region"
                    aria-labelledby={`${faq.id}-trigger`}
                    hidden={!isOpen}
                    className="text-slate-400 text-sm leading-relaxed px-5 sm:px-6 pb-4"
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── KUWAIT-WIDE SERVICE LINKS (consolidates head-term signals) ─── */}
      <section className="px-4 sm:px-6 pb-4">
        <p className="container mx-auto max-w-4xl text-center text-sm sm:text-base text-slate-400">
          Part of KCROC's Kuwait-wide service: see our main{' '}
          <Link to="/laptop-repair-kuwait" className="text-cyan-400 hover:text-cyan-300 font-semibold">laptop repair in Kuwait</Link>
          {' '}and{' '}
          <Link to="/computer-repair-kuwait" className="text-cyan-400 hover:text-cyan-300 font-semibold">computer repair in Kuwait</Link>
          {' '}pages for prices, repair types and warranty.
        </p>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section data-kcroc-editorial-panel="location-conversion" className="py-12 sm:py-20 px-4 sm:px-6 border-t border-slate-800/50 text-center">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-slate-900/40 backdrop-blur-lg border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
              Ready to fix your device?
            </h2>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto text-sm sm:text-base">
              Book a free pickup from {location.title}, or send us your device model and symptoms on
              WhatsApp to arrange pickup and a bench inspection at our Hawalli lab.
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
          </div>
        </div>
      </section>
    </div>
  );
}

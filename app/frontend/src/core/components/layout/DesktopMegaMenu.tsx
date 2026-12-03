// File: app/frontend/src/core/components/layout/DesktopMegaMenu.tsx
import React, { useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { isArabicPath, localizedSitePath } from '../../../utils/locale';
import {
  Apple,
  Laptop,
  Gamepad2,
  Cpu,
  Monitor,
  BatteryWarning,
  HardDrive,
  ShieldCheck,
  Wrench,
  MapPin,
  Phone,
  ArrowUpRight,
  ChevronRight,
  MessageCircle,
  Sparkles,
  BookOpen,
  Newspaper,
  Search,
  Thermometer,
  CircleDollarSign,
  Droplets,
  Keyboard,
  Power,
  Gauge,
  CheckCircle2,
} from 'lucide-react';
import { MegaMenuConfig, NavEntity } from '../../navigation/types';
import { useAnalytics } from '../../analytics/AnalyticsProvider';
import { NAV_GRAPH } from '../../../data/navGraph.generated';
import StructuredMegaMenuContent from './StructuredMegaMenuContent';
import CompactMegaMenuContent from './CompactMegaMenuContent';
import { localizeMenuCopy } from './arabicMenuCopy';

const ICON_REGISTRY: Record<string, React.ElementType> = {
  apple: Apple,
  laptop: Laptop,
  gaming: Gamepad2,
  cpu: Cpu,
  monitor: Monitor,
  battery: BatteryWarning,
  hardDrive: HardDrive,
  'hard-drive': HardDrive,
  shield: ShieldCheck,
  wrench: Wrench,
  'map-pin': MapPin,
  search: Search,
  thermometer: Thermometer,
  'circle-dollar-sign': CircleDollarSign,
  'book-open': BookOpen,
  'newspaper': Newspaper,
};
const getIcon = (key: string) => ICON_REGISTRY[key] ?? Wrench;

const MENU_META: Record<string, {
  eyebrow: string;
  subtitle: string;
  allLabel: string;
  allHref: string;
  featureLabel: string;
}> = {
  services_mega: {
    eyebrow: 'ALL SERVICES',
    subtitle: 'Browse the complete KCROC service catalogue by device and repair type.',
    allLabel: 'View all services',
    allHref: '/services',
    featureLabel: 'Popular repair services',
  },
  repairs_mega: {
    eyebrow: 'REPAIR HELP',
    subtitle: 'Start with a common symptom, then find the right repair path, pricing or pickup option.',
    allLabel: 'Explore repair services',
    allHref: '/services',
    featureLabel: 'Common repair issues',
  },
  brands_mega: {
    eyebrow: 'SUPPORTED BRANDS',
    subtitle: 'Major laptop and computer brands supported by KCROC, with component-level diagnostics when the board is repairable.',
    allLabel: 'View all brands',
    allHref: '/brands',
    featureLabel: 'Most searched brands',
  },
  problems_mega: {
    eyebrow: 'COMMON PROBLEMS',
    subtitle: 'Start with the symptom. Find likely causes, safe checks and the right repair path without guessing.',
    allLabel: 'Browse all problems',
    allHref: '/problems',
    featureLabel: 'Most common issues',
  },
  pricing_mega: {
    eyebrow: 'REPAIR PRICING',
    subtitle: 'Transparent starting points with diagnosis first. Final pricing depends on the exact model and fault.',
    allLabel: 'See full price list',
    allHref: '/pricing',
    featureLabel: 'Common services',
  },
  blog_mega: {
    eyebrow: 'TECH BLOG',
    subtitle: 'Practical explainers, buyer guidance and current Windows, laptop and PC topics written for real users.',
    allLabel: 'Read all articles',
    allHref: '/blog',
    featureLabel: 'Featured articles',
  },
  news_mega: {
    eyebrow: 'TECH NEWS',
    subtitle: 'Current Windows, hardware, gaming, Apple, cybersecurity and AI news — with practical technician context.',
    allLabel: 'Read all news',
    allHref: '/news',
    featureLabel: 'Latest news',
  },
  guides_mega: {
    eyebrow: 'TROUBLESHOOTING GUIDES',
    subtitle: 'Symptom-first guides for diagnosing common laptop and computer problems before you decide what to do next.',
    allLabel: 'Browse all guides',
    allHref: '/guides',
    featureLabel: 'Start with a popular guide',
  },
  locations_mega: {
    eyebrow: 'KUWAIT LOCATIONS & SERVICE AREAS',
    subtitle: 'Browse KCROC location pages across Kuwait, including the Hawalli repair lab and pickup-and-delivery service areas.',
    allLabel: 'View all areas',
    allHref: '/locations',
    featureLabel: 'Popular service areas',
  },
  about_mega: {
    eyebrow: 'KCROC',
    subtitle: 'Meet the team, see the workshop and find the right service area across Kuwait.',
    allLabel: 'About KCROC',
    allHref: '/about',
    featureLabel: 'About the company',
  },
  gallery_mega: {
    eyebrow: 'KCROC REPAIR GALLERY',
    subtitle: 'Explore the workshop, repair capabilities and practical next steps for your device.',
    allLabel: 'View repair gallery',
    allHref: '/gallery',
    featureLabel: 'Repair work & next steps',
  },
};

const getMeta = (id: string) => MENU_META[id] ?? {
  eyebrow: 'KCROC',
  subtitle: 'Component-level computer repair, diagnostics and practical technical guidance.',
  allLabel: 'Explore',
  allHref: '/',
  featureLabel: 'Featured',
};

const getEntityHref = (entity: NavEntity) => `/${entity.slug}`;

const truncate = (value: string, max = 112) => {
  const clean = value.trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trimEnd()}…`;
};

const getMoreItems = (config: MegaMenuConfig) => {
  const featuredSlugs = new Set((config.featured ?? []).map(item => item.slug));
  return config.sections.flatMap(section => section.items).filter(item => !featuredSlugs.has(item.slug));
};

const getIndexItem = (config: MegaMenuConfig) => {
  const candidates = config.sections.flatMap(section => section.items);
  return candidates.find(item => item.entityType === 'Page' && /^(services|brands|problems|pricing|blog|news|guides)$/.test(item.slug)) ?? null;
};

interface Props {
  isOpen: boolean;
  panelLeft: number;
  headerHeight: number;
  config: MegaMenuConfig;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClose: () => void;
}

export default function DesktopMegaMenu({ isOpen, panelLeft, headerHeight, config, onMouseEnter, onMouseLeave, onClose }: Props) {
  const { pathname } = useLocation();
  const route = (path: string) => localizedSitePath(path, isArabicPath(pathname) ? 'ar' : 'en');
  const panelRef = useRef<HTMLDivElement>(null);
  const { trackConversion } = useAnalytics();
  const phoneDigits = NAV_GRAPH.business!.telephone.replace(/\D/g, '');
  const phoneDisplay = phoneDigits.startsWith('965') ? `+965 ${phoneDigits.slice(3)}` : `+${phoneDigits}`;
  const meta = localizeMenuCopy(config.id, getMeta(config.id), isArabicPath(pathname));
  const moreItems = getMoreItems(config);
  const indexItem = getIndexItem(config);
  const allHref = indexItem ? getEntityHref(indexItem) : meta.allHref;
  const allLabel = indexItem ? meta.allLabel : meta.allLabel;
  const isServiceMenu = config.id === 'services_mega';
  const isServiceAreaMenu = config.id === 'locations_mega';
  const isResourcesMenu = config.id === 'resources_mega';
  // Services, Blog and Guides list EVERY page in one compact, scrollbar-free grid.
  const isCompactMenu = ['services_mega', 'blog_mega', 'guides_mega'].includes(config.id);
  const isStructuredMenu = ['problems_mega', 'pricing_mega'].includes(config.id);
  const panelWidth = isResourcesMenu ? 240 : isServiceMenu ? 940 : isServiceAreaMenu ? 1100 : isStructuredMenu || isCompactMenu ? 1120 : 1040;

  const getClampedLeft = () => {
    if (typeof window === 'undefined') return '50%';
    const safePadding = 20;
    const minLeft = panelWidth / 2 + safePadding;
    const maxLeft = window.innerWidth - panelWidth / 2 - safePadding;
    const clamped = Math.max(minLeft, Math.min(panelLeft || window.innerWidth / 2, maxLeft));
    return `${clamped}px`;
  };

  const prefetchRoute = (slug: string) => {
    if (typeof document === 'undefined') return;
    const existing = document.head.querySelector(`link[rel="prefetch"][href="/${slug}"]`);
    if (existing) return;
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = `/${slug}`;
    document.head.appendChild(link);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isOpen || !panelRef.current) return;

    const focusable = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    );
    const activeIndex = focusable.indexOf(document.activeElement as HTMLElement);

    if (isResourcesMenu && activeIndex < 0 && document.activeElement?.getAttribute('aria-controls') !== `mega-menu-${config.id}`) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      requestAnimationFrame(() => {
        document.querySelector<HTMLElement>(`[aria-controls="mega-menu-${config.id}"]`)?.focus();
      });
      return;
    }

    if (focusable.length === 0) return;

    if (e.key === 'ArrowDown' || e.key === (isArabicPath(pathname) ? 'ArrowLeft' : 'ArrowRight')) {
      e.preventDefault();
      const nextIndex = activeIndex >= 0 ? (activeIndex + 1) % focusable.length : 0;
      focusable[nextIndex]?.focus();
    }

    if (e.key === 'ArrowUp' || e.key === (isArabicPath(pathname) ? 'ArrowRight' : 'ArrowLeft')) {
      e.preventDefault();
      const previousIndex = activeIndex > 0 ? activeIndex - 1 : focusable.length - 1;
      focusable[previousIndex]?.focus();
    }
  }, [config.id, isOpen, isResourcesMenu, onClose, pathname]);

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown, isOpen]);

  useEffect(() => {
    if (!isOpen || !panelRef.current) return;
    const trigger = document.querySelector<HTMLElement>(`[aria-controls="mega-menu-${config.id}"]`);
    if (document.activeElement === trigger) {
      requestAnimationFrame(() => {
        panelRef.current?.querySelector<HTMLElement>('a[href], button:not([disabled])')?.focus();
      });
    }
  }, [config.id, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      const trigger = document.querySelector<HTMLElement>(`[aria-controls="mega-menu-${config.id}"]`);
      if (!panelRef.current?.contains(target) && !trigger?.contains(target)) onClose();
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [config.id, isOpen, onClose]);

  if (isResourcesMenu) {
    const ar = isArabicPath(pathname);

    return (
      <div
        ref={panelRef}
        data-premium-chrome="mega-menu"
        id={`mega-menu-${config.id}`}
        role="region"
        aria-label={config.title}
        aria-hidden={!isOpen}
        dir={ar ? 'rtl' : undefined}
        lang={ar ? 'ar-KW' : undefined}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) onClose();
        }}
        style={{ top: headerHeight, left: getClampedLeft(), width: panelWidth }}
        className="fixed z-[9999] -translate-x-1/2"
      >
        <div className="border border-slate-200 bg-white p-2">
          {config.sections.flatMap((section) => section.items).map((item) => {
            const Icon = getIcon(item.iconKey);
            return (
              <Link
                key={item.id}
                to={route(getEntityHref(item))}
                hrefLang={ar ? 'en' : undefined}
                onClick={onClose}
                className="flex min-h-12 items-center gap-3 rounded-lg px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-[#f7f3ed] hover:text-[#814321]"
              >
                <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                {item.title}
              </Link>
            );
          })}
        </div>
      </div>
    );
  }


  if (isStructuredMenu) {
    return (
      <div
        ref={panelRef}
        data-premium-chrome="mega-menu" dir={isArabicPath(pathname) ? "rtl" : undefined} lang={isArabicPath(pathname) ? "ar-KW" : undefined} id={`mega-menu-${config.id}`}
        role="region"
        aria-label={config.title}
        aria-hidden={!isOpen}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        style={{
          position: 'fixed',
          top: '78px',
          left: getClampedLeft(),
          transform: 'translateX(-50%)',
          width: `min(${panelWidth}px, calc(100vw - 32px))`,
          maxHeight: 'calc(100vh - 90px)',
          zIndex: 9999,
        }}
        className={`kcroc-mega-menu-scroll max-h-full overflow-x-hidden overflow-y-auto overscroll-contain transition-all duration-200 motion-reduce:transition-none origin-top ${isOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-[0.985] pointer-events-none'}`}
      >
        <StructuredMegaMenuContent config={config} meta={meta} isOpen={isOpen} onClose={onClose} />
      </div>
    );
  }

  if (isCompactMenu) {
    const compactRootSlug = config.id === 'services_mega' ? 'services' : config.id === 'blog_mega' ? 'blog' : 'guides';
    const compactCtaName = config.id === 'services_mega' ? 'service_matrix_link' : 'mega_menu_structured_link';
    return (
      <div
        ref={panelRef}
        data-premium-chrome="mega-menu" dir={isArabicPath(pathname) ? "rtl" : undefined} lang={isArabicPath(pathname) ? "ar-KW" : undefined} id={`mega-menu-${config.id}`}
        role="region"
        aria-label={config.title}
        aria-hidden={!isOpen}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        style={{
          position: 'fixed',
          top: '78px',
          left: getClampedLeft(),
          transform: 'translateX(-50%)',
          width: `min(${panelWidth}px, calc(100vw - 32px))`,
          maxHeight: 'calc(100vh - 90px)',
          zIndex: 9999,
        }}
        className={`kcroc-mega-menu-scroll max-h-full overflow-x-hidden overflow-y-auto overscroll-contain transition-all duration-200 motion-reduce:transition-none origin-top ${isOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-[0.985] pointer-events-none'}`}
      >
        <CompactMegaMenuContent
          config={config}
          meta={{ eyebrow: meta.eyebrow, allLabel: meta.allLabel, allHref: meta.allHref }}
          rootSlug={compactRootSlug}
          density={isServiceMenu ? 'comfortable' : 'compact'}
          ctaName={compactCtaName}
          isOpen={isOpen}
          onClose={onClose}
        />
      </div>
    );
  }

  if (!config) return null;

  return (
    <div
      ref={panelRef}
      data-premium-chrome="mega-menu" dir={isArabicPath(pathname) ? "rtl" : undefined} lang={isArabicPath(pathname) ? "ar-KW" : undefined} id={`mega-menu-${config.id}`}
      aria-label={config.title}
      aria-hidden={!isOpen}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        position: 'fixed',
        top: '78px',
        left: getClampedLeft(),
        transform: 'translateX(-50%)',
        width: `min(${panelWidth}px, calc(100vw - 32px))`,
        maxHeight: 'calc(100vh - 90px)',
        zIndex: 9999,
      }}
      className={`kcroc-mega-menu-scroll max-h-full overflow-x-hidden overflow-y-auto overscroll-contain transition-all duration-200 motion-reduce:transition-none origin-top ${isOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-[0.985] pointer-events-none'}`}
    >
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.18)]">
        <div className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-[#f3e3d5]/70 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-slate-100/70 blur-3xl" />

        <div className="relative border-b border-slate-200 px-5 py-4 lg:px-6 lg:py-5">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0 max-w-3xl">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8f4f2c]">{meta.eyebrow}</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ead8c7] bg-[#fbf5ef] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#8f4f2c]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Precision repair
                </span>
              </div>
              <div className="flex items-baseline gap-3">
                <h2 className="!m-0 !text-2xl font-black tracking-[-0.035em] text-slate-900 lg:!text-[28px]">{config.title}</h2>
              </div>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{meta.subtitle}</p>
            </div>

            <Link
              to={route(allHref)}
              onMouseEnter={() => prefetchRoute(allHref.replace(/^\//, ''))}
              onClick={() => {
                trackConversion('cta_click', { cta_name: 'mega_menu_view_all', button_position: 'header' });
                onClose();
              }}
              className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-extrabold text-slate-800 transition-all hover:border-[#d7a982] hover:bg-[#fbf5ef] hover:text-[#8f4f2c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c]"
            >
              {allLabel}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {isServiceAreaMenu ? (
          <div className="relative grid min-h-0 grid-cols-1 lg:grid-cols-[1.55fr_1fr]">
            <section className="border-b border-slate-200 p-5 lg:border-b-0 lg:border-e lg:p-6" aria-labelledby={`${config.id}-featured`}>
              <div className="mb-3 flex items-center justify-between gap-3 px-1">
                <div>
                  <p id={`${config.id}-featured`} className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">{meta.featureLabel}</p>
                  <p className="mt-1 text-xs text-slate-400">{config.id === 'locations_mega' ? 'Popular areas first, then every service area in one clean index.' : 'Quick paths to understand KCROC and the service model.'}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(config.featured ?? []).map((entity) => {
                  const Icon = getIcon(entity.iconKey);
                  return (
                    <Link
                      key={entity.slug}
                      to={route(getEntityHref(entity))}
                     
                      tabIndex={isOpen ? 0 : -1}
                      onMouseEnter={() => prefetchRoute(entity.slug)}
                      onClick={() => {
                        trackConversion('cta_click', { cta_name: 'mega_menu_card', button_position: 'header' });
                        onClose();
                      }}
                      className="group flex min-h-[100px] items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm transition-[transform,border-color,background-color] hover:-translate-y-px hover:border-[#e4c7ae] hover:bg-[#fbf5ef]/70 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c]"
                    >
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fbf5ef] text-[#8f4f2c] transition-colors group-hover:bg-[#f3e3d5]">
                        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="pr-2 text-sm font-bold leading-5 text-slate-800 transition-colors group-hover:text-[#8f4f2c]">{entity.title}</p>
                          <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 rtl:group-hover:translate-x-0 group-hover:text-[#8f4f2c] rtl:rotate-180" aria-hidden="true" />
                        </div>
                        <p className="mt-1 text-xs leading-5 text-slate-600">{truncate(entity.description, 94)}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>

            <section className="min-h-0 bg-slate-50/70 p-5 lg:p-6" aria-labelledby={`${config.id}-areas`}>
              <div className="mb-3 flex items-end justify-between gap-3">
                <div>
                  <p id={`${config.id}-areas`} className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">{config.sections[0]?.title ?? (isArabicPath(pathname) ? 'مناطق الخدمة' : 'Service areas')}</p>
                  <p className="mt-1 text-xs text-slate-600">Pickup and delivery coverage across Kuwait.</p>
                </div>
                <MapPin className="h-4 w-4 text-[#8f4f2c]" aria-hidden="true" />
              </div>
              <div className="grid max-h-[350px] grid-cols-2 gap-2 overflow-y-auto pr-1">
                {(config.sections[0]?.items ?? []).map((entity) => (
                  <Link
                    key={entity.slug}
                    to={route(getEntityHref(entity))}
                   
                    tabIndex={isOpen ? 0 : -1}
                    onMouseEnter={() => prefetchRoute(entity.slug)}
                    onClick={() => {
                      trackConversion('cta_click', { cta_name: 'mega_menu_area', button_position: 'header' });
                      onClose();
                    }}
                    className="group flex min-h-11 items-center justify-between gap-2 rounded-xl border border-transparent px-3 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-200 hover:bg-white hover:text-[#8f4f2c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c]"
                  >
                    <span className="truncate">{entity.title}</span>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-700 transition-transform group-hover:translate-x-0.5 rtl:group-hover:translate-x-0 group-hover:text-[#8f4f2c] rtl:rotate-180" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div className="relative max-h-[calc(100vh-280px)] overflow-y-auto p-4 lg:p-5">
            {config.featured?.length ? (
              <section aria-labelledby={`${config.id}-featured`}>
                <div className="mb-3 flex items-end justify-between gap-3 px-1">
                  <div>
                    <p id={`${config.id}-featured`} className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">{meta.featureLabel}</p>
                    <p className="mt-1 text-xs text-slate-600">Quick paths for visitors who already know what they need.</p>
                  </div>
                  <span className="hidden text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400 md:block">{config.featured.length} highlighted</span>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {config.featured.map((entity) => {
                    const Icon = getIcon(entity.iconKey);
                    return (
                      <Link
                        key={entity.slug}
                        to={route(getEntityHref(entity))}
                       
                        tabIndex={isOpen ? 0 : -1}
                        onMouseEnter={() => prefetchRoute(entity.slug)}
                        onClick={() => {
                          trackConversion('cta_click', { cta_name: 'mega_menu_featured', button_position: 'header' });
                          onClose();
                        }}
                        className="group flex min-h-[104px] items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm transition-[transform,border-color,background-color] hover:-translate-y-px hover:border-[#e4c7ae] hover:bg-[#fbf5ef]/70 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c]"
                      >
                        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fbf5ef] text-[#8f4f2c] transition-colors group-hover:bg-[#f3e3d5]">
                          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="pr-2 text-sm font-bold leading-5 text-slate-800 transition-colors group-hover:text-[#8f4f2c]">{entity.title}</p>
                            <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 rtl:group-hover:translate-x-0 group-hover:text-[#8f4f2c] rtl:rotate-180" aria-hidden="true" />
                          </div>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-slate-600">{truncate(entity.description, 110)}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            ) : null}

            {moreItems.length ? (
              <section className="mt-6 border-t border-slate-200 pt-5" aria-labelledby={`${config.id}-more`}>
                <div className="mb-3 flex items-center justify-between gap-3 px-1">
                  <div>
                    <p id={`${config.id}-more`} className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">{isArabicPath(pathname) ? 'شوف المزيد' : 'Explore more'}</p>
                    <p className="mt-1 text-xs text-slate-600">All the other pages in this section, in one compact index.</p>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">{moreItems.length} links</span>
                </div>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {moreItems.map((entity) => {
                    const Icon = getIcon(entity.iconKey);
                    const isIndex = entity.slug === meta.allHref.replace(/^\//, '');
                    return (
                      <Link
                        key={entity.slug}
                        to={route(getEntityHref(entity))}
                        tabIndex={isOpen ? 0 : -1}
                        onMouseEnter={() => prefetchRoute(entity.slug)}
                        onClick={() => {
                          trackConversion('cta_click', { cta_name: isIndex ? 'mega_menu_index' : 'mega_menu_link', button_position: 'header' });
                          onClose();
                        }}
                        className={`group flex min-h-11 items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c] ${isIndex ? 'border border-[#ead8c7] bg-[#fbf5ef] text-[#633b26] hover:border-[#e4c7ae] hover:bg-[#f3e3d5]' : 'border border-transparent text-slate-700 hover:border-slate-200 hover:bg-slate-50 hover:text-[#8f4f2c]'}`}
                      >
                        <Icon className={`h-3.5 w-3.5 shrink-0 ${isIndex ? 'text-[#8f4f2c]' : 'text-slate-400 group-hover:text-[#8f4f2c]'}`} aria-hidden="true" />
                        <span className="min-w-0 flex-1 truncate">{entity.title}</span>
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-700 transition-transform group-hover:translate-x-0.5 rtl:group-hover:translate-x-0 group-hover:text-[#8f4f2c] rtl:rotate-180" aria-hidden="true" />
                      </Link>
                    );
                  })}
                </div>
              </section>
            ) : null}
          </div>
        )}

        <div className="relative flex flex-col gap-2.5 border-t border-slate-200 bg-slate-50 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between lg:px-5">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#ead8c7] bg-[#fbf5ef] text-[#8f4f2c]">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Not sure which option fits?</p>
              <p className="mt-0.5 text-xs leading-5 text-slate-600">Send the model + symptom and a technician can point you to the right page.</p>
            </div>
          </div>
          <a
            href={`https://wa.me/${NAV_GRAPH.business!.telephone}`}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackConversion('cta_click', { cta_name: 'mega_menu_whatsapp', button_position: 'header' })}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-black text-[#062b16] transition-all hover:brightness-105 hover:shadow-[0_0_24px_rgba(37,211,102,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
          >
            {isArabicPath(pathname) ? 'راسل فني على واتساب' : 'WhatsApp a technician'}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

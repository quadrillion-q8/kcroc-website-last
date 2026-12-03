import '../../../styles/kcroc-navigation.css';
// File: app/frontend/src/core/components/layout/Header.tsx
import React, { useState, useRef, useEffect, useCallback, Suspense } from 'react';
import { Link, useLocation, matchPath } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, CalendarCheck, Laptop, Search } from 'lucide-react';
import { NAV_GRAPH } from '../../../data/navGraph.generated';
import { getLocalizedNavigation } from '../../navigation/NavigationCompiler';
import { useAnalytics } from '../../analytics/AnalyticsProvider';
import { Button } from '@/components/ui/button';
import MobileMenu from './MobileMenu';
import { getLanguageSwitchPath, isArabicPath, localizedSitePath } from '../../../utils/locale';
import { isEnglishTechnicalGuideRoute } from '../../../constants/routes';

const DesktopMegaMenu = React.lazy(() => import('./DesktopMegaMenu'));
const SearchBar = React.lazy(() => import('../SearchBar').then(m => ({ default: m.SearchBar })));

const INTENT_OPEN_DELAY = 200;
const INTENT_CLOSE_DELAY = 200;
const RESOURCE_NAV_IDS = new Set(['nav_blog', 'nav_news', 'nav_guides']);

export default function Header() {
  const [activeMegaId, setActiveMegaId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [panelPositions, setPanelPositions] = useState<Record<string, number>>({});
  const [headerHeight, setHeaderHeight] = useState(73);
  const [logoError, setLogoError] = useState(false);

  // 🚀 PERF FIX: DesktopMegaMenu was rendered unconditionally below (inside
  // Suspense, keyed per megaMenuId) so React attempted it on first mount
  // regardless of isOpen — triggering its lazy chunk download on EVERY page
  // load, including mobile, where the desktop nav (and therefore the mega
  // menu) is never even reachable (`hidden xl:flex`). Gate the whole block
  // behind an actual desktop viewport check so mobile visitors never fetch
  // this chunk at all, and desktop visitors only fetch it once mounted
  // post-render instead of blocking the initial critical path.
  const [isDesktopViewport, setIsDesktopViewport] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const navRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchToggleRef = useRef<HTMLButtonElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  
  const location = useLocation();
  const isGlobalEditorialArticle = location.pathname === '/blog/why-8gb-ram-is-no-longer-enough-for-windows-11' || location.pathname === '/blog/why-is-my-laptop-so-slow';
  const isGlobalSlowLaptopGuide = location.pathname === '/blog/why-is-my-laptop-so-slow';
  const isGlobalTechnicalGuide = isEnglishTechnicalGuideRoute(location.pathname);
  const hideConversionActions = isGlobalEditorialArticle || isGlobalTechnicalGuide;
  const isArabicRoute = isArabicPath(location.pathname);
  const isHomepage = /^\/(ar\/?)?$/.test(location.pathname);
  const { trackConversion } = useAnalytics();
  
  const baseNavModel = getLocalizedNavigation(location.pathname);
  const navModel = isGlobalTechnicalGuide
    ? {
        ...baseNavModel,
        header: baseNavModel.header.filter((link) =>
          ['nav_blog', 'nav_news', 'nav_guides', 'nav_about', 'nav_gallery'].includes(link.id)
        ),
      }
    : location.pathname === '/blog/why-is-my-laptop-so-slow'
      ? {
          ...baseNavModel,
          header: baseNavModel.header.filter((link) =>
            !['nav_services', 'nav_problems', 'nav_brands', 'nav_pricing', 'nav_locations'].includes(link.id)
          ),
        }
      : baseNavModel;
  const desktopNavigation = isHomepage
    ? navModel.header.flatMap((link) => {
        if (link.id === 'nav_blog') {
          return [{
            ...link,
            id: 'nav_resources',
            label: navModel.megaMenus.resources_mega.title,
            megaMenuId: 'resources_mega',
          }];
        }
        return RESOURCE_NAV_IDS.has(link.id) ? [] : [link];
      })
    : navModel.header;
  const languageSwitch = getLanguageSwitchPath(location.pathname);
  
  const phoneDigits = NAV_GRAPH.business!.telephone.replace(/\D/g, '');
  const phoneDisplay = phoneDigits.startsWith('965') ? `+965 ${phoneDigits.slice(3)}` : `+${phoneDigits}`;
  const cleanTel = phoneDigits;
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const observer = new ResizeObserver(() => {
      setHeaderHeight(header.offsetHeight);
      const newPositions: Record<string, number> = {};
      Object.entries(navRefs.current).forEach(([id, el]) => {
        if (el) {
          const rect = el.getBoundingClientRect();
          newPositions[id] = Math.round(rect.left + rect.width / 2);
        }
      });
      setPanelPositions(newPositions);
    });
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  const handleMouseEnter = useCallback((megaId: string) => {
    setSearchOpen(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setActiveMegaId(megaId), INTENT_OPEN_DELAY);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setActiveMegaId(null), INTENT_CLOSE_DELAY);
  }, []);

  const handleMegaTriggerKeyDown = useCallback((e: React.KeyboardEvent<HTMLButtonElement>, megaId: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (timerRef.current) clearTimeout(timerRef.current);
      setActiveMegaId(prev => prev === megaId ? null : megaId);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (timerRef.current) clearTimeout(timerRef.current);
      setActiveMegaId(megaId);
      requestAnimationFrame(() => {
        document.querySelector<HTMLElement>(`#mega-menu-${megaId} a[href], #mega-menu-${megaId} button:not([disabled])`)?.focus();
      });
      return;
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      if (timerRef.current) clearTimeout(timerRef.current);
      setActiveMegaId(null);
    }
  }, []);

  useEffect(() => {
    setActiveMegaId(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)');
    setIsDesktopViewport(mq.matches);
    const listener = (e: MediaQueryListEvent) => setIsDesktopViewport(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  useEffect(() => {
    document.body.style.overflow = (mobileOpen || searchOpen) ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen, searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  const handleMobileClose = useCallback(() => {
    setMobileOpen(false);
    // MobileMenu is unmounted on close, so return focus here rather than
    // relying on the menu's unmount cleanup.
    requestAnimationFrame(() => mobileToggleRef.current?.focus());
  }, []);

  return (
    <>
<header data-premium-chrome="header" ref={headerRef} dir={isArabicRoute ? "rtl" : undefined} lang={isArabicRoute ? "ar-KW" : undefined} className={`sticky top-0 z-50 bg-white border-b border-[#ded6ca] transition-shadow duration-200 ${scrolled ? 'shadow-sm' : ''}`}>
        <div className="kcroc-header-inner max-w-[1360px] mx-auto px-4 sm:px-6 xl:px-8 2xl:px-12">
          <div className="flex min-h-[72px] flex-wrap items-center justify-between gap-x-3 gap-y-1 py-1">
            
            <Link to={isArabicRoute ? "/ar" : "/"} className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c] rounded-lg" aria-label={isArabicRoute ? "الصفحة الرئيسية لـ KCROC" : "KCROC Home"}>
              {!logoError ? (
                <img
                  src="/logo-128.webp"
                  srcSet="/logo-128.webp 128w, /logo-256.webp 256w"
                  sizes="64px"
                  alt={isGlobalSlowLaptopGuide || isGlobalTechnicalGuide ? "KCROC Hardware Engineering Lab" : "KCROC — Kuwait Computer Repair On Call"}
                  width="64"
                  height="64"
                  decoding="async"
                  fetchPriority="high"
                  className="h-16 w-16 object-contain drop-shadow-[0_8px_18px_rgba(143,79,44,0.10)]"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className="flex items-center gap-2" aria-hidden="true">
                  <Laptop className="w-6 h-6 text-[#8f4f2c]" />
                  <span className="font-black text-slate-900 text-[21px] tracking-[-0.04em]">KCROC<span className="text-[#8f4f2c]">.</span></span>
                </span>
              )}
            </Link>

            <nav aria-label={isArabicRoute ? "التنقل الرئيسي" : "Main navigation"} className="hidden min-w-0 flex-wrap items-center gap-0.5 xl:flex 2xl:gap-1">
              {desktopNavigation.map(link => {
                const isGraphMatch = !!matchPath({ path: link.href, end: false }, location.pathname);

                if (link.hasMega && link.megaMenuId) {
                  const isOpen = activeMegaId === link.megaMenuId;
                  return (
                    <div key={link.id} className="relative" onMouseEnter={() => handleMouseEnter(link.megaMenuId!)} onMouseLeave={handleMouseLeave}>
                      <button
                        ref={el => { navRefs.current[link.megaMenuId!] = el; }}
                        type="button"
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        aria-controls={`mega-menu-${link.megaMenuId}`}
                        onClick={() => {
                          if (timerRef.current) clearTimeout(timerRef.current);
                          setSearchOpen(false);
                          setActiveMegaId(prev => prev === link.megaMenuId ? null : link.megaMenuId!);
                        }}
                        onKeyDown={e => handleMegaTriggerKeyDown(e, link.megaMenuId!)}
                        className={`flex min-h-12 min-w-12 items-center justify-center gap-1.5 px-2.5 py-2 rounded-md whitespace-nowrap text-[13px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c] ${isOpen || isGraphMatch ? 'text-[#8f4f2c] border-b border-[#c9804d]' : 'text-slate-700 hover:text-[#8f4f2c]'}`}
                      >
                        {link.label}
                        <ChevronDown size={16} strokeWidth={1.5} className={`transition-transform duration-150 motion-reduce:transition-none ${isOpen ? 'rotate-180 text-[#8f4f2c]' : ''}`} aria-hidden="true" />
                      </button>
                    </div>
                  );
                }

                return (
                  <Link key={link.id} to={link.href} aria-current={matchPath({ path: link.href, end: true }, location.pathname) ? 'page' : undefined} className={`inline-flex min-h-12 min-w-12 items-center justify-center px-2.5 py-2 rounded-md text-[13px] font-medium whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c] ${isGraphMatch ? 'text-[#8f4f2c] border-b border-[#c9804d]' : 'text-slate-700 hover:text-[#8f4f2c]'}`}>
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden min-w-0 flex-wrap items-center justify-end gap-1.5 xl:flex 2xl:gap-2.5">
              {!isGlobalSlowLaptopGuide && (
              <Link
                to={languageSwitch.href}
                lang={languageSwitch.targetLanguage === 'ar' ? 'ar' : 'en'}
                aria-label={isArabicRoute ? 'التبديل إلى الإنجليزية' : 'Switch to Arabic'}
                className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-black text-slate-700 transition-colors hover:border-[#d7a982] hover:text-[#8f4f2c] hover:bg-[#fbf5ef] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c]"
              >
                {languageSwitch.targetLanguage === 'ar' ? 'عربي' : 'EN'}
              </Link>
              )}
              <button
                onClick={() => {
                  setActiveMegaId(null);
                  setMobileOpen(false);
                  setSearchOpen(prev => !prev);
                }}
                aria-expanded={searchOpen}
                aria-controls="header-search-panel"
                aria-label={searchOpen ? (isArabicRoute ? 'إغلاق البحث' : 'Close search') : (isArabicRoute ? 'بحث' : 'Search')}
                className={`min-h-12 min-w-12 flex items-center justify-center rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c] ${searchOpen ? 'text-[#8f4f2c] bg-[#fbf5ef]' : 'text-slate-700 hover:text-[#8f4f2c] hover:bg-slate-100'}`}
              >
                {searchOpen ? <X size={18} strokeWidth={1.5} aria-hidden="true" /> : <Search size={18} strokeWidth={1.5} aria-hidden="true" />}
              </button>
              {!hideConversionActions && (
                <>
                <a href={`tel:+${cleanTel}`} aria-label={isArabicRoute ? `اتصل بـ KCROC ${phoneDisplay}` : `Call KCROC at ${phoneDisplay}`} onClick={() => trackConversion('phone_call_click', { cta_name: 'header_phone', button_position: 'header' })} className="flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-md text-sm font-medium text-slate-700 transition-colors hover:text-[#8f4f2c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c]">
                  <Phone size={18} strokeWidth={1.5} className="text-[#8f4f2c]" aria-hidden="true" />
                  <span dir="ltr" className="hidden kcroc-header-phone-number 2xl:block">{phoneDisplay}</span>
                </a>
                <Button
                  asChild
                  variant="default"
                  className="min-h-12 max-w-full gap-2 rounded-lg bg-[#dfa86f] px-3 py-2 text-center text-sm leading-tight text-[#17110c] font-extrabold transition-colors hover:bg-[#efc697] focus-visible:ring-2 focus-visible:ring-[#8f4f2c]"
                >
                  <Link data-premium-header-booking="true" to={localizedSitePath("/book", isArabicRoute ? "ar" : "en")} onClick={() => trackConversion('cta_click', { cta_name: 'header_book', button_position: 'header' })}>
                    <CalendarCheck size={18} strokeWidth={1.5} aria-hidden="true" />
                    <span className="flex min-w-0 flex-col items-start leading-tight">
                      <span>{isArabicRoute ? 'احجز استلام مجاني' : 'Book Free Pickup'}</span>
                      <span data-premium-booking-subtitle="true" className="mt-0.5 text-[10px] font-semibold text-[#4b321e]">{isArabicRoute ? 'في جميع مناطق الكويت' : 'Free pickup across Kuwait'}</span>
                    </span>
                  </Link>
                </Button>
  
                </>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1 xl:hidden">
              {!isGlobalSlowLaptopGuide && (
              <Link
                to={languageSwitch.href}
                lang={languageSwitch.targetLanguage === 'ar' ? 'ar' : 'en'}
                aria-label={isArabicRoute ? 'التبديل إلى الإنجليزية' : 'Switch to Arabic'}
                className="min-h-12 min-w-12 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-black text-slate-700 transition-colors hover:border-[#d7a982] hover:text-[#8f4f2c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c]"
              >
                {languageSwitch.targetLanguage === 'ar' ? 'عربي' : 'EN'}
              </Link>
              )}
              <button
                ref={searchToggleRef}
                // 🚀 TOUCH TARGET FIX: p-2 + a 20px icon was a ~36px hit area,
                // under the 48×48px touch target. min-h/min-w-12 now provides a
                // centered icon and enlarged hit area without changing the visible icon size.
                className="min-h-12 min-w-12 flex items-center justify-center rounded-lg text-slate-700 hover:text-[#8f4f2c] hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c]"
                onClick={() => {
                  setActiveMegaId(null);
                  setMobileOpen(false);
                  setSearchOpen(prev => !prev);
                }}
                aria-expanded={searchOpen}
                aria-controls="header-search-panel"
                aria-label={searchOpen ? (isArabicRoute ? 'إغلاق البحث' : 'Close search') : (isArabicRoute ? 'بحث' : 'Search')}
              >
                {searchOpen ? <X size={20} aria-hidden="true" /> : <Search size={20} aria-hidden="true" />}
              </button>
              <button
                ref={mobileToggleRef}
                className="min-h-12 min-w-12 flex items-center justify-center rounded-lg text-slate-700 hover:text-[#8f4f2c] hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c]"
                onClick={() => {
                  setActiveMegaId(null);
                  setSearchOpen(false);
                  setMobileOpen(prev => !prev);
                }}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-panel"
                aria-label={mobileOpen ? (isArabicRoute ? 'إغلاق القائمة' : 'Close menu') : (isArabicRoute ? 'فتح القائمة' : 'Open menu')}
              >
                {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {searchOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-brand-dark/60 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
            aria-hidden="true"
          />
          <div
            id="header-search-panel"
            role="search"
            className="fixed top-[78px] left-0 right-0 z-50 bg-[#090c0f]/[0.97] backdrop-blur-xl border-b border-white/[0.10] shadow-[0_12px_36px_rgba(0,0,0,.22)] px-4 sm:px-6 py-6"
          >
            <Suspense fallback={<div className="max-w-2xl mx-auto h-14 rounded-full bg-slate-900 animate-pulse" />}>
              <SearchBar autoFocus onResultSelect={() => setSearchOpen(false)} />
            </Suspense>
          </div>
        </>
      )}

      {isDesktopViewport && activeMegaId && navModel.megaMenus[activeMegaId] && (
        <Suspense fallback={null}>
          <DesktopMegaMenu
            isOpen
            panelLeft={panelPositions[activeMegaId] || 0}
            headerHeight={headerHeight}
            config={navModel.megaMenus[activeMegaId]}
            onMouseEnter={() => handleMouseEnter(activeMegaId)}
            onMouseLeave={handleMouseLeave}
            onClose={() => setActiveMegaId(null)}
          />
        </Suspense>
      )}

      {mobileOpen && (
        <MobileMenu
          isOpen
          onClose={handleMobileClose}
          mobileRef={mobileRef}
          navModel={navModel}
          cleanTel={cleanTel}
          phoneDisplay={phoneDisplay}
          triggerRef={mobileToggleRef}
          hideConversionActions={hideConversionActions}
        />
      )}

    </>
  );
}

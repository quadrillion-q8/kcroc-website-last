import '../../../styles/kcroc-navigation.css';
// File: app/frontend/src/core/components/layout/Header.tsx
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link, useLocation, matchPath } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, CalendarCheck, Laptop, Search } from 'lucide-react';
import { NAV_GRAPH } from '../../../data/navGraph.generated';
import { getLocalizedNavigation } from '../../navigation/NavigationCompiler';
import { useAnalytics } from '../../analytics/AnalyticsProvider';
import { Button } from '@/components/ui/button';
import MobileMenu from './MobileMenu';
import { getLanguageSwitchPath, isArabicPath, localizedSitePath } from '../../../utils/locale';
import { isEnglishTechnicalGuideRoute } from '../../../constants/routes';
import DesktopMegaMenu from './DesktopMegaMenu';
import { SearchBar } from '../SearchBar';

const desktopQuery = '(min-width: 1024px)';

export default function Header() {
  const [active, setActive] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const nav = useRef<HTMLElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLDialogElement>(null);
  const location = useLocation();
  const isGlobalEditorialArticle = location.pathname === '/blog/why-8gb-ram-is-no-longer-enough-for-windows-11' || location.pathname === '/blog/why-is-my-laptop-so-slow';
  const isGlobalSlowLaptopGuide = location.pathname === '/blog/why-is-my-laptop-so-slow';
  const isGlobalTechnicalGuide = isEnglishTechnicalGuideRoute(location.pathname);
  const hideConversionActions = isGlobalEditorialArticle || isGlobalTechnicalGuide;
  const isArabicRoute = isArabicPath(location.pathname);
  const { trackConversion } = useAnalytics();
  const model = getLocalizedNavigation(location.pathname, isGlobalTechnicalGuide || isGlobalSlowLaptopGuide);
  const links = isGlobalTechnicalGuide
    ? model.filter(link => ['nav_blog', 'nav_news', 'nav_guides', 'nav_about', 'nav_gallery'].includes(link.id))
    : model;
  const languageSwitch = getLanguageSwitchPath(location.pathname);

  const phoneDigits = NAV_GRAPH.business!.telephone.replace(/\D/g, '');
  const phoneDisplay = phoneDigits.startsWith('965') ? `+965 ${phoneDigits.slice(3)}` : `+${phoneDigits}`;
  const cleanTel = phoneDigits;

  const closePanels = useCallback(() => {
    clearTimeout(timer.current);
    setActive('');
  }, []);

  const closeAll = useCallback(() => {
    closePanels();
    setMobileOpen(false);
    setSearchOpen(false);
  }, [closePanels]);

  useEffect(() => {
    closeAll();
    return () => clearTimeout(timer.current);
  }, [location, closeAll]);

  useEffect(() => {
    const media = window.matchMedia(desktopQuery);
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      const button = nav.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]');
      closePanels();
      button?.focus();
    };
    document.addEventListener('keydown', escape);
    const outside = (event: Event) => {
      if (!nav.current?.contains(event.target as Node)) closePanels();
    };
    media.addEventListener('change', closeAll);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('keydown', escape);
      media.removeEventListener('change', closeAll);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [closeAll, closePanels]);

  useEffect(() => {
    if (!mobileOpen && !searchOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const modal = search.current;
    if (searchOpen) {
      modal?.showModal();
      modal?.querySelector('input')?.focus();
    }
    return () => {
      modal?.close();
      document.body.style.overflow = previous;
    };
  }, [mobileOpen, searchOpen]);

  function intent(event: React.PointerEvent, id: string) {
    if (event.pointerType !== 'mouse' || searchOpen || mobileOpen) return;
    clearTimeout(timer.current);
    if (nav.current?.querySelector('.kc-panel :focus-visible')) return;
    timer.current = setTimeout(() => setActive(id), id ? 150 : 230);
  }

  function keys(event: React.KeyboardEvent<HTMLElement>) {
    const target = event.target as HTMLElement;
    const parent = target.closest('.kc-entry');
    const trigger = parent?.querySelector('button');
    const top = [...event.currentTarget.querySelectorAll<HTMLElement>('[data-top]')];
    const options = [...parent?.querySelectorAll<HTMLAnchorElement>('a') ?? []];
    if (event.key === 'Escape') {
      closePanels();
      trigger?.focus();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      const step = (event.key === 'ArrowRight') !== isArabicRoute ? 1 : -1;
      const current = top.indexOf(trigger ?? target);
      closePanels();
      top[(current + step + top.length) % top.length].focus();
    } else if (trigger && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      clearTimeout(timer.current);
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const index = target === trigger ? (step > 0 ? 0 : options.length - 1)
        : (options.indexOf(target as HTMLAnchorElement) + step + options.length) % options.length;
      setActive(trigger.id);
      requestAnimationFrame(() => options[index]?.focus());
    } else return;
    event.preventDefault();
  }

  return (
    <>
      <header data-premium-chrome="header" dir={isArabicRoute ? "rtl" : undefined} lang={isArabicRoute ? "ar-KW" : undefined}
        className="sticky top-0 z-50 bg-white" onClick={e => { if ((e.target as Element).closest('a')) closeAll(); }}>
        <div className="kcroc-header-inner">
          <div className="kc-bar min-h-[72px]">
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
            <nav ref={nav} className="kc-main" aria-label={isArabicRoute ? 'التنقل الرئيسي' : 'Main Navigation'} onKeyDown={keys}>
              {links.map(link => {
                const id = 'toggle-' + link.id;
                const open = active === id;
                const current = location.pathname === link.href || link.sections.some(group =>
                  group.items.some(item => item.href === location.pathname));
                if (!link.sections.length) return (
                  <Link data-top="" key={link.id} to={link.href} onFocus={closePanels}
                    aria-current={matchPath(link.href, location.pathname) ? 'page' : undefined}>{link.label}</Link>
                );
                return (
                  <div key={link.id} className="kc-entry"
                    onPointerEnter={e => intent(e, id)} onPointerLeave={e => intent(e, '')}
                    onBlur={event => {
                      if (!event.currentTarget.contains(event.relatedTarget)) closePanels();
                    }}>
                    <button type="button" data-top="" id={id} aria-expanded={open} data-current={current}
                      aria-controls={'mega-menu-' + link.megaMenuId}
                      onClick={() => {
                        clearTimeout(timer.current);
                        setActive(open ? '' : id);
                      }}>
                      {link.label}<ChevronDown size={16} aria-hidden="true" />
                    </button>
                    <DesktopMegaMenu link={link} open={open} />
                  </div>
                );
              })}
            </nav>
            <div className="kc-actions">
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
              <button type="button" aria-label={isArabicRoute ? 'بحث' : 'Search'} aria-haspopup="dialog"
                aria-controls="header-search-panel" aria-expanded={searchOpen}
                onClick={() => { closePanels(); setSearchOpen(true); }}>
                <Search size={20} aria-hidden="true" />
              </button>
              <button ref={mobileToggleRef} type="button" className="kc-burger" aria-haspopup="dialog"
                aria-label={isArabicRoute ? 'فتح القائمة' : 'Open menu'} aria-expanded={mobileOpen}
                aria-controls={mobileOpen ? 'mobile-nav-panel' : undefined} onClick={() => setMobileOpen(true)}>
                <Menu size={22} aria-hidden="true" />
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
          </div>
        </div>
      </header>
      <dialog ref={search} className="kc-search" id="header-search-panel" dir={isArabicRoute ? 'rtl' : 'ltr'}
        aria-label={isArabicRoute ? 'بحث' : 'Search'} onCancel={closeAll}
        onClick={event => { if (event.target === event.currentTarget) closeAll(); }}>
        {searchOpen && <div>
          <SearchBar autoFocus onResultSelect={closeAll} />
          <button type="button" aria-label={isArabicRoute ? 'إغلاق البحث' : 'Close search'} onClick={closeAll}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>}
      </dialog>
      {mobileOpen && <MobileMenu links={links} onClose={() => {
        closeAll();
        requestAnimationFrame(() => mobileToggleRef.current?.focus());
      }} cleanTel={cleanTel} phoneDisplay={phoneDisplay} hideConversionActions={hideConversionActions} />}
    </>
  );
}

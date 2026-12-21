// File: app/frontend/src/core/components/layout/RootLayout.tsx
import React, { Suspense, lazy, useEffect, useState } from 'react';
import { isArabicPath, ARABIC_TO_ENGLISH } from '../../../utils/locale';
import { Outlet, useLocation } from 'react-router-dom';

import Header from './Header';
import Footer from './Footer';
import '../../../styles/kcroc-premium.css';
import '../../../styles/signature-service.css';
import { ErrorBoundary } from '../ErrorBoundary';
import { CookieConsentBanner } from '../CookieConsentBanner';
import { StickyMobileCTA } from '../../../components/home/StickyMobileCTA';
import { NAV_GRAPH } from '../../../data/navGraph.generated';
import { isEnglishTechnicalGuideRoute } from '../../../constants/routes';
import { ExpansionContextLinks } from '../../../pages/PremiumServiceExpansion';

// 🚀 CWV: AnimatedBackground is a pure SVG/CSS effect now (no particle
// engine — an earlier tsParticles-based version was already replaced), but
// it's still purely decorative and has no business being in the critical
// initial bundle. Deferred until after first paint, so it
// does not block the critical initial render.
const AnimatedBackground = lazy(() =>
  import('./AnimatedBackground').then((module) => ({ default: module.AnimatedBackground }))
);

// The PCB background is a page-level visual, not a site-wide chrome element.
// Keep it on the layouts that were authored with transparent/glass surfaces
// (including blog posts, which now render on a transparent surface too) and
// keep utility, legal, and booking pages on their own deliberate solid
// backgrounds.
// Exact commercial-service scope. Avoid matching location, brand, problem,
// guide, booking or legal pages by generic suffix or by a broad /ar prefix.
const SIGNATURE_EDITORIAL_SLUGS = new Set([
  'macbook-motherboard-repair-kuwait',
  'gaming-pc-upgrade-kuwait',
  'laptop-usb-hdmi-port-replacement-kuwait',
  'all-in-one-computer-repair-kuwait',
  'gaming-pc-case-replacement-kuwait',
  'laptop-touchpad-replacement-kuwait',

  'laptop-cleaning-thermal-paste-kuwait', 'laptop-fan-replacement-kuwait',
  'macbook-charging-port-repair-kuwait', 'bios-repair-kuwait',
  'pc-power-supply-replacement-kuwait', 'macbook-liquid-damage-repair-kuwait',
  'windows-installation-kuwait', 'macbook-keyboard-trackpad-replacement-kuwait',
  'valorant-tpm-secure-boot-fix-kuwait',
  'gaming-pc-cleaning-kuwait', 'laptop-charger-replacement-kuwait',
]);
const SIGNATURE_STANDALONE_SLUGS = new Set([
  'computer-repair-kuwait', 'macbook-battery-replacement-kuwait',
]);
const signatureServiceVariant = (pathname: string): 'editorial' | 'legacy' | undefined => {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const english = ARABIC_TO_ENGLISH[normalized] ?? normalized;
  if (!/^\/[^/]+$/.test(english)) return undefined;
  const slug = english.slice(1);
  if (SIGNATURE_EDITORIAL_SLUGS.has(slug)) return 'editorial';
  if (SIGNATURE_STANDALONE_SLUGS.has(slug) || NAV_GRAPH.services.some(service => service.slug === slug)) return 'legacy';
  return undefined;
};

const shouldShowAnimatedBackground = (pathname: string): boolean => {
  const path = pathname.replace(/\/+$/, '') || '/';

  // Homepage and intentionally transparent visual hubs/templates.
  if (
    path === '/' ||
    path === '/ar' ||
    path === '/blog' ||
    path.startsWith('/blog/') ||
    path === '/gallery' ||
    path === '/contact' ||
    path === '/faq' ||
    path === '/pricing' ||
    path === '/services' ||
    path === '/book' ||
    path === '/privacy-policy' ||
    path === '/terms-of-service' ||
    path === '/brands' ||
    path === '/problems' ||
    path === '/guides' ||
    path.startsWith('/guides/') ||
    path === '/about' ||
    path === '/near-me'
  ) {
    return true;
  }

  // Transparent first-class content templates.
  if (
    path.startsWith('/pillar/') ||
    path === '/location/hawalli' ||
    path.startsWith('/location/')
  ) {
    return true;
  }

  // The security page intentionally uses a transparent technical surface.
  if (path === '/privacy-security-kuwait') return true;

  // Root-level Service / Brand / Problem entities use transparent templates.
  // Checking the graph prevents unknown one-segment URLs/404s from inheriting
  // the visual background.
  if (path.split('/').filter(Boolean).length === 1) {
    const slug = path.slice(1);
    return Boolean(
      NAV_GRAPH.services.some((item) => item.slug === slug) ||
      NAV_GRAPH.brands.some((item) => item.slug === slug) ||
      NAV_GRAPH.problems.some((item) => item.slug === slug)
    );
  }

  return false;
};

export const RootLayout: React.FC = () => {
  const { pathname } = useLocation();
  const isGlobalEditorialArticle = pathname === '/blog/why-8gb-ram-is-no-longer-enough-for-windows-11' || pathname === '/blog/why-is-my-laptop-so-slow';
  const isNewsRoute = /^\/news(?:\/|$)/.test(pathname);
  const hideConversionActions = isNewsRoute || isGlobalEditorialArticle || isEnglishTechnicalGuideRoute(pathname);
  const isArabicRoute = isArabicPath(pathname);
  const visualPath = pathname.replace(/\/+$/, '') || '/';
  const isHomepage = visualPath === '/' || visualPath === '/ar';
  const signatureService = signatureServiceVariant(visualPath);
  const showAnimatedBackground = !signatureService && shouldShowAnimatedBackground(pathname);
  const [decorativeBackgroundReady, setDecorativeBackgroundReady] = useState(false);

  useEffect(() => {
    if (!showAnimatedBackground) {
      setDecorativeBackgroundReady(false);
      return;
    }

    let cancelled = false;
    const activate = () => {
      if (!cancelled) setDecorativeBackgroundReady(true);
    };

    // Decorative PCB animation never belongs on the critical rendering path.
    // Give the hero/LCP a clean first paint, then hydrate the visual layer once
    // the browser is idle. The timeout protects devices that stay busy.
    if ('requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(activate, { timeout: 1800 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
      };
    }

    const timerId = globalThis.setTimeout(activate, 1200);
    return () => {
      cancelled = true;
      globalThis.clearTimeout(timerId);
    };
  }, [showAnimatedBackground, pathname]);

  return (
    <>
        {/* AnalyticsProvider is mounted once, at the outer AppWrapper level in
            App.tsx — do not add a second analytics provider here. */}
        <div lang={isArabicRoute ? 'ar-KW' : 'en-KW'} className="relative min-h-screen flex flex-col bg-brand-dark text-slate-200 font-sans selection:bg-cyan-500/25">
          
          {/* 🚀 WCAG 2.2 AA Compliance: Global Skip Link for keyboard navigation */}
          <a 
            href="#main-content" 
            lang={isArabicRoute ? 'ar-KW' : undefined}
            className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-cyan-500 focus:text-slate-950 focus:font-bold rounded-br-xl shadow-lg"
          >
            {isArabicRoute ? 'تخطي إلى المحتوى الرئيسي' : 'Skip to main content'}
          </a>

          {/* Page-scoped technical background. It is deliberately NOT mounted
              on every route: opaque/utility pages keep their own backgrounds. */}
          {showAnimatedBackground && decorativeBackgroundReady && (
            <Suspense fallback={<div className="fixed inset-0 z-0 bg-brand-dark" />}>
              <AnimatedBackground staticOnly={isHomepage} />
            </Suspense>
          )}

          {isNewsRoute ? (
            <header className="border-b border-slate-700 px-6 py-4"><a href="/news" className="text-lg font-bold text-white">Technology News</a></header>
          ) : <Header />}

          {/* Wrapper for all page content. Must remain transparent. */}
          <main
            id="main-content"
            data-page-type={isHomepage ? 'home' : 'inner'}
            data-site-locale={isArabicRoute ? 'ar' : 'en'}
            data-signature-service={signatureService}
            data-kcroc-premium="true"
            lang={isArabicRoute ? 'ar-KW' : undefined}
            dir={isArabicRoute ? 'rtl' : undefined}
            className="relative z-10 flex-grow flex flex-col bg-transparent pt-0"
          >
            {/* 🚀 Protects the entire routing tree from white-screen crashes */}
            <ErrorBoundary>
              <Outlet />
              {!isNewsRoute && <ExpansionContextLinks pathname={pathname} ar={isArabicRoute} />}
            </ErrorBoundary>
          </main>

          {/* 🚀 MOBILE CTA FIX: Persistent Call + WhatsApp bar, now mounted
              globally (was homepage-only) so every route — service pages,
              location pages, blog posts — has a reachable conversion path
              on mobile. Spacer below prevents it from permanently covering
              the start of the Footer. */}
          {!hideConversionActions && (
            <>
              <StickyMobileCTA />
              <div className="kcroc-mobile-cta-spacer md:hidden shrink-0" style={{ height: 'calc(5.25rem + env(safe-area-inset-bottom))' }} aria-hidden="true" />
            </>
          )}

          {/* The consent panel takes the place of the contact bar on mobile while visible. */}
          <CookieConsentBanner />

          {isNewsRoute ? (
            <footer className="border-t border-slate-700 px-6 py-5 text-sm"><nav aria-label="News footer" className="flex flex-wrap gap-5"><a href="/news">All news</a><a href="/privacy-policy">Privacy policy</a></nav></footer>
          ) : <Footer />}
        </div>
    </>
  );
};

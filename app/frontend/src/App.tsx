import { loadCommercialRoute } from './data/commercialRoute';
// File: app/frontend/src/App.tsx
import React, { lazy } from 'react';
import { type LoaderFunctionArgs, RouteObject, Navigate, Outlet } from 'react-router-dom';
import { NAV_GRAPH } from './data/navGraph.generated';
import { RootLayout } from './core/components/layout/RootLayout';
import { RouteErrorBoundary } from './core/components/RouteErrorBoundary';
import { AnalyticsProvider } from './core/analytics/AnalyticsProvider';

// vite-react-ssg embeds the matched article in the HTML and writes per-route
// JSON for client navigation. Keep the full publication archive off the client.
async function loadArticle({ params }: LoaderFunctionArgs) {
  if (import.meta.env.SSR || import.meta.env.DEV) {
    const { BLOG_POSTS } = await import('./constants/blogPosts');
    return BLOG_POSTS.find(post => post.slug === params.slug) ?? null;
  }
  return null;
}

// High-level wrapper to maintain Context Providers without a BrowserRouter
// (ViteReactSSG provides its own Router implementation automatically)
const AppWrapper = () => (
  <AnalyticsProvider>
    <Outlet />
  </AnalyticsProvider>
);

// 🚀 EXPLICIT ROUTE ARRAY EXPORT REQUIRED BY VITE-REACT-SSG
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppWrapper />,
    // Replaces React Router's default "Unexpected Application Error!" screen
    // and auto-recovers once from stale-deploy failures (old HTML asking for a
    // loader-data manifest or chunk that a newer deploy removed).
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        path: '/',
        element: <RootLayout />,
        children: [
          { index: true, lazy: async () => ({ Component: (await import('./pages/Home')).default }) },
          { path: 'ar', lazy: async () => ({ Component: (await import('./pages/ArabicLocalizedPages')).ArabicHomePage }) },
          { path: 'ar/brands', lazy: async () => ({ Component: (await import('./pages/BrandsIndex')).default }) },
          { path: 'ar/brands/:slug', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/templates/BrandTemplate')).default }) },
          { path: 'ar/locations', lazy: async () => ({ Component: (await import('./pages/ArabicDirectories')).ArabicLocationsDirectory }) },
          { path: 'ar/problems', lazy: async () => ({ Component: (await import('./pages/ArabicDirectories')).ArabicProblemsDirectory }) },
          { path: 'ar/services', lazy: async () => ({ Component: (await import('./pages/ArabicServicesPage')).ArabicServicesPage }) },
          { path: 'near-me', lazy: async () => ({ Component: (await import('./pages/NearMe')).default }) },
          { path: 'ar/near-me', lazy: async () => ({ Component: (await import('./pages/NearMeAR')).default }) },
          ...NAV_GRAPH.repairSlugs.map((slug) => ({ path: 'ar/' + slug, loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/RepairExpansionPage')).default }) })),
          { path: 'ar/pricing', lazy: async () => ({ Component: (await import('./pages/ArabicPricingPage')).default }) },
          { path: 'ar/book', lazy: async () => ({ Component: (await import('./pages/ArabicBookingPage')).default }) },
          { path: 'ar/contact', lazy: async () => ({ Component: (await import('./pages/ArabicContactPage')).default }) },
          { path: 'ar/computer-repair-hawalli', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicHawalliLocationPage')).default }) },
          { path: 'ar/ssd-ram-upgrade-kuwait', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicSsdRamUpgradePage')).default }) },
          { path: 'ar/laptop-plugged-in-not-charging', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicChargingTroubleshootingPage')).default }) },
          { path: 'ar/laptop-liquid-damage-repair-kuwait', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLiquidDamageRepairPage')).default }) },
          { path: 'ar/laptop-wont-turn-on', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicProblemPage')).default }) },
          { path: 'ar/laptop-overheating-kuwait', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicProblemPage')).default }) },
          { path: 'ar/laptop-black-screen-kuwait', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicProblemPage')).default }) },
          { path: 'ar/spilled-water-on-laptop', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicProblemPage')).default }) },
          { path: 'ar/laptop-keyboard-not-working', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicProblemPage')).default }) },
          { path: 'ar/laptop-running-very-slow', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicProblemPage')).default }) },
          { path: 'ar/laptop-hinge-broken', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicProblemPage')).default }) },
          { path: 'ar/laptop-screen-cracked-kuwait', lazy: async () => ({ Component: (await import('./pages/CrackedScreenPage')).default }) },
          { path: 'laptop-screen-cracked-kuwait', lazy: async () => ({ Component: (await import('./pages/CrackedScreenPage')).default }) },
          { path: 'ar/windows-wont-boot-kuwait', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicProblemPage')).default }) },
          { path: 'ar/blue-screen-of-death-bsod-fix-kuwait', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicProblemPage')).default }) },
          { path: 'ar/computer-freezing-crashing-kuwait', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicProblemPage')).default }) },
          { path: 'ar/computer-repair-abu-halifa', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-mubarak-al-kabeer', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-sabah-al-salem', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-jabriya', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-bayan', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-rumaithiya', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-surra', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-khaitan', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-riggae', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-mahboula', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-messila', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-shuwaikh-residential', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-abdullah-al-salem', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-shamiya', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-nuzha', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-adailiya', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-kaifan', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-yarmouk', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-qortuba', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/computer-repair-mishref', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicLocationPage')).default }) },
          { path: 'ar/about', lazy: async () => ({ Component: (await import('./pages/ArabicAbout')).default }) },
          { path: 'ar/gallery', lazy: async () => ({ Component: (await import('./pages/Gallery')).default }) },
          { path: 'ar/faq', lazy: async () => ({ Component: (await import('./pages/ArabicFAQ')).default }) },
          { path: 'ar/privacy-policy', lazy: async () => ({ Component: (await import('./pages/ArabicLegalPages')).ArabicPrivacyPolicy }) },
          { path: 'ar/terms-of-service', lazy: async () => ({ Component: (await import('./pages/ArabicLegalPages')).ArabicTermsOfService }) },
          { path: 'ar/privacy-security-kuwait', lazy: async () => ({ Component: (await import('./pages/ArabicLegalPages')).ArabicPrivacySecurity }) },
          { path: 'ar/:slug', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ArabicCommercialPage')).default }) },
          ...NAV_GRAPH.repairSlugs.map((slug) => ({ path: slug, loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/RepairExpansionPage')).default }) })),
          { path: 'macbook-battery-replacement-kuwait', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/MacBookBatteryReplacementPage')).default }) },
          { path: 'computer-repair-kuwait', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/ComputerRepairKuwait')).default }) },
          { path: 'services', lazy: async () => ({ Component: (await import('./pages/Services')).default }) },
          { path: 'locations', lazy: async () => ({ Component: (await import('./pages/Locations')).default }) },
          { path: 'services/:serviceSlug', lazy: async () => { const { LegacyServiceRedirect } = await import('./core/routing/DynamicRoutes'); return { Component: LegacyServiceRedirect }; } },
          // 🩹 FIX: these three 404'd previously — there was no route for
          // them at all, so they fell through to the dynamic `:slug`
          // handler, which only resolves slugs that exist as an actual
          // Service/Brand/Problem entity in the graph.
          { path: 'brands', lazy: async () => ({ Component: (await import('./pages/BrandsIndex')).default }) },
          { path: 'problems', lazy: async () => ({ Component: (await import('./pages/ProblemsIndex')).default }) },
          { path: 'guides', lazy: async () => ({ Component: (await import('./pages/GuidesIndex')).default }) },
          { path: 'book', lazy: async () => ({ Component: (await import('./pages/BookingPage')).default }) },
          { path: 'booking', element: <Navigate to="/book" replace /> },
          { path: 'book-repair', element: <Navigate to="/book" replace /> },
          { path: 'pricing', lazy: async () => ({ Component: (await import('./pages/Pricing')).default }) },
          { path: 'contact', lazy: async () => ({ Component: (await import('./pages/Contact')).default }) },
          { path: 'gallery', lazy: async () => ({ Component: (await import('./pages/Gallery')).default }) },
          { path: 'about', lazy: async () => ({ Component: (await import('./pages/About')).default }) },
          { path: 'privacy-security-kuwait', lazy: async () => ({ Component: (await import('./pages/PrivacySecurity')).default }) },
          { path: 'privacy-policy', lazy: async () => ({ Component: (await import('./pages/PrivacyPolicy')).default }) },
          { path: 'terms-of-service', lazy: async () => ({ Component: (await import('./pages/TermsOfService')).default }) },
          { path: 'privacy', element: <Navigate to="/privacy-policy" replace /> },
          { path: 'terms', element: <Navigate to="/terms-of-service" replace /> },
          { path: 'faq', lazy: async () => ({ Component: (await import('./pages/FAQ')).default }) },
          { path: 'blog', lazy: async () => ({ Component: (await import('./pages/Blog')).default }) },
          { path: 'news', lazy: async () => ({ Component: (await import('./pages/News')).default }) },
          { path: 'blog/laptop-repair-kuwait-2026', lazy: async () => ({ Component: (await import('./pages/BlogLaptopRepair')).default }) },
          { path: 'blog/gaming-pc-cooling', lazy: async () => ({ Component: (await import('./pages/GamingPCCooling')).default }) },
          { path: 'blog/laptop-buying-guide-kuwait-2026', lazy: async () => ({ Component: (await import('./pages/LaptopBuyingGuide')).default }) },
          { path: 'blog/ar/laptop-buying-guide-kuwait-2026', lazy: async () => ({ Component: (await import('./pages/LaptopBuyingGuideAR')).default }) },
          { path: 'blog/ar/how-often-clean-laptop-replace-thermal-paste-kuwait', lazy: async () => ({ Component: (await import('./pages/GamingLaptopCleaningAR')).default }) },
          { path: 'blog/intel-core-ultra-vs-amd-ryzen-ai', lazy: async () => ({ Component: (await import('./pages/IntelVsAmdGuide')).default }) },
          // Consolidated: the stronger /laptop-wont-turn-on problem page now
          // owns this search intent. Keep both historical blog URLs as client
          // fallbacks; production also gets permanent server redirects below.
          { path: 'blog/laptop-wont-turn-on', element: <Navigate to="/laptop-wont-turn-on" replace /> },
          { path: 'blog/laptop-wont-turn-on-causes-fixes', element: <Navigate to="/laptop-wont-turn-on" replace /> },
          { path: 'ar/author/imran', lazy: async () => ({ Component: (await import('./pages/AuthorImran')).default }) },
          { path: 'author/imran', lazy: async () => ({ Component: (await import('./pages/AuthorImran')).default }) },
          { path: 'guides/laptop-battery-warning-signs', lazy: async () => ({ Component: (await import('./pages/BatteryHealthGuide')).default }) },
          { path: 'guides/why-is-my-laptop-so-hot', lazy: async () => ({ Component: (await import('./pages/LaptopOverheatingGuide')).default }) },
          { path: 'guides/bios-uefi-recovery-kuwait', lazy: async () => ({ Component: (await import('./pages/BiosUefiRecoveryGuide')).default }) },
          { path: 'guides/ar/bios-uefi-recovery-kuwait', lazy: async () => ({ Component: (await import('./pages/BiosUefiRecoveryGuideAR')).default }) },
          { path: 'guides/ar/dell-laptop-overheating', lazy: async () => ({ Component: (await import('./pages/DellLaptopOverheatingPageAR')).default }) },
          { path: 'guides/dell-laptop-overheating', lazy: async () => { const { DellLaptopOverheatingPage } = await import('./pages/DellLaptopOverheatingPage'); return { Component: DellLaptopOverheatingPage }; } },
          { path: 'guides/valorant-van-9001-9003', lazy: async () => ({ Component: (await import('./pages/ValorantGuide')).default }) },
          { path: 'guides/ar/valorant-van-9001-9003', lazy: async () => ({ Component: (await import('./pages/ValorantGuide')).default }) },
          { path: 'guides/gamebar-presence-writer-fix', lazy: async () => ({ Component: (await import('./pages/GameBarPresenceWriterGuide')).default }) },
          { path: 'guides/windows-10-end-of-support', lazy: async () => ({ Component: (await import('./pages/Windows10EndOfSupportGuide')).default }) },
          // 🩹 FIX (audit): both of these now also have real server-side 301s in
          // vercel.json (added alongside this fix), so production traffic never
          // hits this client-only stub. Kept as a fallback for local dev / any
          // deploy target without vercel.json's redirects applied.
          { path: 'guides/dell-inspiron-15-3000-overheating', element: <Navigate to="/guides/dell-laptop-overheating" replace /> },
          { path: 'guides/dell-overheating', element: <Navigate to="/guides/dell-laptop-overheating" replace /> },
          { path: 'battery-replacement', element: <Navigate to="/battery-replacement-kuwait" replace /> },
          // 🩹 FIX: was a static path with no `:slug` param, so
          // BlogPostTemplate's useParams<{slug}>() read undefined and could
          // never match this post in BLOG_POSTS — the page rendered as an
          // empty shell (nav/footer only, no article). Made it a dynamic
          // segment so `slug` actually resolves. React Router scores static
          // segments (guides/dell-laptop-overheating, etc., registered
          // above) higher than this dynamic one, so those routes still win
          // and only this one falls through to BlogPostTemplate.
          // Keep these legacy URL aliases aligned with the permanent server redirects in vercel.json.
          { path: 'computer-repair-in-sabahalsalem', element: <Navigate to="/location/sabah-al-salem" replace /> },
          { path: 'computer-repair-in-abuhalifa', element: <Navigate to="/location/abu-halifa" replace /> },
          { path: 'ai/slow-laptop-fix-kuwait', element: <Navigate to="/laptop-running-very-slow" replace /> },
          { path: 'blog/stop-laptop-overheating', element: <Navigate to="/guides/why-is-my-laptop-so-hot" replace /> },
          { path: 'how-to-protect-laptop-screen', element: <Navigate to="/blog/how-to-protect-laptop-screen" replace /> },
          { path: 'computer-repair-in-riqqa', element: <Navigate to="/location/ahmadi" replace /> },
          { path: 'computer-repair-in-jleeb', element: <Navigate to="/location/farwaniya" replace /> },
          { path: 'locations/computer-repair-hawalli', element: <Navigate to="/location/hawalli" replace /> },
          { path: 'services/laptop-repair', element: <Navigate to="/laptop-repair-kuwait" replace /> },
          { path: 'services/motherboard-repair', element: <Navigate to="/motherboard-repair-kuwait" replace /> },
          { path: 'terms-and-conditions', element: <Navigate to="/terms-of-service" replace /> },
          { path: 'location', element: <Navigate to="/locations" replace /> },

          { path: 'data-security', element: <Navigate to="/privacy-security-kuwait" replace /> },
          { path: 'computer-repair-in-mubarakalkabeer', element: <Navigate to="/location/mubarak-al-kabeer" replace /> },
          { path: 'blog/windows-11-settings-tweaks', element: <Navigate to="/guides/windows-11-settings-tweaks" replace /> },
          { path: 'guides/windows-11-100-disk-usage-causes-solutions', element: <Navigate to="/blog/windows-11-100-disk-usage-causes-solutions" replace /> },
          { path: 'laptop-ssd-ram-upgrade-kuwait', element: <Navigate to="/ssd-ram-upgrade-kuwait" replace /> },
          { path: 'guides/:slug', loader: loadArticle, lazy: async () => ({ Component: (await import('./pages/BlogPostTemplate')).default }) },
          { path: 'blog/windows-11-background-services-audit', element: <Navigate to="/guides/windows-11-background-services-audit" replace /> },
          { path: 'blog/why-is-my-laptop-so-slow-2026', element: <Navigate to="/blog/why-is-my-laptop-so-slow" replace /> },
          { path: 'blog/:slug', loader: loadArticle, lazy: async () => ({ Component: (await import('./pages/BlogPostTemplate')).default }) },
          { path: 'news/:slug', loader: loadArticle, lazy: async () => ({ Component: (await import('./pages/BlogPostTemplate')).default }) },
          // Keep explicit client fallbacks alongside the server-side 301s in vercel.json.
          { path: 'computer-repair-in-farwaniya', element: <Navigate to="/location/farwaniya" replace /> },
          { path: 'laptop-repair-in-hawalli', element: <Navigate to="/location/hawalli" replace /> },
          { path: 'location/hawalli', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/HawalliLocationPage')).default }) },
          { path: 'location/:slug', loader: loadCommercialRoute, lazy: async () => ({ Component: (await import('./pages/LocationDeepTemplate')).default }) },
          { path: 'pillar/:slug', lazy: async () => ({ Component: (await import('./pages/PillarTemplate')).default }) },
          { path: 'faq/:faqSlug', element: <Navigate to="/faq" replace /> },

          // 🩹 FIX: explicit /404 route. Previously `<Navigate to="/404" />`
          // calls relied on falling through the dynamic `:slug` handler
          // (which only resolves to NotFound indirectly, when no graph
          // entity is named "404"). This registers it directly so it no
          // longer depends on that indirection.
          { path: '404', lazy: async () => ({ Component: (await import('./pages/NotFound')).default }) },

          // 🚀 DYNAMIC ROOT-LEVEL SEO ROUTES (Services, Brands, Problems)
          // Moved to the bottom so explicit routes match first
          { path: ':slug', loader: loadCommercialRoute, lazy: async () => { const { DynamicRouteHandler } = await import('./core/routing/DynamicRoutes'); return { Component: DynamicRouteHandler }; } },
          
          // Secure Catch-All for 404s
          { path: '*', lazy: async () => ({ Component: (await import('./pages/NotFound')).default }) }
        ]
      }
    ]
  }
];

// Provide a default export as a fallback for standard dev server environments
export default function App() {
  return <AppWrapper />;
}

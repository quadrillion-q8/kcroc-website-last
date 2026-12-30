// File: app/frontend/src/components/home/BrandStrip.tsx
import React from 'react';
import { useHomeLocale } from './homeLocale';
import { Link } from 'react-router-dom';
import { HOME_GRAPH as KCROC_GRAPH } from '../../data/home.generated';
import { useAnalytics } from '../../core/analytics/AnalyticsProvider';

export const BrandStrip = () => {
  const { ar, t, trackName, path } = useHomeLocale();
  // Pull real brand entities from the graph, sorted by navigationPriority
  const brands = [...KCROC_GRAPH.brands].sort(
    (a, b) => (b.navigationPriority ?? 0) - (a.navigationPriority ?? 0)
  );

  const { trackConversion } = useAnalytics();

  if (brands.length === 0) return null;

  return (
    <section
      aria-label={t("Brands we repair","الماركات اللي نصلحها")}
      className="w-full border-b border-slate-800/50 bg-slate-900/20 py-3 sm:py-4"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <p className="mb-2 text-center text-sm font-semibold text-[#D4DBDE] sm:mb-6">
          {t("Brands we repair","الماركات اللي نصلحها")}
        </p>
        {/* Mobile: horizontal touch-scroll strip. Desktop (sm+): wrapped, centered pills. */}
        <div className="scroll-row gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:items-center sm:justify-center sm:overflow-visible">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              to={path(`/${brand.slug}`)}
              aria-label={ar ? 'تصليح لابتوب '+brand.brandName : brand.title}
              onClick={() => trackConversion('cta_click', { cta_name: trackName('brand_strip_click'), button_position: 'brand_strip', brand: brand.brandName })}
              className="scroll-row-item inline-flex min-h-12 items-center text-xs sm:text-sm font-semibold text-slate-300 hover:text-[#dfa86f] border border-slate-700 hover:border-[#dfa86f]/50 rounded-lg px-3 sm:px-4 py-2 transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#dfa86f]"
            >
              {brand.brandName}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

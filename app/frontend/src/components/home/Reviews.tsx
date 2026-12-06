import React from 'react';
import { useHomeLocale } from './homeLocale';
import { ExternalLink } from 'lucide-react';
import { KCROC_GRAPH } from '../../data/graph';
import { SectionHeader } from '@/components/ui/section-header';

export default function Reviews() {
  const { t } = useHomeLocale();
  const googleProfileUrl = KCROC_GRAPH.business?.socialLinks?.googleMaps;

  return (
    <section className="w-full border-t border-slate-800/50 bg-brand-dark/40 px-4 py-8 sm:px-6 sm:py-8" aria-label={t("Customer reviews","تقييمات العملاء")}>
      <div className="mx-auto max-w-6xl text-center md:flex md:items-center md:justify-between md:gap-8 md:text-start">
        <div>
          <SectionHeader
            title={t("Read Customer Reviews on Google","شوف تقييمات عملائنا على Google")}
            align="center"
            className="mb-2 sm:mb-2 md:text-start"
          />
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {t("For the latest ratings and customer feedback, visit KCROC's Google Business Profile directly.","تقدر تشوف أحدث التقييمات وتجارب العملاء مباشرة على صفحة KCROC في Google.")}
          </p>
        </div>
        {googleProfileUrl && (
          <a
            href={googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 md:mt-0 shrink-0 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-5 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-white/50 hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-[#dfa86f]"
          >
            <span>{t("Read current Google reviews","اقرأ تقييمات Google الحالية")}</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </section>
  );
}

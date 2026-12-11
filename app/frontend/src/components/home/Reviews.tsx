import { ExternalLink, Star } from 'lucide-react';
import { useHomeLocale } from './homeLocale';
import { KCROC_GRAPH } from '../../data/graph';
import { isReviewPublishable } from '../../utils/publicationEligibility';
import RepairProofCTA from './RepairProofCTA';

export default function Reviews() {
  const { ar, t } = useHomeLocale();
  const googleProfileUrl = KCROC_GRAPH.business?.socialLinks?.googleMaps;
  const reviews = (KCROC_GRAPH.reviews?.items ?? []).filter(isReviewPublishable).slice(0, 3);

  return (
    <section className="w-full border-t border-slate-800/50 bg-brand-dark/40 px-4 py-8 sm:px-6 lg:py-10" aria-labelledby="homepage-reviews-title">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <h2 id="homepage-reviews-title">{t('Customer reviews on Google', 'شوف تقييمات عملائنا على Google')}</h2>
          {googleProfileUrl && (
            <a
              href={googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-sm text-sm font-semibold text-[#efc19c] underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfa86f]"
            >
              {t('Read all reviews on Google Maps', 'اقرأ كل التقييمات على خرائط Google')}
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
        {reviews.length > 0 && (
          <div className="grid gap-3 md:grid-cols-3">
            {reviews.map((review) => {
              const translation = ar ? review.arabic : undefined;
              return (
                <figure key={review.name + review.time} className="flex min-w-0 flex-col rounded-xl border border-white/15 bg-[#171e22] p-4 sm:p-5">
                  <span className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#efc19c]">
                    <Star className="h-4 w-4 shrink-0 fill-current" aria-hidden="true" />
                    {t(`${review.rating} out of 5`, `${review.rating} من 5`)}
                  </span>
                  <blockquote cite={review.sourceUrl} className="mb-4 flex-1 text-sm leading-relaxed text-[#eef0f1] sm:text-base">
                    <q lang={translation ? 'ar' : 'en'} dir={translation ? 'rtl' : 'ltr'}>{translation?.text ?? review.text}</q>
                  </blockquote>
                  <figcaption className="grid gap-1 border-t border-white/10 pt-3 text-sm leading-relaxed text-[#c4cdd1]">
                    <span className="font-semibold text-white"><bdi>{review.name}</bdi></span>
                    <span lang={translation ? 'ar' : 'en'}><bdi>{translation?.device ?? review.device}</bdi></span>
                    {translation && <span className="text-xs">مقتطف مترجم من تقييم على Google</span>}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        )}
        <RepairProofCTA />
      </div>
    </section>
  );
}

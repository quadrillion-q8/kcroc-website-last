import { ExternalLink, Star } from 'lucide-react';
import { useHomeLocale } from './homeLocale';
import { KCROC_GRAPH } from '../../data/graph';
import { isReviewPublishable } from '../../utils/publicationEligibility';
import RepairProofCTA from './RepairProofCTA';

const starPositions = [1, 2, 3, 4, 5];

export default function Reviews() {
  const { ar, t } = useHomeLocale();
  const googleProfileUrl = KCROC_GRAPH.business?.socialLinks?.googleMaps;
  const reviews = (KCROC_GRAPH.reviews?.items ?? []).filter(isReviewPublishable).slice(0, 3);

  return (
    <section className="w-full border-t border-slate-800/50 bg-brand-dark/40 px-4 py-8 sm:px-6 lg:py-10" aria-labelledby="homepage-reviews-title">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-black">
              <img
                src="/images/google-g-full-color.webp"
                alt=""
                width="64"
                height="64"
                loading="lazy"
                decoding="async"
                className="size-10"
              />
            </span>
            <h2 id="homepage-reviews-title">{t('Customer reviews on Google', 'شوف تقييمات عملائنا على Google')}</h2>
          </div>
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
                  <span
                    role="img"
                    aria-label={t(`${review.rating} out of 5`, `${review.rating} من 5`)}
                    className="mb-3 inline-flex items-center gap-1 text-amber-400"
                  >
                    {starPositions.map((position) => (
                      <Star
                        key={position}
                        className={position <= review.rating ? 'size-4 fill-current' : 'size-4 text-slate-400'}
                        aria-hidden="true"
                      />
                    ))}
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

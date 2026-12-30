import { ExternalLink, Star } from 'lucide-react';
import { useHomeLocale } from './homeLocale';
import { NAV_GRAPH } from '../../data/navGraph.generated';
import { REVIEWS } from '../../data/reviews.generated';
import { isReviewPublishable } from '../../utils/publicationEligibility';
import RepairProofCTA from './RepairProofCTA';
import './Reviews.css';

const starPositions = [1, 2, 3, 4, 5];

export default function Reviews() {
  const { ar, t } = useHomeLocale();
  const googleProfileUrl = NAV_GRAPH.business?.socialLinks?.googleMaps;
  const reviews = (REVIEWS?.items ?? []).filter(isReviewPublishable).slice(0, 3);

  return (
    <section id="google-reviews" tabIndex={-1} className="google-reviews-section w-full scroll-mt-28 border-t border-slate-800/50 px-4 py-8 sm:px-6 lg:py-10" aria-labelledby="homepage-reviews-title">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <div className="flex min-w-0 items-center gap-3">
            <span className="google-reviews-badge shrink-0">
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
            <h2 id="homepage-reviews-title" className="text-inherit">{t('Customer reviews on Google', 'شوف تقييمات عملائنا على Google')}</h2>
          </div>
          {googleProfileUrl && (
            <a
              href={googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="google-reviews-link inline-flex min-h-12 items-center gap-2 rounded-sm text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfa86f]"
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
                <figure key={review.name + review.time} className="google-review-card flex min-w-0 flex-col p-4 sm:p-5">
                  <span
                    role="img"
                    aria-label={t(`${review.rating} out of 5`, `${review.rating} من 5`)}
                    className="google-review-stars mb-3 inline-flex items-center gap-1"
                  >
                    {starPositions.map((position) => (
                      <Star
                        key={position}
                        className={position <= review.rating ? 'size-4 fill-current' : 'size-4 text-slate-400'}
                        aria-hidden="true"
                      />
                    ))}
                  </span>
                  <blockquote cite={review.sourceUrl} className="google-review-quote mb-4 flex-1 text-sm leading-relaxed sm:text-base">
                    <q lang={translation ? 'ar' : 'en'} dir={translation ? 'rtl' : 'ltr'}>{translation?.text ?? review.text}</q>
                  </blockquote>
                  <figcaption className="grid gap-1 border-t border-white/10 pt-3 text-sm leading-relaxed text-[#c4cdd1]">
                    <span className="google-review-author"><bdi>{review.name}</bdi></span>
                    <span className="google-review-service" lang={translation ? 'ar' : 'en'}><bdi>{translation?.device ?? review.device}</bdi></span>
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

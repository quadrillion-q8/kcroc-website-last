import { Button } from '@/components/ui/button';
import { useHomeLocale } from './homeLocale';
import { homeHeroImage } from './homeHeroImage';
import { Link } from 'react-router-dom';
import { KCROC_GRAPH } from '../../data/graph';
import { useAnalytics } from '../../core/analytics/AnalyticsProvider';
import { getPageWhatsAppLink } from '../../utils/whatsappIntent';

const googleReviews = KCROC_GRAPH.business?.aggregateRating;
const reviewVolume = Math.floor((googleReviews?.reviewCount ?? 0) / 10) * 10;

export default function Hero() {
  const { ar, t, path, trackName } = useHomeLocale();
  const { trackConversion } = useAnalytics();

  const hero = KCROC_GRAPH.pages?.find((page) => page.id === (ar ? 'page-ar-home' : 'page-home'))?.hero;
  const heroWhatsAppLink = getPageWhatsAppLink(ar ? '/ar' : '/');

  if (!hero) return null;

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="border-b border-white/10 py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto grid w-full max-w-xl items-center gap-8 px-4 sm:px-6 lg:max-w-[1360px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:px-8">
        <div className="min-w-0 text-start">
          <h1
            id="home-hero-heading"
            className="kcroc-display max-w-xl text-[2rem] font-semibold leading-[1.12] text-white sm:text-[2.5rem] lg:text-[2.875rem] xl:text-[3.125rem]"
          >
            {hero.headline}
          </h1>

          {!ar && (
            <Link
              to="/ar/computer-repair-hawalli"
              lang="ar-KW" dir="rtl" hrefLang="ar-KW"
              onClick={() => trackConversion('cta_click', { cta_name: trackName('hero_hawalli_ar_directions'), button_position: 'hero' })}
              className="inline-flex min-h-12 items-center rounded-sm text-sm font-medium text-[#efc19c] underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfa86f]"
            >
              فني كمبيوتر بحولي — الموقع وأوقات الدوام
            </Link>
          )}

          <p className="mt-4 max-w-lg text-base font-semibold leading-snug text-[#efc19c] sm:text-lg lg:mt-6">
            {hero.subheadline}
          </p>

          <p className="mt-3 max-w-md text-base leading-relaxed text-[#c3cccd]">
            {hero.description}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 min-[520px]:flex min-[520px]:flex-wrap">
            <Button asChild size="lg" className="h-auto min-h-12 min-w-0 whitespace-normal rounded-lg border border-transparent bg-[#dfa86f] px-3 py-2 text-center text-sm font-semibold text-[#17110c] shadow-none transition-colors hover:bg-[#efc697] sm:px-5">
              <Link
                to={hero.primaryCTA.route}
                onClick={() => trackConversion('cta_click', { cta_name: trackName('hero_book_pickup'), button_position: 'hero' })}
              >
                {hero.primaryCTA.text}
              </Link>
            </Button>
            <Button asChild size="lg" className="h-auto min-h-12 min-w-0 whitespace-normal rounded-lg border border-[#657173] bg-transparent px-3 py-2 text-center text-sm font-semibold text-[#f1f4f3] shadow-none transition-colors hover:border-[#b4bfc0] hover:bg-white/5 sm:px-5">
              <a
                href={heroWhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversion('whatsapp_click', { cta_name: trackName('hero_quote'), button_position: 'hero' })}
              >
                {hero.secondaryCTA.text}
              </a>
            </Button>
          </div>

          <div className="mt-3">
            <a
              href="#google-reviews"
              className="group inline-flex min-h-12 max-w-full items-center gap-2 rounded-full border border-[#2a3238] bg-[#161b1f] px-3.5 py-2 text-[13px] font-medium leading-tight text-[#e5e7eb] transition-colors hover:border-[#f59e0b] hover:bg-[#1d2429] focus-visible:border-[#f59e0b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfa86f] motion-reduce:transition-none"
            >
              {googleReviews?.ratingValue && (
                <>
                  <span dir="ltr" className="inline-flex shrink-0 items-center gap-2">
                    <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-white">
                      <img
                        src="/images/google-g-full-color.webp"
                        alt=""
                        width="64"
                        height="64"
                        fetchPriority="low"
                        decoding="async"
                        className="size-8 max-w-none shrink-0"
                      />
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold tabular-nums text-white">
                      <bdi>{googleReviews.ratingValue}</bdi>
                      <span className="sr-only">{t('out of 5', 'من 5')}</span>
                      <span aria-hidden="true" className="text-sm text-[#fbbc05]">★</span>
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-[#9ca3af]">·</span>
                </>
              )}
              <span className="underline decoration-[#69737d] underline-offset-[3px] group-hover:text-white group-hover:decoration-[#f59e0b] group-focus-visible:decoration-[#f59e0b]">
                <bdi dir="ltr">{reviewVolume}+</bdi>{' '}{t('Google reviews', 'تقييم على Google')}
              </span>
            </a>
          </div>

          {ar ? (
            <Link
              to="/ar/computer-repair-kuwait"
              onClick={() => trackConversion('cta_click', { cta_name: trackName('hero_arabic_computer_repair'), button_position: 'hero' })}
              className="mt-1 inline-flex min-h-12 items-center rounded-sm text-sm font-medium text-[#d4dbde] underline decoration-white/35 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfa86f]"
            >
              تصليح كمبيوتر ولابتوب في الكويت
            </Link>
          ) : (
            <Link
              to="/computer-repair-kuwait"
              onClick={() => trackConversion('cta_click', { cta_name: trackName('hero_computer_repair'), button_position: 'hero' })}
              className="mt-1 inline-flex min-h-12 items-center rounded-sm text-sm font-medium text-[#d4dbde] underline decoration-white/35 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfa86f]"
            >
              Computer and laptop repair options in Kuwait
            </Link>
          )}
        </div>

        <figure className="min-w-0">
          <img
            src={homeHeroImage.src}
            srcSet={homeHeroImage.srcSet}
            sizes={homeHeroImage.sizes}
            alt={t('Open laptop on the KCROC diagnostic bench with its motherboard and cooling fans exposed', 'لابتوب مفتوح على طاولة الفحص في مختبر KCROC، والمذربورد ومراوح التبريد ظاهرة')}
            width={homeHeroImage.width}
            height={homeHeroImage.height}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/3] w-full rounded-xl border border-white/10 bg-[#1c2426] object-cover"
          />
          <figcaption className="flex flex-wrap items-center justify-between gap-x-4 pt-2 text-sm text-[#c3cccd]">
            <span className="flex flex-wrap items-baseline gap-x-2">
              <Link to={ar ? '/ar/computer-repair-hawalli' : '/location/hawalli'} className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-white/35 underline-offset-4 hover:decoration-white">
                {t('Hawalli workshop', 'فني كمبيوتر بحولي — موقع المختبر')}
              </Link>
              <span>{t('Daily 10 AM–10 PM', 'يوميًا من 10 صباحًا إلى 10 مساءً')}</span>
            </span>
            <Link to={path("/gallery")} className="inline-flex min-h-12 items-center font-medium underline decoration-white/35 underline-offset-4 hover:text-white">
              {t('Repair gallery', 'صور شغلنا بالمختبر')}
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

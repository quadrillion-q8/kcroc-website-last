import { Button } from '@/components/ui/button';
import { useHomeLocale } from './homeLocale';
import { Link } from 'react-router-dom';
import { KCROC_GRAPH } from '../../data/graph';
import { useAnalytics } from '../../core/analytics/AnalyticsProvider';
import { buildWhatsAppLink } from '../../utils/whatsappIntent';

export default function Hero() {
  const { ar, t, trackName } = useHomeLocale();
  const { trackConversion } = useAnalytics();

  const hero = KCROC_GRAPH.pages?.find((page) => page.id === (ar ? 'page-ar-home' : 'page-home'))?.hero;
  const business = KCROC_GRAPH.business;
  const heroWhatsAppLink = buildWhatsAppLink(t('Hi KCROC, I need computer repair in Kuwait. Can I get a free diagnosis and pickup?', 'هلا KCROC، عندي جهاز يحتاج تصليح. ممكن ترتبون فحص واستلام مجاني؟'));
  const rating = business?.aggregateRating;
  const googleProfileUrl = business?.socialLinks?.googleMaps;
  const desktopImage = '/images/kcroc-pc-doctor-windows-repair-services.webp';
  const heroImage768 = '/images/kcroc-pc-doctor-windows-repair-services.w768.webp';

  if (!hero) return null;

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative overflow-hidden bg-transparent pb-8 pt-5 sm:pb-10 sm:pt-7 lg:pb-14 lg:pt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(201,128,77,0.18),transparent_42%)] lg:bg-[radial-gradient(circle_at_15%_20%,rgba(201,128,77,0.13),transparent_32%),radial-gradient(circle_at_86%_18%,rgba(223,170,98,0.08),transparent_26%)]"
      />

      <div className="container relative mx-auto grid w-full max-w-xl items-center gap-6 px-4 lg:max-w-none lg:gap-12 lg:px-8 xl:grid-cols-[0.98fr_1.02fr] 2xl:gap-16">
        <div className="min-w-0 text-center lg:max-w-2xl lg:text-start">
          <h1
            id="home-hero-heading"
            className="kcroc-display max-w-2xl text-[2rem] font-black leading-[1.03] tracking-[-0.045em] text-white sm:text-[2.4rem] lg:text-[3.3rem] lg:leading-[1.01] xl:text-[3.85rem] 2xl:text-[4.25rem]"
          >
            {hero.headline}
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-base font-extrabold leading-snug text-cyan-300 sm:text-lg lg:mx-0 lg:mt-5 lg:max-w-xl lg:text-xl">
            {hero.subheadline}
          </p>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base lg:mx-0 lg:mt-4 lg:text-[1.05rem] lg:leading-7">
            {hero.description}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2.5 lg:mt-8 lg:flex lg:flex-wrap lg:gap-3.5">
            <Button asChild size="lg" variant="ctaPrimary" className="h-14 w-full min-w-0 rounded-xl px-2 text-[13px] sm:px-5 sm:text-base lg:w-auto lg:px-7">
              <Link
                to={hero.primaryCTA.route}
                onClick={() => trackConversion('cta_click', { cta_name: trackName('hero_book_pickup'), button_position: 'hero' })}
              >
                {hero.primaryCTA.text}
              </Link>
            </Button>
            <Button asChild size="lg" className="h-14 w-full min-w-0 rounded-xl bg-[#25D366] px-2 text-[13px] font-extrabold text-[#062B15] hover:bg-[#4AE487] sm:px-5 sm:text-base lg:w-auto lg:px-7">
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

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 lg:justify-start">
            <Link
              to={ar ? "/ar/computer-repair-kuwait" : "/ar"}
              lang="ar"
              dir="rtl"
              onClick={() => trackConversion('cta_click', { cta_name: trackName('hero_arabic_computer_repair'), button_position: 'hero' })}
              className="inline-flex min-h-12 items-center text-sm font-bold text-[#D4DBDE] underline decoration-white/35 underline-offset-4 hover:text-white"
            >
              {ar ? 'تصليح كمبيوتر ولابتوب في الكويت' : 'الموقع بالعربي'}
            </Link>
            {rating && googleProfileUrl && (
              <a
                href={googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-1 text-sm font-semibold text-[#D4DBDE] underline decoration-white/35 underline-offset-4 hover:text-white"
              >
                <bdi>{rating.ratingValue}/{rating.bestRating ?? 5}</bdi> {t('on Google', 'على Google')}
              </a>
            )}
          </div>
        </div>

        <div className="min-w-0">
          <figure className="kcroc-photo-frame kcroc-copper-glow aspect-[4/3] bg-slate-900">
            <img
              src={heroImage768}
              srcSet={`${heroImage768} 768w, ${desktopImage} 1000w`}
              sizes="(max-width: 1023px) calc(100vw - 2rem), 50vw"
              alt={t('KCROC technicians working on a laptop in the Hawalli computer repair workshop', 'فنيو KCROC أثناء تصليح لابتوب في مختبر حولي')}
              width="1000"
              height="1000"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
            <figcaption className="absolute inset-x-3 bottom-3 z-10 flex flex-wrap justify-between gap-x-3 gap-y-1 rounded-xl bg-[#0b1113]/[0.88] px-3 py-2 text-xs font-semibold text-white lg:inset-x-5 lg:bottom-5 lg:p-4 lg:text-sm">
              <span>{t('Hawalli workshop', 'مختبر حولي')}</span>
              <span>{t('Daily 10 AM–10 PM', 'يوميًا من 10 صباحًا إلى 10 مساءً')}</span>
            </figcaption>
          </figure>

          <Link to="/gallery" className="mt-2 hidden min-h-12 items-center text-sm font-semibold text-[#D4DBDE] underline decoration-white/35 underline-offset-4 hover:text-white lg:inline-flex">
            {t('Repair gallery', 'صور شغلنا بالمختبر (بالإنجليزي)')}
          </Link>
        </div>
      </div>
    </section>
  );
}

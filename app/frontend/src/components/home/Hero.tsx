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
  const googleProfileUrl = business?.socialLinks?.googleMaps;
  const desktopImage = '/images/gallery/sony-vaio-laptops-screen-repair-workbench-kuwait.webp';
  const heroImage640 = '/images/gallery/sony-vaio-laptops-screen-repair-workbench-kuwait.w640.webp';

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
            className="kcroc-display max-w-xl text-[2rem] font-bold leading-[1.12] text-white sm:text-[2.5rem] lg:text-[2.875rem] xl:text-[3.125rem]"
          >
            {hero.headline}
          </h1>

          <p className="mt-4 max-w-lg text-base font-semibold leading-snug text-[#efc19c] sm:text-lg lg:mt-6">
            {hero.subheadline}
          </p>

          <p className="mt-3 max-w-md text-base leading-relaxed text-[#c3cccd]">
            {hero.description}
          </p>

          <div className="mt-6 grid grid-cols-[repeat(2,minmax(0,1fr))] gap-3 min-[520px]:flex min-[520px]:flex-wrap">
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

          <div className="mt-2 flex flex-wrap items-center gap-x-5">
            <Link
              to={ar ? "/ar/computer-repair-kuwait" : "/ar"}
              lang="ar"
              dir="rtl"
              onClick={() => trackConversion('cta_click', { cta_name: trackName('hero_arabic_computer_repair'), button_position: 'hero' })}
              className="inline-flex min-h-12 items-center text-sm font-medium text-[#d4dbde] underline decoration-white/35 underline-offset-4 hover:text-white"
            >
              {ar ? 'تصليح كمبيوتر ولابتوب في الكويت' : 'الموقع بالعربي'}
            </Link>
            {googleProfileUrl && (
              <a
                href={googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center text-sm font-medium text-[#d4dbde] underline decoration-white/35 underline-offset-4 hover:text-white"
              >
                {t('Read Google reviews', 'اقرأ تقييمات Google')}
              </a>
            )}
          </div>
        </div>

        <figure className="min-w-0">
          <img
            src={heroImage640}
            srcSet={`${heroImage640} 640w, ${desktopImage} 1400w`}
            sizes="(max-width: 1023px) calc(100vw - 2rem), 50vw"
            alt={t('Sony VAIO laptops and display on the KCROC repair bench', 'لابتوبات سوني فايو وشاشة على طاولة التصليح في مختبر KCROC')}
            width="1400"
            height="1400"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/3] w-full rounded-lg border border-white/10 bg-[#1c2426] object-cover object-[center_55%]"
          />
          <figcaption className="flex flex-wrap items-center justify-between gap-x-4 pt-2 text-sm text-[#c3cccd]">
            <span className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-semibold text-white">{t('Hawalli workshop', 'مختبر حولي')}</span>
              <span>{t('Daily 10 AM–10 PM', 'يوميًا من 10 صباحًا إلى 10 مساءً')}</span>
            </span>
            <Link to="/gallery" className="inline-flex min-h-12 items-center font-medium underline decoration-white/35 underline-offset-4 hover:text-white">
              {t('Repair gallery', 'صور شغلنا بالمختبر (بالإنجليزي)')}
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

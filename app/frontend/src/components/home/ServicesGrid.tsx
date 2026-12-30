// File: src/components/home/ServicesGrid.tsx
import React, { useState } from 'react';
import { useHomeLocale } from './homeLocale';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HOME_GRAPH as KCROC_GRAPH } from '../../data/home.generated';
type ServiceEntity = (typeof KCROC_GRAPH.services)[number];
import { homepageServiceImage } from './homeImagePlan';
import { SERVICE_DIRECTORY_IMAGE_ALTS_AR } from '../../data/serviceDirectoryImages';
import { SectionHeader } from '@/components/ui/section-header';

// Card summaries are specific to homepage discovery. Service pages use the full graph copy.
const HOME_SERVICE_SUMMARIES: Partial<Record<string, { en: string; ar: string }>> = {
  'srv-laptop-thermal-service': {
    en: 'Internal cleaning and fan checks for everyday Windows laptops, with thermal paste replaced if needed.',
    ar: 'ننظف لابتوبات ويندوز العادية من داخل، ونفحص المروحة ونبدّل المعجون إذا احتاج الجهاز.',
  },
  'srv-bios-repair': {
    en: 'Won’t start after a BIOS update? We check the cause and repair firmware on supported models.',
    ar: 'الجهاز وقف عقب تحديث BIOS؟ نفحص السبب ونصلّح الفيرموير إذا الموديل يدعم هالشي.',
  },
  'srv-desktop-psu': {
    en: 'We test the power supply in your full desktop PC and replace it with a compatible sealed unit if needed.',
    ar: 'نفحص الباور سبلاي بالجهاز المكتبي الكامل، ونبدّله بوحدة مغلقة ومتوافقة إذا احتاج.',
  },
  'srv-macbook-liquid': {
    en: 'Spilled a drink on your MacBook? Keep it off and unplugged. We inspect the damage and repair the motherboard when possible.',
    ar: 'انكب ماي أو قهوة على الماك بوك؟ خلّه مطفّي وافصل الشاحن. نفحص الضرر ونصلّح المذربورد إذا حالته تسمح.',
  },
  'srv-desktop-pc': {
    en: 'We diagnose startup, display, overheating and motherboard faults in complete desktop PCs.',
    ar: 'نفحص الكمبيوتر المكتبي الكامل إذا ما يشتغل، أو فيه مشكلة بالشاشة أو الحرارة أو المذربورد.',
  },
  'srv-gaming': {
    en: 'We diagnose power, graphics, cooling and performance problems in complete gaming PCs.',
    ar: 'نفحص بي سي القيمنق كامل إذا فيه مشكلة بالكهرباء أو الصورة أو الحرارة أو الأداء.',
  },
};

const SPECIALIST_SERVICES = [
  {
    slug: 'laptop-charger-replacement-kuwait',
    en: 'Laptop and MacBook charger testing',
    ar: 'فحص شاحن اللابتوب وماك بوك',
    desc: 'DC, USB-C PD and MagSafe. We quote a compatible replacement after testing.',
    descAr: 'نفحص شواحن DC وUSB-C PD وMagSafe، ونحدد سعر البديل المناسب عقب الفحص.',
  },
  {
    slug: 'windows-installation-kuwait',
    en: 'Windows installation and formatting',
    ar: 'تنزيل ويندوز وفورمات الكمبيوتر',
    desc: 'Official installation and boot repair. Labour guide 10–15 KWD.',
    descAr: 'تثبيت رسمي وإصلاح الإقلاع. أجرة الشغل الإرشادية 10–15 د.ك.',
  },
  {
    slug: 'macbook-keyboard-trackpad-replacement-kuwait',
    en: 'MacBook keyboard and trackpad replacement',
    ar: 'تبديل كيبورد وتراك باد ماك بوك',
    desc: 'For MacBook Air and Pro. The quote depends on the model and keyboard layout.',
    descAr: 'لماك بوك Air وPro. السعر حسب الموديل ولغة الكيبورد.',
  },
  {
    slug: 'gaming-pc-cleaning-kuwait',
    en: 'Gaming PC cleaning and cooling',
    ar: 'تنظيف وتبريد بي سي قيمنق',
    desc: 'Guide price 20–30 KWD for complete desktop systems.',
    descAr: 'السعر الإرشادي 20–30 د.ك للبي سي المكتبي الكامل.',
  },
];

const INITIAL_SERVICE_IDS = ['srv-laptop', 'srv-screen', 'srv-battery', 'srv-desktop-pc', 'srv-gaming', 'srv-laptop-thermal-service'];

const ServiceCard = React.memo(({ service }: { service: ServiceEntity }) => {
  const { ar, t, path, serviceCopy } = useHomeLocale();
  const cardImage = homepageServiceImage(service.id);
  const localized = serviceCopy(service);
  const summary = HOME_SERVICE_SUMMARIES[service.id];
  const cardText = summary ? t(summary.en, summary.ar) : localized?.description ?? (service.shortDescription || service.description);
  const cardTitle = service.id === 'srv-desktop-pc'
    ? t('Desktop PC repair', 'تصليح الكمبيوتر المكتبي')
    : localized?.title ?? service.title;

  return (
    <Link
      to={path(`/${service.slug}`)}
      className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#e4dbd0] bg-white transition-colors hover:border-[#8f4f2c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4efe7] motion-reduce:transition-none"
    >
      {cardImage && (
        <div className="aspect-[16/9] w-full shrink-0 overflow-hidden">
          <img
            src={cardImage.src}
            srcSet={cardImage.src === service.contentImages?.[0]?.src && cardImage.src.endsWith('.webp') ? `${cardImage.src.replace(/\.webp$/, cardImage.src.startsWith('/images/gallery/') ? '.w640.webp' : '.w480.webp')} ${cardImage.src.startsWith('/images/gallery/') ? 640 : 480}w, ${cardImage.src} ${cardImage.width || 1000}w` : undefined}
            alt={ar ? (cardImage.src.startsWith('/images/editorial/') ? SERVICE_DIRECTORY_IMAGE_ALTS_AR[cardImage.src] ?? cardImage.alt : `فحص وتصليح ${localized?.title ?? service.title} في مختبر KCROC`) : cardImage.alt}
            width={cardImage.width}
            height={cardImage.height}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            sizes="(max-width: 559px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-base font-semibold leading-snug text-[#172022] break-words underline decoration-[#8f4f2c] underline-offset-4">
          {cardTitle}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#566467]">{cardText}</p>
        <span aria-hidden="true" className="mt-auto flex justify-end pt-3 text-[#8f4f2c]"><ArrowRight className="h-4 w-4 rtl:rotate-180" /></span>
      </div>
    </Link>
  );
});

ServiceCard.displayName = 'ServiceCard';

export default function ServicesGrid() {
  const { t, path, serviceCopy } = useHomeLocale();
  const services = KCROC_GRAPH.services;
  const [showAllServices, setShowAllServices] = useState(false);
  const initialServices = INITIAL_SERVICE_IDS.flatMap(id => services.filter(service => service.id === id));
  const orderedServices = [...initialServices, ...services.filter(service => !INITIAL_SERVICE_IDS.includes(service.id))];
  const visibleServices = showAllServices ? orderedServices : orderedServices.slice(0, 6);
  const featuredServiceIds = ['srv-laptop', 'srv-screen', 'srv-battery'];
  const everydayThermalService = KCROC_GRAPH.services.find((entity) => entity.id === 'srv-laptop-thermal-service' && entity.isActive);
  const featuredServices = featuredServiceIds
    .map((id) => services.find((service) => service.id === id))
    .filter((service): service is ServiceEntity => Boolean(service));

  if (!services || services.length === 0) return null;

  return (
    <section className="kcroc-section-light kcroc-editorial-section w-full border-y border-[#e7ded3] px-4 py-10 sm:px-8 sm:py-16">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title={t("Laptop, MacBook & Computer Repair Services","خدمات تصليح اللابتوب وماك بوك والكمبيوتر")}
          className="mb-4 sm:mb-8"
        />

        <div id="homepage-services-grid" className="grid grid-cols-1 gap-4 min-[560px]:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {visibleServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {services.length > 6 && (
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              aria-expanded={showAllServices}
              aria-controls="homepage-services-grid"
              onClick={() => setShowAllServices((current) => !current)}
              className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-xl border border-[#d8cfc3] bg-white px-6 py-3 text-sm font-bold text-[#263234] transition-colors hover:border-[#c9804d]/65 hover:bg-[#fffaf4] hover:text-[#8f4f2c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4efe7] motion-reduce:transition-none"
            >
              {showAllServices ? t('Show fewer services','عرض خدمات أقل') : t(`Show all ${services.length} services`, `عرض كل الخدمات (${services.length})`)}
            </button>
          </div>
        )}

        <section data-expansion-home-discovery="true" aria-labelledby="expansion-home-discovery-title" className="mt-8 border-t border-[#e3dace] pt-5">
          <h3 id="expansion-home-discovery-title" className="text-lg font-semibold text-[#172022]">{t('Specialist repairs', 'تصليحات متخصصة')}</h3>
          <ul role="list" className="mt-2 grid list-none gap-x-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {SPECIALIST_SERVICES.map((service) => (
              <li key={service.slug}>
                <Link to={path(`/${service.slug}`)} className="flex min-h-12 flex-col justify-center gap-1 rounded-sm py-3 text-[#172022] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f4f2c]">
                  <strong className="text-sm underline decoration-[#8f4f2c] underline-offset-4">{t(service.en, service.ar)}</strong>
                  <span className="text-sm leading-relaxed text-[#40535c]">{t(service.desc, service.descAr)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {everydayThermalService && (
          <div data-thermal-inbound="homepage" className="mt-4 border-t border-[#e3dace] pt-2">
            <h3 className="text-base font-semibold text-[#172022]">
              <Link to={path(`/${everydayThermalService.slug}`)} className="inline-flex min-h-12 items-center rounded-sm underline decoration-[#8f4f2c] underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f4f2c]">
                {t('Laptop cleaning and thermal paste replacement', 'تنظيف اللابتوب وتبديل المعجون الحراري')}
              </Link>
            </h3>
            <p className="text-sm leading-relaxed text-[#40535c]">{t(
              'For everyday Windows laptops. The initial check is free, with a guide price of 15–20 KWD. Gaming laptops have a separate service.',
              'للابتوبات العادية اللي تشتغل بويندوز. الفحص الأولي مجاني والسعر الإرشادي 15–20 د.ك. لابتوبات القيمنق لها خدمة ثانية.',
            )}</p>
          </div>
        )}

        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#decbb8] bg-white p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-semibold text-[#172022]">{t("Free pick-up & drop across all Kuwait governorates","استلام وتوصيل مجاني بكل محافظات الكويت")}</h3>
            <p className="mt-1 text-sm leading-relaxed text-[#566467]">{t(
              'We collect your device from your home or office, diagnose it for free and start repairs only after you approve the quote.',
              'نستلم جهازك من البيت أو المكتب، ونفحصه مجاناً وما نبدأ التصليح إلا عقب موافقتك على السعر.',
            )}</p>
          </div>
          <Link
            to={path("/book")}
            className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#dfa86f] px-4 py-3 text-sm font-semibold text-[#17110c] transition-colors hover:bg-[#efc697] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4efe7] motion-reduce:transition-none sm:w-auto"
          >
            {t("Arrange free pickup","احجز استلام مجاني")} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        {featuredServices.length > 0 && (
          <div className="mt-6 border-t border-[#e3dace] pt-4">
            <h3 className="text-base font-semibold text-[#172022]">{t('Not sure which service you need?', 'مو متأكد شنو الخدمة المناسبة؟')}</h3>
            <ul role="list" className="mt-1 flex list-none flex-wrap gap-x-5 p-0">
              <li>
                <Link to={path('/computer-repair-kuwait')} className="inline-flex min-h-12 items-center rounded-sm text-sm font-semibold text-[#8f4f2c] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f4f2c]">
                  {t('Computer repair options in Kuwait', 'خيارات تصليح الكمبيوتر بالكويت')}
                </Link>
              </li>
              {featuredServices.map((service) => (
                <li key={service.id}>
                  <Link to={path(`/${service.slug}`)} className="inline-flex min-h-12 items-center rounded-sm text-sm font-semibold text-[#8f4f2c] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f4f2c]">
                    {serviceCopy(service)?.title ?? service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

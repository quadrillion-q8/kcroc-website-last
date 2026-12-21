// File: app/frontend/src/pages/Services.tsx
import { ARABIC_SERVICE_COPY, arabicHomePrice } from '../components/home/homeLocale';
import { localizedSitePath, type SiteLocale } from '../utils/locale';
import { useAnalytics } from '../core/analytics/AnalyticsProvider';
import './BilingualServices.css';
import './KCROCEditorialRollout.css';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { IMAGES } from '../constants/images';
import { KCROC_GRAPH } from '../data/graph';
import { SERVICE_DIRECTORY_IMAGE_ALTS_AR } from '../data/serviceDirectoryImages';
import type { ServiceEntity } from '../types/knowledgeGraph';
import { SEOEngine } from '../core/components/SEOEngine';

// Keep service cards connected to the knowledge graph so titles and URLs stay consistent.
const CORE_SERVICE_ORDER = [
  'srv-laptop',
  'srv-desktop-pc',
  'srv-macbook',
  'srv-gaming',
  'srv-gaming-upgrade',
  'srv-gaming-laptop',
  'srv-motherboard',
  'srv-screen',
  'srv-keyboard',
  'srv-touchpad',
  'srv-battery',
  'page-macbook-battery-replacement',
  'srv-charging-port',
  'srv-ssd-ram',
  'srv-gaming-laptop-cleaning',
];

const SERVICE_FAQ_IDS = ['faq-cost', 'faq-pick-and-drop', 'faq-warranty', 'faq-no-fix'] as const;

const DIRECTORY_SUMMARIES: Partial<Record<string, { en: string; ar: string }>> = {
  'srv-touchpad': {
    en: 'Windows laptop touchpad repair for jumping cursors, stuck clicks and lost gestures. Free initial check in Hawalli.',
    ar: 'تصليح تاتش باد لابتوب ويندوز للمؤشر اللي ينط والضغط المعلّق ومشاكل التمرير. فحص أولي مجاني بحولي.'
  },
  'srv-gaming-upgrade': {
    en: 'Upgrade your existing tower. Check CPU, GPU, RAM, SSD and cooling compatibility in Hawalli. Tuning guide 20–40 KWD.',
    ar: 'طوّر جهازك الحالي. نفحص توافق المعالج والكرت والرام والتخزين والتبريد بحولي. ضبط الأداء 20–40 د.ك.'
  },
  'page-macbook-battery-replacement': {
    en: 'We check battery health and charging, then match the replacement to your MacBook Air or Pro. Labour starts at 8 KWD, plus the battery. We confirm the total before work.',
    ar: 'نفحص البطارية والشحن ونطابق البطارية مع موديل ماك بوك Air أو Pro. أجرة التركيب من 8 د.ك، وسعر البطارية ينحسب بروحه. نأكد السعر الكامل قبل الشغل.',
  },
  'srv-macbook-screen': {
    en: 'We check the display fault and your MacBook Air or Pro model, then quote a compatible screen before fitting.',
    ar: 'نفحص عطل الشاشة ونحدد موديل ماك بوك Air أو Pro، وبعدها نعطيك سعر الشاشة المناسبة قبل التركيب.',
  },
  'srv-screen': {
    en: 'We check the panel, cable and backlight on Windows laptops with cracked, flickering or blank screens, then quote a compatible replacement if needed.',
    ar: 'إذا شاشة لابتوب ويندوز مكسورة أو تومض أو ما تعرض صورة، نفحص الشاشة والكيبل والإضاءة الخلفية. إذا تحتاج تبديل، نعطيك سعر الشاشة المتوافقة.',
  },
  'srv-bios-repair': {
    en: 'Won’t start after a BIOS update? We check the cause and repair firmware on supported models.',
    ar: 'الجهاز وقف عقب تحديث BIOS؟ نفحص السبب ونصلّح الفيرموير إذا الموديل يدعم هالشي.',
  },
  'srv-desktop-psu': {
    en: 'We test the power supply in your desktop PC and replace the complete unit with a compatible one if needed.',
    ar: 'نفحص الباور سبلاي بالجهاز المكتبي الكامل، ونبدّله بوحدة متوافقة إذا احتاج.',
  },
  'srv-macbook-liquid': {
    en: 'Spilled a drink on your MacBook? Keep it off and unplugged. We inspect the damage and repair the motherboard when possible.',
    ar: 'انكب ماي أو قهوة على الماك بوك؟ خلّه مطفّي وافصل الشاحن. نفحص الضرر ونصلّح المذربورد إذا حالته تسمح.',
  },
  'srv-windows-installation': {
    en: 'Official Windows installation, formatting with your approval, and startup repair. The labour guide is 10–15 KWD. Licensing and hardware are quoted separately.',
    ar: 'تنزيل ويندوز رسمي وفورمات بموافقتك وإصلاح الإقلاع. أجرة الشغل الإرشادية 10–15 د.ك، والترخيص والقطع بعرض منفصل.',
  },
  'srv-macbook-keyboard-trackpad': {
    en: 'Keyboard and trackpad repair for MacBook Air and Pro. Keyboard installation labour is 10–20 KWD as a guide, plus parts. We quote trackpad repairs after inspection.',
    ar: 'نصلّح كيبورد وتراك باد ماك بوك Air وPro. أجرة تركيب الكيبورد الإرشادية 10–20 د.ك، وسعر القطعة ينحسب بروحه. نعطيك سعر تصليح التراك باد عقب الفحص.',
  },
  'srv-valorant': {
    en: 'VAN 9001 or 9003? We check TPM 2.0, Secure Boot and Windows startup on gaming desktops and laptops.',
    ar: 'يطلع لك VAN 9001 أو VAN 9003؟ نفحص وحدة الحماية والسكيور بوت وإقلاع ويندوز على البي سي واللابتوب.'
  },
  'srv-gaming-pc-cleaning': {
    en: 'We clear dust and check airflow in complete gaming desktops. The guide price is 20–30 KWD. Parts and extra work are quoted separately.',
    ar: 'ننظف الغبار ونفحص التهوية بالبي سي القيمنق المكتبي الكامل. السعر الإرشادي 20–30 د.ك، والقطع والشغل الإضافي لهم عرض منفصل.',
  },
};

const DIRECTORY_LINK_STYLE = 'block min-h-12 rounded-lg p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kcroc-rollout-copper)] sm:p-5';
const DIRECTORY_CARD_STYLE = 'group block rounded-2xl border p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kcroc-rollout-copper)] sm:p-5';
const DIRECTORY_LINK_TITLE = 'text-lg font-bold underline decoration-[color:var(--kcroc-rollout-copper)] underline-offset-4 group-hover:decoration-2 group-focus-visible:decoration-2';

const getDirectoryPrice = (service: Pick<ServiceEntity, 'id' | 'pricing'>, ar: boolean) => {
  const { pricing } = service;
  if (!pricing?.displayLabel) return undefined;

  const label = pricing.displayLabel.replace(/\bKD\b/g, 'KWD')
    .replace(/\s+(?:— free (?:initial diagnosis|diagnostic first)|· diagnosis free)$/i, '');

  if (service.id === 'srv-battery') {
    const rates = label.match(/^External removable from (\d+) KWD; internal from (\d+) KWD \(installation included\)$/);
    if (rates) {
      const [, external, internal] = rates;
      return ar
        ? `البطارية الخارجية القابلة للإزالة من ${external} د.ك، والداخلية من ${internal} د.ك. التركيب مشمول.`
        : `Removable batteries from ${external} KWD. Internal batteries from ${internal} KWD. Installation included.`;
    }
  }

  return ar ? arabicHomePrice({ pricing: { ...pricing, displayLabel: label } }) : label;
};

export default function Services({ locale = 'en' }: { locale?: SiteLocale } = {}) {
  const ar = locale === 'ar';
  const t = (en: string, arabic: string) => ar ? arabic : en;
  const route = (path: string) => localizedSitePath(path, locale);
  const { trackConversion } = useAnalytics();
  const arabicMacbookBattery = KCROC_GRAPH.pages.find((page) => page.id === 'page-ar-macbook-battery-replacement' && page.isActive);
  const macbookBattery = KCROC_GRAPH.pages.find((page) => page.id === 'page-macbook-battery-replacement' && page.isActive);
  const everydayThermalService = KCROC_GRAPH.routableEntities.find((entity) => entity.id === 'srv-laptop-thermal-service' && entity.isActive);
  const services = [
    ...KCROC_GRAPH.services.filter((service) => service.isActive),
    ...(macbookBattery ? [{ id: macbookBattery.id, slug: macbookBattery.slug, title: macbookBattery.title, description: macbookBattery.description, shortDescription: undefined, pricing: undefined }] : []),
  ].sort((a, b) => {
    const rank = (id: string) => {
      const index = CORE_SERVICE_ORDER.indexOf(id);
      return index < 0 ? CORE_SERVICE_ORDER.length : index;
    };
    return rank(a.id) - rank(b.id);
  });
  // Select a genuinely distinct photo for each service card; never repeat a
  // photo within the directory merely because two services share a hero.
  const serviceCardPhotos = new Map<string, { src: string; alt: string; width?: number; height?: number }>();
  const usedServicePhotos = new Set<string>();
  services.forEach((service) => {
    // The MacBook and laptop screen cards already use both shared display photos.
    const choices = service.id === 'srv-macbook-screen'
      ? [{ ...IMAGES.macbook.macbookProOpenMacosScreen, alt: 'MacBook Pro display showing the macOS Dock above the keyboard' }]
      : 'contentImages' in service
        ? (service.contentImages ?? [])
        : [{ src: '/images/swollen-macbook-battery-replacement-2.webp', alt: 'Swollen battery inside an opened MacBook', width: 1200, height: 800 }];
    const photo = choices.find((candidate) => Boolean(candidate.src && candidate.alt) && !usedServicePhotos.has(candidate.src!));
    if (photo?.src && photo.alt) {
      serviceCardPhotos.set(service.id, { src: photo.src, alt: photo.alt, width: photo.width, height: photo.height });
      usedServicePhotos.add(photo.src);
    }
  });

  const serviceFaqs = (ar ? ['faq-ar-pricing', 'faq-arabic-computer-technician', 'faq-ar-hours', 'faq-ar-laptop-repair-process'] : SERVICE_FAQ_IDS)
    .map((id) => KCROC_GRAPH.faqs?.find((faq) => faq.id === id))
    .filter((faq) => faq !== undefined);

  return (
    <>
      <SEOEngine entityId={ar ? "page-ar-services" : "page-services"} />

      <div className="min-h-screen bg-transparent text-white pt-32 pb-24" data-kcroc-rollout="services-index" data-directory-locale={locale} dir={ar ? "rtl" : undefined} lang={ar ? "ar-KW" : undefined}>
        <div className="max-w-7xl mx-auto px-6">
          <header className="mb-10 max-w-4xl">
            {ar && (
              <nav aria-label="مسار التنقل" className="mb-5 text-sm text-slate-300">
                <Link to="/ar" className="underline">الرئيسية</Link>{' '}
                <span aria-hidden="true">/</span>{' '}
                <span aria-current="page">الخدمات</span>
              </nav>
            )}
            <h1 className="mb-4 text-4xl font-black text-white md:text-5xl">
              {t("Computer Repair Services in Kuwait", "خدمات تصليح الكمبيوتر واللابتوب في الكويت")}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-300">
              {t(
                'We diagnose your device for free at our Hawalli lab and quote before any paid work. Pickup and return delivery are free across Kuwait.',
                'نفحص جهازك مجاناً بمختبرنا بحولي، ونعطيك السعر قبل أي شغل مدفوع. الاستلام والتوصيل مجاني بكل الكويت.',
              )}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link to={route("/book")} onClick={() => trackConversion("book_pickup_click", { cta_name: ar ? "services_index_book_ar" : "services_index_book", button_position: "hero" })} className="inline-flex min-h-12 items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 font-bold text-slate-950 transition-colors hover:bg-emerald-400 motion-reduce:transition-none">
                {t('Request free pickup', 'اطلب استلام مجاني')}
              </Link>
              <Link to={route("/near-me")} className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-500 px-6 py-3 font-bold text-white transition-colors hover:bg-slate-900 motion-reduce:transition-none">
                {t('Check pickup areas', 'شوف مناطق الاستلام')}
              </Link>
            </div>
          </header>

          <section aria-label={t('Main repair options', 'خيارات التصليح الرئيسية')} data-kcroc-editorial-panel="core-repair-hubs" className="mb-10" data-kcroc-surface="light">
            <ul className="grid rounded-2xl border border-[var(--kcroc-rollout-line)] bg-[var(--kcroc-rollout-white)] sm:grid-cols-3">
              <li className="border-b border-[var(--kcroc-rollout-line)] last:border-0 sm:border-b-0 sm:border-e">
                <Link to={route("/computer-repair-kuwait")} className={DIRECTORY_LINK_STYLE}>
                  <h2 className={DIRECTORY_LINK_TITLE}>{t('Computer repair', 'تصليح الكمبيوتر')}</h2>
                  <p className="mt-2 text-sm leading-relaxed">{t('Desktop and gaming PC faults, including motherboard repairs.', 'أعطال الكمبيوتر المكتبي والبي سي قيمنق، ومن ضمنها تصليح المذربورد.')}</p>
                </Link>
              </li>
              <li className="border-b border-[var(--kcroc-rollout-line)] last:border-0 sm:border-b-0 sm:border-e">
                <Link to={route("/laptop-repair-kuwait")} className={DIRECTORY_LINK_STYLE}>
                  <h2 className={DIRECTORY_LINK_TITLE}>{t('Laptop repair', 'تصليح اللابتوب')}</h2>
                  <p className="mt-2 text-sm leading-relaxed">{t('Power, charging, screen, battery, cooling and keyboard faults.', 'أعطال التشغيل والشحن والشاشة والبطارية والتبريد والكيبورد.')}</p>
                </Link>
              </li>
              <li className="border-b border-[var(--kcroc-rollout-line)] last:border-0 sm:border-b-0 sm:border-e">
                <Link to={route("/pricing")} className={DIRECTORY_LINK_STYLE}>
                  <h2 className={DIRECTORY_LINK_TITLE}>{t('Repair pricing', 'أسعار التصليح')}</h2>
                  <p className="mt-2 text-sm leading-relaxed">{t('Starting labour prices and how we quote parts.', 'أجور العمل الإرشادية وشلون نحدد أسعار القطع.')}</p>
                </Link>
              </li>
            </ul>
          </section>

          {everydayThermalService && (
            <section data-thermal-inbound="services-directory" className="mb-10 rounded-2xl border border-emerald-500/30 bg-slate-900/75 px-5 pb-5 pt-2 sm:px-7" aria-labelledby="directory-thermal-heading">
              <h2 id="directory-thermal-heading" className="text-xl font-bold text-white sm:text-2xl">
                <Link to={route('/' + everydayThermalService.slug)} className="inline-flex min-h-12 items-center py-2 underline decoration-emerald-300 underline-offset-4">
                  {t('Laptop cleaning and thermal paste replacement', 'تنظيف اللابتوب وتبديل المعجون الحراري')}
                </Link>
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-slate-300">{t(
                'For everyday Windows laptops. The guide price is 15–20 KWD after a free initial check.',
                'للابتوبات العادية اللي تشتغل بويندوز. الفحص الأولي مجاني والسعر الإرشادي 15–20 د.ك.',
              )}</p>
            </section>
          )}

          <section aria-labelledby="service-list-heading" data-kcroc-editorial-panel="service-index-cards" className="p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4">
              <h2 id="service-list-heading" className="text-2xl font-bold md:text-3xl">{t('Find a repair by device or part', 'اختَر التصليح حسب الجهاز أو القطعة')}</h2>
              <Link to={route('/problems')} className="inline-flex min-h-12 items-center py-2 text-sm font-semibold text-[var(--kcroc-rollout-copper)] underline underline-offset-4">
                {t('Browse by symptom', 'دوّر حسب العطل')}
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {services.map((service) => {
                const localized = ar ? (service.id === 'page-macbook-battery-replacement' && arabicMacbookBattery ? {title: arabicMacbookBattery.title, description: arabicMacbookBattery.description} : ARABIC_SERVICE_COPY[service.slug]) : undefined;
                const href = route('/' + service.slug);
                const titleId = `service-directory-${service.id}-title`;
                const photo = serviceCardPhotos.get(service.id);
                const arabicPhotoAlt = ar && photo ? SERVICE_DIRECTORY_IMAGE_ALTS_AR[photo.src] : undefined;
                const copy = DIRECTORY_SUMMARIES[service.id];
                const summary = copy ? t(copy.en, copy.ar) : localized?.description ?? (service.shortDescription || service.description).trim();
                const price = getDirectoryPrice(service, ar);

                return (
                  <Link
                    key={service.id}
                    to={href}
                    data-service-id={service.id}
                    data-translated={ar ? String(Boolean(localized && href !== "/" + service.slug)) : undefined}
                    aria-labelledby={titleId}
                    className={DIRECTORY_CARD_STYLE}
                  >
                    {photo && (
                      <img
                        src={photo.src}
                        alt={arabicPhotoAlt ?? photo.alt}
                        lang={ar && !arabicPhotoAlt ? 'en' : undefined}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        decoding="async"
                        className="mb-4 aspect-[16/10] w-full rounded-xl bg-slate-950 object-cover object-center"
                      />
                    )}
                    <h3 id={titleId} className={DIRECTORY_LINK_TITLE}>{localized?.title ?? service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed">
                      {summary}{ar && !localized && !copy ? ' (التفاصيل بالإنجليزي)' : ''}
                    </p>
                    {price && <p data-service-price className="mt-3 text-sm font-semibold leading-relaxed">{price}</p>}
                  </Link>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="service-faq-heading" data-kcroc-editorial-panel="service-index-faq" className="mt-16 border-t border-slate-800 pt-10">
            <div className="mb-7 max-w-3xl">
              <h2 id="service-faq-heading" className="text-2xl font-bold md:text-3xl">{t('Repair FAQs', 'أسئلة شائعة عن التصليح')}</h2>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {serviceFaqs.map((faq) => (
                <details key={faq.id} data-kcroc-faq-item="true" className="group rounded-xl border border-slate-800 bg-slate-900/45 p-5">
                  <summary className="cursor-pointer list-none pe-1 font-bold text-white marker:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">
                    <span className="inline-flex w-full items-center justify-between gap-4">
                      {faq.title}
                      <ChevronRight className="h-4 w-4 flex-shrink-0 text-emerald-400 transition-transform group-open:rotate-90 rtl:rotate-180 rtl:group-open:rotate-90" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="mt-4 border-t border-slate-800 pt-4 text-sm leading-7 text-slate-300">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-12" aria-label={t('Pickup and repair guides', 'الاستلام وأدلة التصليح')} data-kcroc-editorial-panel="service-index-next-steps" data-kcroc-surface="light">
            <ul className="grid rounded-2xl border border-[var(--kcroc-rollout-line)] bg-[var(--kcroc-rollout-white)] sm:grid-cols-2">
              <li className="border-b border-[var(--kcroc-rollout-line)] last:border-0 sm:border-b-0 sm:border-e">
                <Link to={route("/near-me")} className={DIRECTORY_LINK_STYLE}>
                  <h2 className={DIRECTORY_LINK_TITLE}>{t('Pickup and delivery', 'الاستلام والتوصيل')}</h2>
                  <p className="mt-2 text-sm leading-relaxed">{t('How free pickup works across Kuwait and where we repair your device.', 'شوف شلون نستلم جهازك ونرجعه مجاناً بكل الكويت، ووين نصلّحه.')}</p>
                </Link>
              </li>
              <li className="border-b border-[var(--kcroc-rollout-line)] last:border-0 sm:border-b-0 sm:border-e">
                <Link to={route("/blog")} className={DIRECTORY_LINK_STYLE}>
                  <h2 className={DIRECTORY_LINK_TITLE}>{t('Repair guides and articles', 'مقالات وأدلة التصليح')}</h2>
                  <p className="mt-2 text-sm leading-relaxed">{t('Troubleshooting guides for common computer faults.', 'أدلة للأعطال الشائعة. الفهرس بالإنجليزي وفيه مقالات بالعربي.')}</p>
                </Link>
              </li>
            </ul>
          </section>
          {ar && <section className="mt-10 flex flex-col gap-4 rounded-3xl border border-[#c9804d]/25 bg-[#c9804d]/[0.07] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9" aria-label="غير متأكد من الخدمة المناسبة؟">
            <div><h2 className="text-2xl font-black text-white">غير متأكد من الخدمة المناسبة؟</h2><p className="mt-3 max-w-2xl leading-7 text-slate-300">صف المشكلة ونوع الجهاز ومنطقتك، ونساعدك في تحديد الخطوة المناسبة للفحص والاستلام.</p></div>
            <Link to="/ar/book" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl bg-[#c9804d] px-6 py-3 font-extrabold text-[#101114]">احجز استلام مجاني</Link>
          </section>}
        </div>
      </div>
    </>
  );
}

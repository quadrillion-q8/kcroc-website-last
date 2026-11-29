import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import {
  ArrowUpRight, BadgeCheck, CheckCircle2, ChevronDown, ClipboardCheck,
  MapPin, ShieldCheck, Truck, Wrench,
} from 'lucide-react';
import { KCROC_GRAPH } from '../data/graph';
import { KCROC_POLICY, getWarrantyLabel } from '../constants/businessPolicy';
import { REPAIR_EXPANSION } from '../data/repairExpansion';
import { SEOEngine } from '../core/components/SEOEngine';
import { localizedSitePath } from '../utils/locale';
import ServiceConversionActions from '../components/content/ServiceConversionActions';
import './RepairExpansionPage.css';
import { isPremiumExpansion, PremiumServiceDecision, PremiumServiceHandover } from './PremiumServiceExpansion';
import { ThermalClimate, ThermalComparison, ThermalServiceDetails } from './ThermalDeepDive';
import { ThermalPrecisionCare, ThermalHandover, ThermalWhatsAppBrief } from './ThermalAdditions';

type Bilingual = { en: string; ar: string };
type VisualCopy = { intro: string; hero: Bilingual; detail: Bilingual };

// Editorial image descriptions are specific to the photographed component.
// Never imply that an illustrative photograph is a verified customer case.
const VISUALS: Record<string, VisualCopy> = {
  "laptop-charger-replacement-kuwait": {"intro":"A laptop that will not charge may have an adapter, cable, port, battery or board fault. We test the external charger first and quote a compatible replacement only when justified.","hero":{"en":"MacBook MagSafe charger and UK plug accessories","ar":"شاحن MagSafe للماك بوك وملحقات الفيشة البريطانية"},"detail":{"en":"Lenovo laptop USB-C power adapter","ar":"شاحن USB-C للابتوب Lenovo"}},
  "windows-installation-kuwait": {"intro":"Stuck in a Windows boot loop, moving to Windows 11 or setting up a new SSD? Our Hawalli lab checks storage and hardware first, then repairs Windows without wiping where feasible or installs official Microsoft media with model-matched drivers. Free pickup and delivery for eligible bookings across Kuwait.","hero":{"en":"HP laptop showing the Windows installation getting-ready screen","ar":"لابتوب HP أثناء تجهيز تثبيت ويندوز"},"detail":{"en":"Dell laptop running Windows 11 after repair","ar":"لابتوب Dell يعمل بنظام ويندوز 11 بعد التصليح"}},
  "macbook-keyboard-trackpad-replacement-kuwait": {"intro":"Sticky keys, dead rows or a Force Touch trackpad that will not click? Our independent Hawalli lab checks flex cables, battery safety and motherboard input connectors first, then matches the exact MacBook model and Arabic/English or English keyboard layout. Free pickup for eligible bookings across Kuwait.","hero":{"en":"MacBook Air with Arabic keyboard during a display test","ar":"ماك بوك Air بكيبورد عربي أثناء اختبار الشاشة"},"detail":{"en":"Opened MacBook Pro Retina on a repair bench for internal inspection","ar":"ماك بوك Pro Retina مفتوح على طاولة التصليح للفحص الداخلي"}},
  "gaming-pc-cleaning-kuwait": {"intro":"Is your gaming tower running hot, loud or dropping FPS under load? Kuwait’s fine dust can clog intake mesh and radiator fins. Our Hawalli lab measures cooling behaviour first, cleans the complete system safely, services the CPU thermal interface only when needed and verifies cooling under a comparable safe workload before return. Free pickup for eligible bookings.","hero":{"en":"Acer Predator desktop with Cooler Master liquid cooler and motherboard visible","ar":"كمبيوتر Acer Predator مع مبرد مائي Cooler Master والمذربورد"},"detail":{"en":"Gaming motherboard CPU with fresh thermal paste","ar":"معالج على مذربورد قيمنق مع معجون حراري جديد"}},
  'laptop-cleaning-thermal-paste-kuwait': {
    intro: 'Reduce heat and fan noise with a diagnosis-led internal clean. We check airflow and temperatures before deciding whether fresh thermal material is appropriate.',
    hero: { en: 'Laptop fan and heatsink fins during internal dust cleaning', ar: 'مروحة اللابتوب وزعانف المشتت أثناء تنظيف الغبار الداخلي' },
    detail: { en: 'Laptop processor with fresh thermal paste during condition-based service', ar: 'معالج لابتوب مع معجون حراري جديد عند الحاجة أثناء الصيانة' },
  },
  'laptop-fan-replacement-kuwait': {
    intro: 'A grinding, stalled or intermittent cooling fan needs diagnosis, not guesswork. We identify the fault and match a replacement to the exact laptop model.',
    hero: { en: 'Laptop cooling fan with its identifying part-number label', ar: 'مروحة تبريد لابتوب مع رقم القطعة للتأكد من التوافق' },
    detail: { en: 'Original and replacement cooling fans prepared for model matching', ar: 'مروحة قديمة وبديلة للمقارنة والتأكد من التوافق' },
  },
  'macbook-charging-port-repair-kuwait': {
    intro: 'A loose USB-C connector or interrupted charging can originate in the port, cable or logic board. We test the power path before recommending the right repair.',
    hero: { en: 'MacBook USB-C connector and board-side charging-port components', ar: 'مدخل شحن USB-C ومكوناته على لوحة ماك بوك' },
    detail: { en: 'MacBook logic-board area with charging power-control components', ar: 'منطقة التحكم بالشحن والطاقة على لوجك بورد ماك بوك' },
  },
  'bios-repair-kuwait': {
    intro: 'A failed firmware update or a computer that will not complete POST does not always mean the BIOS chip is damaged. We verify the board and recovery options first.',
    hero: { en: 'ASUS motherboard BIOS setup screen during firmware diagnostics', ar: 'شاشة إعدادات BIOS للوحة ASUS أثناء فحص الفيرموير' },
    detail: { en: 'Motherboard repair tools used for board-level fault investigation', ar: 'أدوات فحص وإصلاح اللوحة الأم للأعطال على مستوى المكونات' },
  },
  'pc-power-supply-replacement-kuwait': {
    intro: 'No power, unexpected shutdowns or instability can point to the desktop power supply or another component. We test the complete PC before quoting a compatible PSU replacement.',
    hero: { en: 'Desktop computer with power supply and internal connections visible', ar: 'الكمبيوتر المكتبي من الداخل مع مزود الطاقة وتوصيلاته' },
    detail: { en: 'Power supply inside a compact desktop computer', ar: 'مزود طاقة داخل كمبيوتر مكتبي صغير الحجم' },
  },
  'macbook-liquid-damage-repair-kuwait': {
    intro: 'Liquid exposure needs careful inspection, not repeated power-on attempts. We assess contamination and logic-board damage before explaining repair feasibility and cost.',
    hero: { en: 'MacBook logic board removed for component-level inspection', ar: 'لوجك بورد ماك بوك مفكوك لفحص المكونات' },
    detail: { en: 'MacBook logic-board cleaning during contamination assessment', ar: 'تنظيف لوجك بورد ماك بوك أثناء فحص آثار السوائل' },
  },
};

const AR_RELATED_LABELS: Record<string, string> = {
  '/macbook-charging-port-repair-kuwait': 'تصليح مدخل شحن ماك بوك',
  '/battery-replacement-kuwait': 'تبديل بطارية اللابتوب',
  '/laptop-repair-kuwait': 'تصليح اللابتوب',
  '/laptop-overheating-kuwait': 'فحص سخونة اللابتوب',
  '/gaming-laptop-cleaning-kuwait': 'تنظيف وتبريد لابتوب الألعاب',
  '/macbook-repair-kuwait': 'تصليح ماك بوك',
  '/laptop-charging-port-repair-kuwait': 'تصليح مدخل شحن اللابتوب',
  '/motherboard-repair-kuwait': 'تصليح المذربورد',
  '/desktop-pc-repair-kuwait': 'تصليح الكمبيوتر المكتبي',
  '/gaming-pc-repair-kuwait': 'تصليح كمبيوتر الألعاب',
  '/laptop-liquid-damage-repair-kuwait': 'تصليح اللابتوب المتضرر من السوائل',
  '/macbook-liquid-damage-repair-kuwait': 'تصليح ماك بوك المتضرر من السوائل',
};

export default function RepairExpansionPage() {
  const { pathname } = useLocation();
  const ar = pathname.startsWith('/ar/');
  const slug = pathname.replace(/^\/ar\//, '/').split('/').filter(Boolean).pop() ?? '';
  const item = REPAIR_EXPANSION.find((candidate) => candidate.slug === slug);
  if (!item) return <Navigate to="/404" replace />;

  const entityId = ar ? 'page-ar-' + item.id : item.id;
  const activeEntity = KCROC_GRAPH.routableEntities.some((entity) => entity.id === entityId && entity.isActive);
  const business = KCROC_GRAPH.business;
  if (!activeEntity || !business) return <Navigate to="/404" replace />;

  const phone = business.telephone;
  const phoneDisplay = phone.startsWith('965') ? `+965 ${phone.slice(3)}` : `+${phone}`;
  const locale = ar ? 'ar' : 'en';
  const t = (english: string, arabic: string) => ar ? arabic : english;
  const copy = ar ? item.ar : item;
  const visual = VISUALS[item.slug];
  const title = ar ? item.arabicTitle : item.title;
  const isWindows = slug === 'windows-installation-kuwait';
  const isMacInput = slug === 'macbook-keyboard-trackpad-replacement-kuwait';
  const isGamingThermal = slug === 'gaming-pc-cleaning-kuwait';
  const hasEnhancedConversion = isWindows || isMacInput || isGamingThermal;
  const isEverydayThermal = slug === 'laptop-cleaning-thermal-paste-kuwait';
  const publishedGuide = slug === 'windows-installation-kuwait' ? t('Guide: 10–15 KWD', 'السعر الإرشادي: 10–15 د.ك') : isMacInput ? t('Keyboard labour: 10–20 KWD + part', 'أجرة تركيب الكيبورد: 10–20 د.ك غير القطعة') : slug === 'gaming-pc-cleaning-kuwait' ? t('Guide: 20–30 KWD', 'السعر الإرشادي: 20–30 د.ك') : null;
  const intro = ar ? item.ar.intro : isEverydayThermal
    ? 'Loud fan, blocked vents or a laptop that gets hot during everyday work? We check temperatures and airflow before deciding whether internal dust cleaning or condition-based thermal paste service is needed.'
    : visual.intro;
  const waText = ar
    ? 'السلام عليكم KCROC، أبي استفسر عن ' + item.arabicTitle + '. موديل الجهاز الكامل: ____. العطل والأعراض: ____. المنطقة: ____. أبي فحص وعرض السعر شامل القطع وأجرة العمل قبل التصليح.'
    : 'Hello KCROC, I would like diagnosis for ' + item.title + '. Exact device brand/model: ____. Symptoms and history: ____. Kuwait pickup area: ____. Please confirm compatibility, parts availability and total quote before any paid repair.';
  const intakePrompts: Record<string, [string,string]> = {"laptop-charger-replacement-kuwait":["Adapter label (voltage/wattage) and connector type: ____. Laptop charging symptoms: ____. Can you bring the existing adapter with the device? ____.","بيانات الشاحن (الفولت والواط) ونوع المدخل: ____. أعراض الشحن: ____. تقدر تجهز الشاحن الموجود مع الجهاز؟ ____."],"windows-installation-kuwait":["Windows version / startup error: ____. Backup status (do not send files or recovery keys): ____. Repair without formatting or clean installation requested: ____.","إصدار ويندوز / رسالة خطأ الإقلاع: ____. حالة النسخة الاحتياطية (لا ترسل ملفات أو مفاتيح استعادة): ____. تبي إصلاح بدون فورمات أو تثبيت نظيف: ____."],"macbook-keyboard-trackpad-replacement-kuwait":["MacBook A-number / year if known: ____. Keyboard layout (Arabic/English): ____. Affected keys or trackpad symptom: ____. Liquid exposure or lifted trackpad: ____.","رقم A / سنة الماك بوك إذا تعرفها: ____. لغة الكيبورد (عربي/إنجليزي): ____. الأزرار المتضررة أو عطل التراك باد: ____. انسكاب سائل أو ارتفاع التراك باد: ____."],"gaming-pc-cleaning-kuwait":["CPU model / cooler type (air or AIO): ____. Temperature or fan/pump symptoms: ____. Recent shutdowns, leaks or burning smell: ____.","نوع المعالج والمبرد (هوائي أو AIO): ____. أعراض الحرارة أو المراوح والمضخة: ____. انطفاء أو تسريب أو ريحة حرق: ____."]};
  const extraIntake = intakePrompts[slug]?.[ar ? 1 : 0];
  const wa = 'https://wa.me/' + business.telephone + '?text=' + encodeURIComponent(waText + (extraIntake ? ' ' + extraIntake : ''));
  const relatedPaths = [...new Set([
    item.parent,
    ...item.related
      .map((id) => KCROC_GRAPH.services.find((service) => service.id === id)?.slug)
      .filter((value): value is string => Boolean(value))
      .map((value) => '/' + value),
  ])].filter((path) => path !== '/' + item.slug).slice(0, 4);
  const related = relatedPaths.map((path) => {
    const href = localizedSitePath(path, locale);
    const localizedEntity = KCROC_GRAPH.routableEntities.find((entity) => entity.slug === href.replace(/^\//, ''));
    const englishEntity = KCROC_GRAPH.routableEntities.find((entity) => entity.slug === path.replace(/^\//, ''));
    const label = ar
      ? AR_RELATED_LABELS[path] || (localizedEntity && /[\u0600-\u06ff]/.test(localizedEntity.title) ? localizedEntity.title : t('Repair service', 'خدمة تصليح مرتبطة'))
      : englishEntity?.title || 'Related repair service';
    return { path, href, label };
  });

  return (
    <>
      <SEOEngine entityId={entityId} />
      <div
        className="kcroc-repair"
        lang={ar ? 'ar-KW' : 'en-KW'}
        dir={ar ? 'rtl' : 'ltr'}
        data-service-layout="service"
        data-repair-expansion={slug}
        data-expansion-premium-layout={isPremiumExpansion(slug) ? 'true' : undefined}
      >
        <section className="kcroc-repair-hero" aria-labelledby="kcroc-repair-title">
          <div className="kcroc-repair-container">
            <nav className="kcroc-repair-breadcrumbs" aria-label={t('Breadcrumb', 'مسار التنقل')}>
              <Link to={ar ? '/ar' : '/'}>{t('Home', 'الرئيسية')}</Link>
              <span aria-hidden="true">/</span>
              <Link to={ar ? '/ar/services' : '/services'}>{t('Repair services', 'خدمات التصليح')}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{title}</span>
            </nav>

            <div className="kcroc-repair-hero-grid">
              <div className="kcroc-repair-hero-copy">
                <p className="kcroc-repair-eyebrow kcroc-repair-eyebrow-on-dark">
                  <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {isGamingThermal ? t('ESD-SAFE HAWALLI LAB · FREE KUWAIT PICKUP', 'مختبر حولي الآمن من الكهرباء الساكنة · استلام مجاني بالكويت') : isMacInput ? t('INDEPENDENT MACBOOK LAB · FREE KUWAIT PICKUP', 'مختبر ماك بوك مستقل · استلام مجاني بالكويت') : isWindows ? t('HAWALLI HARDWARE LAB · FREE KUWAIT PICKUP', 'مختبر حولي · استلام مجاني بالكويت') : t('PRECISION DIAGNOSIS · HAWALLI LAB', 'فحص دقيق في مختبر حولي')}
                </p>
                <h1 id="kcroc-repair-title">{title}</h1>
                <p className="kcroc-repair-hero-intro">{intro}</p>
                <div className="kcroc-repair-hero-facts">
                  <span><MapPin aria-hidden="true" />{t('Repair work at our Hawalli lab', 'التصليح داخل مختبر حولي')}</span>
                  <span><ShieldCheck aria-hidden="true" />{t('Quote before paid work', 'السعر واضح قبل أي عمل')}</span>
                  {publishedGuide && <span>{publishedGuide}</span>}
                  {isGamingThermal && <span>{t('Typical: 24–48 hours', 'المدة المعتادة: 24–48 ساعة')}</span>}
                  {isMacInput && <span>{t('Standard keyboard fitting: same day / 24h if part available', 'تركيب الكيبورد العادي: نفس اليوم أو 24 ساعة إذا القطعة متوفرة')}</span>}
                  {isWindows && <span>{t('Typical: same day / 24 hours', 'المدة المعتادة: نفس اليوم أو 24 ساعة')}</span>}
                  {isEverydayThermal && <>
                    <span data-thermal-guide-price="true">{t('Guide: 15–20 KWD', 'السعر الإرشادي: 15–20 د.ك')}</span>
                    <span>{t('Typical: same day / 24h*', 'المدة المعتادة: نفس اليوم أو 24 ساعة*')}</span>
                  </>}
                </div>
                <ServiceConversionActions locale={locale} entityId={entityId} whatsappHref={wa} showPricing className="kcroc-repair-actions" />
                {hasEnhancedConversion && <a className="inline-flex min-h-[48px] items-center rounded-xl border border-slate-400 px-5 py-3 font-bold text-white hover:text-white focus-visible:ring-2 focus-visible:ring-white" href={"tel:+" + business.telephone}>{t("Call", "اتصل")} <bdi dir="ltr">{phoneDisplay}</bdi></a>}
                <p className="kcroc-repair-microcopy">
                  {isGamingThermal ? t('20–30 KWD service guide; exact quote and timing confirmed after inspection. Replacement fans, sealed AIOs and optional tuning quoted separately.', 'السعر الإرشادي 20–30 د.ك ونأكد السعر والمدة عقب الفحص. المراوح وAIO المغلق والضبط الاختياري بعرض منفصل.') : isMacInput ? t('One complete installed quote after model and part checks. Trackpad and complex top-case work quoted separately; timing confirmed after inspection.', 'عرض سعر شامل عقب فحص الموديل والقطعة. التراك باد والتوب كيس المعقد بعرض منفصل والمدة عقب الفحص.') : isWindows ? t('Standard OS labour guide; exact quote and timing confirmed after diagnosis. Licence and hardware costs are separate.', 'السعر إرشادي لأجرة شغل ويندوز؛ نأكد السعر والمدة عقب الفحص. الترخيص والقطع بعرض منفصل.') : t(
                    'Exact repair scope, compatible parts and turnaround are confirmed after diagnosis of your model. No automatic replacement or unverified availability promises.',
                    'نحدد طريقة التصليح وتوافق القطعة والمدة عقب فحص موديل جهازك. ما نبدّل قطع أو نؤكد توفرها قبل التأكد.'
                  )}
                </p>
              </div>

              <figure className="kcroc-repair-hero-figure">
                <div className="kcroc-repair-image-wrap">
                  <img
                    src={item.photo}
                    alt={ar ? visual.hero.ar : visual.hero.en}
                    data-kcroc-service-photo="hero"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="kcroc-repair-hero-image"
                  />
                </div>
                <figcaption>
                  <span className="kcroc-repair-image-tag">{t('COMPONENT DETAIL', 'تفاصيل المكوّن')}</span>
                  <span>{ar ? visual.hero.ar : visual.hero.en}</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="kcroc-repair-confidence" aria-label={t('Our customer commitments', 'التزاماتنا للعملاء')}>
          <div className="kcroc-repair-confidence-inner" data-windows-trust={hasEnhancedConversion ? "true" : undefined}>
            <div>
              <ClipboardCheck aria-hidden="true" />
              <span><strong>{t('Free initial diagnosis', 'الفحص الأولي مجاني')}</strong><small>{t('Understand the fault first', 'نعرف سبب العطل أول')}</small></span>
            </div>
            <div>
              <Truck aria-hidden="true" />
              <span><strong>{t('Free pickup and delivery', 'استلام وتوصيل مجاني')}</strong><small>{t('Across Kuwait', 'في جميع مناطق الكويت')}</small></span>
            </div>
            <div>
              <BadgeCheck aria-hidden="true" />
              <span><strong>{t('30-day repair warranty', 'ضمان تصليح 30 يوم')}</strong><small>{t('On covered completed repairs', 'على الإصلاحات المكتملة المشمولة')}</small></span>
            </div>
            {hasEnhancedConversion && KCROC_POLICY.noFixNoFee && <div><ShieldCheck aria-hidden="true" /><span><strong>{t("No Fix, No Fee", "إذا ما صلحنا ما تدفع")}</strong><small>{t("Under our repair policy", "حسب سياسة التصليح")}</small></span></div>}
          </div>
        </section>

        {isEverydayThermal && <ThermalClimate ar={ar} />}
        {isEverydayThermal && <ThermalPrecisionCare ar={ar} />}

        <section className="kcroc-repair-symptoms" aria-labelledby="kcroc-repair-symptoms-title">
          <div className="kcroc-repair-container kcroc-repair-symptoms-grid">
            <div className="kcroc-repair-section-intro">
              <p className="kcroc-repair-eyebrow">{t('RECOGNIZE THE SIGNS', 'اعرف علامات العطل')}</p>
              <h2 id="kcroc-repair-symptoms-title">{isGamingThermal ? t('Signs your gaming desktop needs thermal maintenance', 'علامات إن بي سي القيمنق يحتاج صيانة تبريد') : isMacInput ? t('Common MacBook keyboard and trackpad faults', 'أعطال كيبورد وتراك باد ماك بوك الشائعة') : isWindows ? t('Common Windows startup, update and formatting problems', 'مشاكل إقلاع وتحديث وفورمات ويندوز') : t('When this service may help', 'متى تحتاج هالخدمة؟')}</h2>
              <p>{t(
                'These are useful clues, not a final diagnosis. The same symptom can have several different hardware or software causes.',
                'هذي علامات تساعدنا نحدد مكان الفحص، لكنها مو تشخيص نهائي. نفس العَرَض ممكن يكون له أكثر من سبب.'
              )}</p>
            </div>
            <ul className="kcroc-repair-symptom-list">
              {copy.symptoms.map((symptom, index) => (
                <li key={symptom} className="kcroc-repair-symptom">
                  <span className="kcroc-repair-symptom-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <span>{symptom}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {isEverydayThermal && <ThermalComparison ar={ar} />}
        {isMacInput && <section className="kcroc-repair-premium" aria-labelledby="mac-input-safety"><div className="kcroc-repair-container"><aside className="kcroc-repair-scope"><div><h2 id="mac-input-safety">{t("Raised trackpad? Stop charging and using the MacBook", "التراك باد مرتفع؟ وقف شحن واستخدام الماك بوك")}</h2><p>{t("Battery swelling can push against the trackpad. Do not force-click or press the raised area. Arrange safe inspection before fitting any input parts.", "انتفاخ البطارية ممكن يضغط على التراك باد. لا تضغط عليه بالقوة ورتب فحص آمن قبل تبديل أي قطعة.")}</p><Link className="underline" to={localizedSitePath("/macbook-battery-replacement-kuwait",locale)}>{t("MacBook battery inspection and replacement","فحص وتبديل بطارية ماك بوك")}</Link></div></aside></div></section>}
        {isGamingThermal && <section className="kcroc-repair-premium" aria-labelledby="gaming-thermal-safety"><div className="kcroc-repair-container"><aside className="kcroc-repair-scope"><div><h2 id="gaming-thermal-safety">{t("Leaks, burning smells or electrical clicking? Stop using the tower", "تسريب أو ريحة حرق أو صوت كهربائي؟ وقف استخدام البي سي")}</h2><p>{t("Shut down and disconnect mains power if safe. Do not restart or open the power supply or sealed liquid cooler. Arrange safe inspection; a sudden shutdown is not necessarily a cooling fault.", "طف الجهاز وافصل الكهرباء إذا كان آمن. لا تعيد التشغيل ولا تفتح الباور أو المبرد المائي المغلق. رتب فحص آمن؛ مو كل انطفاء سببه التبريد.")}</p><Link className="underline" to={localizedSitePath("/pc-power-supply-replacement-kuwait",locale)}>{t("Power supply diagnosis","فحص الباور سبلاي")}</Link></div></aside></div></section>}
        <PremiumServiceDecision slug={slug} ar={ar} />
        {isGamingThermal && <section className="kcroc-repair-premium" aria-labelledby="gaming-thermal-lab"><div className="kcroc-repair-container"><p className="kcroc-repair-eyebrow">{t("THE KCROC DIFFERENCE","الفرق مع KCROC")}</p><h2 id="gaming-thermal-lab">{t("Why professional thermal maintenance is more than blowing out dust","ليش صيانة التبريد بالمختبر أكثر من نفخ الغبار؟")}</h2><div className="kcroc-repair-handover-grid" data-gaming-thermal-comparison="true">{[
          [t("Radiator and heatsink depth","تنظيف زعانف الراديتر والمشتت"),t("Surface dust removal alone may leave restrictions between dense fins. We clean accessible filters, radiators and heatsinks and check intake and exhaust direction.","التنظيف السطحي ممكن يترك انسداد بين الزعانف. ننظف الفلاتر والراديتر والمشتت المتاح ونفحص اتجاه دخول وخروج الهواء.")],
          [t("ESD and fan handling","حماية من الكهرباء الساكنة والمراوح"),t("We isolate power, use an ESD-safe bench and keep fan blades stationary during cleaning. We never open sealed AIOs or power supplies.","نفصل الكهرباء ونستخدم طاولة آمنة من الكهرباء الساكنة ونثبت ريش المراوح وقت التنظيف. ما نفتح AIO المغلق أو الباور.")],
          [t("Condition-based CPU thermal interface","معجون المعالج حسب الحالة"),t("Cleaning does not automatically require repasting. We assess cooler contact and select compatible thermal material only when indicated.","التنظيف مو معناته لازم نبدل المعجون. نفحص تلامس المبرد ونختار المادة الحرارية المتوافقة عند الحاجة.")],
          [t("Comparable workload verification","اختبار بحمل مشابه"),t("We compare CPU temperatures and available fan/pump readings when safe; isolate power and cooler faults rather than guessing. No guaranteed FPS or temperature gain.","نقارن الحرارة وقراءات المراوح والمضخة المتاحة إذا آمن ونفرق بين عطل الطاقة والتبريد بدل التخمين. ما نضمن زيادة فريمات أو نزول حرارة محدد.")]
        ].map(([heading,description]) => <article key={heading}><h3>{heading}</h3><p>{description}</p></article>)}</div></div></section>}
        {isMacInput && <section className="kcroc-repair-premium" aria-labelledby="mac-input-models"><div className="kcroc-repair-container"><p className="kcroc-repair-eyebrow">{t("EXACT GENERATION MATCHING","مطابقة الجيل والموديل")}</p><h2 id="mac-input-models">{t("MacBook Air and Pro A-number guide","دليل أرقام موديلات ماك بوك Air وPro")}</h2><p>{t("Examples for identification, not a stock or compatibility guarantee. The same A-number can cover multiple configurations; confirm year, chip, layout and finish before ordering.","أمثلة للتعرف على الموديل مو ضمان توفر أو توافق. رقم A ممكن يشمل أكثر من مواصفات؛ نأكد السنة والمعالج واللغة واللون قبل الطلب.")}</p><div className="kcroc-repair-handover-grid" data-mac-input-models="true">{[
          [t("MacBook Air · Apple Silicon M1–M5","ماك بوك Air · معالجات M1–M5"),"A2337 · A2681 · A2941 · A3113 · A3114 · A3240 · A3241 · A3449 · A3448"],
          [t("MacBook Pro · Apple Silicon M1–M5","ماك بوك Pro · معالجات M1–M5"),"A2338 · A2442 · A2485 · A2779 · A2780 · A2918 · A2991 · A2992 · A3112 · A3185 · A3186 · A3434"],
          [t("MacBook Air · Intel","ماك بوك Air · Intel"),"A1466 · A1932 · A2179"],
          [t("MacBook Pro · Intel","ماك بوك Pro · Intel"),"A1398 · A1502 · A1706 · A1707 · A1708 · A1989 · A1990 · A2141 · A2159 · A2251 · A2289"]
        ].map(([heading,models]) => <article key={heading}><h3>{heading}</h3><p><bdi dir="ltr">{models}</bdi></p></article>)}</div><p>{t("Find Model AXXXX in the small print on the underside. If it boots, also check About This Mac. Newer or unlisted models are assessed individually.","شوف Model AXXXX بالكتابة الصغيرة تحت الجهاز. إذا يشتغل شيك About This Mac بعد. الموديلات الأحدث أو مو بالقائمة نفحصها حسب الحالة.")}</p></div></section>}
        {isMacInput && <section className="kcroc-repair-premium" aria-labelledby="mac-input-lab"><div className="kcroc-repair-container"><p className="kcroc-repair-eyebrow">{t("THE KCROC DIFFERENCE","الفرق مع KCROC")}</p><h2 id="mac-input-lab">{t("Why choose our independent Hawalli MacBook lab?","ليش تختار مختبر ماك بوك المستقل في حولي؟")}</h2><div className="kcroc-repair-handover-grid">{[
          [t("Root cause before assembly replacement","نفحص السبب قبل تبديل التجميعة"),t("Check IPD flex, battery safety and motherboard input path before quoting. Where justified, component-level diagnosis can identify a smaller repair.","نفحص الفلاتة والبطارية ومسار الإدخال بالمذربورد قبل السعر؛ فحص المكونات ممكن يحدد تصليح أصغر إذا يناسب الحالة.")],
          [t("Touch ID care","العناية بحساس Touch ID"),t("Preserve the intact original sensor where feasible and assess calibration requirements. Function is verified where supported, not guaranteed in advance.","نحافظ على الحساس الأصلي السليم إذا أمكن ونراجع المعايرة؛ نختبر الوظيفة حسب الدعم وما نضمنها مسبقًا.")],
          [t("Correct layout and finish","مطابقة اللغة واللون"),t("Match Arabic/English, US or UK English, ANSI/ISO shape, backlight and chassis finish before ordering.","نطابق عربي/إنجليزي أو أمريكي أو بريطاني وشكل ANSI/ISO والإضاءة ولون الهيكل قبل الطلب.")],
          [t("Accountable installed quote","عرض سعر شامل وواضح"),t("Approve the exact parts and labour before work. Covered completed repairs carry the published warranty under our policy.","توافق على القطعة وأجرة الشغل قبل التصليح. الشغل المكتمل المشمول عليه الضمان حسب سياستنا.")]
        ].map(([heading,description]) => <article key={heading}><h3>{heading}</h3><p>{description}</p></article>)}</div><p>{t("KCROC is an independent repair laboratory, not an Apple Authorized Service Provider.","KCROC مختبر تصليح مستقل، مو مركز خدمة معتمد من Apple.")}</p></div></section>}
        {isWindows && <section className="kcroc-repair-premium" aria-labelledby="windows-lab-standard"><div className="kcroc-repair-container"><p className="kcroc-repair-eyebrow">{t("THE KCROC DIFFERENCE", "الفرق مع KCROC")}</p><h2 id="windows-lab-standard">{t("Why choose a hardware lab instead of a quick format?", "ليش تختار مختبر هاردوير بدل فورمات سريع؟")}</h2><div className="kcroc-repair-handover-grid">{[[t("Check the drive first", "نفحص التخزين أول"),t("A new installation cannot fix failing storage. We check drive health and other hardware as indicated before recommending a wipe.", "تنزيل ويندوز ما يصلح تخزين خربان. نفحص صحة التخزين والهاردوير حسب الحاجة قبل اقتراح الفورمات.")],[t("Official media and correct licence", "وسائط رسمية وترخيص صحيح"),t("We match the Windows edition to a legitimate licence and use official Microsoft installation media, not activation bypasses.", "نطابق النسخة مع الترخيص القانوني ونستخدم وسائط مايكروسوفت الرسمية بدون تجاوز التفعيل.")],[t("Model-specific drivers", "تعريفات حسب الموديل"),t("We check chipset, storage controller, Wi-Fi, sound and graphics support rather than relying only on generic drivers.", "نفحص تعريفات الشيبست والتخزين والواي فاي والصوت والشاشة بدل الاعتماد على تعريفات عامة فقط.")],[t("Privacy and accountable handover", "خصوصية وتسليم بعد الفحص"),t(`Approve any partition changes first. We verify supported functions and explain the covered ${getWarrantyLabel()} before return.`, `ما نغير الأقسام قبل موافقتك. نختبر الوظائف المدعومة ونوضح ضمان ${KCROC_POLICY.warranty.durationDays} يوم للشغل المشمول قبل التسليم.`)]].map(([heading,description]) => <article key={heading}><h3>{heading}</h3><p>{description}</p></article>)}</div></div></section>}

        <section className="kcroc-repair-diagnosis" aria-labelledby="kcroc-repair-diagnosis-title">
          <div className="kcroc-repair-container">
            <div className="kcroc-repair-section-intro kcroc-repair-diagnosis-head">
              <p className="kcroc-repair-eyebrow">{t('INSPECT · IDENTIFY · REPAIR · RETEST', 'نفحص · نحدد العطل · نصلح · نختبر')}</p>
              <h2 id="kcroc-repair-diagnosis-title">{t('What happens in the repair lab', 'شنو نفحص داخل المختبر؟')}</h2>
              <p>{t(
                'Our checks follow the device and its reported fault. We confirm the cause before discussing parts, pricing or repair steps.',
                'الفحص يعتمد على الجهاز والأعراض اللي ذكرتها. نحدد السبب قبل ما نتكلم عن القطع والسعر وخطوات التصليح.'
              )}</p>
            </div>

            <div className="kcroc-repair-diagnosis-grid">
              <ol className="kcroc-repair-steps">
                {copy.checks.map((step, index) => (
                  <li key={step}>
                    <span className="kcroc-repair-step-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <span>{step}</span>
                    <CheckCircle2 aria-hidden="true" className="kcroc-repair-step-check" />
                  </li>
                ))}
              </ol>
              <figure className="kcroc-repair-detail-figure">
                <img
                  src={item.pricingPhoto}
                  alt={ar ? visual.detail.ar : visual.detail.en}
                  data-kcroc-service-photo="detail"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{ar ? visual.detail.ar : visual.detail.en}</figcaption>
              </figure>
            </div>

            <aside className="kcroc-repair-scope" role="note">
              <ShieldCheck aria-hidden="true" />
              <div>
                <h3>{t('Repair scope and safety', 'نطاق الخدمة والسلامة')}</h3>
                <p>{ar ? item.ar.scope : item.scope}</p>
              </div>
            </aside>
          </div>
        </section>

        {isEverydayThermal && <ThermalHandover ar={ar} />}
        {isEverydayThermal && <ThermalServiceDetails ar={ar} />}
        <PremiumServiceHandover slug={slug} ar={ar} />
        {isGamingThermal && <section className="kcroc-repair-premium" aria-labelledby="gaming-thermal-systems"><div className="kcroc-repair-container"><h2 id="gaming-thermal-systems">{t("Supported complete gaming desktops and cooler configurations","أجهزة البي سي قيمنق الكاملة وأنواع التبريد")}</h2><p>{t("Existing ASUS ROG, Acer Predator, Lenovo Legion, HP OMEN, Dell Alienware, MSI and other complete desktop towers, including existing custom-configured systems. Air coolers and sealed AIOs are assessed for socket, mounting and case clearance; replacement availability is confirmed by model.","أجهزة ASUS ROG وAcer Predator وLenovo Legion وHP OMEN وDell Alienware وMSI وغيرها من أجهزة البي سي الكاملة الموجودة. نفحص المبرد الهوائي أو AIO المغلق حسب السوكت والتركيب ومساحة الكيس ونتأكد من توفر البديل حسب الموديل.")}</p><div className="kcroc-repair-handover-grid" data-gaming-tower-pickup="true"><article><h3>{t("Before tower collection","قبل استلام الكيس")}</h3><p>{t("Power down and disconnect cables. Send the tower only unless another item is requested for diagnosis; report loose glass panels or oversized unsupported components before collection.","طف الجهاز وافصل الكيابل. جهز الكيس بروحه إلا إذا طلبنا ملحق للفحص، وبلغنا إذا الزجاج مو ثابت أو فيه قطع كبيرة مو مدعومة قبل الاستلام.")}</p></article><article><h3>{t("Agree safe handling first","نتفق على النقل المناسب أول")}</h3><p>{t("Tell us about tempered glass, heavy components and leaks before booking so collection requirements can be confirmed. Hawalli drop-off is also available.","بلغنا عن الزجاج والقطع الثقيلة والتسريب قبل الحجز عشان نأكد طريقة الاستلام المناسبة. تقدر بعد ترتب تسليم بمختبر حولي.")}</p></article></div></div></section>}

        {hasEnhancedConversion && <section className="kcroc-repair-premium" aria-labelledby="windows-lab-coverage"><div className="kcroc-repair-container"><h2 id="windows-lab-coverage">{t("Free pickup across Kuwait — repaired in Hawalli", "استلام مجاني بكل الكويت والتصليح بمختبر حولي")}</h2><p>{t("Eligible home and office collection across Kuwait’s six governorates, including Salmiya, Farwaniya, Jahra, Ahmadi and Mubarak Al-Kabeer. All work is performed in our Hawalli workshop, Ibn Khaldoun Street, Al Mullah Complex, basement shop 19. Daily 10 AM–10 PM.", "استلام من البيت أو المكتب للحجوزات المؤهلة بكل محافظات الكويت الست، ومنها السالمية والفروانية والجهراء والأحمدي ومبارك الكبير. كل الشغل بمختبر حولي، شارع ابن خلدون، مجمع الملا، السرداب محل 19. يوميًا من 10 الصبح إلى 10 بالليل.")}</p><Link to={localizedSitePath("/location/hawalli", locale)} className="underline">{t("Hawalli workshop details", "تفاصيل مختبر حولي")}</Link></div></section>}
        <section className="kcroc-repair-faq" aria-labelledby="kcroc-repair-faq-title">
          <div className="kcroc-repair-container kcroc-repair-faq-inner">
            <div className="kcroc-repair-section-intro">
              <p className="kcroc-repair-eyebrow">{t('STRAIGHT ANSWERS', 'إجابات واضحة')}</p>
              <h2 id="kcroc-repair-faq-title">{t('Frequently asked questions', 'الأسئلة الشائعة')}</h2>
              <p>{t('Answers about diagnosis, compatible parts and what to expect before approving a repair.', 'إجابات عن الفحص والقطع المتوافقة وخطوات العمل قبل الموافقة على التصليح.')}</p>
            </div>
            <div className="kcroc-repair-faq-list">
              {copy.faqs.map(([question, answer], index) => (
                <details key={question} data-kcroc-faq-item="true" className="kcroc-repair-faq-item">
                  <summary>
                    <span className="kcroc-repair-faq-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <span className="kcroc-repair-faq-question">{question}</span>
                    <ChevronDown className="kcroc-repair-chevron" aria-hidden="true" />
                  </summary>
                  <div className="kcroc-repair-faq-answer"><p>{answer}</p></div>
                </details>
              ))}
            </div>
            {isEverydayThermal && <p className="kcroc-thermal-faq-bridge"><Link to={ar ? '/ar/laptop-repair-kuwait' : '/laptop-repair-kuwait'}>{t('Need broader component-level laptop repair after diagnosis? See the main laptop repair service.', 'إذا طلع العطل أكبر من التبريد، شوف خدمة تصليح اللابتوب على مستوى المكونات.')}</Link></p>}
          </div>
        </section>

        <section className="kcroc-repair-next" aria-labelledby="kcroc-repair-next-title">
          <div className="kcroc-repair-container kcroc-repair-next-grid">
            <div className="kcroc-repair-next-primary">
              <p className="kcroc-repair-eyebrow">{t('READY FOR THE NEXT STEP?', 'تبي تعرف الخطوة التالية؟')}</p>
              <h2 id="kcroc-repair-next-title">{isGamingThermal ? t('Get your gaming rig checked — three details for a quote', 'خلنا نفحص بي سي القيمنق — ثلاث معلومات للعرض') : isMacInput ? t('Send your MacBook A-number for an installed quote', 'أرسل رقم موديل الماك بوك عشان السعر الشامل') : isWindows ? t('Get your Windows repair quote', 'اطلب سعر تصليح وتنزيل ويندوز') : t('Tell us your device model and the problem', 'أرسل موديل الجهاز واشرح العطل')}</h2>
              <p>{t(
                'Share the exact model, symptoms and pickup area. We will explain the next diagnostic step and confirm the quote before any paid work.',
                'أرسل الموديل والأعراض والمنطقة. نوضح طريقة الفحص ونأكد عرض السعر قبل أي تصليح مدفوع.'
              )}</p>
              {isWindows && <ol className="list-decimal ps-5 space-y-2 my-4"><li>{t("Exact model (e.g. Dell Latitude 5420)", "موديل الجهاز (مثل Dell Latitude 5420)")}</li><li>{t("Error-screen photo or requested Windows version (hide personal details)", "صورة الخطأ أو نسخة ويندوز المطلوبة (اخفِ البيانات الشخصية)")}</li><li>{t("Kuwait pickup area", "منطقة الاستلام بالكويت")}</li></ol>}
              {isMacInput && <ol className="list-decimal ps-5 space-y-2 my-4"><li>{t("Model AXXXX from the underside (hide serial numbers) and year/chip if known","رقم Model AXXXX تحت الجهاز (اخفِ الرقم التسلسلي) والسنة والمعالج إذا تعرفهم")}</li><li>{t("Input symptoms, spill history and preferred keyboard layout","الأعراض وإذا انكب سائل واللغة المطلوبة")}</li><li>{t("Kuwait pickup area","منطقة الاستلام بالكويت")}</li></ol>}
              {isGamingThermal && <ol className="list-decimal ps-5 space-y-2 my-4"><li>{t('CPU and cooler type (air or sealed AIO; radiator size if known)', 'نوع المعالج والمبرد (هوائي أو AIO مغلق وحجم الراديتر إذا تعرفه)')}</li><li>{t('Peak temperature, fan or pump noise, FPS drops or shutdown symptoms', 'أعلى حرارة وصوت المراوح أو المضخة ونزول الفريمات أو الانطفاء')}</li><li>{t('Kuwait pickup area and any tower handling concerns', 'منطقة الاستلام بالكويت وأي ملاحظات على نقل الكيس')}</li></ol>}
              {isEverydayThermal && <ThermalWhatsAppBrief ar={ar} />}
              <div className="kcroc-repair-next-actions">
                <Link to={localizedSitePath('/book', locale)} className="kcroc-repair-book">
                  {t('Arrange free pickup', 'احجز استلام مجاني')} <ArrowUpRight aria-hidden="true" />
                </Link>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="kcroc-repair-contact">
                  {t('Discuss on WhatsApp', 'استفسر على واتساب')}
                </a>
                {hasEnhancedConversion && <a className="kcroc-repair-contact" href={"tel:+" + business.telephone}>{t("Call", "اتصل")} <bdi dir="ltr">{phoneDisplay}</bdi></a>}
              </div>
            </div>
            <div className="kcroc-repair-next-related">
              <h3>{t('Related repair services', 'خدمات تصليح مرتبطة')}</h3>
              <div className="kcroc-repair-related-links">
                {related.map(({ href, label }) => (
                  <Link to={href} key={href}>
                    <span>{label}</span>
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                ))}
              </div>
              <Link to={localizedSitePath('/location/hawalli', locale)} className="kcroc-repair-location-link">
                <MapPin aria-hidden="true" />
                {t('Visit the Hawalli repair lab page', 'تعرف على مختبرنا في حولي')}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

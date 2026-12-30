import { imageDimensions } from '../utils/imageDimensions';
import { TouchpadGuide } from './TouchpadGuide';
import { GamingUpgradeGuide } from './GamingUpgradeGuide';
import { MacBoardGuide } from './MacBoardGuide';
import MacSpillGuide from './MacSpillGuide';
import { ValorantDiagnostics, ValorantPricing, ValorantSymptomChoices } from './ValorantDiagnostics';
import { ValorantWorkshopCase } from './ValorantWorkshopCase';
import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import {
  ArrowUpRight, BadgeCheck, CheckCircle2, ChevronDown, ClipboardCheck, Clock,
  MapPin, ShieldCheck, Truck, Wrench,
} from 'lucide-react';
import { COMMERCIAL as KCROC_GRAPH } from '../data/commercial.generated';
import { KCROC_POLICY, getWarrantyLabel } from '../constants/businessPolicy';
import { REPAIR_EXPANSION } from '../data/repairExpansion';
import { SEOEngine } from '../core/components/CommercialSEO';
import { localizedSitePath } from '../utils/locale';
import { SpecialistQuote } from './SpecialistQuote';
import { specialistQuotes } from '../data/specialistQuotes';
import { macSpillRequest, specialistRequest } from '../utils/whatsappIntent';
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
  'valorant-tpm-secure-boot-fix-kuwait': {
    intro: 'Vanguard blocking launch, a black screen or a BIOS loop after changing Secure Boot? Our Hawalli lab checks TPM, disk layout and BitLocker first. Free pickup and delivery across Kuwait.',
    hero: { en: 'ASUS ROG Strix Z790-A BIOS showing the system configuration', ar: 'إعدادات الجهاز في بيوس ASUS ROG Strix Z790-A' },
    detail: { en: 'ASUS Prime Z590-P BIOS showing the board model and installed firmware version', ar: 'موديل المذربورد وإصدار البيوس على لوحة ASUS Prime Z590-P' }
  },
  "laptop-charger-replacement-kuwait": {"intro":"Do not buy another charger before finding the real fault. Laptop or MacBook plugged in but not charging? Our Hawalli lab checks the adapter, cable and laptop together free of charge, distinguishing charger failure from port, battery or motherboard faults. We quote a model-matched replacement only when justified, with free pickup for eligible bookings.","hero":{"en":"MacBook MagSafe charger and UK plug accessories","ar":"شاحن MagSafe للماك بوك وملحقات الفيشة البريطانية"},"detail":{"en":"Lenovo laptop USB-C power adapter","ar":"شاحن USB-C للابتوب Lenovo"}},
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
    intro: 'A loose USB-C connector or interrupted charging can originate in the port, cable or motherboard. We test the power path before recommending the right repair.',
    hero: { en: 'MacBook USB-C connector and board-side charging-port components', ar: 'مدخل شحن USB-C ومكوناته على لوحة ماك بوك' },
    detail: { en: 'MacBook motherboard area with charging power-control components', ar: 'منطقة التحكم بالشحن والطاقة على مذربورد ماك بوك' },
  },
  'bios-repair-kuwait': {
    intro: 'A failed firmware update or a computer that will not complete POST does not always mean the BIOS chip is damaged. We verify the board and recovery options first.',
    hero: { en: 'ASUS motherboard BIOS setup screen during firmware diagnostics', ar: 'شاشة إعدادات BIOS للوحة ASUS أثناء فحص الفيرموير' },
    detail: { en: 'Motherboard repair tools used for board-level fault investigation', ar: 'أدوات فحص وإصلاح اللوحة الأم للأعطال على مستوى المكونات' },
  },
  'pc-power-supply-replacement-kuwait': {
    intro: 'Desktop or gaming PC will not turn on, or switches off during gaming? Our Hawalli lab checks the power supply against motherboard and cooling faults before quoting a compatible sealed PSU. Free initial diagnosis, full-system testing and free pickup across Kuwait.',
    hero: { en: 'Desktop computer with power supply and internal connections visible', ar: 'الكمبيوتر المكتبي من الداخل مع مزود الطاقة وتوصيلاته' },
    detail: { en: 'Power supply inside a compact desktop computer', ar: 'مزود طاقة داخل كمبيوتر مكتبي صغير الحجم' },
  },
  'macbook-liquid-damage-repair-kuwait': {
    intro: 'Spilled water, coffee, tea or karak on a MacBook Air or Pro? Keep it off and unplug it if safe. Our Hawalli lab checks Intel and Apple Silicon models (M1–M5).',
    hero: { en: 'MacBook motherboard removed for component-level inspection', ar: 'مذربورد ماك بوك مفكوكة لفحص المكونات' },
    detail: { en: 'Inside a 13-inch MacBook Pro Retina (A1502) with the battery removed', ar: 'ماك بوك برو ريتنا 13 إنش (A1502) من داخل عقب فك البطارية' },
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
  '/macbook-keyboard-trackpad-replacement-kuwait': 'تبديل كيبورد وتراك باد ماك بوك',
  '/macbook-battery-replacement-kuwait': 'فحص وتبديل بطارية ماك بوك',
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
  const heroSize = imageDimensions(item.photo);
  const detailSize = imageDimensions('detailPhoto' in item ? item.detailPhoto : item.pricingPhoto);
  const isTouchpad = item.id === 'srv-touchpad';
  const isUpgrade = item.id === 'srv-gaming-upgrade';
  const isMacBoard = item.id === 'srv-macbook-motherboard';
  const specialist = 'intake' in item ? item : undefined;
  const visual = specialist ? {
    intro: specialist.intro,
    hero: { en: specialist.hero[1], ar: specialist.hero[2] },
    detail: { en: specialist.detail[1], ar: specialist.detail[2] }
  } : VISUALS[item.slug];
  const title = ar ? item.arabicTitle : item.title;
  const isValorant = item.id === 'srv-valorant';
  const isMacSpill = item.id === 'srv-macbook-liquid';
  const isWindows = slug === 'windows-installation-kuwait';
  const isMacInput = slug === 'macbook-keyboard-trackpad-replacement-kuwait';
  const isGamingThermal = slug === 'gaming-pc-cleaning-kuwait';
  const isCharger = slug === 'laptop-charger-replacement-kuwait';
  const isPsu = slug === 'pc-power-supply-replacement-kuwait';
  const hasEnhancedConversion = isWindows || isMacInput || isGamingThermal || isCharger || isPsu;
  const isEverydayThermal = slug === 'laptop-cleaning-thermal-paste-kuwait';
  const publishedGuide = slug === 'windows-installation-kuwait' ? t('Guide: 10–15 KWD', 'السعر الإرشادي: 10–15 د.ك') : isMacInput ? t('Keyboard labour: 10–20 KWD + part', 'أجرة تركيب الكيبورد: 10–20 د.ك غير القطعة') : slug === 'gaming-pc-cleaning-kuwait' ? t('Guide: 20–30 KWD', 'السعر الإرشادي: 20–30 د.ك') : null;
  const intro = ar ? item.ar.intro : isEverydayThermal
    ? 'Loud fan, blocked vents or a laptop that gets hot during everyday work? We check temperatures and airflow before deciding whether internal dust cleaning or condition-based thermal paste service is needed.'
    : visual.intro;
  const quote = specialist && specialistQuotes[specialist.id];
  const waText = specialist
    ? specialistRequest(specialist, ar)
    : isValorant
    ? t('Hello KCROC, VALORANT error: ____. Laptop or motherboard model: ____. Windows version: ____. Does Windows start? ____. Pickup area: ____.',
        'السلام عليكم، خطأ فالورانت: ____. موديل اللابتوب أو المذربورد: ____. إصدار ويندوز: ____. ويندوز يشتغل؟ ____. منطقة الاستلام: ____.')
    : isMacSpill
    ? t(macSpillRequest.en, macSpillRequest.ar)
    : ar
    ? 'السلام عليكم KCROC، أبي استفسر عن ' + item.arabicTitle + '. موديل الجهاز الكامل: ____. العطل والأعراض: ____. المنطقة: ____. أبي فحص وعرض السعر شامل القطع وأجرة العمل قبل التصليح.'
    : 'Hello KCROC, I would like diagnosis for ' + item.title + '. Exact device brand/model: ____. Symptoms and history: ____. Kuwait pickup area: ____. Please confirm compatibility, parts availability and total quote before any paid repair.';
  const intakePrompts: Record<string, [string,string]> = {"laptop-charger-replacement-kuwait":["Adapter label (voltage/wattage) and connector type: ____. Laptop charging symptoms: ____. Can you bring the existing adapter with the device? ____.","بيانات الشاحن (الفولت والواط) ونوع المدخل: ____. أعراض الشحن: ____. تقدر تجهز الشاحن الموجود مع الجهاز؟ ____."],"windows-installation-kuwait":["Windows version / startup error: ____. Backup status (do not send files or recovery keys): ____. Repair without formatting or clean installation requested: ____.","إصدار ويندوز / رسالة خطأ الإقلاع: ____. حالة النسخة الاحتياطية (لا ترسل ملفات أو مفاتيح استعادة): ____. تبي إصلاح بدون فورمات أو تثبيت نظيف: ____."],"macbook-keyboard-trackpad-replacement-kuwait":["MacBook A-number / year if known: ____. Keyboard layout (Arabic/English): ____. Affected keys or trackpad symptom: ____. Liquid exposure or lifted trackpad: ____.","رقم A / سنة الماك بوك إذا تعرفها: ____. لغة الكيبورد (عربي/إنجليزي): ____. الأزرار المتضررة أو عطل التراك باد: ____. انسكاب سائل أو ارتفاع التراك باد: ____."],"gaming-pc-cleaning-kuwait":["CPU model / cooler type (air or AIO): ____. Temperature or fan/pump symptoms: ____. Recent shutdowns, leaks or burning smell: ____.","نوع المعالج والمبرد (هوائي أو AIO): ____. أعراض الحرارة أو المراوح والمضخة: ____. انطفاء أو تسريب أو ريحة حرق: ____."]};
  const extraIntake = intakePrompts[slug]?.[ar ? 1 : 0];
  const wa = 'https://wa.me/' + business.telephone + '?text=' + encodeURIComponent(waText + (extraIntake ? ' ' + extraIntake : ''));
  const relatedPaths = isMacSpill
    ? [item.parent, '/laptop-liquid-damage-repair-kuwait', '/macbook-battery-replacement-kuwait', '/macbook-keyboard-trackpad-replacement-kuwait']
    : [...new Set([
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
        data-specialist={specialist?.id}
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
                  {isCharger ? t('FREE POWER-PATH DIAGNOSIS · HAWALLI LAB', 'فحص مسار الشحن مجاني · مختبر حولي') : isGamingThermal ? t('ESD-SAFE HAWALLI LAB · FREE KUWAIT PICKUP', 'مختبر حولي الآمن من الكهرباء الساكنة · استلام مجاني بالكويت') : isMacInput ? t('INDEPENDENT MACBOOK LAB · FREE KUWAIT PICKUP', 'مختبر ماك بوك مستقل · استلام مجاني بالكويت') : isWindows ? t('HAWALLI HARDWARE LAB · FREE KUWAIT PICKUP', 'مختبر حولي · استلام مجاني بالكويت') : t('PRECISION DIAGNOSIS · HAWALLI LAB', 'فحص دقيق في مختبر حولي')}
                </p>
                <h1 id="kcroc-repair-title">{title}</h1>
                <p className="kcroc-repair-hero-intro">{intro}</p>
                {isMacSpill && (
                  <aside className="kcroc-mac-spill-safety" aria-labelledby="mac-spill-first">
                    <h2 id="mac-spill-first">{t('What to do right now', 'شنو تسوي الحين؟')}</h2>
                    <p>{t('Switch it off and disconnect the charger if safe. Keep it off until inspection, even if it still seems to work.',
                          'طفّ الماك بوك وافصل الشاحن إذا تقدر بأمان. خله مطفي لين ينفحص حتى لو للحين يشتغل.')}</p>
                    <p>{t('Avoid charging, rice, a hairdryer or compressed air.', 'لا تشحنه ولا تستخدم الأرز أو السشوار أو الهوا المضغوط.')}</p>
                  </aside>
                )}
                {isWindows ? <div className="kcroc-windows-decision-facts" data-windows-commercial-facts="true" aria-label={t("Price, timing and service commitments","السعر والمدة والتزامات الخدمة")}>
                  {([
                    [ClipboardCheck, t("10–15 KWD", "10–15 د.ك"), t("Standard OS labour guide", "أجرة الشغل الإرشادية لويندوز")],
                    [Clock, t("Same day / within 24h", "نفس اليوم أو خلال 24 ساعة"), t("Typical; confirmed after inspection", "عادةً؛ نأكد المدة عقب الفحص")],
                    [ShieldCheck, t("Official Windows", "ويندوز رسمي"), t("Legitimate licence · OEM drivers", "ترخيص قانوني · تعريفات الشركة")],
                    [Truck, t("Free pickup", "استلام مجاني"), t("Eligible bookings across Kuwait", "للحجوزات المؤهلة بكل الكويت")],
                  ] as const).map(([Icon, value, label]) => <div key={value}><span className="kcroc-windows-fact-value"><Icon aria-hidden="true" /><strong>{value}</strong></span><small>{label}</small></div>)}
                </div> : isMacBoard || isUpgrade || isTouchpad ? null : <div className="kcroc-repair-hero-facts">
                  <span><MapPin aria-hidden="true" />{specialist ? t('Free pickup across Kuwait', 'استلام مجاني بكل الكويت') : t('Repair work at our Hawalli lab', 'التصليح داخل مختبر حولي')}</span>
                  <span><ShieldCheck aria-hidden="true" />{specialist ? t('Free initial check in Hawalli', 'فحص أولي مجاني بحولي') : t('Quote before paid work', 'السعر واضح قبل أي عمل')}</span>
                  {publishedGuide && <span>{publishedGuide}</span>}
                  {isCharger && <><span data-charger-free-check="true">{t('Initial charger check: Free (0 KWD)', 'فحص الشاحن الأولي: مجاني (0 د.ك)')}</span><span>{t('Matched replacement: quote after sourcing', 'البديل المتوافق: عرض عقب التأكد من التوفر')}</span></>}
                  {isGamingThermal && <span>{t('Typical: 24–48 hours', 'المدة المعتادة: 24–48 ساعة')}</span>}
                  {isMacInput && <span>{t('Standard keyboard fitting: same day / 24h if part available', 'تركيب الكيبورد العادي: نفس اليوم أو 24 ساعة إذا القطعة متوفرة')}</span>}
                  {isEverydayThermal && <>
                    <span data-thermal-guide-price="true">{t('Guide: 15–20 KWD', 'السعر الإرشادي: 15–20 د.ك')}</span>
                    <span>{t('Typical: same day / 24h*', 'المدة المعتادة: نفس اليوم أو 24 ساعة*')}</span>
                  </>}
                </div>}
                <ServiceConversionActions locale={locale} entityId={entityId} whatsappHref={wa} localQuote={Boolean(specialist)} whatsappLabel={quote ? quote.action[ar ? 1 : 0] : isValorant ? t("Send the VAN error photo on WhatsApp", "دز صورة الخطأ على واتساب") : isMacSpill ? t('Free WhatsApp triage', 'استشارة مجانية على واتساب') : undefined} showPricing className="kcroc-repair-actions" />
                {hasEnhancedConversion && <a className="inline-flex min-h-[48px] items-center rounded-xl border border-slate-400 px-5 py-3 font-bold text-white hover:text-white focus-visible:ring-2 focus-visible:ring-white" href={"tel:+" + business.telephone}>{t("Call", "اتصل")} <bdi dir="ltr">{phoneDisplay}</bdi></a>}
                {isTouchpad && <div className="kcroc-repair-hero-facts">
                  <span>{t('Free initial diagnosis','الفحص الأولي مجاني')}</span>
                  <span>{t('Selected laptop repairs from 15 KWD','بعض تصليحات اللابتوب من 15 د.ك')}</span>
                  <span>{t(getWarrantyLabel(),'ضمان التصليح '+KCROC_POLICY.warranty.durationDays+' يوم')}</span>
                  <span>{t('Free pickup across Kuwait','استلام مجاني بكل الكويت')}</span>
                </div>}
                {isUpgrade && <div className="kcroc-repair-hero-facts">
                  <span>{t('Free compatibility check', 'فحص التوافق مجاني')}</span>
                  <span>{t('RAM or SSD labour 5–10 KWD', 'تركيب رام أو قرص 5–10 د.ك')}</span>
                  <span>{t('PC tuning 20–40 KWD', 'ضبط الأداء 20–40 د.ك')}</span>
                  <span>{t('Free pickup across Kuwait', 'استلام مجاني بكل الكويت')}</span>
                </div>}
                {isMacBoard && <div className="kcroc-repair-hero-facts">
                  <span>{t('Free initial diagnosis', 'فحص أولي مجاني')}</span>
                  <span>{t('Board repair guide', 'تصليح البورد حسب الفحص')} <bdi dir="ltr">45–100+</bdi> {t('KWD', 'د.ك')}</span>
                  <span>{t('30-day warranty on covered work', 'ضمان 30 يوم على الشغل المشمول')}</span>
                  <span>{t('Free Kuwait-wide pickup', 'استلام مجاني بكل الكويت')}</span>
                </div>}
                <p className="kcroc-repair-microcopy">
                  {quote ? <>
                    {quote.send[ar ? 1 : 0]}<br />
                    <a href={'tel:+' + phone}>{t('Call the Hawalli lab', 'اتصل بمختبر حولي')}&nbsp;<bdi dir="ltr">{phoneDisplay}</bdi></a>
                  </> : isMacSpill ? t(
                    'Send the A-number on the base if known, what spilled, when it happened and whether the MacBook was on afterward. Leave it off.',
                    'دز لنا رقم الموديل المكتوب تحت الجهاز إذا تعرفه، شنو انكب، متى صار، وهل اشتغل الماك بوك عقبها. خلّه مطفي.'
                  ) : isValorant ? t('Free initial check. Crop out private details. Never send passwords or recovery keys.', 'الفحص الأولي مجاني. غطّ بياناتك الخاصة ولا تدز كلمة السر أو مفتاح الاسترداد.') : isPsu ? t('Free initial diagnosis. We confirm compatible parts, total price and timing before paid work.', 'الفحص الأولي مجاني. نأكد توافق القطعة والسعر الكامل والمدة قبل أي شغل مدفوع.') : isCharger ? t('Send the laptop and charger together. Replacement cost and timing are confirmed after compatibility and sourcing checks; no stock guarantee.', 'جهز الجهاز والشاحن مع بعض. نأكد سعر البديل والمدة عقب التوافق والتوفر؛ ما نضمن المخزون.') : isGamingThermal ? t('20–30 KWD service guide; exact quote and timing confirmed after inspection. Replacement fans, sealed AIOs and optional tuning quoted separately.', 'السعر الإرشادي 20–30 د.ك ونأكد السعر والمدة عقب الفحص. المراوح وAIO المغلق والضبط الاختياري بعرض منفصل.') : isMacInput ? t('One complete installed quote after model and part checks. Trackpad and complex top-case work quoted separately; timing confirmed after inspection.', 'عرض سعر شامل عقب فحص الموديل والقطعة. التراك باد والتوب كيس المعقد بعرض منفصل والمدة عقب الفحص.') : isWindows ? t('Standard OS labour guide; exact quote and timing confirmed after diagnosis. Licence and hardware costs are separate.', 'السعر إرشادي لأجرة شغل ويندوز؛ نأكد السعر والمدة عقب الفحص. الترخيص والقطع بعرض منفصل.') : t(
                    'Exact repair scope, compatible parts and turnaround are confirmed after diagnosis of your model. No automatic replacement or unverified availability promises.',
                    'نحدد طريقة التصليح وتوافق القطعة والمدة عقب فحص موديل جهازك. ما نبدّل قطع أو نؤكد توفرها قبل التأكد.'
                  )}
                </p>
              </div>

              <figure className="kcroc-repair-hero-figure">
                <div className="kcroc-repair-image-wrap">
                  <img
                    src={item.photo}
                    width={isTouchpad ? 1400 : specialist ? 1440 : isMacSpill || isValorant ? 1400 : heroSize.width}
                    height={isTouchpad ? 1400 : specialist ? 810 : isMacSpill || isValorant ? 1400 : heroSize.height}
                    alt={ar ? visual.hero.ar : visual.hero.en}
                    data-kcroc-service-photo="hero"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="kcroc-repair-hero-image"
                  />
                </div>
                <figcaption>
                  <span className="kcroc-repair-image-tag">{specialist && !isTouchpad ? t('AI-GENERATED ILLUSTRATION', 'صورة توضيحية مولّدة بالذكاء الاصطناعي') : isValorant ? t('UEFI', 'بيوس') : isWindows ? t('WINDOWS SETUP', 'تثبيت ويندوز') : t('COMPONENT DETAIL', 'تفاصيل المكوّن')}</span>
                  <span>{ar ? visual.hero.ar : visual.hero.en}</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {isValorant && <ValorantSymptomChoices ar={ar} />}

        <section className="kcroc-repair-confidence" aria-label={t('Our customer commitments', 'التزاماتنا للعملاء')}>
          <div className="kcroc-repair-confidence-inner" data-windows-trust={hasEnhancedConversion || isValorant || isMacSpill ? "true" : undefined}>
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
            {(hasEnhancedConversion || isValorant || isMacSpill) && KCROC_POLICY.noFixNoFee && <div><ShieldCheck aria-hidden="true" /><span><strong>{t("No Fix, No Fee", "إذا ما صلحنا ما تدفع")}</strong><small>{t("Under our repair policy", "حسب سياسة التصليح")}</small></span></div>}
          </div>
        </section>

        {isEverydayThermal && <ThermalClimate ar={ar} />}
        {isPsu && <section className="kcroc-repair-premium" aria-labelledby="psu-fault-matrix"><div className="kcroc-repair-container"><h2 id="psu-fault-matrix">{t('Power supply failure or motherboard fault?', 'العطل من الباور أو المذربورد؟')}</h2><p>{t('Similar symptoms need different repairs. Our lab isolates the likely source before replacing a part.', 'نفس الأعراض ممكن تحتاج تصليح مختلف. بمختبرنا نعزل السبب المحتمل قبل تبديل أي قطعة.')}</p><div className="kcroc-repair-handover-grid" data-psu-fault-matrix="true">{[
["No power or LEDs","Failed standby supply, front-panel switch or shorted motherboard rail. Check the power path and test with a known-good compatible PSU.","ما فيه باور أو إضاءة","ممكن طاقة الاستعداد أو زر التشغيل أو شورت بالمذربورد. نفحص مسار الطاقة ونجرب باور متوافق معروف سلامته."],
["Fans twitch and stop","Protection may be tripping due to a PSU fault or a board short. Isolate the system safely before quoting.","المراوح تشتغل لحظة وتوقف","ممكن حماية الباور تشتغل بسبب عطل فيه أو شورت باللوحة. نعزل السبب بأمان قبل عرض السعر."],
["Shutdown during gaming","Insufficient power, transient protection trips, overheating or unstable board power delivery. Reproduce the fault under suitable controlled load.","يطفي وقت اللعب","ممكن نقص طاقة أو تفعيل الحماية أو حرارة أو عدم ثبات طاقة اللوحة. نعيد اختبار العطل تحت ضغط مناسب ومراقب."],
["Burning smell, sparks or pop","Stop using the PC. Disconnect mains only if safe; never open the PSU. We inspect connected cables and components before a controlled boot.","ريحة حرق أو شرر أو طقة","وقف استخدام الجهاز وافصل الكهرباء إذا آمن، ولا تفتح الباور. نفحص الكيابل والمكونات المتصلة قبل تشغيل مراقب."]
        ].map(([en,copy,arabic,translated]) => <article key={en}><h3>{t(en,arabic)}</h3><p>{t(copy,translated)}</p></article>)}</div><Link className="underline" to={localizedSitePath('/motherboard-repair-kuwait',locale)}>{t('Component-level motherboard repair','تصليح المذربورد على مستوى المكونات')}</Link></div></section>}
        {isEverydayThermal && <ThermalPrecisionCare ar={ar} />}

        {specialist ? <SpecialistQuote service={specialist} ar={ar} /> : isValorant ? <ValorantDiagnostics ar={ar} /> : <section className="kcroc-repair-symptoms" aria-labelledby="kcroc-repair-symptoms-title">
          <div className="kcroc-repair-container kcroc-repair-symptoms-grid">
            <div className="kcroc-repair-section-intro">
              <p className="kcroc-repair-eyebrow">{t('RECOGNIZE THE SIGNS', 'اعرف علامات العطل')}</p>
              <h2 id="kcroc-repair-symptoms-title">{isCharger ? t('Common laptop and MacBook charging problems', 'مشاكل شحن اللابتوب والماك بوك الشائعة') : isGamingThermal ? t('Signs your gaming desktop needs thermal maintenance', 'علامات إن بي سي القيمنق يحتاج صيانة تبريد') : isMacInput ? t('Common MacBook keyboard and trackpad faults', 'أعطال كيبورد وتراك باد ماك بوك الشائعة') : isWindows ? t('Common Windows startup, update and formatting problems', 'مشاكل إقلاع وتحديث وفورمات ويندوز') : isMacSpill ? t('What spilled, and what changed?', 'شنو انكب وشنو تغيّر بالجهاز؟') : t('When this service may help', 'متى تحتاج هالخدمة؟')}</h2>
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
        </section>}

        {isEverydayThermal && <ThermalComparison ar={ar} />}
        {isMacInput && <section className="kcroc-repair-premium" aria-labelledby="mac-input-safety"><div className="kcroc-repair-container"><aside className="kcroc-repair-scope"><div><h2 id="mac-input-safety">{t("Raised trackpad? Stop charging and using the MacBook", "التراك باد مرتفع؟ وقف شحن واستخدام الماك بوك")}</h2><p>{t("Battery swelling can push against the trackpad. Do not force-click or press the raised area. Arrange safe inspection before fitting any input parts.", "انتفاخ البطارية ممكن يضغط على التراك باد. لا تضغط عليه بالقوة ورتب فحص آمن قبل تبديل أي قطعة.")}</p><Link className="underline" to={localizedSitePath("/macbook-battery-replacement-kuwait",locale)}>{t("MacBook battery inspection and replacement","فحص وتبديل بطارية ماك بوك")}</Link></div></aside></div></section>}
        {isGamingThermal && <section className="kcroc-repair-premium" aria-labelledby="gaming-thermal-safety"><div className="kcroc-repair-container"><aside className="kcroc-repair-scope"><div><h2 id="gaming-thermal-safety">{t("Leaks, burning smells or electrical clicking? Stop using the tower", "تسريب أو ريحة حرق أو صوت كهربائي؟ وقف استخدام البي سي")}</h2><p>{t("Shut down and disconnect mains power if safe. Do not restart or open the power supply or sealed liquid cooler. Arrange safe inspection; a sudden shutdown is not necessarily a cooling fault.", "طف الجهاز وافصل الكهرباء إذا كان آمن. لا تعيد التشغيل ولا تفتح الباور أو المبرد المائي المغلق. رتب فحص آمن؛ مو كل انطفاء سببه التبريد.")}</p><Link className="underline" to={localizedSitePath("/pc-power-supply-replacement-kuwait",locale)}>{t("Power supply diagnosis","فحص الباور سبلاي")}</Link></div></aside></div></section>}
        {isCharger && <section className="kcroc-repair-premium" aria-labelledby="charger-safety"><div className="kcroc-repair-container"><aside className="kcroc-repair-scope"><div><h2 id="charger-safety">{t("Damaged charger or burning smell? Stop using it","الشاحن متضرر أو فيه ريحة حرق؟ وقف استخدامه")}</h2><p>{t("If insulation is exposed, the adapter sparks or gets unusually hot, stop using it and disconnect mains power only if safe. Do not touch exposed wiring or reconnect the adapter. We never open or splice sealed mains power bricks.","إذا الأسلاك مكشوفة أو الشاحن يشرر أو يسخن بشكل غير طبيعي وقف استخدامه وافصل الكهرباء إذا آمن. لا تلمس الأسلاك المكشوفة ولا ترجع توصل الشاحن. ما نفتح ولا نوصل أسلاك الشواحن المغلقة.")}</p></div></aside></div></section>}
        {isCharger && <section className="kcroc-repair-premium" aria-labelledby="charger-pathways"><div className="kcroc-repair-container"><p className="kcroc-repair-eyebrow">{t("TEST FIRST · QUOTE THE REAL FAULT","نفحص أول · سعر حسب العطل")}</p><h2 id="charger-pathways">{t("Charger fault or laptop fault? Four possible outcomes","العطل من الشاحن أو اللابتوب؟ أربع نتائج محتملة")}</h2><p>{t("The initial assessment is free. These published price references are for separate approved services, not automatic charges.","الفحص الأولي مجاني. الأسعار الإرشادية لخدمات منفصلة عقب الموافقة، مو رسوم تلقائية.")}</p><div className="kcroc-repair-handover-grid" data-charger-pathways="true">{[
          [t("External charger or cable fault","عطل الشاحن أو الكيبل الخارجي"),t("Model-matched replacement quote after electrical and sourcing checks. No fixed retail price.","عرض لبديل متوافق عقب فحص المواصفات والتوفر. ما في سعر بيع ثابت."),"/laptop-charger-replacement-kuwait"],
          [t("Charging-port fault · 20–35 KWD guide","عطل مدخل الشحن · 20–35 د.ك إرشادي"),t("Common laptop connector work; keep a healthy adapter. MacBook port work is quoted after model inspection.","لأعطال مداخل اللابتوب الشائعة؛ نخلي الشاحن السليم. مدخل الماك بوك بعرض عقب الفحص."),"/laptop-charging-port-repair-kuwait"],
          [t("Battery fault · external from 15 KD / internal from 25 KD","عطل البطارية · خارجية من 15 د.ك / داخلية من 25 د.ك"),t("Laptop battery prices include free installation; exact model and total confirmed before work.","تركيب بطارية اللابتوب مجاني؛ نؤكد الموديل والسعر النهائي قبل العمل."),"/battery-replacement-kuwait"],
          [t("Motherboard component fault · 25–60 KWD guide","عطل مكونات المذربورد · 25–60 د.ك إرشادي"),t("Component-level diagnosis before quote. MacBook motherboard repair has a separate 45–100+ KWD guide; complex faults can cost more.","فحص على مستوى المكونات قبل العرض. تصليح مذربورد الماك بوك له سعر إرشادي منفصل 45–100+ د.ك والأعطال المعقدة ممكن تزيد."),"/motherboard-repair-kuwait"]
        ].map(([heading,description,href],index) => <article key={heading}><h3>{heading}</h3><p>{description}</p>{index>0 && <Link className="underline" to={localizedSitePath(href,locale)}>{t("Service details","تفاصيل الخدمة")}</Link>}</article>)}</div><Link className="underline" to={localizedSitePath("/pricing",locale)}>{t("See full published repair pricing","راجع أسعار التصليح المنشورة")}</Link></div></section>}
        <PremiumServiceDecision slug={slug} ar={ar} />
        {isCharger && <section className="kcroc-repair-premium" aria-labelledby="charger-lab"><div className="kcroc-repair-container"><p className="kcroc-repair-eyebrow">{t("THE KCROC DIFFERENCE","الفرق مع KCROC")}</p><h2 id="charger-lab">{t("Why test before buying a replacement?","ليش تفحص قبل شراء شاحن بديل؟")}</h2><div className="kcroc-repair-handover-grid" data-charger-lab="true">{[
          [t("Avoid an unnecessary purchase","تجنب شراء شاحن ما تحتاجه"),t("A known-good compatible adapter comparison where available helps distinguish an external fault from a laptop charging fault.","تجربة شاحن متوافق سليم إذا متوفر تساعدنا نفرق بين عطل الشاحن وعطل الشحن داخل الجهاز.")],
          [t("Electrical matching","مطابقة المواصفات الكهربائية"),t("Match voltage, connector, current capacity, manufacturer identification and supported PD profiles rather than plug shape alone.","نطابق الفولت والمدخل والتيار وتعريف الشركة وبروفايلات PD بدل الاعتماد على شكل الفيشة.")],
          [t("Mains lead and cable safety","سلامة كيبل الكهرباء والشحن"),t("Inspect the mains lead and plug suitability for local supply, cable rating and connector condition. Damaged sealed adapters are isolated, not opened.","نفحص كيبل الكهرباء والفيشة وتوافقها مع الكهرباء المحلية وتصنيف الكيبل وحالة المدخل. نعزل الشاحن المغلق المتضرر وما نفتحه.")],
          [t("Transparent quote and retest","عرض واضح واختبار عقب الشغل"),t("Confirm replacement sourcing and total before approval, then test charging under suitable safe load and explain applicable warranty.","نتأكد من توفر البديل والسعر الإجمالي قبل الموافقة ونختبر الشحن بحمل آمن ونوضح الضمان المشمول.")]
        ].map(([heading,description]) => <article key={heading}><h3>{heading}</h3><p>{description}</p></article>)}</div></div></section>}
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
        {(isWindows || item.id === 'srv-bios-repair') && <div className="kcroc-repair-container py-4">
          <Link className="inline-flex min-h-12 items-center underline underline-offset-4" to={localizedSitePath('/valorant-tpm-secure-boot-fix-kuwait', locale)}>
            {t('Windows starts but VALORANT shows VAN 9001 or 9003? Check TPM and Secure Boot', 'ويندوز يشتغل بس فالورانت تعطيك VAN 9001 أو 9003؟ شوف فحص السكيور بوت ووحدة الحماية')}
          </Link>
        </div>}
        {isWindows && <section className="kcroc-repair-premium" aria-labelledby="windows-lab-standard"><div className="kcroc-repair-container"><p className="kcroc-repair-eyebrow">{t("THE KCROC DIFFERENCE", "الفرق مع KCROC")}</p><h2 id="windows-lab-standard">{t("Why choose a hardware lab instead of a quick format?", "ليش تختار مختبر هاردوير بدل فورمات سريع؟")}</h2><div className="kcroc-repair-handover-grid">{[[t("Check the drive first", "نفحص التخزين أول"),t("A new installation cannot fix failing storage. We check drive health and other hardware as indicated before recommending a wipe.", "تنزيل ويندوز ما يصلح تخزين خربان. نفحص صحة التخزين والهاردوير حسب الحاجة قبل اقتراح الفورمات.")],[t("Official media and correct licence", "وسائط رسمية وترخيص صحيح"),t("We match the Windows edition to a legitimate licence and use official Microsoft installation media, not activation bypasses.", "نطابق النسخة مع الترخيص القانوني ونستخدم وسائط مايكروسوفت الرسمية بدون تجاوز التفعيل.")],[t("Model-specific drivers", "تعريفات حسب الموديل"),t("We check chipset, storage controller, Wi-Fi, sound and graphics support rather than relying only on generic drivers.", "نفحص تعريفات الشيبست والتخزين والواي فاي والصوت والشاشة بدل الاعتماد على تعريفات عامة فقط.")],[t("Privacy and accountable handover", "خصوصية وتسليم بعد الفحص"),t(`Approve any partition changes first. We verify supported functions and explain the covered ${getWarrantyLabel()} before return.`, `ما نغير الأقسام قبل موافقتك. نختبر الوظائف المدعومة ونوضح ضمان ${KCROC_POLICY.warranty.durationDays} يوم للشغل المشمول قبل التسليم.`)]].map(([heading,description]) => <article key={heading}><h3>{heading}</h3><p>{description}</p></article>)}</div></div></section>}

        {isTouchpad && <TouchpadGuide ar={ar} />}
        {isUpgrade && <GamingUpgradeGuide ar={ar} />}
        <section className="kcroc-repair-diagnosis"  aria-labelledby="kcroc-repair-diagnosis-title">
          <div className="kcroc-repair-container">
            <div className="kcroc-repair-section-intro kcroc-repair-diagnosis-head">
              <p className="kcroc-repair-eyebrow">{t('INSPECT · IDENTIFY · REPAIR · RETEST', 'نفحص · نحدد العطل · نصلح · نختبر')}</p>
              <h2 id="kcroc-repair-diagnosis-title">{isUpgrade ? t("What happens in the Hawalli lab", "شنو نسوي بمختبر حولي؟") : t('What happens in the repair lab', 'شنو نفحص داخل المختبر؟')}</h2>
              <p>{specialist ? t('We confirm the parts, labour and expected timing with you after the free initial inspection. Work starts with your approval.', 'عقب الفحص الأولي المجاني نوضح لك تكلفة القطع والشغل والمدة المتوقعة. نبدأ عقب موافقتك.') : t(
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
                  src={'detailPhoto' in item ? item.detailPhoto : item.pricingPhoto}
                  width={isUpgrade ? 1000 : specialist || isMacSpill || isValorant ? 1400 : detailSize.width}
                  height={isUpgrade ? 1000 : specialist || isMacSpill || isValorant ? 1400 : detailSize.height}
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

        {isValorant && <ValorantWorkshopCase ar={ar} />}

        {isMacBoard && <MacBoardGuide ar={ar} />}
        {isMacSpill && <>
          <MacSpillGuide ar={ar} />
          <p className="kcroc-repair-container py-4">
            <Link className="underline" to={localizedSitePath('/macbook-motherboard-repair-kuwait', locale)}>
              {t('Corroded traces or a short after cleaning? See MacBook motherboard repair and micro-soldering.', 'إذا التآكل وصل للمسارات أو بقى شورت عقب التنظيف، شوف تصليح مذربورد ماك بوك باللحام الدقيق.')}
            </Link>
          </p>
        </>}

        {isEverydayThermal && <ThermalHandover ar={ar} />}
        {isEverydayThermal && <ThermalServiceDetails ar={ar} />}
        {ar && (isWindows || isEverydayThermal) && (
          <div className="kcroc-repair-container">
            <p>{isWindows ? 'إذا هاردسك اللابتوب هو سبب بطء الإقلاع، نراجع توافق الترقية قبل تثبيت ويندوز أو نقله.' : 'إذا اللابتوب للحين بطيء بعد ما استقرت حرارته، ممكن يكون السبب من التخزين أو ضغط الذاكرة.'}{' '}
              <Link to="/ar/ssd-ram-upgrade-kuwait" className="underline underline-offset-4">فحص توافق وتركيب SSD والرام</Link>
            </p>
          </div>
        )}
        <PremiumServiceHandover slug={slug} ar={ar} />
        {isGamingThermal && <section className="kcroc-repair-premium" aria-labelledby="gaming-thermal-systems"><div className="kcroc-repair-container"><h2 id="gaming-thermal-systems">{t("Supported complete gaming desktops and cooler configurations","أجهزة البي سي قيمنق الكاملة وأنواع التبريد")}</h2><p>{t("Existing ASUS ROG, Acer Predator, Lenovo Legion, HP OMEN, Dell Alienware, MSI and other complete desktop towers, including existing custom-configured systems. Air coolers and sealed AIOs are assessed for socket, mounting and case clearance; replacement availability is confirmed by model.","أجهزة ASUS ROG وAcer Predator وLenovo Legion وHP OMEN وDell Alienware وMSI وغيرها من أجهزة البي سي الكاملة الموجودة. نفحص المبرد الهوائي أو AIO المغلق حسب السوكت والتركيب ومساحة الكيس ونتأكد من توفر البديل حسب الموديل.")}</p><div className="kcroc-repair-handover-grid" data-gaming-tower-pickup="true"><article><h3>{t("Before tower collection","قبل استلام الكيس")}</h3><p>{t("Power down and disconnect cables. Send the tower only unless another item is requested for diagnosis; report loose glass panels or oversized unsupported components before collection.","طف الجهاز وافصل الكيابل. جهز الكيس بروحه إلا إذا طلبنا ملحق للفحص، وبلغنا إذا الزجاج مو ثابت أو فيه قطع كبيرة مو مدعومة قبل الاستلام.")}</p></article><article><h3>{t("Agree safe handling first","نتفق على النقل المناسب أول")}</h3><p>{t("Tell us about tempered glass, heavy components and leaks before booking so collection requirements can be confirmed. Hawalli drop-off is also available.","بلغنا عن الزجاج والقطع الثقيلة والتسريب قبل الحجز عشان نأكد طريقة الاستلام المناسبة. تقدر بعد ترتب تسليم بمختبر حولي.")}</p></article></div></div></section>}

        {hasEnhancedConversion && <section className="kcroc-repair-premium" aria-labelledby="windows-lab-coverage"><div className="kcroc-repair-container"><h2 id="windows-lab-coverage">{t("Free pickup across Kuwait — repaired in Hawalli", "استلام مجاني بكل الكويت والتصليح بمختبر حولي")}</h2><p>{t("Eligible home and office collection across Kuwait’s six governorates, including Salmiya, Farwaniya, Jahra, Ahmadi and Mubarak Al-Kabeer. All work is performed in our Hawalli workshop, Ibn Khaldoun Street, Al Mullah Complex, basement shop 19. Daily 10 AM–10 PM.", "استلام من البيت أو المكتب للحجوزات المؤهلة بكل محافظات الكويت الست، ومنها السالمية والفروانية والجهراء والأحمدي ومبارك الكبير. كل الشغل بمختبر حولي، شارع ابن خلدون، مجمع الملا، السرداب محل 19. يوميًا من 10 الصبح إلى 10 بالليل.")}</p><Link to={localizedSitePath("/location/hawalli", locale)} className="underline">{t("Hawalli workshop details", "تفاصيل مختبر حولي")}</Link></div></section>}
        {isWindows && <section className="kcroc-repair-premium kcroc-windows-review-section" aria-labelledby="windows-google-reviews" data-windows-review-source="google-business-profile">
          <div className="kcroc-repair-container"><div className="kcroc-windows-review-panel">
            <div><p className="kcroc-repair-eyebrow">{t("CUSTOMER EXPERIENCES · GOOGLE", "تجارب العملاء · Google")}</p><h2 id="windows-google-reviews">{t("Read customer reviews on Google", "اقرأ تقييمات العملاء على Google")}</h2><p>{t("Visit our Google Business Profile to read customer feedback, see workshop photos and check our location. Reviews are about the business overall; individual experiences and turnaround vary.", "شوف ملف نشاطنا على Google واقرأ تجارب العملاء وصور المختبر وموقعنا. التقييمات عن المحل بشكل عام، والتجربة والمدة تختلف حسب الحالة.")}</p></div>
            <a href="https://www.google.com/maps/place/?q=place_id:ChIJzapykEqbzz8RZsrwoaORhjY" target="_blank" rel="noopener noreferrer" className="kcroc-windows-review-link" data-windows-google-profile="true">{t("Read Google reviews", "شوف تقييمات Google")}<ArrowUpRight aria-hidden="true" /></a>
          </div></div>
        </section>}
        {isValorant && <ValorantPricing ar={ar} />}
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
              <h2 id="kcroc-repair-next-title">{specialist ? t('Free pickup or drop off in Hawalli', 'استلام مجاني أو تسليم بمختبر حولي') : isCharger ? t('Send your charger label for a compatibility check', 'أرسل صورة بيانات الشاحن عشان نفحص التوافق') : isGamingThermal ? t('Get your gaming rig checked — three details for a quote', 'خلنا نفحص بي سي القيمنق — ثلاث معلومات للعرض') : isMacInput ? t('Send your MacBook A-number for an installed quote', 'أرسل رقم موديل الماك بوك عشان السعر الشامل') : isWindows ? t('Get your Windows repair quote', 'اطلب سعر تصليح وتنزيل ويندوز') : t('Tell us your device model and the problem', 'أرسل موديل الجهاز واشرح العطل')}</h2>
              {specialist ? <>
                 {isUpgrade && <p>{t('From Salmiya, Kuwait City or elsewhere in Kuwait, send your area and block. Keep the tower assembled and tell us about any loose components before collection.', 'سواء بالسالمية أو مدينة الكويت أو أي منطقة ثانية، دز المنطقة والقطعة. خل الكيس كامل وبلّغنا عن أي قطعة مو ثابتة قبل الاستلام.')}</p>}
                {isMacBoard && <p>{t('Pickup areas include Salmiya, Kuwait City, Jabriya, Mishref, Bayan, Sabah Al Salem, Farwaniya, Jahra, Ahmadi, Fahaheel, Mangaf and Mahboula.', 'نستلم من السالمية ومدينة الكويت والجابرية ومشرف وبيان وصباح السالم والفروانية والجهراء والأحمدي والفحيحيل والمنقف والمهبولة.')}</p>}
                <p>{t('Send your area and block to arrange free pickup and return anywhere in Kuwait. All work takes place at our Hawalli lab.', 'دز منطقتك والقطعة عشان نرتب الاستلام والتوصيل المجاني بكل الكويت. الشغل كله بمختبر حولي.')}</p>
                <p>{t('Visit daily from 10 AM to 10 PM at ', 'تقدر تزورنا يومياً من 10 الصبح إلى 10 بالليل في ')}
                  <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="https://www.google.com/maps/place/?q=place_id:ChIJzapykEqbzz8RZsrwoaORhjY" target="_blank" rel="noopener noreferrer">
                    {t('Shop 19, basement, Al Mullah Complex, Ibn Khaldoun Street, Hawalli', 'حولي، شارع ابن خلدون، مجمع الملا، السرداب، محل 19')}
                  </a>
                </p>
              </> : <p>{t(
                'Share the exact model, symptoms and pickup area. We will explain the next diagnostic step and confirm the quote before any paid work.',
                'أرسل الموديل والأعراض والمنطقة. نوضح طريقة الفحص ونأكد عرض السعر قبل أي تصليح مدفوع.'
              )}</p>}
              {isMacSpill && <ol className="list-decimal ps-5 space-y-2 my-4">
                <li>{t('MacBook Air or Pro and the A-number, if you already know it.', 'ماك بوك Air أو Pro ورقم A إذا تعرفه.')}</li>
                <li>{t('What spilled and when.', 'شنو انكب ومتى صار.')}</li>
                <li>{t('Was it on or connected to power afterward? Do not test it.', 'اشتغل أو كان موصول بالشاحن عقبها؟ لا تجرّبه.')}</li>
                <li>{t('Your pickup area in Kuwait.', 'منطقتك بالكويت للاستلام المجاني.')}</li>
              </ol>}
              {isWindows && <ol className="list-decimal ps-5 space-y-2 my-4"><li>{t("Exact model (e.g. Dell Latitude 5420)", "موديل الجهاز (مثل Dell Latitude 5420)")}</li><li>{t("Error-screen photo or requested Windows version (hide personal details)", "صورة الخطأ أو نسخة ويندوز المطلوبة (اخفِ البيانات الشخصية)")}</li><li>{t("Kuwait pickup area", "منطقة الاستلام بالكويت")}</li></ol>}
              {isMacInput && <ol className="list-decimal ps-5 space-y-2 my-4"><li>{t("Model AXXXX from the underside (hide serial numbers) and year/chip if known","رقم Model AXXXX تحت الجهاز (اخفِ الرقم التسلسلي) والسنة والمعالج إذا تعرفهم")}</li><li>{t("Input symptoms, spill history and preferred keyboard layout","الأعراض وإذا انكب سائل واللغة المطلوبة")}</li><li>{t("Kuwait pickup area","منطقة الاستلام بالكويت")}</li></ol>}
              {isGamingThermal && <ol className="list-decimal ps-5 space-y-2 my-4"><li>{t('CPU and cooler type (air or sealed AIO; radiator size if known)', 'نوع المعالج والمبرد (هوائي أو AIO مغلق وحجم الراديتر إذا تعرفه)')}</li><li>{t('Peak temperature, fan or pump noise, FPS drops or shutdown symptoms', 'أعلى حرارة وصوت المراوح أو المضخة ونزول الفريمات أو الانطفاء')}</li><li>{t('Kuwait pickup area and any tower handling concerns', 'منطقة الاستلام بالكويت وأي ملاحظات على نقل الكيس')}</li></ol>}
              {isCharger && <ol className="list-decimal ps-5 space-y-2 my-4" data-charger-quote-checklist="true"><li>{t('Photo of OUTPUT rating (e.g. 19.5 V / 3.33 A) and connector if safe, or exact laptop model / MacBook A-number if charger missing. Hide serial numbers.', 'صورة OUTPUT مثل 19.5 فولت / 3.33 أمبير والمدخل إذا آمن، أو موديل الجهاز ورقم A للماك بوك إذا الشاحن مفقود. اخفِ الرقم التسلسلي.')}</li><li>{t('Charging symptoms or exact warning; do not reconnect a damaged charger to take a photo.', 'أعراض الشحن أو رسالة الخطأ؛ لا ترجع توصل الشاحن المتضرر عشان التصوير.')}</li><li>{t('Kuwait pickup area and whether the existing charger and mains lead are available.', 'منطقة الاستلام بالكويت وإذا الشاحن وكيبل الكهرباء موجودين.')}</li></ol>}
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
            <div className="kcroc-repair-next-related" data-expansion-inbound={isMacSpill ? "true" : undefined}>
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

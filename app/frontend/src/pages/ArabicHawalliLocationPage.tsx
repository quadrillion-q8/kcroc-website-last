import LocationHeroActions from '../components/content/LocationHeroActions';
import { Link } from 'react-router-dom';
import './KCROCEditorialRollout.css';
import {
  Apple,
  ArrowUpRight,
  BatteryCharging,
  CheckCircle2,
  Clock,
  Cpu,
  Gamepad2,
  Laptop,
  MapPin,
  MessageCircle,
  Monitor,
  Phone,
  Star,
  Truck,
  Wrench,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { KCROC_GRAPH } from '../data/graph';
import { SEOEngine } from '../core/components/SEOEngine';
import SchemaMarkup from '../components/seo/SchemaMarkup';
import HawalliMapPanel from '../components/content/HawalliMapPanel';
import { useAnalytics } from '../core/analytics/AnalyticsProvider';
import { IMAGES } from '../constants/images';
import { buildWhatsAppLink, getPageWhatsAppLink } from '../utils/whatsappIntent';
import { ENGLISH_TO_ARABIC } from '../utils/locale';
import { arabicLocationInventory } from '../utils/arabicLocationRoutes';
import { isReviewPublishable } from '../utils/publicationEligibility';

const BASE_URL = KCROC_GRAPH.business?.websiteUrl ?? 'https://www.computerrepairkuwait.com';
const PAGE_URL = BASE_URL + '/ar/computer-repair-hawalli';
const DIRECTIONS_URL = 'https://maps.google.com/?cid=3928987856909945446';

const ARABIC_SERVICES: Record<string, { title: string; description: string; path: string }> = {
  'srv-laptop': {
    title: 'تصليح اللابتوب',
    description: 'تشخيص أعطال التشغيل والحرارة والشحن والهاردوير قبل اقتراح الإصلاح المناسب.',
    path: '/ar/laptop-repair-kuwait',
  },
  'srv-motherboard': {
    title: 'تصليح المذربورد واللوحة الأم',
    description: 'فحص دوائر الطاقة والشحن وإصلاح المكونات عندما يكون الإصلاح ممكنًا.',
    path: '/ar/motherboard-repair-kuwait',
  },
  'srv-screen': {
    title: 'تبديل شاشة اللابتوب',
    description: 'فحص الشاشة والكابل والإضاءة قبل تحديد القطعة التي تحتاج إلى تغيير.',
    path: '/ar/laptop-screen-repair-kuwait',
  },
  'srv-battery': {
    title: 'تبديل بطارية اللابتوب',
    description: 'فحص البطارية والشحن ومطابقة البديل مع موديل جهازك.',
    path: '/ar/laptop-battery-replacement-kuwait',
  },
  'srv-macbook': {
    title: 'تصليح MacBook',
    description: 'تشخيص أعطال MacBook، بما فيها مشاكل التشغيل والشحن والسوائل واللوحة الأم.',
    path: '/ar/macbook-repair-kuwait',
  },
  'srv-gaming': {
    title: 'تصليح Gaming PC',
    description: 'فحص مشاكل الحرارة والطاقة واستقرار الكمبيوتر، مع التحقق من أداء كرت الشاشة ضمن تشخيص الجهاز الكامل.',
    path: '/ar/gaming-pc-repair-kuwait',
  },
  'srv-gaming-laptop': {
    title: 'تصليح Gaming Laptop',
    description: 'تشخيص أعطال أجهزة الألعاب والتبريد والمراوح والحرارة حسب الموديل.',
    path: '/ar/gaming-laptop-repair-kuwait',
  },
  'srv-charging-port': {
    title: 'إصلاح منفذ الشحن',
    description: 'فحص الشاحن والمنفذ ودائرة الشحن لتحديد مصدر المشكلة.',
    path: '/ar/laptop-charging-port-repair-kuwait',
  },
  'srv-keyboard': {
    title: 'تبديل كيبورد اللابتوب',
    description: 'فحص الكيبورد والتوصيلات ومطابقة القطعة المناسبة لجهازك.',
    path: '/ar/laptop-keyboard-replacement-kuwait',
  },
  'srv-ssd-ram': {
    title: 'ترقية SSD وRAM',
    description: 'ترقية التخزين والذاكرة حسب توافق الجهاز واحتياجك.',
    path: '/ar/ssd-ram-upgrade-kuwait',
  },
  'srv-desktop-pc': { title: 'تصليح الكمبيوتر المكتبي', description: 'تشخيص أعطال تشغيل الكمبيوتر المكتبي والطاقة والقطع الداخلية داخل مختبر حولي.', path: '/ar/desktop-pc-repair-kuwait' },
  'srv-liquid-damage': { title: 'تصليح أضرار السوائل', description: 'فحص آثار السوائل والتآكل على الدوائر؛ افصل الجهاز ولا تشغله مجددًا قبل الفحص.', path: '/ar/laptop-liquid-damage-repair-kuwait' },
  'srv-macbook-screen': { title: 'تبديل شاشة MacBook', description: 'فحص الشاشة والكابل والتوصيلات ومطابقة القطعة حسب موديل MacBook ورقم A.', path: '/ar/macbook-screen-replacement-kuwait' },
  'srv-gaming-laptop-cleaning': { title: 'تنظيف وتبريد لابتوب الألعاب', description: 'فحص الحرارة والمراوح وتنظيف نظام التبريد وإعادة المعجون عند الحاجة.', path: '/ar/gaming-laptop-cleaning-kuwait' },
  'srv-hinge': { title: 'تصليح مفصلات وهيكل اللابتوب', description: 'تقييم المفصلات والقواعد والغطاء لتحديد خيار الإصلاح المناسب.', path: '/ar/laptop-hinge-repair-kuwait' },
};

const HAWALLI_AR_PRICE_CARDS = [
  { id: 'diagnostic', label: 'الفحص الأولي', price: 'مجانًا', note: 'فحص مبدئي على طاولة المختبر بدون التزام' },
  { id: 'motherboard', label: 'تصليح المذربورد', price: 'من 25 د.ك', note: 'نطاق استرشادي لإصلاح المكونات: 25–60 د.ك' },
  { id: 'macbook', label: 'خدمات مختارة لأجهزة MacBook', price: 'من 25 د.ك', note: 'تصليح لوحة MacBook المنطقية: 45–100+ د.ك' },
  { id: 'battery', label: 'تبديل بطارية اللابتوب', price: 'خارجية من 15 د.ك / داخلية من 25 د.ك', note: 'التركيب مجاني' },
  { id: 'keyboard', label: 'أجرة تبديل الكيبورد', price: 'من 10 د.ك', note: 'سعر الكيبورد أو المجموعة غير مشمول' },
  { id: 'screen', label: 'أجرة تبديل الشاشة', price: 'من 30 د.ك', note: 'سعر لوحة الشاشة غير مشمول' },
] as const;

const HAWALLI_AR_PROBLEM_LABELS: Record<string, string> = {
  'laptop-wont-turn-on': 'اللابتوب ما يشتغل أو ما توصله كهرباء',
  'laptop-overheating-kuwait': 'حرارة اللابتوب مرتفعة أو المروحة صوتها عالي',
  'laptop-black-screen-kuwait': 'الجهاز يشتغل لكن الشاشة سوداء',
  'spilled-water-on-laptop': 'انسكب ماي أو قهوة على اللابتوب',
  'laptop-plugged-in-not-charging': 'اللابتوب متصل بالشاحن ولا يشحن',
  'laptop-keyboard-not-working': 'كيبورد اللابتوب لا يعمل أو يكرر الحروف',
  'laptop-wifi-not-connecting': 'الواي فاي ما يتصل',
  'laptop-running-very-slow': 'اللابتوب صار بطيء بشكل واضح',
  'laptop-hinge-broken': 'مفصلات اللابتوب مكسورة',
  'laptop-screen-cracked-kuwait': 'شاشة اللابتوب مكسورة',
  'windows-wont-boot-kuwait': 'ويندوز ما يقلع',
  'blue-screen-of-death-bsod-fix-kuwait': 'الشاشة الزرقاء BSOD',
  'computer-freezing-crashing-kuwait': 'الكمبيوتر يعلق أو يطفي فجأة',
  'virus-malware-removal-kuwait': 'برامج ضارة أو فايروسات',
};

const GALLERY = [
  { ...IMAGES.workshop.macbookBench, caption: 'فحص ماك بوك برو في مختبر حولي' },
];

function formatArabicTime(value: string) {
  const parts = value.split(':');
  const hour = Number(parts[0]);
  const minute = Number(parts[1] ?? '0');
  const twelveHour = hour % 12 || 12;
  const period = hour >= 12 ? 'مساءً' : 'صباحًا';
  return String(twelveHour) + (minute ? ':' + String(minute).padStart(2, '0') : '') + ' ' + period;
}

export default function ArabicHawalliLocationPage() {
  const { trackConversion } = useAnalytics();
  const location = KCROC_GRAPH.locations.find((item) => item.id === 'loc-hawalli');
  const business = KCROC_GRAPH.business;
  const reviews = KCROC_GRAPH.reviews;
  const services = KCROC_GRAPH.services.filter((service) => ARABIC_SERVICES[service.id]);
  const coreServiceIds = new Set(["srv-motherboard","srv-desktop-pc","srv-macbook","srv-gaming","srv-gaming-laptop","srv-laptop"]);
  const serviceTiers = [{ title:"خدمات التصليح الرئيسية", items:services.filter(service=>coreServiceIds.has(service.id)) }, {title:"خدمات وتصليحات متخصصة",items:services.filter(service=>!coreServiceIds.has(service.id))}];
  const localizedProblems = KCROC_GRAPH.problems.filter(problem => !["problem-malware","problem-wifi-fail"].includes(problem.id)).flatMap((problem) => {
    const path = ENGLISH_TO_ARABIC['/' + problem.slug];
    const title = HAWALLI_AR_PROBLEM_LABELS[problem.slug];
    return path && title ? [{ id: problem.id, title, path }] : [];
  });
  const localizedBrands = KCROC_GRAPH.brands.flatMap((brand) => {
    const path = ENGLISH_TO_ARABIC['/' + brand.slug];
    return path ? [{ id: brand.id, title: brand.brandName, path }] : [];
  });
  const nearbyLocations = arabicLocationInventory().filter((item) => item.slug !== 'hawalli' && item.hasArabic);
  const nearbySlugs = new Set(["salmiya","jabriya","rumaithiya","mishref","bayan"]);
  const locationGroups = [{title:"مناطق قريبة للاستلام",items:nearbyLocations.filter(item => nearbySlugs.has(item.slug))},{title:"باقي مناطق الخدمة بالكويت",items:nearbyLocations.filter(item => !nearbySlugs.has(item.slug))}];
  const hawalliReviews = reviews?.items.filter((review) => review.location === 'Hawalli' && isReviewPublishable(review)).slice(0, 3) ?? [];

  if (!location || !business) return null;

  const phone = business.telephone;
  const phoneDisplay = '+965 ' + phone.slice(3, 7) + ' ' + phone.slice(7);
  const openingHoursAr = business.schemaOpeningHours
    ? 'يوميًا من ' + formatArabicTime(business.schemaOpeningHours.opens) + ' إلى ' + formatArabicTime(business.schemaOpeningHours.closes)
    : 'يرجى التواصل معنا لتأكيد ساعات العمل';
  const waLink = getPageWhatsAppLink('/ar/computer-repair-hawalli');
  const symptomIntents = [
    {
      id: 'no-power',
      title: 'الجهاز ما يشتغل أو ما يشحن',
      description: 'مشكلة تشغيل أو طاقة أو شحن؟ أرسل موديل جهازك والأعراض.',
      message: 'السلام عليكم KCROC، جهازي ما يشتغل أو ما يشحن وأحتاج فحص. نوع الجهاز والموديل: ____. هل تظهر لمبة أو صوت عند الضغط على زر التشغيل؟ ____. هل جرّبت شاحنًا آخر؟ ____. منطقتي بالكويت: ____. فضلاً وضحوا لي طريقة الفحص والتكلفة قبل أي إصلاح مدفوع.',
      icon: BatteryCharging,
    },
    {
      id: 'liquid-spill',
      title: 'انسكب سائل على الجهاز',
      description: 'ماء أو قهوة أو سائل وصل للابتوب أو MacBook؟',
      message: 'السلام عليكم KCROC، انسكب سائل على جهازي وأحتاج فحص آثار السوائل. نوع الجهاز والموديل: ____. نوع السائل: ____. متى صار الانسكاب؟ ____. هل الجهاز مطفأ حاليًا؟ ____. منطقتي بالكويت: ____. فضلاً وضحوا لي خطوات الاستلام والفحص قبل أي إصلاح.',
      icon: Laptop,
    },
    {
      id: 'gaming-heat',
      title: 'حرارة عالية أو هبوط FPS',
      description: 'فحص حرارة وتبريد ومراوح واستقرار جهاز الألعاب.',
      message: 'السلام عليكم KCROC، أواجه حرارة عالية أو هبوط FPS في جهاز الألعاب وأحتاج فحص التبريد والأداء. نوع الجهاز والموديل: ____. المعالج وكرت الشاشة إن عُرفا: ____. متى تظهر المشكلة؟ ____. منطقتي بالكويت: ____. فضلاً وضحوا لي طريقة الفحص والتكلفة قبل أي إصلاح.',
      icon: Gamepad2,
    },
    {
      id: 'important-files',
      title: 'عندي ملفات مهمة على الجهاز',
      description: 'نبّهنا قبل الفحص حتى نناقش أي خطوة قد تؤثر على وحدة التخزين.',
      message: 'السلام عليكم KCROC، جهازي فيه عطل هاردوير وعندي ملفات مهمة أحتاج الحفاظ على إمكانية الوصول إليها. نوع الجهاز والموديل: ____. الأعراض: ____. منطقتي بالكويت: ____. أرجو عدم عمل فورمات أو تنفيذ خطوة تؤثر على وحدة التخزين قبل شرحها لي وأخذ موافقتي.',
      icon: Cpu,
    },
  ];
  const faqs = [
    {
      q: 'وين موقع مختبر KCROC في حولي؟',
      a: 'عنواننا شارع ابن خلدون، مجمع الملا، البدروم، محل 19، حولي. تقدر تفتح خرائط Google من زر الاتجاهات أو تتواصل معنا قبل الزيارة.',
    },
    {
      q: 'أقدر أزور المختبر بنفسي؟',
      a: 'نعم، تقدر تجيب جهازك للمختبر خلال ساعات العمل. وإذا تبي تتجنب المشوار، نرتب استلام وتوصيل مجاني من البيت أو المكتب في مناطق الكويت التي نخدمها.',
    },
    {
      q: 'شنو ساعات العمل؟',
      a: openingHoursAr + '. إذا كانت الزيارة مستعجلة، تواصل معنا قبل الوصول للتأكد من الترتيبات.',
    },
    {
      q: 'هل الاستلام والتوصيل مجاني؟',
      a: 'نعم، نوفر استلام وتوصيل مجاني في مناطق الكويت التي نخدمها. أرسل منطقتك وموديل الجهاز ووصف المشكلة عبر واتساب لترتيب الاستلام.',
    },
    {
      q: 'هل تصلحون MacBook وGaming PC؟',
      a: 'نعم، نفحص أجهزة اللابتوب والكمبيوتر المكتبي وMacBook وأجهزة الألعاب، ويعتمد نوع الإصلاح على نتيجة التشخيص وحالة الجهاز.',
    },
    {
      q: 'هل تبدلون المذربورد كاملة مباشرة؟',
      a: 'مو بالضرورة. نفحص اللوحة أولًا، وإذا كان العطل في مكوّن أو دائرة قابلة للإصلاح نشرح لك الخيار قبل اتخاذ قرار استبدال اللوحة كاملة.',
    },
    {
      q: 'كم سعر تصليح الكمبيوتر في حولي؟',
      a: 'السعر يعتمد على نوع الجهاز والعطل والقطعة المطلوبة. نوضح لك التكلفة بعد التشخيص وقبل بدء أي عمل مدفوع. راجع صفحة الأسعار للاطلاع على أسعار البداية للخدمات الشائعة.',
    },
    {
      q: 'هل عندكم فرع خارج حولي؟',
      a: 'المختبر الفعلي في حولي. باقي المناطق نخدمها من خلال الاستلام والتوصيل، ويتم الإصلاح في المختبر ثم نرجع الجهاز بعد الفحص والاختبار.',
    },
    {
      q: 'شنو أسوي إذا انسكب سائل على اللابتوب؟',
      a: 'افصل الشاحن وأطف الجهاز إذا كان شغال، ولا تحاول تشغّله مرة ثانية قبل الفحص. أرسل لنا نوع الجهاز ووقت الانسكاب ومنطقتك، ونوضح لك خطوات الاستلام والفحص. نتيجة الإصلاح تعتمد على حالة الجهاز واللوحة بعد الفحص.',
    },
    {
      q: 'هل تحتاج الصيانة فورمات أو فتح ملفاتي؟',
      a: 'فحص الهاردوير ما يتطلب تصفح ملفاتك ولا نسوي فورمات كخطوة تلقائية. إذا احتاجت الحالة خطوة ممكن تأثر على وحدة التخزين أو النظام، نشرحها لك ونطلب موافقتك قبل التنفيذ.',
    },
    {
      q: 'شنو ماركات اللابتوب اللي تصلحونها؟',
      a: 'نصلح ماركات اللابتوب مثل ' + KCROC_GRAPH.brands.map((brand) => brand.brandName).join('، ') + ' وأجهزة Apple MacBook، ونحدد الإصلاح بعد التشخيص.',
    },
    {
      q: 'كم ياخذ وقت تصليح الكمبيوتر؟',
      a: 'الوقت يعتمد على نوع العطل وتوفر القطعة ونتيجة الفحص. نوضح لك المدة المتوقعة بعد التشخيص وقبل اعتماد الإصلاح.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        '@id': PAGE_URL + '#faq',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  const track = (event: 'whatsapp_click' | 'phone_call_click' | 'book_pickup_click' | 'cta_click', name: string, position: string) =>
    trackConversion(event, {
      cta_name: name,
      button_position: position,
      entity_id: location.id,
      entity_type: 'Location',
      entity_slug: 'hawalli',
    });

  return (
    <div dir="rtl" lang="ar-KW" className="w-full text-white font-sans selection:bg-cyan-500/30" data-kcroc-rollout="location-hawalli-ar" data-location-scope="physical-lab" data-flagship-workshop="5">
      <SEOEngine entityId="page-ar-hawalli-computer-repair" />
      <SchemaMarkup schema={faqSchema} />

      <nav aria-label="مسار التنقل" className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        <ol className="flex flex-wrap items-center gap-x-2 text-xs sm:text-sm text-slate-400 font-medium">
          <li><Link to="/ar" className="hover:text-cyan-400 transition-colors">الرئيسية</Link></li>
          <li aria-hidden="true" className="text-slate-600">/</li>
          <li aria-current="page" className="text-cyan-400">تصليح كمبيوتر حولي</li>
        </ol>
      </nav>

      <section data-hawalli-hero="true" className="relative overflow-hidden px-4 pb-10 pt-6 sm:px-6 sm:pb-16 sm:pt-12">
        <div className="container mx-auto max-w-6xl">
          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
            <div className="max-w-2xl space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold text-cyan-300">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                مختبر صيانة فعلي في حولي
              </div>
              <h1 className="text-3xl font-black leading-[1.13] tracking-tight text-white sm:text-5xl">
                تصليح كمبيوتر ولابتوب في <span className="text-cyan-400">حولي، الكويت</span>
              </h1>
              <p className="text-base leading-8 text-slate-300 sm:text-lg">
                تدور على فني كمبيوتر في حولي؟ تلقانا في شارع ابن خلدون، مجمع الملا، السرداب، <strong>محل 19</strong>، يوميًا من 10 الصبح إلى 10 بالليل. تقدر تمرّنا أو نرتّب لك استلام وتوصيل مجاني. إذا اللابتوب ما يشحن، يِب معاك الشاحن والكيبل اللي تستخدمهم. وإذا جهازك مكتبي، اسألنا شنو تحتاج تييب معاك قبل لا تطلع. نبلغك بالسعر قبل التصليح.
              </p>

              <LocationHeroActions locale="ar" locationSlug="hawalli" whatsappHref={waLink} onBook={() => track('book_pickup_click', 'hawalli_ar_book', 'hero')} onWhatsApp={() => track('whatsapp_click', 'hawalli_ar_whatsapp', 'hero')} showPricing />

              <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm">
                <a href={'tel:+' + phone} onClick={() => track('phone_call_click', 'hawalli_ar_call', 'hero')} className="inline-flex min-h-11 items-center gap-2 text-slate-300 transition-colors hover:text-cyan-300">
                  <Phone className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  اتصال {phoneDisplay}
                </a>
                <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" onClick={() => track('cta_click', 'hawalli_ar_directions', 'hero')} className="inline-flex min-h-11 items-center gap-2 font-bold text-cyan-300 transition-colors hover:text-cyan-200">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  الاتجاهات إلى المختبر — محل 19
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <p className="text-sm font-medium leading-7 text-slate-200">
                شارع ابن خلدون، مجمع الملا، البدروم، محل 19 · {openingHoursAr} · ضمان 30 يومًا على الإصلاحات المكتملة
              </p>
            </div>

            {location.contentImage && (
              <figure className="relative overflow-hidden rounded-2xl border border-slate-800 shadow-2xl">
                <img
                  src={location.contentImage.src}
                  alt="واجهة مختبر KCROC لتصليح الكمبيوتر في حولي"
                  width={location.contentImage.width}
                  height={location.contentImage.height}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-auto object-cover"
                />
                <figcaption className="px-4 py-3 text-sm text-slate-100">
                  مختبر KCROC في مجمع الملا، شارع ابن خلدون، حولي
                </figcaption>
              </figure>
            )}
          </div>

          <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/40 p-5 backdrop-blur-md sm:mt-10 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-black text-white">موقع المختبر وخيارات الخدمة</h2>
                <p className="mt-1 text-sm leading-7 text-slate-300">تقدر تزورنا في حولي أو ترتب استلام الجهاز من المنزل أو المكتب.</p>
              </div>
              {reviews?.aggregateRating && (
                <a href={business.socialLinks.googleMaps} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-slate-200 transition-colors hover:text-cyan-300">
                  <Star className="h-4 w-4 fill-current text-cyan-400" aria-hidden="true" />
                  <span className="font-black text-white">{reviews.aggregateRating.ratingValue} / 5</span>
                  <span className="text-slate-400">تقييم Google · شاهد التقييمات الحالية</span>
                </a>
              )}
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
                <div><h3 className="font-bold text-white">العنوان</h3><p className="mt-1 text-sm leading-6 text-slate-400">مجمع الملا، البدروم، محل 19، شارع ابن خلدون، حولي</p></div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
                <div><h3 className="font-bold text-white">ساعات العمل</h3><p className="mt-1 text-sm leading-6 text-slate-400">{openingHoursAr}</p></div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
                <div><h3 className="font-bold text-white">الاستلام والتوصيل</h3><p className="mt-1 text-sm leading-6 text-slate-400">مجاني من مناطق الكويت التي نخدمها، مع إصلاح الجهاز وفحصه داخل المختبر.</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <nav data-hawalli-jump-nav="true" aria-label="أقسام صفحة المختبر"><a href="#hawalli-visit">زيارة المختبر</a><a href="#hawalli-services">الخدمات</a><a href="#hawalli-ar-pricing-cta">الأسعار</a>{hawalliReviews.length > 0 && <a href="#hawalli-ar-reviews">التقييمات</a>}<a href="#hawalli-faq">الأسئلة الشائعة</a></nav>
      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" id="hawalli-visit" className="border-y border-cyan-500/20 bg-slate-950 px-4 py-10 sm:px-6 sm:py-14">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-7 max-w-3xl">
            <p className="text-sm font-black text-cyan-300">الوصول إلى مختبر حولي</p>
            <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">خيارات تسليم الجهاز: زيارة المختبر أو الاستلام من موقعك</h2>
            <p className="mt-3 text-sm leading-8 text-slate-300">المختبر الفعلي في مجمع الملا بحولي. وإذا لم تكن الزيارة مناسبة، يمكنك طلب الاستلام المجاني من منزلك أو مكتبك في مناطق الخدمة، ثم نعيد الجهاز بعد الإصلاح والفحص.</p>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-cyan-400/40 bg-slate-900/80 p-5 shadow-[0_0_28px_rgba(34,211,238,0.08)]">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300"><MapPin className="h-5 w-5" aria-hidden="true" /></div>
                <h3 className="text-lg font-black text-white">زيارة المختبر في حولي</h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-300">شارع ابن خلدون، مجمع الملا، البدروم، محل 19. ساعات العمل: {openingHoursAr}.</p>
              <p className="mt-2 text-xs leading-6 text-slate-500">للمساعدة في الوصول أو ترتيب تسليم الجهاز، اتصل بنا قبل الزيارة أو عند وصولك إلى المجمع.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" onClick={() => track('cta_click', 'hawalli_ar_access_directions', 'access')} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-cyan-500/40 px-4 py-2 text-sm font-black text-cyan-200 hover:bg-cyan-500/10">الاتجاهات إلى المختبر <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
                <a href={'tel:+' + phone} onClick={() => track('phone_call_click', 'hawalli_ar_access_call', 'access')} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-700 px-4 py-2 text-sm font-black text-slate-200 hover:border-cyan-500/40">اتصل بنا <Phone className="h-4 w-4" aria-hidden="true" /></a>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300"><Truck className="h-5 w-5" aria-hidden="true" /></div>
                <h3 className="text-lg font-black text-white">استلام وتوصيل مجاني</h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-300">أرسل منطقتك وموديل الجهاز ووصف العطل عبر واتساب لنتأكد من تغطية منطقتك ونرتب وقت الاستلام المناسب.</p>
              <p className="mt-2 text-xs leading-6 text-slate-500">يتم فحص الأجهزة وإصلاحها في مختبر KCROC بحولي؛ لا توجد فروع فعلية أخرى.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-2"><HawalliMapPanel locale="ar" onDirections={() => track('cta_click','hawalli_ar_directions','map_panel')} /><figure data-hawalli-entrance="true" className="overflow-hidden rounded-xl border"><img src={IMAGES.brand.shopEntrance.src} alt="مدخل مجمع الملا في حولي" width={IMAGES.brand.shopEntrance.width} height={IMAGES.brand.shopEntrance.height} loading="lazy" decoding="async" className="w-full h-auto" /><figcaption className="p-3 text-sm">مدخل مجمع الملا — إذا احتجت مساعدة في الوصول إلى محل 19 تواصل معانا.</figcaption></figure></div>
        </div>
      </section>

      <section data-hawalli-triage="true" aria-labelledby="hawalli-symptom-triage" className="border-b border-slate-800/70 bg-slate-900/30 px-4 py-8 sm:px-6 sm:py-10">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-5 max-w-3xl">
            <p className="text-sm font-black text-cyan-300">ابدأ من العَرَض</p>
            <h2 id="hawalli-symptom-triage" className="mt-2 text-2xl font-black text-white sm:text-3xl">شنو المشكلة اللي تواجهك بجهازك؟</h2>
            <p className="mt-2 text-sm leading-7 text-slate-400">اختر أقرب وصف للمشكلة، ويفتح لك واتساب برسالة جاهزة تساعدنا نفهم الحالة ونرتب الخطوة التالية. التشخيص النهائي يتم بعد فحص الجهاز.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {symptomIntents.map((intent) => {
              const Icon = intent.icon;
              return (
                <a
                  key={intent.id}
                  href={buildWhatsAppLink(intent.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('whatsapp_click', 'hawalli_ar_symptom_' + intent.id, 'symptom_triage')}
                  className="group flex min-h-[150px] flex-col rounded-2xl border border-slate-800 bg-slate-950/70 p-4 transition-colors hover:border-cyan-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300 transition-colors group-hover:bg-cyan-500/20">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="mt-3 font-black leading-6 text-white">{intent.title}</span>
                  <span className="mt-1 text-xs leading-6 text-slate-400">{intent.description}</span>
                  <span className="mt-auto pt-3 text-xs font-black text-cyan-300">ابدأ المحادثة على واتساب ←</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="border-y border-cyan-500/20 bg-slate-950 px-4 py-10 sm:px-6 sm:py-14">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-7 max-w-3xl">
            <p className="text-sm font-black text-cyan-300">منهج الإصلاح على مستوى المكونات</p>
            <h2 className="mt-2 text-2xl font-black leading-tight text-white sm:text-3xl">نصلح البورد.. ما نبدله بالكامل</h2>
            <p className="mt-3 text-sm leading-8 text-slate-300 sm:text-base">
              ليس كل عطل في اللوحة الأم يعني ضرورة تبديلها بالكامل. يبدأ العمل بفحص الدوائر والمكونات لتحديد سبب المشكلة؛ وإذا كان الإصلاح ممكنًا، ندرس إصلاح الجزء المتضرر باللحام المجهري بدل استبدال اللوحة دون تشخيص.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
            <div data-hawalli-table-scroll="true" tabIndex={0} role="region" aria-label="جدول معلومات التصليح">
              <table data-kcroc-readable-table="true" className="w-full min-w-[680px] border-collapse text-right text-sm">
                <thead>
                  <tr className="bg-slate-900 text-slate-300">
                    <th scope="col" className="px-5 py-4 font-bold">نقطة المقارنة</th>
                    <th scope="col" className="px-5 py-4 font-bold">قرار الإصلاح العام</th>
                    <th scope="col" className="border-x border-cyan-400/30 bg-cyan-950/30 px-5 py-4 font-black text-cyan-200">منهج مختبر KCROC</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  <tr>
                    <th scope="row" className="px-5 py-4 font-bold text-white">تشخيص اللوحة الأم</th>
                    <td className="px-5 py-4 leading-7">تحديد ما إذا كان الخلل في مكوّن أو دائرة أو في اللوحة نفسها.</td>
                    <td className="border-x border-cyan-400/20 bg-slate-900/70 px-5 py-4 leading-7">فحص دوائر الطاقة والشحن والمكونات قبل اختيار الإجراء.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-5 py-4 font-bold text-white">طريقة الإصلاح</th>
                    <td className="px-5 py-4 leading-7">اختيار الإصلاح أو الاستبدال بناءً على حالة القطعة.</td>
                    <td className="border-x border-cyan-400/20 bg-slate-900/70 px-5 py-4 leading-7">إصلاح المكوّن باللحام المجهري عندما تسمح حالة اللوحة بذلك.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-5 py-4 font-bold text-white">تبديل المذربورد</th>
                    <td className="px-5 py-4 leading-7">قد يكون الاستبدال مناسبًا إذا تعذر الإصلاح فنيًا.</td>
                    <td className="border-x border-cyan-400/20 bg-slate-900/70 px-5 py-4 leading-7">لا نقترح تبديل اللوحة قبل شرح نتيجة الفحص والخيارات المتاحة.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-5 py-4 font-bold text-white">الملفات والبيانات</th>
                    <td className="px-5 py-4 leading-7">تحديد أي خطوة قد تؤثر على وحدة التخزين قبل تنفيذها.</td>
                    <td className="border-x border-cyan-400/20 bg-slate-900/70 px-5 py-4 leading-7">يركز التشخيص على الهاردوير، ولا نطلب الفورمات كخطوة تلقائية.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-4 text-xs leading-6 text-slate-400">
            يعتمد اختيار الإصلاح أو الاستبدال على نتيجة الفحص وحالة الجهاز؛ لا يمكن ضمان إصلاح كل لوحة أم أو الحفاظ على البيانات في جميع حالات التلف.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/ar/motherboard-repair-kuwait" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-5 py-3 text-sm font-black text-cyan-200 transition-colors hover:bg-cyan-500/20">
              تفاصيل تصليح المذربورد <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/ar/book" onClick={() => track('book_pickup_click', 'hawalli_ar_board_module', 'comparison')} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-black text-slate-950 transition-colors hover:bg-cyan-400">
              اطلب فحص جهازك <Truck className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section id="hawalli-services" data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="border-t border-slate-800/70 px-4 py-10 sm:px-6 sm:py-14">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="text-sm font-black text-cyan-300">خدمات المختبر</p><h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">تصليح الكمبيوتر واللابتوب في حولي</h2></div>
            <Link to="/ar/pricing" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-cyan-300 hover:text-cyan-200">شاهد الأسعار <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <p className="mb-4 leading-relaxed">للابتوب البطيء أو التخزين الممتلئ، شوف <Link to="/ar/ssd-ram-upgrade-kuwait" className="font-bold text-cyan-300 underline underline-offset-4">فحص وتركيب SSD وزيادة الرام في مختبر حولي</Link>.</p>
          <p data-thermal-inbound="location" className="mb-5 rounded-xl border border-cyan-500/30 p-4 leading-loose text-slate-200">لابتوبات الدوام والدراسة لها خدمة تبريد مستقلة في مختبرنا بحولي. <Link to="/ar/laptop-cleaning-thermal-paste-kuwait" className="font-bold text-cyan-300 underline underline-offset-4">تنظيف اللابتوب العادي والمعجون الحراري</Link> — سعر إرشادي 15–20 د.ك، وتبديل المعجون حسب الفحص.</p>
          {serviceTiers.map(tier => <div key={tier.title} className="mt-6"><h3 className="mb-4 text-lg font-black">{tier.title}</h3><div data-hawalli-grid={tier.items.length} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tier.items.map((service) => {
              const copy = ARABIC_SERVICES[service.id];
              return (
                <Link key={service.id} data-hawalli-ar-service={service.id} data-hawalli-core={coreServiceIds.has(service.id) ? "true" : "false"} to={copy.path} className="group rounded-2xl border border-slate-800 bg-slate-900/40 p-5 transition-colors hover:border-cyan-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300">
                      {service.id === 'srv-motherboard' ? <Cpu className="h-5 w-5" aria-hidden="true" /> : service.id === 'srv-screen' ? <Monitor className="h-5 w-5" aria-hidden="true" /> : service.id === 'srv-battery' ? <BatteryCharging className="h-5 w-5" aria-hidden="true" /> : service.id === 'srv-macbook' ? <Apple className="h-5 w-5" aria-hidden="true" /> : service.id === 'srv-gaming' || service.id === 'srv-gaming-laptop' ? <Gamepad2 className="h-5 w-5" aria-hidden="true" /> : service.id === 'srv-laptop' ? <Laptop className="h-5 w-5" aria-hidden="true" /> : <Wrench className="h-5 w-5" aria-hidden="true" />}
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-500 transition-colors group-hover:text-cyan-300" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-black text-white">{copy.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{copy.description}</p>
                </Link>
              );
            })}
          </div></div>)}
        </div>
      </section>


      {/* Match the English Hawalli page's six price anchors. The standalone pricing pages stay untouched. */}
      <section id="hawalli-ar-pricing-cta" data-kcroc-editorial-panel="hawalli-pricing" data-kcroc-surface="light" aria-labelledby="hawalli-ar-pricing-heading" className="border-t border-slate-800/70 px-4 py-8 sm:px-6">
        <div className="container mx-auto max-w-6xl rounded-2xl border border-cyan-500/20 bg-cyan-950/20 p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="hawalli-ar-pricing-heading" className="text-xl font-black text-white">أسعار البداية في مختبر حولي</h2>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-300">الفحص الأولي مجاني، ونوضح لك السعر النهائي قبل أي شغل مدفوع بعد تحديد العطل والقطعة المناسبة.</p>
            </div>
            <Link to="/ar/pricing" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-black text-slate-950 hover:bg-cyan-400">
              تفاصيل الأسعار والقطع <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-3">
            {HAWALLI_AR_PRICE_CARDS.map((item) => (
              <div key={item.id} data-hawalli-pricing-card="true" data-hawalli-price={item.id} className="rounded-xl border border-slate-700/70 bg-slate-950/40 p-4">
                <p className="text-xs font-semibold text-slate-400">{item.label}</p>
                <p className="mt-1 text-xl font-black text-white">{item.price}</p>
                <p className="mt-1 text-xs leading-6 text-slate-400">{item.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-7 text-slate-400">الأسعار استرشادية وليست إجماليًا مضمونًا. سعر 25 د.ك لأعمال MacBook المختارة لا يشمل تصليح المذربورد، وسعر تصليحها منفصل (45–100+ د.ك). يختلف السعر بحسب الموديل، ونوع القطعة، وتعقيد العطل. قطع الغيار والشاشات والبطاريات تُحسب بشكل منفصل حيثما ذُكر.</p>
        </div>
      </section>

      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" aria-labelledby="hawalli-ar-problems" className="border-t border-slate-800/70 px-4 py-10 sm:px-6 sm:py-14">
        <div className="container mx-auto max-w-6xl">
          <h2 id="hawalli-ar-problems" className="text-2xl font-black text-white sm:text-3xl">أعطال الكمبيوتر واللابتوب اللي نفحصها في حولي</h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-400">اختَر المشكلة للاطلاع على خطوات التشخيص والنصائح المناسبة قبل حجز الإصلاح.</p>
          <div data-hawalli-grid={localizedProblems.length} className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {localizedProblems.map((problem) => (
              <Link key={problem.id} data-hawalli-ar-problem={problem.id} to={problem.path} className="flex min-h-14 items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/40 px-4 py-3 text-sm font-semibold text-slate-200 hover:border-cyan-500/40 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                <Wrench className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />{problem.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" aria-labelledby="hawalli-ar-brands" className="border-t border-slate-800/70 bg-slate-900/20 px-4 py-10 sm:px-6 sm:py-14">
        <div className="container mx-auto max-w-6xl">
          <h2 id="hawalli-ar-brands" className="text-2xl font-black text-white sm:text-3xl">ماركات اللابتوب اللي نصلحها في حولي</h2>
          <div data-hawalli-brands="true" className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
            {localizedBrands.map((brand) => (
              <Link key={brand.id} data-hawalli-ar-brand={brand.id} to={brand.path} className="rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-4 text-center text-sm font-black text-white hover:border-cyan-500/40 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">{brand.title}</Link>
            ))}
            <Link data-hawalli-ar-brand="apple-macbook" to="/ar/macbook-repair-kuwait" className="rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-4 text-center text-sm font-black text-white hover:border-cyan-500/40 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">Apple MacBook</Link>
          </div>
        </div>
      </section>

      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="border-y border-slate-800/70 bg-slate-950/70 px-4 py-10 sm:px-6 sm:py-14">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-7 max-w-3xl">
            <p className="text-sm font-black text-cyan-300">حلول للأجهزة المتخصصة</p>
            <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">تشخيص دقيق للأجهزة الاحترافية وأجهزة الألعاب</h2>
            <p className="mt-3 text-sm leading-8 text-slate-400">نحدد نوع العطل أولًا، ثم نشرح لك الإجراء المناسب حسب موديل الجهاز ونتيجة الفحص داخل مختبر حولي.</p>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300"><Apple className="h-6 w-6" aria-hidden="true" /></div>
              <h3 className="mt-4 text-lg font-black text-white">MacBook واللابتوبات الاحترافية</h3>
              <p className="mt-2 text-sm leading-7 text-slate-400">فحص أعطال التشغيل والشحن والطاقة وآثار السوائل ومكونات اللوحة الأم. نحدد ما إذا كان الإصلاح على مستوى المكونات مناسبًا قبل اقتراح تبديل اللوحة.</p>
              <Link to="/ar/macbook-repair-kuwait" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-black text-cyan-300 hover:text-cyan-200">تفاصيل تصليح MacBook <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
            </article>
            <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300"><Gamepad2 className="h-6 w-6" aria-hidden="true" /></div>
              <h3 className="mt-4 text-lg font-black text-white">Gaming PC وGaming Laptop</h3>
              <p className="mt-2 text-sm leading-7 text-slate-400">نفحص الحرارة والتبريد والمراوح والطاقة واستقرار جهاز الألعاب، ونتحقق من أداء كرت الشاشة ضمن تشخيص الكمبيوتر الكامل. نحدد التصليح المناسب بعد فحص الجهاز ومكوناته.</p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                <Link to="/ar/gaming-pc-repair-kuwait" className="inline-flex min-h-11 items-center gap-2 text-sm font-black text-cyan-300 hover:text-cyan-200">تصليح Gaming PC <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
                <Link to="/ar/gaming-laptop-repair-kuwait" className="inline-flex min-h-11 items-center gap-2 text-sm font-black text-cyan-300 hover:text-cyan-200">تصليح Gaming Laptop <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
            </article>
            <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300"><Cpu className="h-6 w-6" aria-hidden="true" /></div>
              <h3 className="mt-4 text-lg font-black text-white">خصوصية الملفات والبيانات</h3>
              <p className="mt-2 text-sm leading-7 text-slate-400">يركز التشخيص المعتاد على الهاردوير ولا يتطلب تصفح ملفاتك. وإذا استدعت الحالة خطوة قد تؤثر على وحدة التخزين، نوضحها لك ونناقشها قبل التنفيذ.</p>
              <p className="mt-3 text-xs leading-6 text-slate-500">يمكنك إبلاغنا مسبقًا إذا كانت في الجهاز ملفات عمل أو بيانات مهمة حتى نراعي ذلك عند تحديد خطوات الفحص.</p>
            </article>
          </div>
          <div className="mt-6 rounded-xl border border-cyan-500/20 bg-cyan-950/20 p-4 sm:flex sm:items-center sm:justify-between">
            <p className="text-sm leading-7 text-slate-200">اذكر موديل الجهاز والعَرَض الذي تلاحظه، وسنساعدك في معرفة الخطوة التالية قبل ترتيب الزيارة أو الاستلام.</p>
            <a href={waLink} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', 'hawalli_ar_specialist_whatsapp', 'specialist')} className="mt-3 inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-cyan-500 px-4 py-2 text-sm font-black text-slate-950 hover:bg-cyan-400 sm:mr-5 sm:mt-0">
              تحدث مع فني المختبر <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>


      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" aria-labelledby="hawalli-ar-trust" className="border-t border-slate-800/70 px-4 py-10 sm:px-6 sm:py-14">
        <div className="container mx-auto max-w-6xl">
          <h2 id="hawalli-ar-trust" className="text-2xl font-black text-white sm:text-3xl">ليش تختار مختبر KCROC في حولي؟</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['تصليح على مستوى المكونات', 'نفحص دوائر الطاقة والشحن ونصلح المكوّن المتضرر إذا كانت حالته تسمح، بدل تبديل البورد بدون تشخيص.'],
              ['خصوصية الجهاز والملفات', 'فحص الهاردوير المعتاد ما يتطلب تصفح ملفاتك؛ نشرح أي خطوة قد تؤثر على وحدة التخزين ونطلب موافقتك.'],
              ['استلام وتوصيل مجاني', 'تقدر تزور مختبر حولي أو ترتب استلام الجهاز وإرجاعه من مناطق الكويت اللي نخدمها.'],
              ['ضمان تصليح 30 يومًا', 'الإصلاحات المكتملة مشمولة بضمان 30 يومًا وفق شروط الخدمة.'],
              ['ما تصلح؟ ما تدفع', 'تسري سياسة No Fix, No Fee وفق شروطها بعد تقييم العطل، ونوضح لك أي استثناء قبل بدء العمل.'],
              ['مختبر آمن من الكهرباء الساكنة', 'فحص البورد واللحام المجهري يتم على طاولات عمل مهيأة لتقليل مخاطر التفريغ الكهربائي الساكن ESD.'],
            ].map(([title, description]) => (
              <article key={title} data-hawalli-ar-trust="true" className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
                <CheckCircle2 className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                <h3 className="mt-3 font-black text-white">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-400">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="border-t border-slate-800/70 bg-slate-900/20 px-4 py-10 sm:px-6 sm:py-14">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-7"><p className="text-sm font-black text-cyan-300">تعرف على مكان الإصلاح</p><h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">صور من مختبر KCROC في حولي</h2><p className="mt-2 max-w-3xl text-sm leading-7 text-slate-400">صور فعلية للمختبر ومساحة العمل والأدوات. عنواننا واحد في حولي؛ أما الاستلام والتوصيل فيغطي المناطق التي نخدمها. للمزيد عن الفريق ونطاق الخدمة، شوف <Link data-authority-pilot="technician" to="/ar" className="font-bold underline underline-offset-4">خدمات فني الكمبيوتر في الكويت</Link>.</p></div>
          <div data-hawalli-gallery="true" className="grid grid-cols-1 gap-4">
            {GALLERY.map((image) => (
              <figure key={image.src} className="overflow-hidden rounded-xl border border-slate-800">
                <img src={image.src} alt={image.altAr} width={image.width} height={image.height} loading="lazy" decoding="async" className="w-full h-auto object-cover" />
                <figcaption className="px-4 py-3 text-sm leading-6">{image.caption}</figcaption>
              </figure>
            ))}
          </div>
          <Link to="/ar/gallery" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-cyan-300 hover:text-cyan-200">شاهد معرض الصور <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </section>


      {hawalliReviews.length > 0 && reviews && (
        <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" aria-labelledby="hawalli-ar-reviews" className="border-t border-slate-800/70 bg-slate-900/20 px-4 py-10 sm:px-6 sm:py-14">
          <div className="container mx-auto max-w-5xl">
            <div className="mb-7 text-center">
              <div className="inline-flex items-center gap-2">
                <Star className="h-5 w-5 fill-cyan-400 text-cyan-400" aria-hidden="true" />
                <span className="text-xl font-black text-white">{reviews.aggregateRating.ratingValue}</span>
                <span className="text-sm text-slate-400">تقييم Google</span>
              </div>
              <h2 id="hawalli-ar-reviews" className="mt-2 text-2xl font-black text-white sm:text-3xl">تجارب عملاء مختبر حولي</h2>
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center text-sm font-bold text-cyan-300 hover:text-cyan-200">شوف التقييمات على Google</a>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {hawalliReviews.map((review) => (
                <blockquote key={review.name + review.time} data-hawalli-ar-review="true" className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
                  <p dir="auto" className="flex-1 text-sm leading-7 text-slate-200">“{review.text}”</p>
                  <footer className="mt-4 text-sm text-slate-400">
                    <span className="font-bold text-white">{review.name}</span>
                    <span dir="auto" className="mt-1 block">{review.location} · {review.device} · {review.time}</span>
                    {review.sourceUrl && <a href={review.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-10 items-center font-semibold text-cyan-300 hover:text-cyan-200">اقرأ التقييم الأصلي على Google</a>}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="border-t border-slate-800/70 px-4 py-10 sm:px-6 sm:py-14">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-7"><p className="text-sm font-black text-cyan-300">خطوات واضحة</p><h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">شلون تتم عملية التصليح؟</h2></div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { title: '١. الاستلام أو الزيارة', text: 'تزور المختبر في حولي أو نرتب استلام الجهاز من منطقتك.' },
              { title: '٢. التشخيص والسعر', text: 'نفحص الجهاز ونوضح العطل والخيار المناسب والتكلفة قبل بدء أي إصلاح مدفوع.' },
              { title: '٣. الإصلاح والاختبار', text: 'بعد موافقتك ننفذ الإصلاح المناسب ونفحص الجهاز قبل التسليم أو التوصيل.' },
            ].map((step) => (
              <div key={step.title} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
                <CheckCircle2 className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                <h3 className="mt-3 font-black text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-400">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="border-y border-cyan-500/20 bg-slate-950 px-4 py-10 sm:px-6 sm:py-14">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-7 max-w-3xl">
            <p className="text-sm font-black text-cyan-300">وضوح التكلفة قبل الإصلاح</p>
            <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">تعرف على نطاق الفحص قبل اتخاذ القرار</h2>
            <p className="mt-3 text-sm leading-8 text-slate-300">لا نبدأ أي إصلاح مدفوع قبل توضيح سبب العطل والخيار المقترح والتكلفة لك. السعر النهائي يعتمد على موديل الجهاز والقطعة وحالة المكونات بعد الفحص.</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-800">
            <div data-hawalli-table-scroll="true" tabIndex={0} role="region" aria-label="جدول معلومات التصليح">
              <table data-kcroc-readable-table="true" className="w-full min-w-[680px] border-collapse text-right text-sm">
                <thead className="bg-slate-900 text-slate-200">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-black">فئة الخدمة</th>
                    <th scope="col" className="px-5 py-4 font-black">ما الذي نراجعه؟</th>
                    <th scope="col" className="px-5 py-4 font-black">متى تتحدد التكلفة؟</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 bg-slate-900/50 text-slate-300">
                  <tr>
                    <th scope="row" className="px-5 py-4 font-bold text-white">المذربورد واللحام المجهري</th>
                    <td className="px-5 py-4 leading-7">دوائر الطاقة والشحن والمكونات التي قد تسبب توقف الجهاز.</td>
                    <td className="px-5 py-4 leading-7">بعد تحديد سبب العطل وإمكانية إصلاح المكوّن.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-5 py-4 font-bold text-white">Gaming والتبريد</th>
                    <td className="px-5 py-4 leading-7">الحرارة والمراوح والتبريد والطاقة واستقرار التشغيل.</td>
                    <td className="px-5 py-4 leading-7">بعد فحص الجهاز وتحديد الإجراء المطلوب حسب الموديل.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-5 py-4 font-bold text-white">الشاشة والبطارية ومنفذ الشحن</th>
                    <td className="px-5 py-4 leading-7">حالة القطعة والتوصيلات ودائرة الشحن وتوافق البديل.</td>
                    <td className="px-5 py-4 leading-7">بعد مطابقة القطعة وتأكيد نطاق العمل.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-5 py-4 font-bold text-white">ترقية SSD وRAM</th>
                    <td className="px-5 py-4 leading-7">توافق اللوحة والجهاز وسعة التخزين والذاكرة المناسبة.</td>
                    <td className="px-5 py-4 leading-7">بعد تأكيد القطعة المتوافقة وخيار الترقية.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-5 flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-7 text-slate-300">بعد الفحص نوضح لك التكلفة قبل البدء. وتُطبق مدة ضمان 30 يومًا على الإصلاحات المكتملة وفق شروط الخدمة.</p>
            <Link to="/ar/pricing" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-black text-cyan-300 hover:text-cyan-200">راجع الأسعار <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" data-hawalli-inline-cta="true"><div className="container mx-auto max-w-6xl flex flex-col gap-4 md:flex-row md:items-center md:justify-between"><div><h2 className="text-xl font-black">مو متأكد شنو التصليح اللي يحتاجه جهازك؟</h2><p>أرسل الموديل والعطل لفني مختبر حولي قبل ترتيب الزيارة أو الاستلام.</p></div><a href={waLink} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click','hawalli_ar_whatsapp_inline','workshop_inline')} className="inline-flex min-h-11 items-center justify-center font-bold">راسل الفني على واتساب</a></div></section>
      <section id="hawalli-faq" data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="border-t border-slate-800/70 bg-slate-900/20 px-4 py-10 sm:px-6 sm:py-14">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-7"><p className="text-sm font-black text-cyan-300">إجابات محلية</p><h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">أسئلة شائعة عن تصليح الكمبيوتر في حولي</h2></div>
          <div data-kcroc-faq-list="true" className="space-y-3">
            {faqs.map((item) => (
              <details key={item.q} data-hawalli-ar-faq="true" data-kcroc-faq-item="true" className="group rounded-xl border border-slate-800 bg-slate-950/40 p-4 sm:p-5">
                <summary className="cursor-pointer list-none font-bold text-white marker:hidden">{item.q}</summary>
                <p className="mt-3 text-sm leading-7 text-slate-400">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="border-t border-slate-800/70 px-4 py-10 sm:px-6 sm:py-14">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-7"><p className="text-sm font-black text-cyan-300">تغطية الكويت</p><h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">المختبر في حولي ونخدم مناطق أخرى بالاستلام</h2><p className="mt-2 max-w-3xl text-sm leading-7 text-slate-400">هذه روابط لمناطق وخدمات ذات صلة. لا تعني وجود فروع فعلية خارج مختبر حولي.</p></div>
          {locationGroups.filter(group => group.items.length > 0).map(group => <div key={group.title} className="mt-5"><h3 className="mb-3 font-bold">{group.title}</h3><div className="flex flex-wrap gap-3">
            {group.items.map((item) => <Link key={item.path} data-hawalli-ar-area={item.slug} to={item.path} className="min-h-11 inline-flex items-center rounded-full border border-slate-800 bg-slate-900/50 px-4 py-2 text-sm font-bold text-slate-200 transition-colors hover:border-cyan-500/40 hover:text-cyan-300">{item.title}</Link>)}
          </div></div>)}
          <div className="mt-5 flex flex-wrap gap-3"><Link to="/ar/locations" className="rounded-full border border-cyan-500/40 bg-cyan-950/20 px-4 py-2 text-sm font-bold text-cyan-300 hover:bg-cyan-950/40">كل مناطق الخدمة</Link>
            <Link to="/ar/near-me" className="rounded-full border border-slate-800 bg-slate-900/50 px-4 py-2 text-sm font-bold text-slate-200 hover:text-cyan-300">تصليح كمبيوتر بالقرب مني</Link>
          </div>
        </div>
      </section>



      <section data-kcroc-editorial-panel="hawalli-conversion" data-kcroc-surface="light" className="border-t border-slate-800/70 bg-slate-900/20 px-4 py-10 sm:px-6 sm:py-14">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-7 lg:grid-cols-2">
            <div><p className="text-sm font-black text-cyan-300">تفضل الزيارة أو الاستلام؟</p><h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">ابدأ بطلب تصليح جهازك</h2><p className="mt-3 text-sm leading-7 text-slate-400">أرسل نوع الجهاز وموديله والمشكلة ومنطقتك. نساعدك في تحديد الخطوة التالية قبل ترتيب الاستلام أو الزيارة.</p></div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button size="lg" className="bg-cyan-500 font-black text-slate-950 hover:bg-cyan-400" asChild><Link to="/ar/book" onClick={() => track('book_pickup_click', 'hawalli_ar_book_bottom', 'bottom')}><Truck className="ml-2 h-5 w-5" aria-hidden="true" />احجز استلام مجاني</Link></Button>
              <Button size="lg" variant="outline" className="border-slate-700 text-white hover:bg-slate-800" asChild><a href={waLink} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', 'hawalli_ar_whatsapp_bottom', 'bottom')}><MessageCircle className="ml-2 h-5 w-5" aria-hidden="true" /> واتساب</a></Button>
            </div>
          </div>
          <a data-hawalli-directions="true" href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" onClick={() => track('cta_click','hawalli_ar_directions','bottom')} className="mt-4 inline-flex min-h-11 items-center font-bold">زيارة المختبر · الاتجاهات</a>
        </div>
      </section>

      <section data-hawalli-related-specialists="true" data-kcroc-editorial-panel="hawalli-content" data-kcroc-surface="light" className="px-4 sm:px-6 pb-8">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-xl font-black text-white">خدمات تصليح متخصصة مرتبطة بمختبر حولي</h2>
          <nav aria-label="خدمات التصليح المتخصصة" className="mt-3 flex flex-wrap gap-3">
            <Link to="/ar/motherboard-repair-kuwait" className="inline-flex min-h-11 items-center rounded-xl border border-slate-700 px-4 py-2 text-sm font-semibold text-cyan-300">تصليح المذربورد للابتوب</Link>
            <Link to="/ar/laptop-charging-port-repair-kuwait" className="inline-flex min-h-11 items-center rounded-xl border border-slate-700 px-4 py-2 text-sm font-semibold text-cyan-300">تصليح مدخل شحن اللابتوب</Link>
          </nav>
        </div>
      </section>

      <div data-hawalli-language-links="true" className="border-t border-slate-800/70 px-4 py-7 sm:px-6">
        <div className="container mx-auto flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <Link to="/location/hawalli" className="inline-flex min-h-11 items-center gap-2 font-bold text-cyan-300 hover:text-cyan-200">English: Hawalli workshop page <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          <Link to="/ar/pricing" className="inline-flex min-h-11 items-center gap-2 text-slate-300 hover:text-white">الأسعار والخدمات <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </div>
    </div>
  );
}

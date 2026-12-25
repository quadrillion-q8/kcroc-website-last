import { specialistRepairs } from '../data/specialistRepairs';
// File: src/utils/whatsappIntent.ts
import { KCROC_GRAPH } from '../data/graph';
import { isArabicPath } from './locale';

const business = KCROC_GRAPH.business!;

// Shared by the main repair action and mobile contact link.
export const macSpillRequest = {
  en: 'Hi KCROC, I spilled liquid on my MacBook. Can you arrange free pickup for inspection? I can share the model, liquid, time of spill and whether it was on afterward.',
  ar: 'السلام عليكم، انكب سائل على الماك بوك. ممكن ترتبون استلام مجاني للفحص؟ بعطيكم الموديل وشنو انكب ومتى صار وإذا اشتغل عقبها.',
};

const repairRequests: Partial<Record<string, string>> = {
  '/macbook-liquid-damage-repair-kuwait': macSpillRequest.en,
  '/ar/macbook-liquid-damage-repair-kuwait': macSpillRequest.ar,
  "/laptop-repair-kuwait": "Hi KCROC, my laptop model is ____. Problem: ____. When it started: ____. Charging light: ____. Power light and fan activity, if noticed: ____. Pickup area: ____. Please confirm the quote before repair.",
  "/motherboard-repair-kuwait": "Hi KCROC, can you check my motherboard? Device and model: ____. Problem and power lights: ____. Any spill or impact: ____. Pickup area: ____. Please quote for repair of the original board if possible.",
  "/desktop-pc-repair-kuwait": "Hi KCROC, I need a desktop tower checked. Model or build: ____. Problem: ____. Fans, lights or screen message at startup: ____. Pickup area: ____. Please confirm the quote before repair.",
  "/gaming-pc-repair-kuwait": "Hi KCROC, I need my complete gaming PC checked. CPU and graphics card if known: ____. Problem: ____. At startup or during which game: ____. Pickup area: ____. Please confirm the quote before repair.",
  "/location/kuwait-city": "Hi KCROC, can you arrange free pickup in Kuwait City? District and building: ____. Home, office or reception: ____. Model and fault: ____. Preferred time: ____.",
  "/location/surra": "Hi KCROC, can you collect my device from Surra, Jabriya, Qadsiya or Shaab? Area and block: ____. Device model: ____. Problem: ____. Please confirm a free pickup time.",
  "/location/jabriya": "Hi KCROC, please arrange free pickup in Jabriya. Block and entrance: ____. Model: ____. Fault: ____. Preferred time: ____.",
  "/location/bayan": "Hi KCROC, please arrange free pickup in Bayan. Block and gate: ____. Device model: ____. Fault and handling needs: ____. Preferred time: ____.",
  "/location/rumaithiya": "Hi KCROC, can you arrange free pickup in Rumaithiya? Block: ____. Device model: ____. Problem and when it happens: ____. Preferred time: ____.",
  "/location/salmiya": "Hi KCROC, can you arrange free pickup in Salmiya, Bidaa or Salwa? Area and block: ____. Device model: ____. Problem: ____. Preferred handover point: ____.",
  "/ar/computer-repair-surra": "هلا، أبي استلام مجاني من السرة أو الجابرية أو القادسية أو الشعب. المنطقة والقطعة: ____. موديل الجهاز: ____. العطل: ____. متى تقدرون تستلمونه؟",
  "/ar/computer-repair-jabriya": "هلا، أبي استلام مجاني من الجابرية. القطعة والمدخل: ____. الموديل: ____. العطل: ____. الوقت المناسب: ____.",
  "/ar/computer-repair-bayan": "هلا، أبي استلام مجاني من بيان. القطعة والباب: ____. الموديل: ____. العطل وملاحظات النقل: ____. الوقت المناسب: ____.",
  "/ar/computer-repair-rumaithiya": "هلا، أبي استلام مجاني من الرميثية. القطعة: ____. موديل الجهاز: ____. العطل ومتى يصير: ____. الوقت المناسب: ____.",
  "/ar/computer-repair-salmiya": "هلا، أبي استلام مجاني من السالمية أو البدع أو سلوى. المنطقة والقطعة: ____. موديل الجهاز: ____. العطل: ____. مكان التسليم المناسب: ____.",
  "/ar/computer-repair-kuwait": "هلا، أبي فني كمبيوتر يفحص جهازي. النوع والموديل: ____. المشكلة: ____. المنطقة: ____. أبي استلام مجاني / أمرّكم بحولي. شنو أجهّز مع الجهاز؟ ياريت تأكدون لي السعر قبل التصليح.",
  "/ar/laptop-repair-kuwait": "السلام عليكم KCROC، أحتاج فحص لابتوب. الماركة والموديل الكامل: ____. العطل: ما يشتغل / ما يشحن / شاشة / حرارة / مفصلة / غيره: ____. متى بدأ العطل؟ ____. لمبة التشغيل وصوت المروحة: ____. المنطقة: ____. أرجو تأكيد الفحص والسعر قبل التصليح.",
  "/ar/motherboard-repair-kuwait": "السلام عليكم KCROC، أحتاج فحص مذربورد. نوع الجهاز والماركة والموديل: ____. العطل: ____. حالة لمبة الشحن والتشغيل: ____. هل تعرض لسائل أو صدمة؟ ____. المنطقة: ____. أرجو تحديد العطل وإمكانية إصلاح اللوحة والسعر بعد الفحص.",
  "/ar/gaming-pc-repair-kuwait": "السلام عليكم KCROC، أحتاج فحص Gaming PC كامل. مواصفات المعالج والمذربورد وكرت الشاشة إن عرفت: ____. الأعراض: ____. هل المشكلة تظهر وقت اللعب أو من بداية التشغيل؟ ____. المنطقة: ____. أرجو تأكيد استلام الجهاز الكامل والفحص والسعر قبل التصليح.",
  "/ar/desktop-pc-repair-kuwait": "السلام عليكم KCROC، أحتاج فحص وتصليح كمبيوتر مكتبي كامل (Tower) في الكويت. الماركة والموديل أو مواصفات التجميعة: ____. المشكلة: لا يعمل / يعمل من دون صورة / إغلاق أو إعادة تشغيل / حرارة / شاشة زرقاء / مشكلة تخزين أو RAM / أخرى: ____. هل كرت الشاشة مركب داخل الكمبيوتر الكامل؟ نعم / لا. منطقتي: ____. فضلاً نسقوا استلام الكمبيوتر الكامل، وأكدوا التشخيص والسعر والمدة قبل أي إصلاح مدفوع."
};

export const macbookScreenRequest = {
  en: 'Hi KCROC, can you quote my MacBook screen repair including parts and labour? I can send a photo.',
  ar: 'السلام عليكم، جم سعر تصليح شاشة الماك بوك مع التركيب؟ إذا لم أعرف رقم الموديل أرجو مساعدتي في تحديده.',
};

export function specialistRequest(service: typeof specialistRepairs[number], ar: boolean, symptom?: string) {
  const situation = symptom ? symptom + '. ' : '';
  return ar
    ? 'السلام عليكم، أبي عرض سعر لخدمة ' + service.arabicTitle + '. ' + situation + service.ar.intake + ' المنطقة: __. جم التكلفة والمدة المتوقعة؟'
    : 'Hello KCROC, please quote for ' + service.title + '. ' + situation + service.intake + ' Pickup area: __. What is the estimated cost and turnaround?';
}

for (const service of specialistRepairs) {
  repairRequests['/' + service.slug] = specialistRequest(service, false);
  repairRequests['/ar/' + service.slug] = specialistRequest(service, true);
}

export const repairRequestFor = (path: string) => repairRequests[path];

type IntentContext = "blog" | "faq" | "location" | "service" | "general";

/**
 * 🩹 Single authoritative WhatsApp link builder. Every wa.me link on the site
 * should route through this (directly or via getIntentWhatsAppLink below)
 * instead of hand-rolling `https://wa.me/${phone}?text=...` inline — those
 * ad-hoc versions had drifted into real bugs (hardcoded phone numbers that
 * wouldn't update if business.telephone ever changes, and one file
 * with a fragile regex trying to re-derive the country code).
 *
 * Normalizes the phone number the same way everywhere (defaults to
 * business.telephone — the graph's single source of truth, see graph.ts
 * 'biz-kcroc' — strips any non-digits from a custom phone, and de-dupes a
 * leading "965" so it's never doubled).
 */
export const buildWhatsAppLink = (message?: string, phone?: string): string => {
  const digits = (phone ?? business.telephone).replace(/\D/g, '');
  const withCountryCode = digits.startsWith('965') ? digits : `965${digits}`;
  return message
    ? `https://wa.me/${withCountryCode}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${withCountryCode}`;
};

/**
 * Dynamically generates WhatsApp links based on user context
 * for hyper-targeted sales conversions.
 */
// Navigate in the current tab: avoids popup blocking and duplicate tabs caused
// by window.open with noopener (which can return null even on success).
export const handoffWhatsApp = (message: string): void => {
  window.location.assign(buildWhatsAppLink(message));
};

export const getIntentWhatsAppLink = (context: IntentContext, entityName?: string): string => {
  let message = "";

  switch (context) {
    case "service":
      message = `Hi KCROC, I need help with ${entityName || 'my computer'}. Can I get a free quote?`;
      break;
    case "location":
      message = `Hi KCROC, I'm located in ${entityName || 'Kuwait'} and need to arrange a free pickup for my device.`;
      break;
    case "blog":
      message = `Hi KCROC, I was reading your guide on "${entityName}" and I'd like some professional help with this issue.`;
      break;
    case "faq":
      message = `Hi KCROC, I checked your FAQ regarding "${entityName}" but have a specific question about my repair.`;
      break;
    default:
      message = "Hi KCROC, I have a device that needs professional repair. Can you help?";
  }

  return buildWhatsAppLink(message);
};

/**
 * Context-aware WhatsApp entry point for the global mobile CTA.
 * It reads the current route so visitors on a service or location page start
 * a conversation with useful context instead of a generic message.
 */
export const getPageWhatsAppLink = (pathname: string): string => {
  const path = `/${pathname.replace(/^\/+|\/+$/g, '')}`;

  const request = repairRequestFor(path);
  if (request) return buildWhatsAppLink(request);

  if (path === '/' || path === '/ar') {
    return buildWhatsAppLink(path === '/ar'
      ? 'هلا KCROC، أبي فحص مجاني لجهازي. الموديل إذا أعرفه: ____. المشكلة: ____. منطقتي: ____. متى تقدرون ترتبون الاستلام؟'
      : 'Hi KCROC, can I arrange a free diagnosis and pickup? Model if known: ____. Problem: ____. Area: ____.');
  }

  if (path === '/location/hawalli' || path === '/ar/computer-repair-hawalli') {
    return buildWhatsAppLink(path === '/location/hawalli'
      ? 'Hi KCROC, I need a repair at your Hawalli lab. Model if known: ____. Problem: ____. Area: ____. I prefer a visit to Shop 19 / free pickup. What should I bring or include?'
      : 'هلا KCROC، أبي أفحص جهازي بمختبركم بحولي. الموديل إذا أعرفه: ____. المشكلة: ____. أبي أمرّكم بمحل 19 أو أرتّب استلام مجاني من منطقة: ____. شنو أجهّز مع الجهاز؟');
  }

  if (path === '/hp-laptop-repair-kuwait') {
    return buildWhatsAppLink('Hi KCROC, I need HP laptop diagnosis in Kuwait. Exact HP model / product number: ____. Symptoms or warning shown: ____. Long and short Caps Lock flashes if any: ____. Charger type if relevant: ____. Kuwait area: ____. Please advise on the diagnosis and confirm the total quote before paid work.');
  }

  const brand = KCROC_GRAPH.brands.find(({ slug }) => path === `/${slug}` || path === `/ar/brands/${slug}`);
  if (brand) {
    const details: Partial<Record<string, [string, string]>> = {
      'brand-hp': ['Product number and any warning shown', 'رقم المنتج وأي تنبيه ظهر وعدد ومضات Caps Lock إذا موجودة'],
      'brand-lenovo': ['Machine type or model code (no serial number)', 'نوع الجهاز أو رقم الموديل بدون الرقم التسلسلي'],
      'brand-dell': ['Adapter wattage and any diagnostic code shown', 'قدرة الشاحن بالواط وأي رمز فحص ظهر'],
      'brand-asus': ['When the fault appears (startup, idle or gaming)', 'متى يصير العطل (عند التشغيل أو الاستخدام العادي أو اللعب)'],
    };
    const detail = details[brand.id];
    if (detail) {
      return buildWhatsAppLink(isArabicPath(path)
        ? `هلا، أبي أفحص لابتوب ${brand.brandName}. الموديل: ____. العطل: ____. ${detail[1]}: ____. منطقتي: ____. أبي أعرف السعر قبل التصليح.`
        : `Hi KCROC, I need help with my ${brand.brandName} laptop. Model: ____. Symptoms: ____. ${detail[0]}: ____. Pickup area: ____. Please confirm the quote before repair.`);
    }
    return buildWhatsAppLink(isArabicPath(path)
      ? `هلا KCROC، أبي أفحص لابتوب ${brand.brandName}. الموديل إذا أعرفه: ____. العطل: ____. منطقتي: ____. عطوني السعر بعد الفحص وقبل التصليح.`
      : `Hi KCROC, I need help with my ${brand.brandName} laptop. Model if known: ____. Symptoms: ____. Area: ____. Please confirm the quote after diagnosis and before repair.`);
  }

  if (path === '/computer-repair-kuwait') {
    return buildWhatsAppLink('Hi KCROC, I need computer repair in Kuwait. I would like to arrange diagnosis and free pickup.');
  }

  if (isArabicPath(path)) {
    const slug = path.replace(/^\/ar\//, '');
    const arabicNames: Record<string, string> = {
      'macbook-battery-replacement-kuwait': 'تبديل بطارية ماك بوك',
      'laptop-liquid-damage-repair-kuwait': 'فحص أضرار السوائل باللابتوب',
      'laptop-charging-port-repair-kuwait': 'فحص مدخل الشحن',
      'laptop-keyboard-replacement-kuwait': 'تبديل كيبورد اللابتوب',
      'desktop-pc-repair-kuwait': 'تصليح الكمبيوتر المكتبي',
      'gaming-laptop-cleaning-kuwait': 'تنظيف لابتوب الألعاب وفحص التبريد',
      'laptop-repair-kuwait': 'تصليح لابتوب في الكويت',
      'computer-repair-kuwait': 'تصليح كمبيوتر في الكويت',
      'pricing': 'أسعار تصليح الكمبيوتر واللابتوب في الكويت',
      'motherboard-repair-kuwait': 'تصليح المذربورد واللوحة الأم في الكويت',
      'gaming-pc-repair-kuwait': 'تصليح Gaming PC في الكويت',
      'laptop-screen-repair-kuwait': 'تبديل شاشة اللابتوب في الكويت',
      'macbook-repair-kuwait': 'تصليح MacBook في الكويت',
      'macbook-screen-replacement-kuwait': 'تبديل شاشة MacBook في الكويت',
      'laptop-battery-replacement-kuwait': 'تبديل بطارية اللابتوب في الكويت',
      'ssd-ram-upgrade-kuwait': 'ترقية SSD وRAM في الكويت',
      'gaming-laptop-repair-kuwait': 'تصليح Gaming Laptop في الكويت',
    };
    if (slug === 'macbook-repair-kuwait') {
      return buildWhatsAppLink('السلام عليكم KCROC، أحتاج فحص وتصليح MacBook في الكويت. النوع: MacBook Air / Pro. الشريحة إن عُرفت: M1 / M2 / M3 / M4 / M5 / Intel: ____. رقم الموديل A-number: ____. الأعراض: ____. هل حصل سقوط أو انسكاب سائل؟ ____. هل توجد بيانات مهمة أحتاج الحفاظ على إمكانية الوصول إليها؟ ____. منطقتي بالكويت: ____. فضلاً وضحوا خيار التشخيص والسعر والمدة قبل أي عمل مدفوع.');
    }
    if (slug === 'macbook-screen-replacement-kuwait') {
      return buildWhatsAppLink(macbookScreenRequest.ar);
    }
    if (slug === 'laptop-screen-repair-kuwait') {
      return buildWhatsAppLink('السلام عليكم KCROC، أحتاج تصليح أو تبديل شاشة اللابتوب. الماركة والموديل: ____. المشكلة: ____. منطقتي بالكويت: ____. فضلاً أكدوا توفر الشاشة والسعر النهائي شامل أجرة العمل والقطعة والمدة المتوقعة قبل الإصلاح.');
    }
    const name = arabicNames[slug] ?? 'تصليح كمبيوتر ولابتوب في الكويت';
    return buildWhatsAppLink(`السلام عليكم KCROC، أحتاج ${name}. أريد أعرف طريقة الاستلام والتشخيص.`);
  }

  if (path === '/macbook-repair-kuwait') {
    return buildWhatsAppLink('Hi KCROC, I need MacBook repair in Kuwait. Model and year: ____. A-number if known: ____. Chip: Apple silicon M1/M2/M3/M4/M5 or Intel: ____. Symptoms: ____. Liquid/drop/impact history: ____. Is existing data especially important? ____. Kuwait pickup area: ____. Please confirm the diagnostic path, total quote and expected timing before paid work.');
  }

  if (path === '/macbook-screen-replacement-kuwait') {
    return buildWhatsAppLink(macbookScreenRequest.en);
  }

  const service = KCROC_GRAPH.services.find((item) => `/${item.slug}` === path);
  if (service) return getIntentWhatsAppLink('service', service.title);

  const location = KCROC_GRAPH.locations.find((item) => `/location/${item.slug}` === path);
  if (location) return getIntentWhatsAppLink('location', location.title);

  const entity = KCROC_GRAPH.routableEntities.find((item) => {
    const canonicalPath = item.seo?.canonicalUrl?.replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, '') || '';
    return canonicalPath === path;
  });

  if (entity && (path.startsWith('/blog/') || path.startsWith('/guides/'))) {
    return getIntentWhatsAppLink('blog', entity.title);
  }

  return buildWhatsAppLink('Hi KCROC, I need help with a computer or laptop repair. Can you advise me on the next step?');
};

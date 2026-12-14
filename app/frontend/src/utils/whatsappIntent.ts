// File: src/utils/whatsappIntent.ts
import { KCROC_GRAPH } from '../data/graph';
import { isArabicPath } from './locale';

const business = KCROC_GRAPH.business!;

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

  if (path === '/' || path === '/ar') {
    return buildWhatsAppLink(path === '/ar'
      ? 'هلا KCROC، أبي فحص مجاني لجهازي. الموديل إذا أعرفه: ____. المشكلة: ____. منطقتي: ____. متى تقدرون ترتبون الاستلام؟'
      : 'Hi KCROC, can I arrange a free diagnosis and pickup? Model if known: ____. Problem: ____. Area: ____.');
  }

  if (path === '/location/hawalli' || path === '/ar/computer-repair-hawalli') {
    return buildWhatsAppLink(path === '/location/hawalli'
      ? 'Hi KCROC, I need a repair at your Hawalli lab. Model if known: ____. Problem: ____. Area: ____. Can I visit Shop 19 or arrange free pickup?'
      : 'هلا KCROC، أبي أفحص جهازي بمختبركم بحولي. الموديل إذا أعرفه: ____. المشكلة: ____. أقدر أمرّكم بمحل 19 أو أبي استلام مجاني من منطقة: ____.');
  }

  if (path === '/hp-laptop-repair-kuwait') {
    return buildWhatsAppLink('Hi KCROC, I need HP laptop diagnosis in Kuwait. Exact HP model / product number: ____. Symptoms or warning shown: ____. Charger type if relevant: ____. Kuwait area: ____. Please advise on the diagnosis and confirm the total quote before paid work.');
  }

  const brand = KCROC_GRAPH.brands.find(({ slug }) => path === `/${slug}` || path === `/ar/brands/${slug}`);
  if (brand) {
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
      return buildWhatsAppLink('السلام عليكم KCROC، أحتاج تبديل شاشة MacBook في الكويت. موديل الجهاز والجيل: ____. أعراض الشاشة: ____. منطقتي بالكويت: ____. فضلاً أكدوا توفر الشاشة المناسبة والسعر النهائي شامل أجرة العمل والشاشة والمدة المتوقعة قبل الإصلاح.');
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
    return buildWhatsAppLink('Hi KCROC, I need MacBook screen replacement in Kuwait. Exact MacBook model and generation: ____. Screen symptoms: ____. Area in Kuwait: ____. Please confirm compatible display availability, the total price including labour and display assembly, and the expected turnaround before repair.');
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

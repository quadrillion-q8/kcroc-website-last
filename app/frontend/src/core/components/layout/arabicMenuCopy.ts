// Shared Arabic navigation microcopy. Published destinations remain unchanged.
const AR_MENU_COPY: Record<string, { eyebrow: string; subtitle: string; allLabel: string; featureLabel: string }> = {
  services_mega: { eyebrow: 'كل الخدمات', subtitle: 'تصفح خدمات التصليح حسب نوع الجهاز والعطل.', allLabel: 'عرض كل الخدمات', featureLabel: 'خدمات التصليح الشائعة' },
  repairs_mega: { eyebrow: 'مساعدة في التصليح', subtitle: 'ابدأ من العطل اللي عندك وشوف خيارات التصليح والأسعار والاستلام.', allLabel: 'شوف خدمات التصليح', featureLabel: 'الأعطال الشائعة' },
  brands_mega: { eyebrow: 'الماركات', subtitle: 'شوف ماركات اللابتوب والكمبيوتر اللي نفحصها ونصلحها.', allLabel: 'عرض كل الماركات', featureLabel: 'الماركات الأكثر بحثاً' },
  problems_mega: { eyebrow: 'الأعطال الشائعة', subtitle: 'ابدأ من الأعراض وتعرف على الأسباب المحتملة وخطوات الفحص الآمنة.', allLabel: 'عرض كل الأعطال', featureLabel: 'الأعطال الشائعة' },
  pricing_mega: { eyebrow: 'أسعار التصليح', subtitle: 'شوف الأسعار الإرشادية. نأكد السعر النهائي بعد الفحص وقبل الشغل المدفوع.', allLabel: 'عرض قائمة الأسعار', featureLabel: 'الخدمات الشائعة' },
  blog_mega: { eyebrow: 'المقالات التقنية', subtitle: 'مقالات عن الكمبيوتر واللابتوب وويندوز.', allLabel: 'عرض المقالات', featureLabel: 'مقالات مختارة' },
  news_mega: { eyebrow: 'الأخبار التقنية', subtitle: 'أخبار الكمبيوتر والهاردوير وويندوز والتقنيات الجديدة.', allLabel: 'عرض الأخبار', featureLabel: 'أحدث الأخبار' },
  guides_mega: { eyebrow: 'أدلة الفحص', subtitle: 'خطوات عملية وآمنة لفحص الأعطال قبل التصليح.', allLabel: 'عرض كل الأدلة', featureLabel: 'أدلة مختارة' },
  locations_mega: { eyebrow: 'مناطق الخدمة في الكويت', subtitle: 'تعرف على مختبر حولي ومناطق الاستلام والتوصيل في الكويت.', allLabel: 'عرض كل المناطق', featureLabel: 'مناطق الخدمة الشائعة' },
  about_mega: { eyebrow: 'KCROC', subtitle: 'تعرف على المختبر وخدماتنا في الكويت.', allLabel: 'عن KCROC', featureLabel: 'عن المختبر' },
  gallery_mega: { eyebrow: 'صور التصليح', subtitle: 'شوف صور المختبر وشغل التصليح.', allLabel: 'عرض معرض الصور', featureLabel: 'صور التصليح' },
};
const fallback = { eyebrow: 'KCROC', subtitle: 'فحص وتصليح الكمبيوتر واللابتوب.', allLabel: 'عرض المزيد', featureLabel: 'مختارات' };

export function localizeMenuCopy<T extends { eyebrow: string; subtitle: string; allLabel: string; allHref: string }>(id: string, copy: T, arabic: boolean): T {
  return arabic ? { ...copy, ...(AR_MENU_COPY[id] ?? fallback) } : copy;
}

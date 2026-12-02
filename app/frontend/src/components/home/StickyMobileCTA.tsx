// File: app/frontend/src/components/home/StickyMobileCTA.tsx
import React from 'react';
import { isArabicPath } from '../../utils/locale';
import { useLocation } from 'react-router-dom';
import { NAV_GRAPH } from '../../data/navGraph.generated';
import { buildWhatsAppLink, getPageWhatsAppLink } from '../../utils/whatsappIntent';
import { useAnalytics } from '../../core/analytics/AnalyticsProvider';

export const StickyMobileCTA = () => {
  const phone = NAV_GRAPH.business.telephone;
  const { pathname } = useLocation();
  const { trackConversion } = useAnalytics();
  const isArabicHingePage = pathname === '/ar/laptop-hinge-repair-kuwait';
  const whatsappLink = isArabicHingePage
    ? buildWhatsAppLink('السلام عليكم KCROC، أحتاج فحص مفصلات وهيكل اللابتوب. الماركة والموديل الدقيق: ____. الأعراض: مفصلة قاسية / صوت طقطقة / الغطاء لا يغلق / إطار الشاشة منفصل / قواعد التثبيت مكسورة. هل الشاشة أو كابل العرض متضرر؟ ____. منطقتي: ____. سأرفق صورة واضحة للمفصلة وإطار الشاشة أو الغطاء من الخارج. فضلاً راجعوا الصور وحددوا هل يلزم ترميم أو تبديل، مع توضيح السعر والمدة بعد الفحص.')
    : getPageWhatsAppLink(pathname);

  // Keep the visible promise identical to the action behind it. The sticky
  // bar always opens WhatsApp, so location pages explicitly say "via WhatsApp"
  // rather than implying a direct booking-form submission.
  const isArabicRoute = isArabicPath(pathname);
  const ctaLabel = isArabicRoute
    ? pathname.includes('macbook') && pathname.includes('screen') ? 'سعر تبديل شاشة ماك بوك' :
      pathname.includes('hinge') ? 'أرسل صورة المفصلة' :
      pathname.includes('battery') ? 'مساعدة في البطارية' :
      pathname.includes('screen') ? 'سعر تبديل الشاشة' :
      pathname.includes('gaming') ? 'مساعدة في كمبيوتر الألعاب' :
      pathname.includes('motherboard') ? 'تصليح المذربورد' :
      pathname.startsWith('/guides/') || pathname.startsWith('/blog/') ? 'اسأل فنيًا' :
      'راسل فنيًا عبر واتساب'
    : pathname === '/pricing' ? 'Request a Quote' :
      pathname.includes('battery') ? 'Battery Help' :
      pathname.includes('screen') ? 'Get Screen Quote' :
      pathname.includes('gaming') ? 'Gaming Help' :
      pathname.includes('motherboard') ? 'Board Repair' :
      pathname.includes('macbook') ? 'MacBook Help' :
      pathname.startsWith('/location/') ? 'Book via WhatsApp' :
      pathname.startsWith('/guides/') || pathname.startsWith('/blog/') ? 'Ask a Technician' :
      'WhatsApp a Technician';

  return (
    <div
      className="kcroc-mobile-sticky-cta fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-white/15 bg-slate-900 px-3 pt-2 md:hidden"
      style={{ paddingBottom: 'max(0.75rem, calc(0.75rem + env(safe-area-inset-bottom)))' }}
    >
      <a
        href={`tel:+${phone}`}
        onClick={() => trackConversion('phone_call_click', { cta_name: 'sticky_mobile_call', button_position: 'bottom_bar' })}
        className="flex min-h-[48px] min-w-0 flex-1 touch-manipulation items-center justify-center rounded-lg border border-slate-500 px-1 text-center font-semibold leading-tight text-slate-200 transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
        aria-label={isArabicRoute ? "اتصل بـ KCROC" : "Call KCROC"}
      >
        {isArabicRoute ? "اتصال" : "Call"}
      </a>
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isArabicRoute ? `${ctaLabel} عبر واتساب` : `${ctaLabel} via WhatsApp`}
        onClick={() => trackConversion('whatsapp_click', { cta_name: 'sticky_mobile_wa', button_position: 'bottom_bar' })}
        className="flex min-h-12 min-w-0 flex-[2] touch-manipulation items-center justify-center rounded-lg bg-brand-primary px-1 text-center text-sm font-semibold leading-tight text-brand-dark transition-colors hover:bg-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent sm:text-base"
      >
        {ctaLabel}
      </a>
    </div>
  );
};

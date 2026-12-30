import React from 'react';
import { Clock3, MapPin, MessageCircle, Phone } from 'lucide-react';
import { NAV_GRAPH as KCROC_GRAPH } from '../../data/navGraph.generated';
import { useAnalytics } from '../../core/analytics/AnalyticsProvider';

type Props = {
  locale: 'en' | 'ar';
  placement: 'mid-page' | 'post-faq';
  whatsappHref: string;
};

export default function LaptopRepairConversionStrip({ locale, placement, whatsappHref }: Props) {
  const ar = locale === 'ar';
  const { trackConversion } = useAnalytics();
  const phone = KCROC_GRAPH.business.telephone.replace(/\D/g, '');
  const displayPhone = '+965 ' + phone.slice(-8);
  const heading = ar
    ? placement === 'mid-page' ? 'تبي نرتب استلام اللابتوب؟' : 'باقي عندك سؤال عن تصليح اللابتوب؟'
    : placement === 'mid-page' ? 'Ready to arrange a free laptop pickup?' : 'Still have a question about your laptop repair?';
  const description = ar
    ? 'دز موديل اللابتوب والعطل ومنطقتك بالكويت. نأكد لك الخطوة التالية والسعر قبل أي تصليح مدفوع.'
    : 'Send your exact laptop model, the main symptom and your Kuwait area. We will confirm the next step and quote before any paid repair.';
  const address = ar
    ? 'مختبر حولي: شارع ابن خلدون، مجمع الملا، السرداب، محل 19.'
    : 'Hawalli workshop: Ibn Khaldoun Street, Al Mullah Complex, Basement Shop 19.';
  const track = (kind: 'whatsapp' | 'call') => trackConversion(kind === 'whatsapp' ? 'whatsapp_click' : 'phone_call_click', {
    cta_name: 'laptop_repair_' + placement.replace('-', '_') + (ar ? '_ar' : ''),
    button_position: placement.replace('-', '_'),
    entity_id: 'srv-laptop',
    entity_type: 'Service',
    entity_slug: ar ? 'ar/laptop-repair-kuwait' : 'laptop-repair-kuwait',
  });

  return (
    <aside
      data-laptop-conversion-strip={placement}
      data-service-editorial-panel
      lang={ar ? 'ar-KW' : 'en'}
      dir={ar ? 'rtl' : 'ltr'}
      aria-labelledby={'laptop-repair-conversion-' + placement}
      className="my-7 grid gap-5 rounded-2xl border border-[#e3dace] bg-[#f4efe7] p-5 text-[#172022] shadow-[0_8px_28px_rgba(18,24,27,0.07)] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-6"
    >
      <div className="min-w-0">
        <p className="text-xs font-black uppercase tracking-[0.12em] text-[#8f4f2c]">
          {ar ? 'استلام مجاني في الكويت' : 'Free pick-up and return across Kuwait'}
        </p>
        <h2 id={'laptop-repair-conversion-' + placement} className="mt-2 text-xl font-black leading-tight text-[#172022] sm:text-2xl">
          {heading}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-[#455355]">{description}</p>
        <p className="mt-3 flex items-start gap-2 text-sm leading-6 text-[#344245]">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8f4f2c]" aria-hidden="true" />
          <span>{address}</span>
        </p>
        <p className="mt-1 flex items-center gap-2 text-sm leading-6 text-[#344245]">
          <Clock3 className="h-4 w-4 shrink-0 text-[#8f4f2c]" aria-hidden="true" />
          <span>{ar ? 'يومياً من 10 الصبح إلى 10 بالليل.' : 'Open daily, 10:00 AM–10:00 PM.'}</span>
        </p>
      </div>
      <div className="flex flex-col gap-2 sm:min-w-[14rem]">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('whatsapp')}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-center text-sm font-black text-[#102319] shadow-sm transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#147a3a]"
        >
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{ar ? 'راسلنا على واتساب' : 'Message us on WhatsApp'}</span>
        </a>
        <a
          href={'tel:+' + phone}
          onClick={() => track('call')}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#b9b0a5] bg-white px-4 py-2.5 text-sm font-bold text-[#263437] transition hover:bg-[#faf7f2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f4f2c]"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <bdi dir="ltr">{displayPhone}</bdi>
        </a>
      </div>
    </aside>
  );
}

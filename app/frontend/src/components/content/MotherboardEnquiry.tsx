import React, { useState } from 'react';
import type { SiteLocale } from '../../utils/locale';
import { buildWhatsAppLink } from '../../utils/whatsappIntent';

const symptoms = [
  { id: 'power', en: 'No lights or power', ar: 'الجهاز ما يشتغل ولا تنوّر أي لمبة' },
  { id: 'display', en: 'Lights come on but no picture', ar: 'اللمبات تنوّر بس ما تطلع صورة' },
  { id: 'charge', en: 'Battery won’t charge', ar: 'البطارية ما تشحن' },
  { id: 'shutdown', en: 'Shuts down unexpectedly', ar: 'الجهاز يطفي فجأة' },
  { id: 'spill', en: 'Liquid spill', ar: 'انكب سائل على الجهاز' },
  { id: 'quote', en: 'Board replacement suggested', ar: 'اقترحوا تبديل المذربورد' },
];

type Props = {
  locale: SiteLocale;
  defaultHref: string;
  children: (href: string) => React.ReactNode;
};

export default function MotherboardEnquiry({ locale, defaultHref, children }: Props) {
  const [choice, setChoice] = useState('');
  const symptom = symptoms.find(item => item.id === choice);
  const ar = locale === 'ar';
  const href = symptom ? buildWhatsAppLink(ar
    ? `هلا، أبي أفحص المذربورد. ${symptom.ar}. نوع الجهاز والموديل: ____. تفاصيل العطل: ____. منطقتي: ____. هل ممكن تصلحون البورد الأصلي؟ أبي أعرف التكلفة قبل التصليح.`
    : `Hi KCROC, can you check my motherboard? ${symptom.en}. Device and model: ____. Fault details: ____. Pickup area: ____. Can the original board be repaired? Please confirm the cost before repair.`
  ) : defaultHref;

  return (
    <>
      <label className="mt-5 block min-w-0 max-w-full text-sm font-semibold leading-6 text-white">
        {ar ? 'شنو نضيف لرسالة واتساب؟ (اختياري)' : 'Add a symptom to your WhatsApp message (optional)'}
        <select data-board-enquiry value={choice} onChange={event => setChoice(event.target.value)}
          className="mt-2 block min-h-12 w-full min-w-0 max-w-full truncate rounded-lg border border-slate-500 bg-slate-900 px-3 py-2 text-base text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
          <option value="">{ar ? 'بشرح العطل بنفسي' : 'I’ll describe it myself'}</option>
          {symptoms.map(item => <option key={item.id} value={item.id}>{item[locale]}</option>)}
        </select>
      </label>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        {ar ? 'دز لنا الموديل ومنطقتك. الفحص الأولي مجاني في حولي، ونعطيك السعر قبل التصليح.' : 'Include your model and pickup area. The initial check in Hawalli is free. We quote before repair.'}
      </p>
      {children(href)}
    </>
  );
}

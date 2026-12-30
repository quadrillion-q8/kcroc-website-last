import React, { useState } from 'react';
import { ArrowUpRight, BatteryCharging, CheckCircle2, MessageCircle, ShieldCheck, Truck } from 'lucide-react';

const profile = 'https://www.google.com/maps/place/?q=place_id:ChIJzapykEqbzz8RZsrwoaORhjY';
export function BatteryDecisionFacts({ ar }: { ar: boolean }) {
  const t = (en: string, arabic: string) => ar ? arabic : en;
  return <div data-macbook-battery-facts="true" className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
    {([
      [BatteryCharging,t('Labour from 8 KWD','أجرة التركيب من 8 د.ك'),t('Battery cost is additional','سعر البطارية منفصل')],
      [CheckCircle2,t('Free initial diagnosis','الفحص الأولي مجاني'),t('Battery and charging path','البطارية ومسار الشحن')],
      [ShieldCheck,t('30-day warranty','ضمان 30 يوم'),t('Covered completed repairs','على التصليح المكتمل المشمول')],
      [Truck,t('Free Kuwait pickup','استلام مجاني بالكويت'),t('Timing after model and stock check; safe arrangements for swollen batteries','المدة عقب فحص الموديل والتوفر؛ والبطارية المنتفخة لها ترتيب آمن')],
    ] as const).map(([Icon,title,description]) => <div key={title} className="min-w-0 rounded-xl border border-slate-600 bg-slate-950/60 p-4"><Icon aria-hidden="true" className="mb-2 h-5 w-5 text-cyan-300"/><strong className="block text-base font-bold text-white">{title}</strong><span className="mt-1 block text-sm leading-6 text-slate-300">{description}</span></div>)}
  </div>;
}

export function BatteryReviewLink({ ar }: { ar: boolean }) {
  return <section data-macbook-battery-review="true" aria-labelledby="battery-google-reviews" className="mt-12 rounded-2xl border border-slate-600 bg-slate-900/60 p-5 sm:p-7">
    <h2 id="battery-google-reviews" className="text-xl font-black text-white">{ar ? 'شوف تجارب العملاء على Google' : 'Read customer experiences on Google'}</h2>
    <p className="mt-3 text-sm leading-7 text-slate-300">{ar ? 'اقرأ تقييمات المحل الأصلية وشوف الموقع والصور. التقييمات عن النشاط بشكل عام، والتجربة والمدة تختلف حسب حالة الجهاز.' : 'Read the original business reviews, view photos and check our location. These are business-wide reviews; individual repair outcomes and timing vary.'}</p>
    <a data-battery-google-profile="true" href={profile} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-xl border border-cyan-500/50 px-4 py-3 font-bold text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">{ar ? 'تقييمات KCROC على Google' : 'KCROC Google reviews'}<ArrowUpRight aria-hidden="true" className="h-4 w-4"/></a>
  </section>;
}

export function BatteryDiagnosticVisual({ ar }: { ar: boolean }) {
  const t = (en: string, arabic: string) => ar ? arabic : en;
  return <section data-macbook-battery-decision="true" className="mt-12 rounded-2xl border border-slate-700 bg-slate-900/50 p-5 sm:p-7" aria-labelledby="battery-decision-title">
    <h2 id="battery-decision-title" className="text-2xl font-black text-white">{t('Battery or charging fault?','العطل من البطارية أو دائرة الشحن؟')}</h2>
    <p className="mt-3 text-slate-300">{t('Diagnostic decision aid — not a customer case or a test result.','مخطط توضيحي للفحص، مو نتيجة فحص جهاز عميل.')}</p>
    <div className="mt-5 grid gap-4 lg:grid-cols-2 lg:items-start">
      <div className="space-y-3">
        {[
          [t('Swelling or raised case','انتفاخ أو ارتفاع الهيكل'),t('Stop use and charging; arrange safe handling first.','وقف الاستخدام والشحن ورتب التعامل الآمن أول.')],
          [t('Short runtime with normal charging','الشحن طبيعي لكن البطارية تخلص بسرعة'),t('Review battery health, cycles and actual runtime.','نفحص صحة البطارية والدورات ومدة التشغيل الفعلية.')],
          [t('Not charging or stuck percentage','ما يشحن أو النسبة ثابتة'),t('Check adapter, port and charging path before ordering a battery.','نفحص الشاحن والمدخل ومسار الشحن قبل طلب البطارية.')],
          [t('Confirmed battery fault','تأكد عطل البطارية'),t('Match model and part, quote installed total, verify after fitting.','نطابق الموديل والقطعة ونوضح السعر الشامل ونفحص عقب التركيب.')],
        ].map(([title,description]) => <article key={title} className="rounded-xl border border-slate-700 bg-slate-950/50 p-4"><h3 className="font-bold text-cyan-200">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-300">{description}</p></article>)}
      </div>
      <figure className="self-start overflow-hidden rounded-xl border border-slate-700">
        <img width={1400} height={1400} src="/images/gallery/macbook-pro-16-inch-2021-internal-fans-battery-a2527.webp" alt={t('Internal layout of a 2021 16-inch MacBook Pro with fans and battery','التركيب الداخلي لماك بوك Pro مقاس 16 إنش 2021 مع المراوح والبطارية')} loading="lazy" decoding="async" className="block h-auto w-full object-contain"/>
        <figcaption className="p-4 text-sm leading-6 text-slate-300">{t('Model-specific internal layout. Similar-looking Macs may use different battery assemblies.','التركيب الداخلي يختلف حسب الموديل، حتى لو شكل الجهاز متشابه.')}</figcaption>
      </figure>
    </div>
  </section>;
}

const models = ['MacBook Air M1 · A2337','MacBook Air M2 · A2681 / A2941','MacBook Air M3 · A3113 / A3114','MacBook Pro 13-inch · A2338','MacBook Pro 14-inch · A2442 / A2779 / A2918 / A2992','MacBook Pro 16-inch · A2485 / A2780 / A2991','MacBook Air / Pro Intel أو موديل أحدث','مو متأكد من الموديل'] as const;
const symptoms = ['Service Recommended / البطارية تخلص بسرعة','ما يشحن أو النسبة ثابتة','بطارية منتفخة أو التراك باد مرتفع','يطفي فجأة أو نسبة البطارية تتغير','عَرَض ثاني متعلق بالبطارية أو الشحن'] as const;
export function ArabicBatteryQuoteBuilder({ phone, onQuote }: {phone: string; onQuote: () => void}) {
  const [model,setModel] = useState<string>(models[7]);
  const [symptom,setSymptom] = useState<string>(symptoms[0]);
  const [area,setArea] = useState('');
  const swollen = symptom === symptoms[2];
  const message = [
    swollen ? 'السلام عليكم KCROC، احتمال بطارية الماك بوك منتفخة. أحتاج تعليمات التعامل والاستلام الآمن قبل النقل.' : 'السلام عليكم KCROC، أبي عرض سعر شامل لفحص أو تبديل بطارية الماك بوك.',
    'الموديل: '+model,'العَرَض: '+symptom,'المنطقة: '+(area.trim() || 'نحددها بالتواصل'),
    swollen ? 'ما راح أضغط على الجهاز أو أفتحه، وبوقف الاستخدام والشحن.' : 'أبي تأكيد سبب العطل وتوافق البطارية وفئتها والسعر شامل التركيب والضمان والمدة قبل أي شغل مدفوع.'
  ].join('\n');
  const selectClass = 'mt-2 min-h-12 w-full rounded-xl border border-slate-600 bg-slate-950 px-3 py-3 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300';
  return <section dir="rtl" data-battery-quote-builder="ar" aria-labelledby="battery-ar-quote-title" className="mt-10 rounded-2xl border border-slate-600 bg-slate-900/60 p-5 sm:p-7">
    <h2 id="battery-ar-quote-title" className="text-2xl font-black text-white">اختار موديل الماك بوك والعَرَض</h2>
    <p className="mt-3 text-sm leading-6 text-slate-300">ما تحتاج رقم تسلسلي أو صورة عشان تبدأ. إذا مو متأكد، نساعدك بتحديد الموديل.</p>
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      <label className="text-sm font-bold text-white">الموديل<select value={model} onChange={e=>setModel(e.target.value)} className={selectClass}>{models.map(x=><option key={x}>{x}</option>)}</select></label>
      <label className="text-sm font-bold text-white">العَرَض<select value={symptom} onChange={e=>setSymptom(e.target.value)} className={selectClass}>{symptoms.map(x=><option key={x}>{x}</option>)}</select></label>
      <label className="text-sm font-bold text-white">منطقة الاستلام (اختياري)<input value={area} onChange={e=>setArea(e.target.value)} maxLength={100} className={selectClass} placeholder="مثل السالمية أو حولي"/></label>
    </div>
    {swollen && <p role="status" className="mt-4 rounded-xl border border-amber-600 bg-amber-950/40 p-3 text-amber-100">وقف الاستخدام والشحن. لا تفتح الجهاز أو تنقله قبل ترتيب طريقة آمنة.</p>}
    <a href={'https://wa.me/'+phone+'?text='+encodeURIComponent(message)} onClick={onQuote} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 font-bold text-slate-950"><MessageCircle aria-hidden="true" className="h-5 w-5"/>{swollen ? 'اطلب تعليمات الاستلام الآمن' : 'أرسل طلب السعر الشامل على واتساب'}</a>
    <p className="mt-3 text-xs leading-6 text-slate-300">تفتح رسالة جاهزة تقدر تعدلها قبل الإرسال.</p>
  </section>;
}

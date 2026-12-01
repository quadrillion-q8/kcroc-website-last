// File: app/frontend/src/pages/ArabicBookingPage.tsx
import React, { useEffect, useRef, useState } from 'react';
import './KCROCEditorialRollout.css';
import { ChevronDown } from 'lucide-react';
import { SEOEngine } from '../core/components/SEOEngine';
import SchemaMarkup from '../components/seo/SchemaMarkup';
import { KCROC_GRAPH } from '../data/graph';
import { useAnalytics } from '../core/analytics/AnalyticsProvider';
import { buildWhatsAppLink, handoffWhatsApp } from '../utils/whatsappIntent';

const business = KCROC_GRAPH.business!;
const BASE_URL = business.websiteUrl;
const phoneHref = 'tel:+' + business.telephone;

const ARABIC_BOOKING_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'حجز استلام الكمبيوتر واللابتوب للتصليح',
      description: 'طلب استلام مجاني للكمبيوتر واللابتوب للتصليح في الكويت، مع فحص أولي وعرض سعر قبل بدء الإصلاح المدفوع.',
      provider: { '@id': BASE_URL + '/#business' },
      areaServed: { '@type': 'Country', name: 'Kuwait' }
    }
  ]
};

const DEVICE_OPTIONS = [
  'لابتوب ويندوز',
  'ماك بوك',
  'كمبيوتر مكتبي',
  'كمبيوتر ألعاب',
  'اللوحة الأم',
  'جهاز آخر'
];

export default function ArabicBookingPage() {
  const { trackConversion } = useAnalytics();
  const [deviceType, setDeviceType] = useState('');
  const [deviceModel, setDeviceModel] = useState('');
  const [issue, setIssue] = useState('');
  const [location, setLocation] = useState('');
  const [preferredPickup, setPreferredPickup] = useState('');
  const bookingStarted = useRef(false);
  const submitting = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [handoffError, setHandoffError] = useState(false);
  useEffect(() => {
    setIsReady(true);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);

  const trackBookingStart = () => {
    if (bookingStarted.current) return;
    bookingStarted.current = true;
    trackConversion('begin_booking', {
      booking_type: 'pickup',
      cta_name: 'arabic_booking_form_interaction',
      button_position: 'arabic_booking_page'
    });
  };

  const handleWhatsAppRedirect = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isReady || submitting.current) return;
    submitting.current = true;
    setIsSubmitting(true);
    setHandoffError(false);
    trackBookingStart();
    // Static categorical flags only; never send form values or WhatsApp message to analytics.
    trackConversion('booking_request_handoff', {
      booking_type: 'pickup', cta_name: 'arabic_booking_form_submit', button_position: 'arabic_booking_page',
      form_details_present: Boolean(issue.trim() && location.trim()),
      model_provided: Boolean(deviceModel.trim()), pickup_preference_provided: Boolean(preferredPickup),
    });
    trackConversion('whatsapp_click', {
      cta_name: 'arabic_booking_form_submit',
      button_position: 'arabic_booking_page'
    });

    const model = deviceModel.trim();
    const device = deviceType && model ? `${deviceType} (${model})` : deviceType || model || 'غير محدد';
    const message =
      '*طلب تصليح جديد من موقع KCROC*\n\n' +
      '*الجهاز:* ' + device + '\n' +
      '*المنطقة:* ' + (location.trim() || 'لم يتم تحديد المنطقة') + '\n' +
      '*الوقت المفضل للاستلام:* ' + (preferredPickup || 'مرن / يتم التنسيق عبر واتساب') + '\n' +
      '*العطل:* ' + (issue.trim() || 'أحتاج إلى فحص وتشخيص') + '\n\n' +
      'مرحبًا KCROC، أريد طلب استلام مجاني للجهاز وفحصه مبدئيًا. يرجى التواصل معي لتأكيد تفاصيل الاستلام.';
    try {
      handoffWhatsApp(message);
    } catch {
      setHandoffError(true);
    } finally {
      timer.current = setTimeout(() => { submitting.current = false; setIsSubmitting(false); }, 800);
    }
  };

  return (
    <div dir="rtl" lang="ar-KW" className="w-full min-h-screen bg-transparent font-sans text-slate-100 pb-16 pt-24" data-kcroc-rollout="booking-ar">
      <SEOEngine entityId="page-ar-booking" />
      <SchemaMarkup schema={ARABIC_BOOKING_SCHEMA} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <h1 className="text-3xl font-black leading-tight text-white sm:text-5xl">
            اطلب استلام جهازك للتصليح بالكويت
          </h1>
          <p className="mt-4 text-base leading-loose text-slate-300 sm:text-lg">
            نستلم جهازك من البيت أو الدوام ونرجّعه لك مجانًا في مناطق الخدمة بكل محافظات الكويت.
          </p>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-5 lg:gap-12">
          <section className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/50 shadow-2xl lg:col-span-3" aria-labelledby="arabic-booking-form-title">
            <div className="p-5 sm:p-8">
              <h2 id="arabic-booking-form-title" className="sr-only">تفاصيل الجهاز والاستلام</h2>
              {!isReady && (
                <p className="mb-5 text-sm leading-relaxed text-slate-500" data-booking-contact-fallback>
                  إذا النموذج مو جاهز، <a href={buildWhatsAppLink()} className="font-semibold text-[var(--kcroc-rollout-copper)] underline underline-offset-4">افتح واتساب مباشرة</a> أو <a href={phoneHref} className="font-semibold text-[var(--kcroc-rollout-copper)] underline underline-offset-4">اتصل فينا</a>.
                </p>
              )}
              <form onFocusCapture={trackBookingStart} onSubmit={handleWhatsAppRedirect}>
                <fieldset disabled={!isReady} className="min-w-0 space-y-6">
                  <fieldset className="min-w-0 space-y-3">
                    <legend className="mb-3 text-sm font-bold text-white">نوع الجهاز <span className="font-normal text-slate-500">(اختياري)</span></legend>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {DEVICE_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={deviceType === option}
                          onClick={() => {
                            trackBookingStart();
                            setDeviceType((current) => current === option ? '' : option);
                          }}
                          className="min-h-[48px] min-w-0 rounded-xl border border-slate-800 bg-brand-dark p-3 text-sm font-semibold text-slate-300 transition-colors"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <div className="space-y-2">
                    <label htmlFor="arabic-booking-model" className="block text-sm font-bold text-white">
                      الماركة والموديل <span className="font-normal text-slate-500">(اختياري)</span>
                    </label>
                    <input
                      id="arabic-booking-model"
                      name="deviceModel"
                      type="text"
                      dir="auto"
                      className="min-h-[52px] w-full rounded-xl border border-slate-800 bg-brand-dark px-4 py-3 text-base text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                      placeholder="مثال: Dell XPS 15"
                      value={deviceModel}
                      onChange={(event) => setDeviceModel(event.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="arabic-booking-issue" className="block text-sm font-bold text-white">
                      شنو المشكلة؟ <span className="font-normal text-slate-500">(اختياري)</span>
                    </label>
                    <textarea
                      id="arabic-booking-issue"
                      name="issue"
                      dir="auto"
                      rows={3}
                      className="min-h-[112px] w-full rounded-xl border border-slate-800 bg-brand-dark px-4 py-3 text-base text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                      placeholder="مثال: الجهاز ما يشتغل"
                      value={issue}
                      onChange={(event) => setIssue(event.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="arabic-booking-location" className="block text-sm font-bold text-white">
                      منطقة الاستلام بالكويت <span className="font-normal text-slate-500">(اختياري)</span>
                    </label>
                    <input
                      id="arabic-booking-location"
                      name="location"
                      type="text"
                      dir="auto"
                      autoComplete="address-level2"
                      aria-describedby="arabic-booking-location-hint"
                      className="min-h-[52px] w-full rounded-xl border border-slate-800 bg-brand-dark px-4 py-3 text-base text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                      placeholder="مثال: السالمية"
                      value={location}
                      onChange={(event) => setLocation(event.target.value)}
                    />
                    <p id="arabic-booking-location-hint" className="text-sm leading-relaxed text-slate-500">
                      يكفي اسم المنطقة. نتفق معاك على العنوان بالمحادثة.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="arabic-booking-pickup" className="block text-sm font-bold text-white">
                      الوقت اللي يناسبك للاستلام <span className="font-normal text-slate-500">(اختياري)</span>
                    </label>
                    <select
                      id="arabic-booking-pickup"
                      name="preferredPickup"
                      className="min-h-[52px] w-full rounded-xl border border-slate-800 bg-brand-dark px-4 py-3 text-base text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                      value={preferredPickup}
                      onChange={(event) => setPreferredPickup(event.target.value)}
                    >
                      <option value="">وقت مرن، ننسّقه على واتساب</option>
                      <option value="صباحًا (10 صباحًا–1 ظهرًا)">من 10 الصبح إلى 1 الظهر</option>
                      <option value="بعد الظهر (1–5 مساءً)">من 1 الظهر إلى 5 العصر</option>
                      <option value="مساءً (5–10 مساءً)">من 5 العصر إلى 10 بالليل</option>
                    </select>
                  </div>

                  <div>
                    <p id="arabic-booking-handoff" className="text-sm leading-relaxed text-slate-500" data-booking-handoff-instruction>
                      بنفتح لك مسودة واتساب فيها التفاصيل اللي كتبتها. راجع الرسالة واضغط إرسال. فريقنا يأكد لك موعد الاستلام بالمحادثة.
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                      لا ترسل كلمات مرور أو معلومات حساسة. <a href="/ar/privacy-policy" className="font-semibold text-[var(--kcroc-rollout-copper)] underline underline-offset-4">سياسة الخصوصية</a>
                    </p>
                    <button
                      type="submit"
                      disabled={!isReady || isSubmitting}
                      aria-busy={isSubmitting}
                      aria-describedby="arabic-booking-handoff"
                      className="mt-4 flex min-h-[56px] w-full items-center justify-center rounded-2xl bg-emerald-500 px-4 py-4 text-base font-black text-slate-950 transition-colors hover:bg-emerald-400 disabled:opacity-60 sm:text-lg"
                    >
                      كمّل على واتساب
                    </button>
                    <p className="sr-only" role="status">{isSubmitting ? 'قاعد نجهّز رسالة واتساب…' : ''}</p>
                    {handoffError && (
                      <p role="alert" className="mt-3 text-sm text-slate-500">
                        تعذر فتح واتساب. حاول مرة ثانية أو <a href={phoneHref} className="font-semibold text-[var(--kcroc-rollout-copper)] underline underline-offset-4">اتصل بفريقنا</a>.
                      </p>
                    )}
                  </div>
                </fieldset>
              </form>
            </div>
          </section>

          <aside className="space-y-6 lg:col-span-2">
            <div className="rounded-3xl border border-cyan-900/50 bg-slate-900/30 p-5 sm:p-6">
              <h2 className="text-lg font-bold text-white">الفحص والأسعار</h2>
              <p className="mt-3 text-sm leading-loose text-slate-400">الفحص الأولي والاستلام والتوصيل مجانًا. نعطيك عرض السعر وتوافق عليه قبل التصليح المدفوع.</p>
              <ul className="mt-4 space-y-2 text-sm leading-loose text-slate-300">
                <li>أجرة تركيب الشاشة تبدأ من 30 د.ك، بالإضافة إلى سعر الشاشة.</li>
                <li>بطارية لابتوب ويندوز الخارجية القابلة للإزالة من 15 د.ك، والداخلية من 25 د.ك، والتركيب مجاني.</li>
                <li>أجرة تركيب الكيبورد تبدأ من 10 د.ك، بالإضافة إلى سعر القطعة.</li>
              </ul>
              <a href="/ar/pricing" className="mt-3 inline-flex min-h-11 items-center font-semibold text-cyan-300 underline underline-offset-4">شوف تفاصيل الأسعار</a>
              <div className="mt-3 space-y-3 border-t border-cyan-900/50 pt-4 text-sm leading-loose text-slate-400">
                <p>إذا الجهاز متضرر بشكل كبير وما ينفع تصليحه اقتصاديًا، تطبّق سياسة «لا إصلاح، لا رسوم إصلاح» حسب <a href="/ar/terms-of-service" className="font-semibold text-cyan-300 underline underline-offset-4">شروط الخدمة</a>.</p>
                <p>ضمان 30 يومًا على القطع والشغل في الإصلاحات المكتملة المشمولة. نوضح لك نطاقه قبل الموافقة.</p>
              </div>
            </div>
          </aside>
        </div>

        <section className="mt-12 border-t border-slate-800 pt-10" aria-labelledby="arabic-booking-process">
          <h2 id="arabic-booking-process" className="text-2xl font-black text-white sm:text-3xl">شنو يصير عقب ما ترسل الطلب؟</h2>
          <p className="mt-3 max-w-3xl text-sm leading-loose text-slate-300">
            نتفق معاك على وقت الاستلام وعنوانه في واتساب. بعد ما يوصل الجهاز لمختبرنا بحولي، نفحصه ونوضح لك التصليح المناسب وتكلفته عشان تقرر إذا تبي تكمل.
          </p>
        </section>

        <section className="mt-12 border-t border-slate-800 pt-10" aria-labelledby="arabic-booking-faqs">
          <h2 id="arabic-booking-faqs" className="text-2xl font-black text-white sm:text-3xl">أسئلة شائعة حول حجز الاستلام</h2>
          <div data-kcroc-faq-list="true" className="mt-5 max-w-4xl space-y-3">
            <details data-kcroc-faq-item="true" className="group">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 p-5 text-start font-semibold [&::-webkit-details-marker]:hidden">
                <span>هل الفحص الأولي مجاني؟</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-[var(--kcroc-faq-copper)] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 text-sm leading-loose text-slate-400">نعم، الفحص الأولي مجاني. نوضح لك الإصلاح المقترح والتكلفة قبل بدء أي عمل مدفوع.</p>
            </details>
            <details data-kcroc-faq-item="true" className="group">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 p-5 text-start font-semibold [&::-webkit-details-marker]:hidden">
                <span>هل الاستلام والتوصيل مجانيان في الكويت؟</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-[var(--kcroc-faq-copper)] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 text-sm leading-loose text-slate-400">نرتب الاستلام وإعادة الجهاز مجانًا في مناطق الكويت التي نخدمها، ويتم تأكيد التفاصيل عبر واتساب.</p>
            </details>
            <details data-kcroc-faq-item="true" className="group">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 p-5 text-start font-semibold [&::-webkit-details-marker]:hidden">
                <span>كم يستغرق الإصلاح؟</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-[var(--kcroc-faq-copper)] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 text-sm leading-loose text-slate-400">تعتمد المدة على العطل والموديل وتوفر القطع. تستغرق كثير من إصلاحات الأجهزة المعتادة نحو 24 إلى 48 ساعة، وقد تحتاج الأعطال المعقدة إلى وقت أطول.</p>
            </details>
          </div>
        </section>

        <p className="mt-8 text-sm leading-loose text-slate-300">
          هل تحتاج إلى تفاصيل إضافية؟ <a href="/ar/services" className="font-semibold text-cyan-300 underline-offset-4 hover:underline">تصفح خدمات التصليح</a> أو <a href="/ar/near-me" className="font-semibold text-cyan-300 underline-offset-4 hover:underline">تعرف على الاستلام بالقرب منك</a>.
        </p>
      </div>
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import './KCROCEditorialRollout.css';
import { Link } from 'react-router-dom';
import { ChevronDown, MessageCircle, Navigation, Phone } from 'lucide-react';
import { KCROC_GRAPH } from '../data/graph';
import { SEOEngine } from '../core/components/SEOEngine';
import MapComponent from '../components/MapComponent';
import { useAnalytics } from '../core/analytics/AnalyticsProvider';
import { buildWhatsAppLink, handoffWhatsApp } from '../utils/whatsappIntent';
import { keepContactFocusVisible } from '../utils/keepContactFocusVisible';

const business = KCROC_GRAPH.business!;
const phone = business.telephone.replace(/\D/g, '');
const phoneHref = 'tel:+' + phone;
const phoneDisplay = phone.startsWith('965') ? '+965 ' + phone.slice(3) : '+' + phone;
const mapsUrl = business.socialLinks.googleMaps;
const labAddress = 'شارع ابن خلدون، مجمع الملا، السرداب، محل 19، حولي، الكويت';
const labHours = 'يوميًا من 10 صباحًا إلى 10 مساءً';
const whatsappUrl = buildWhatsAppLink(
  'السلام عليكم KCROC، أحتاج إلى تصليح كمبيوتر أو لابتوب. أرجو مساعدتي في ترتيب زيارة المختبر أو الاستلام المجاني.'
);

const locationPhotos = [
  {
    src: '/images/kcroc-al-mullah-complex-hawalli-exterior.webp',
    alt: 'الواجهة الخارجية لمجمع الملا في حولي حيث يقع مختبر KCROC',
    caption: 'مجمع الملا في حولي',
  },
  {
    src: '/images/kcroc-commercial-complex-view-dusk.webp',
    alt: 'مشهد لمجمع الملا التجاري في حولي وقت الغروب',
    caption: 'المجمع التجاري وقت الغروب',
  },
  {
    src: '/images/kcroc-al-mullah-complex-hawalli-night-view.webp',
    alt: 'واجهة مجمع الملا في حولي خلال الليل',
    caption: 'مجمع الملا ليلًا',
  },
  {
    src: '/images/kcroc-al-mullah-complex-basement-shop-entrance.webp',
    alt: 'مدخل الطابق السفلي إلى مختبر KCROC في المحل 19 بمجمع الملا في حولي',
    caption: 'مدخل الطابق السفلي — المحل 19',
  },
  {
    src: '/images/gallery/computer-repair-shop-glass-entrance-used-monitors-kuwait.webp',
    alt: 'المدخل الزجاجي الحقيقي لمختبر KCROC مع ظهور شاشات الكمبيوتر في الداخل',
    caption: 'مختبر صيانة KCROC',
  },
];

type Enquiry = {
  name: string;
  device: string;
  area: string;
  fault: string;
};

const initialEnquiry: Enquiry = { name: '', device: '', area: '', fault: '' };
const enquiryFields = ['name', 'device', 'area', 'fault'] as const;

export default function ArabicContactPage() {
  const { trackConversion } = useAnalytics();
  const [enquiry, setEnquiry] = useState<Enquiry>(initialEnquiry);
  const [isReady, setIsReady] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [handoffError, setHandoffError] = useState(false);
  const submitting = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    setIsReady(true);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.currentTarget;
    event.currentTarget.setCustomValidity('');
    setEnquiry((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isReady || submitting.current) return;

    const missingField = enquiryFields.find((name) => !enquiry[name].trim());
    if (missingField) {
      const control = event.currentTarget.elements.namedItem(missingField);
      if (control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement || control instanceof HTMLSelectElement) {
        control.setCustomValidity('كمّل هالحقل عشان نجهز رسالتك.');
        control.reportValidity();
      }
      return;
    }

    const message = [
      'طلب تصليح جديد من صفحة اتصل بنا',
      '',
      'الاسم: ' + enquiry.name.trim(),
      'نوع الجهاز والموديل: ' + enquiry.device.trim(),
      'المنطقة: ' + enquiry.area,
      'العطل: ' + enquiry.fault.trim(),
    ].join('\n');
    submitting.current = true;
    setIsSubmitting(true);
    setHandoffError(false);
    try {
      // A completed local enquiry form is a handoff attempt, not proof of delivery.
      trackConversion('contact_request_handoff', { cta_name: 'arabic_contact_form_submit', button_position: 'arabic_contact_page', form_details_present: true });
      trackConversion('whatsapp_click', { cta_name: 'arabic_contact_form_submit', button_position: 'arabic_contact_page' });
      handoffWhatsApp(message);
    } catch {
      setHandoffError(true);
    } finally {
      timer.current = setTimeout(() => {
        submitting.current = false;
        setIsSubmitting(false);
      }, 800);
    }
  };

  return (
    <div dir="rtl" lang="ar-KW" className="min-h-screen w-full bg-transparent pb-12 pt-8 font-sans text-white selection:bg-cyan-500/30 sm:pt-16 lg:pt-32" data-kcroc-rollout="contact-ar">
      <SEOEngine entityId="page-ar-contact" />

      <nav aria-label="مسار التنقل" className="relative z-10 mx-auto mb-5 max-w-6xl px-6 sm:mb-8">
        <ol className="flex items-center gap-2 text-sm font-medium text-slate-400">
          <li><Link to="/ar" className="transition-colors hover:text-cyan-400">الرئيسية</Link></li>
          <li aria-hidden="true" className="text-slate-600">/</li>
          <li aria-current="page" className="text-cyan-400">اتصل بنا</li>
        </ol>
      </nav>

      <section className="relative z-10 px-6 pb-8 text-center sm:pb-12">
        <h1 className="mx-auto mb-5 max-w-5xl text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">
          اتصل بنا – تصليح الكمبيوتر واللابتوب في <span className="text-cyan-400">حولي، الكويت</span>
        </h1>
        <p className="mx-auto max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
          زور مختبرنا في مجمع الملا بحولي، أو اطلب استلام جهازك وإرجاعه مجانًا من البيت أو الدوام في مناطق الخدمة بكل محافظات الكويت.
        </p>
        <div className="mx-auto mt-5 flex max-w-4xl flex-col justify-center gap-3 sm:mt-7 sm:flex-row">
          <a href={phoneHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 font-black text-slate-950 transition-colors hover:bg-cyan-400">
            <Phone size={19} aria-hidden="true" /> اتصل على <bdi dir="ltr">{phoneDisplay}</bdi>
          </a>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-3 font-bold text-emerald-300 transition-colors hover:bg-emerald-500/20">
            <MessageCircle size={19} aria-hidden="true" /> راسلنا على واتساب
          </a>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-6 py-3 font-bold text-white transition-colors hover:border-cyan-500/50 hover:text-cyan-300">
            <Navigation size={19} aria-hidden="true" /> الاتجاهات إلى المختبر
          </a>
        </div>
      </section>

      <section className="relative z-10 border-t border-slate-800/50 px-6 py-8 md:py-12" data-kcroc-editorial-panel="contact-conversion">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-700/50 bg-slate-900/40 p-5 sm:p-8">
            <h2 id="ar-contact-form-title" className="mb-5 text-2xl font-black text-white">جهّز رسالة التصليح</h2>
            {!isReady && (
              <p className="mb-5 text-sm leading-7 text-slate-400" data-contact-fallback>
                إذا النموذج مو جاهز، <a href={buildWhatsAppLink()} className="font-semibold text-cyan-300 underline underline-offset-4">افتح واتساب مباشرة</a> أو <a href={phoneHref} className="font-semibold text-cyan-300 underline underline-offset-4">اتصل فينا</a>.
              </p>
            )}
            <form aria-labelledby="ar-contact-form-title" onFocusCapture={keepContactFocusVisible} onSubmit={handleSubmit}>
              <fieldset disabled={!isReady} className="min-w-0 space-y-5">
                <div>
                  <label htmlFor="ar-contact-name" className="mb-2 block text-sm font-semibold text-slate-200">الاسم الكامل</label>
                  <input id="ar-contact-name" autoComplete="name" dir="auto" name="name" value={enquiry.name} onChange={handleChange} required className="w-full rounded-xl border border-slate-700 bg-brand-dark/50 px-4 py-3 text-white placeholder:text-slate-500" placeholder="اكتب اسمك" />
                </div>
                <div>
                  <label htmlFor="ar-contact-device" className="mb-2 block text-sm font-semibold text-slate-200">نوع الجهاز أو موديله</label>
                  <input id="ar-contact-device" dir="auto" name="device" value={enquiry.device} onChange={handleChange} required className="w-full rounded-xl border border-slate-700 bg-brand-dark/50 px-4 py-3 text-white placeholder:text-slate-500" placeholder="مثال: ماك بوك برو" />
                </div>
                <div>
                  <label htmlFor="ar-contact-area" className="mb-2 block text-sm font-semibold text-slate-200">المنطقة في الكويت</label>
                  <select id="ar-contact-area" name="area" value={enquiry.area} onChange={handleChange} required aria-describedby="ar-contact-area-hint" className="w-full rounded-xl border border-slate-700 bg-brand-dark/50 px-4 py-3 text-white [color-scheme:dark]">
                    <option value="" disabled>اختر المنطقة</option>
                    <option value="حولي">حولي</option>
                    <option value="السالمية">السالمية</option>
                    <option value="مدينة الكويت">مدينة الكويت</option>
                    <option value="الفروانية">الفروانية</option>
                    <option value="الأحمدي">الأحمدي</option>
                    <option value="الجهراء">الجهراء</option>
                    <option value="الفحيحيل">الفحيحيل</option>
                    <option value="المنقف">المنقف</option>
                    <option value="منطقة أخرى في الكويت">منطقة أخرى في الكويت</option>
                  </select>
                  <p id="ar-contact-area-hint" className="mt-2 text-sm leading-6 text-slate-400">
                    يكفي اسم المنطقة. إذا اخترت «منطقة أخرى»، اكتب اسمها في رسالة واتساب.
                  </p>
                </div>
                <div>
                  <label htmlFor="ar-contact-fault" className="mb-2 block text-sm font-semibold text-slate-200">وصف العطل</label>
                  <textarea id="ar-contact-fault" dir="auto" name="fault" value={enquiry.fault} onChange={handleChange} required rows={4} className="w-full resize-y rounded-xl border border-slate-700 bg-brand-dark/50 px-4 py-3 text-white placeholder:text-slate-500" placeholder="مثال: الجهاز ما يشتغل" />
                </div>
                <div>
                  <p id="ar-contact-handoff" data-contact-handoff-instruction className="text-sm leading-7 text-slate-400">
                    بنفتح لك مسودة واتساب بالتفاصيل اللي كتبتها. راجع الرسالة واضغط إرسال.
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-400">
                    لا ترسل كلمات مرور أو معلومات حساسة. <a href="/ar/privacy-policy" className="font-semibold text-cyan-300 underline underline-offset-4">سياسة الخصوصية</a>
                  </p>
                  <button type="submit" disabled={!isReady || isSubmitting} aria-busy={isSubmitting} aria-describedby="ar-contact-handoff" className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-cyan-500 px-5 py-3 font-black text-slate-950 transition-colors hover:bg-cyan-400 disabled:opacity-70">
                    كمّل على واتساب
                  </button>
                  <p className="sr-only" role="status">{isSubmitting ? 'قاعد نجهّز رسالة واتساب…' : ''}</p>
                  {handoffError && (
                    <p role="alert" className="mt-3 text-sm leading-7 text-slate-400">
                      تعذّر فتح واتساب. تقدر تحاول مرة ثانية أو <a className="font-semibold text-cyan-300 underline underline-offset-4" href={whatsappUrl} target="_blank" rel="noopener noreferrer">تفتح واتساب مباشرة</a>.
                    </p>
                  )}
                </div>
              </fieldset>
            </form>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-5 sm:p-8">
            <h2 className="mb-5 text-2xl font-black text-white">التواصل وزيارة المختبر</h2>
            <dl className="space-y-4">
              <div>
                <dt className="font-bold text-white">التليفون</dt>
                <dd><a href={phoneHref} className="text-slate-300 hover:text-cyan-300"><bdi dir="ltr">{phoneDisplay}</bdi></a></dd>
              </div>
              <div>
                <dt className="font-bold text-white">واتساب</dt>
                <dd><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-cyan-300">راسل فريق KCROC</a></dd>
              </div>
              <div>
                <dt className="font-bold text-white">البريد الإلكتروني</dt>
                <dd><a href={'mailto:' + business.email} className="text-slate-300 hover:text-cyan-300"><bdi dir="ltr" className="break-all">{business.email}</bdi></a></dd>
              </div>
              <div>
                <dt className="font-bold text-white">عنوان المختبر</dt>
                <dd><address className="not-italic leading-7 text-slate-300">{labAddress}</address></dd>
              </div>
              <div>
                <dt className="font-bold text-white">ساعات العمل</dt>
                <dd className="text-slate-300">{labHours}. تقدر تزورنا خلال هالساعات بدون موعد.</dd>
              </div>
            </dl>
            <p className="mt-5 text-sm leading-7 text-slate-300">
              الفحص الأولي مجاني. نوضح لك السعر قبل أي تصليح مدفوع.
            </p>
            <Link to="/ar/book" className="mt-2 inline-flex min-h-11 items-center font-semibold text-cyan-300 underline underline-offset-4">
              اطلب استلام جهازك مجانًا
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-800/50 px-6 py-14" aria-labelledby="ar-contact-photos" data-kcroc-editorial-panel="contact-photos">
        <div className="mx-auto max-w-6xl">
          <h2 id="ar-contact-photos" className="mb-3 text-center text-2xl font-black text-white sm:text-3xl">مدخل مجمع الملا ومختبر KCROC</h2>
          <p className="mx-auto mb-8 max-w-3xl text-center leading-7 text-slate-300">هالصور تساعدك تتعرف على المبنى وتلقى مدخل السرداب ومحل 19.</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {locationPhotos.map((photo) => (
              <figure key={photo.src} className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50">
                <img src={photo.src} alt={photo.alt} width={640} height={480} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                <figcaption className="px-4 py-3 text-sm font-medium text-slate-300">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-800/50 px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-black text-white">موقع مختبر KCROC في حولي</h2>
            <p className="mx-auto mt-3 max-w-3xl leading-7 text-slate-300">لما توصل مجمع الملا، انزل السرداب لمحل 19.</p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-slate-800 shadow-2xl">
            <MapComponent title="موقع مختبر KCROC في مجمع الملا بحولي" />
          </div>
          <div className="mt-5 flex justify-center">
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-700 px-5 py-3 font-bold text-cyan-300 hover:border-cyan-500/50">
              <Navigation size={18} aria-hidden="true" /> افتح الاتجاهات في خرائط Google
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-800/50 px-6 py-12" aria-labelledby="ar-contact-questions" data-kcroc-editorial-panel="contact-faq">
        <h2 id="ar-contact-questions" className="mb-6 text-center text-2xl font-black text-white">أسئلة عن زيارة المختبر والتواصل</h2>
        <div data-kcroc-faq-list="true" className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
          <details data-kcroc-faq-item="true" className="group">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 p-5 text-start font-semibold [&::-webkit-details-marker]:hidden">
              <span>هل يمكن زيارة مختبر KCROC مباشرة؟</span>
              <ChevronDown className="h-5 w-5 shrink-0 text-[var(--kcroc-faq-copper)] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
            </summary>
            <p className="px-5 pb-5 leading-7 text-slate-300">إي، تقدر تزور مختبرنا في مجمع الملا بحولي بدون موعد خلال ساعات العمل. المختبر في السرداب، محل 19.</p>
          </details>
          <details data-kcroc-faq-item="true" className="group">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 p-5 text-start font-semibold [&::-webkit-details-marker]:hidden">
              <span>هل توفرون استلام اللابتوب من خارج حولي؟</span>
              <ChevronDown className="h-5 w-5 shrink-0 text-[var(--kcroc-faq-copper)] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
            </summary>
            <p className="px-5 pb-5 leading-7 text-slate-300">إي، نوفر استلام وتوصيل مجاني في مناطق الخدمة بكل محافظات الكويت. نفحص الجهاز بمختبرنا الوحيد في حولي.</p>
          </details>
          <details data-kcroc-faq-item="true" className="group">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 p-5 text-start font-semibold [&::-webkit-details-marker]:hidden">
              <span>أقدر أرتب الاستلام بدون زيارة المختبر؟</span>
              <ChevronDown className="h-5 w-5 shrink-0 text-[var(--kcroc-faq-copper)] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
            </summary>
            <p className="px-5 pb-5 leading-7 text-slate-300">إي، <Link to="/ar/book" className="text-cyan-300 underline">اطلب استلام جهازك مجانًا</Link> وفريقنا يأكد لك التفاصيل على واتساب.</p>
          </details>
          <details data-kcroc-faq-item="true" className="group">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 p-5 text-start font-semibold [&::-webkit-details-marker]:hidden">
              <span>شنو أرسل للفني قبل ما أتواصل؟</span>
              <ChevronDown className="h-5 w-5 shrink-0 text-[var(--kcroc-faq-copper)] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
            </summary>
            <p className="px-5 pb-5 leading-7 text-slate-300">اذكر نوع الجهاز أو موديله إذا تعرفه، ووصف بسيط للعطل واسم المنطقة. النموذج يجهّز لك مسودة تراجعها وترسلها على واتساب.</p>
          </details>
        </div>
      </section>

      <section className="border-t border-slate-800/50 px-6 py-12" data-kcroc-editorial-panel="contact-links" aria-labelledby="ar-contact-links">
        <div className="mx-auto max-w-6xl">
          <h2 id="ar-contact-links" className="mb-5 text-2xl font-black text-white">صفحات قد تساعدك</h2>
          <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
            <li><Link to="/ar/computer-repair-hawalli" className="inline-flex min-h-11 items-center font-semibold text-cyan-300 underline underline-offset-4">تصليح الكمبيوتر واللابتوب في حولي</Link></li>
            <li><Link to="/ar/book" className="inline-flex min-h-11 items-center font-semibold text-cyan-300 underline underline-offset-4">اطلب استلام جهازك مجانًا</Link></li>
            <li><Link to="/ar/pricing" className="inline-flex min-h-11 items-center font-semibold text-cyan-300 underline underline-offset-4">أسعار خدمات التصليح</Link></li>
            <li><Link to="/ar/computer-repair-kuwait" className="inline-flex min-h-11 items-center font-semibold text-cyan-300 underline underline-offset-4">تصليح الكمبيوتر في الكويت</Link></li>
            <li><Link to="/ar/laptop-repair-kuwait" className="inline-flex min-h-11 items-center font-semibold text-cyan-300 underline underline-offset-4">تصليح اللابتوب في الكويت</Link></li>
            <li><Link to="/ar/near-me" className="inline-flex min-h-11 items-center font-semibold text-cyan-300 underline underline-offset-4">خدمة التصليح والاستلام في الكويت</Link></li>
          </ul>
        </div>
      </section>
    </div>
  );
}

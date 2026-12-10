import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, MessageCircle } from 'lucide-react';
import ServiceConversionActions from '../components/content/ServiceConversionActions';
import SchemaMarkup from '../components/seo/SchemaMarkup';
import { SEOEngine } from '../core/components/SEOEngine';
import { useAnalytics } from '../core/analytics/AnalyticsProvider';
import { KCROC_POLICY } from '../constants/businessPolicy';
import { IMAGES } from '../constants/images';
import { KCROC_GRAPH } from '../data/graph';
import { SSD_RAM_BRANDS, SSD_RAM_RELATED_SERVICES } from '../data/ssdRamUpgradeContent';
import { localizedSitePath } from '../utils/locale';
import { buildWhatsAppLink } from '../utils/whatsappIntent';

const title = 'تركيب SSD وزيادة RAM لتسريع اللابتوب والكمبيوتر في الكويت';
const intro = 'إذا اللابتوب بطيء بالإقلاع، أو يعلق مع كثرة التبويبات، أو مساحة التخزين ممتلئة، نفحص سبب البطء وتوافق المذربورد والفتحات والسعة قبل ما تشتري أي قطعة. الفحص الأولي مجاني في مختبر KCROC بحولي، والاستلام والتوصيل مجاني بكل الكويت.';
const warranty = KCROC_POLICY.warranty.durationDays;
const { min, max, currency } = KCROC_POLICY.ssdRamInstallationLabour;
const labour = `من ${min} إلى ${max} د.ك عادةً للتركيب`;
const wa = buildWhatsAppLink('السلام عليكم KCROC، أبي أتأكد من توافق ترقية SSD أو RAM. رقم الموديل (أو موديل المذربورد للمكتبي): ____. السعة المطلوبة أو سبب الترقية: ____. المنطقة: ____. ممكن تأكدون التوافق والسعر قبل التركيب؟');

const decisions = [
  { symptom: 'ويندوز يتأخر بالإقلاع والبرامج تفتح ببطء', cause: 'قد يكون هاردسك ميكانيكي أو قرص ممتلئ أو متعب، خصوصاً إذا ظل نشاط القرص مرتفع.', option: 'نفحص صحة القرص أول. تبديل الهاردسك إلى SSD متوافق يخفف وقت الإقلاع والتحميل إذا التخزين هو سبب البطء.' },
  { symptom: 'الجهاز يعلق مع التبويبات وExcel وبرامج التصميم', cause: 'إذا الرام ممتلئة والنظام يضطر يستخدم القرص كذاكرة بديلة، راح تتأخر الاستجابة.', option: 'نراجع استخدام الرام وفتحاتها. ممكن تناسبك زيادة إلى 16 أو 32 جيجابايت أو تركيب زوج متوافق حسب الجهاز.' },
  { symptom: 'مساحة قرص النظام ما تكفي للتحديثات أو الألعاب', cause: 'السعة الحالية صغيرة على البرامج والملفات اللي تستخدمها.', option: 'نطابق سعة 512 جيجابايت أو 1 أو 2 تيرابايت، أو نضيف قرص ثانٍ إذا فيه فتحة تدعم النوع المطلوب.' },
  { symptom: 'الألعاب تقطع أو تحميل المونتاج يطول', cause: 'ممكن التخزين أو ضغط الذاكرة أو الحرارة، وأحياناً حدود المعالج وكرت الشاشة.', option: 'نقيس الحمل والحرارة. نحدد إذا تحتاج SSD أو RAM أو الاثنين حسب سبب التقطيع والتحميل.' },
];

const steps = [
  ['نفحص الموديل والتوافق', 'نراجع نوع التخزين وعدد الفتحات وسعة الرام الحالية والحد المدعوم، ونفحص صحة القرص إذا الطلب يشمل نقل النظام.'],
  ['نأكد القطعة والسعر', 'نوضح السعة والجيل والتوفر وأجرة التركيب، وأي تجهيز أو نقل للنظام، قبل موافقتك.'],
  ['نركب على طاولة محمية من الكهرباء الساكنة', 'نعزل الطاقة ونفصل البطارية حسب تصميم الجهاز، ثم نثبت القرص أو الرام ونراجع التوصيلات قبل التشغيل.'],
  ['نجهّز النظام حسب الاتفاق', 'إذا تحتاج نقل ويندوز، نراجع صلاحية القرص والإقلاع وتشفير BitLocker إذا كان مفعّل. استنساخ النظام للقرص السليم القابل للقراءة فقط. وإذا اخترت تثبيت نظيف، نوضح أثره على البرامج والملفات قبل البدء.'],
  ['نختبر الإقلاع والاستقرار', 'نتأكد أن BIOS/UEFI والنظام يتعرفون على القطعة والسعة والمواصفات المدعومة. نختبر صحة التخزين وثبات الذاكرة والحرارة بحسب الترقية.'],
];

const faqs = [
  { q: 'هل تركيب SSD فعلاً يسرّع اللابتوب القديم؟', a: 'إذا الهاردسك الميكانيكي هو اللي مأخر الإقلاع وفتح البرامج، إي غالباً تلاحظ فرق بالاستجابة. إذا الجهاز يعلق مع التبويبات لأن الرام ممتلئة، نفحص زيادة الرام بعد، حسب مواصفات الجهاز واستخدامك.' },
  { q: 'شلون أعرف إذا لابتوبي يقبل زيادة RAM أو تركيب M.2 NVMe؟', a: 'دز رقم الموديل على واتساب أو اطلب فحص توافق أولي مجاني في مختبر حولي. نراجع نوع الفتحة وجيل الذاكرة والسعة القصوى، وهل الرام ملحومة أو فيها شق متاح.' },
  { q: 'تنقلون ويندوز للقرص الجديد أو لازم فورمات؟', a: 'نقدر ننقل ويندوز وبرامجه من قرص سليم وقابل للقراءة إذا التشفير والإقلاع يسمحون. وفيه خيار تثبيت نظيف حسب رغبتك. نأكد الخيار والسعر قبل الشغل وننصح بنسخة احتياطية أول.' },
  { q: 'أقدر أرقّي SSD أو RAM لأجهزة MacBook؟', a: 'الترقية تعتمد على الجيل. أجهزة Apple silicon والعديد من موديلات Intel الحديثة فيها ذاكرة أو تخزين مدمج، وبعض الموديلات الأقدم تقبل تبديل التخزين أو الذاكرة. عطنا رقم Axxxx والسنة إن عرفتها عشان نراجع التوافق.' },
  { q: 'ترقّون الرام والـ SSD للكمبيوتر المكتبي ولابتوبات القيمنق؟', a: 'إي، نشتغل على الكمبيوتر أو لابتوب القيمنق اللي عندك. نطابق مواصفات المذربورد ونراجع الحرارة قبل اختيار ترقية تعالج البطء الفعلي.' },
  { q: 'أقدر أجيب قطعة SSD أو RAM بنفسي؟', a: 'إي، نراجع رقم القطعة وتوافقها قبل التركيب. ونقدر نوفر خيار مناسب حسب التوفر بعد ما نأكد معاك السعر الكامل.' },
  { q: 'هل يجي الفني يركّب SSD أو الرام بالبيت بالكويت؟', a: 'الفحص والتركيب يصيرون بالكامل داخل مختبر حولي. نستلم جهازك مجاناً من البيت أو المكتب بكل محافظات الكويت ونوصله لك بعد التركيب والاختبار.' },
  { q: 'هل تركيب SSD والرام عليه ضمان؟', a: `التركيب المكتمل عليه ضمان ${warranty} يوم حسب الشروط. الفحص الأولي مجاني وتطبق سياسة «إذا ما تصلح، ما تدفع» حسب نطاق الخدمة المتفق عليه.` },
];

const light = 'rounded-2xl border border-stone-300 bg-[var(--kcroc-ui-surface-light)] p-4 sm:p-7';
const head = 'text-2xl font-bold leading-snug sm:text-3xl';
const link = 'inline-flex min-h-11 items-center font-bold text-[#8f4f2c] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f4f2c]';

function UpgradePhoto({ src, alt, caption, eager = false }: { src: string; alt: string; caption: string; eager?: boolean }) {
  return (
    <figure className={`min-w-0 overflow-hidden rounded-xl border ${eager ? "border-slate-600 bg-slate-900" : "border-stone-300 bg-[var(--kcroc-ui-surface-light)]"}`}>
      <img src={src} width={1000} height={1000} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" className="block aspect-[4/3] h-auto w-full object-cover" />
      <figcaption className="p-3 text-sm leading-relaxed text-[var(--kcroc-ui-muted-light)]">{caption}</figcaption>
    </figure>
  );
}

export default function ArabicSsdRamUpgradePage() {
  const { trackConversion } = useAnalytics();
  const page = KCROC_GRAPH.pages.find(entity => entity.id === 'page-ar-ssd-ram-upgrade')!;
  const business = KCROC_GRAPH.business!;
  const url = page.seo.canonicalUrl;
  return (
    <div lang="ar-KW" dir="rtl" data-service-layout="arabic" data-arabic-ssd-upgrade className="min-h-screen text-white">
      <SEOEngine entityId={page.id} />
      <SchemaMarkup schema={{
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'Service', '@id': url + '#service', url, name: title, description: intro, serviceType: 'فحص توافق وتركيب تخزين SSD وذاكرة RAM', provider: { '@id': business.websiteUrl + '/#business' }, areaServed: { '@type': 'Country', name: 'الكويت' }, offers: { '@type': 'Offer', name: 'أجرة تركيب SSD أو RAM', priceSpecification: { '@type': 'PriceSpecification', priceCurrency: currency, minPrice: min }, description: 'أجرة تركيب إرشادية. سعر القطعة وتجهيز أو نقل النظام يحسب منفصلاً عند الطلب.' } },
          { '@type': 'FAQPage', '@id': url + '#faq', inLanguage: 'ar-KW', mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
        ],
      }} />
      <div className="mx-auto flex max-w-6xl flex-col gap-7 px-4 py-10 sm:px-6 sm:py-14">
        <nav aria-label="مسار التنقل" className="flex flex-wrap gap-3 text-sm text-slate-200">
          <Link to="/ar" className="underline">الرئيسية</Link><span aria-hidden="true">/</span>
          <Link to="/ar/services" className="underline">الخدمات</Link><span aria-hidden="true">/</span>
          <span aria-current="page">تركيب <bdi>SSD</bdi> وزيادة الرام</span>
        </nav>
        <header data-kcroc-surface="dark" className="rounded-2xl border border-slate-700 bg-slate-950 p-5 sm:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-[1.45fr_1fr]">
            <div>
              <h1 className="text-3xl font-bold leading-snug sm:text-4xl">تركيب <bdi lang="en">SSD</bdi> وزيادة <bdi lang="en">RAM</bdi> لتسريع اللابتوب والكمبيوتر في الكويت</h1>
              <p className="mt-4 leading-loose">{intro}</p>
              <ServiceConversionActions locale="ar" entityId="srv-ssd-ram" whatsappHref={wa} whatsappLabel="دز الموديل عشان نأكد التوافق" showPricing className="mt-5 flex flex-wrap gap-3" />
              <Link to="/ssd-ram-upgrade-kuwait" lang="en" className="mt-3 inline-flex min-h-11 items-center underline underline-offset-4">English service page</Link>
            </div>
            <UpgradePhoto src={IMAGES.upgrades.ssdM2Install.src} alt="تركيب قرص M.2 SSD في لابتوب داخل مختبر KCROC" caption="نفحص واجهة القرص ومقاسه قبل التركيب." eager />
          </div>
          <ul className="mt-5 grid gap-x-5 gap-y-2 border-t border-slate-600 pt-4 text-sm font-bold sm:grid-cols-2 lg:grid-cols-4">
            <li>فحص توافق أولي مجاني</li><li>السعر والمواصفات قبل التركيب</li><li>استلام وتوصيل مجاني بكل الكويت</li><li>ضمان {warranty} يوم على التركيب{KCROC_POLICY.noFixNoFee && <> وسياسة «إذا ما تصلح، ما تدفع» وفق الشروط</>}</li>
          </ul>
        </header>

        <section className={light} data-kcroc-surface="light" data-ar-technical-parity="ssd-ram-upgrade-kuwait" aria-labelledby="ssd-ram-decision">
          <h2 id="ssd-ram-decision" className={head}>جهازك يحتاج SSD أو زيادة رام؟</h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-stone-300">
            <table role="table" className="block w-full text-start leading-7 md:table" aria-labelledby="ssd-ram-decision">
              <thead role="rowgroup" className="sr-only bg-[#f1e7db] md:not-sr-only">
                <tr role="row"><th role="columnheader" scope="col" className="p-3 text-start">المشكلة</th><th role="columnheader" scope="col" className="p-3 text-start">السبب المحتمل</th><th role="columnheader" scope="col" className="p-3 text-start">الترقية المناسبة</th></tr>
              </thead>
              <tbody role="rowgroup" className="block md:table-row-group">
                {decisions.map(row => <tr key={row.symptom} role="row" data-ar-technical-check className="block border-b border-stone-300 p-3 last:border-b-0 md:table-row">
                  <th role="rowheader" scope="row" className="block text-start align-top md:table-cell md:p-3">{row.symptom}</th>
                  <td role="cell" className="mt-1 block align-top text-[var(--kcroc-ui-muted-light)] md:table-cell md:p-3"><strong aria-hidden="true" className="me-2 md:hidden">السبب المحتمل</strong>{row.cause}</td>
                  <td role="cell" className="mt-1 block align-top text-[var(--kcroc-ui-muted-light)] md:table-cell md:p-3"><strong aria-hidden="true" className="me-2 md:hidden">الترقية المناسبة</strong>{row.option}</td>
                </tr>)}
              </tbody>
            </table>
          </div>
          <Link to="/ar/pricing" className={link}>أسعار التركيب المنشورة</Link>
        </section>

        <section className={light} data-kcroc-surface="light" aria-labelledby="ssd-ram-fit">
          <h2 id="ssd-ram-fit" className={head}>شلون نعرف شنو يركب على جهازك؟</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-stone-300 bg-white p-4">
              <dt className="font-bold">التخزين ومقاس القرص</dt>
              <dd className="mt-2 leading-7">شكل <bdi lang="en">M.2</bdi> بروحه ما يحدد الواجهة. نراجع إذا الفتحة تدعم <bdi lang="en">NVMe (PCIe Gen 3 / Gen 4)</bdi> أو <bdi lang="en">M.2 SATA</bdi>، وطول القرص ومفتاح التوصيل، مثل مقاسات <bdi lang="en">2230</bdi> أو <bdi lang="en">2242</bdi> أو <bdi lang="en">2280</bdi>. سرعة القرص تعتمد على الجيل اللي يدعمه المنفذ. الأجهزة الأقدم ممكن تحتاج <bdi lang="en">2.5-inch SATA</bdi> أو كابل وحامل حسب الموديل.</dd>
            </div>
            <div className="rounded-xl border border-stone-300 bg-white p-4">
              <dt className="font-bold">جيل الذاكرة وشقوق الرام</dt>
              <dd className="mt-2 leading-7">نطابق <bdi lang="en">DDR4</bdi> أو <bdi lang="en">DDR5</bdi> أو <bdi lang="en">DDR3L</bdi> ببعض الأجهزة الأقدم، ومقاس <bdi lang="en">SO-DIMM</bdi> للابتوب أو <bdi lang="en">DIMM</bdi> للمكتبي، والسرعة والفولتية والسعة المدعومة. نراجع تركيب زوج مناسب للقناتين إذا اللوحة تدعمها. إذا عندك شرائح بسرعات أو سعات مختلفة، نراجع إعداد الذاكرة اللي يقبله الجهاز وأداء القناتين.</dd>
            </div>
          </dl>
          <p className="mt-4 leading-7">للتصفح الخفيف والمستندات ممكن تكفي 8 جيجابايت. إذا تفتح تبويبات كثيرة مع مكالمات وبرامج أوفيس، 16 جيجابايت تعطيك مجال أكثر، و32 خيار للأعمال الأثقل إذا جهازك يدعمها. نقرر حسب الاستخدام الفعلي.</p>
          <p className="mt-4 leading-7">في الأجهزة النحيفة وماك بوك نراجع الترقية حسب الموديل. بعض أجهزة اللابتوب فيها رام ملحومة أو جزء منها ملحوم مع شق إضافي. في أجهزة <bdi lang="en">Apple silicon</bdi> وكثير من موديلات ماك بوك الحديثة، الذاكرة أو التخزين مدمج وما يقبل الترقية التقليدية. لما تراسلنا، اذكر رقم <bdi lang="en">Axxxx</bdi> والجيل إذا تعرفه.</p>
        </section>

        <section className={light} data-kcroc-surface="light" aria-labelledby="ssd-ram-process">
          <h2 id="ssd-ram-process" className={head}>خمس خطوات للتركيب في مختبر حولي</h2>
          <div className="mt-4 grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <ol className="list-decimal space-y-3 ps-5 leading-7">
              {steps.map(([name, text]) => <li key={name}><h3 className="inline font-bold">{name}.</h3> {text}</li>)}
            </ol>
            <UpgradePhoto src={IMAGES.upgrades.laptopMotherboardDualM2SsdSlots.src} alt="مذربورد لابتوب مفتوح تظهر فيها شرائح الرام والتوصيلات الداخلية" caption="نراجع أماكن التوصيل والفتحات المتاحة قبل تثبيت القطعة." />
          </div>
          <p className="mt-4 leading-7">خذ نسخة احتياطية قبل النقل أو تثبيت النظام متى ما كان القرص سليم. خلك محتفظ بمفتاح استرداد BitLocker إذا كان مفعّل، ومن غير مشاركته على واتساب. فحص القرص المتعطل يحدد إمكانية تركيب قرص جديد وتجهيز النظام عليه.</p>
        </section>

        <section className={light} data-kcroc-surface="light" aria-labelledby="ssd-ram-price">
          <h2 id="ssd-ram-price" className={head}>كم يكلف تركيب SSD أو زيادة الرام؟</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            {[
              ['فحص التوافق', 'مجاني. نبدأ برقم الموديل ونتأكد من الفتحات والسعة في مختبر حولي.'],
              ['أجرة التركيب', labour + '. نوضح تكلفة تجهيز ويندوز أو نقله من قرص سليم بشكل منفصل إذا طلبته.'],
              ['سعر القطعة', 'حسب السعة والجيل والماركة والتوفر. تقدر تجيب قطعتك بعد ما نأكد توافقها، أو نعرض عليك قطعة مناسبة وسعرها.'],
              ['الاستلام والتوصيل', 'مجاني بكل الكويت. التركيب في حولي، شارع ابن خلدون، مجمع الملا، السرداب، محل 19. يومياً من 10 الصبح إلى 10 بالليل.'],
            ].map(([name, text]) => <div key={name} className="rounded-xl border border-stone-300 bg-white p-4"><dt className="font-bold">{name}</dt><dd className="mt-1 leading-7">{text}</dd></div>)}
          </dl>
          <p className="mt-4 leading-7">التركيب البسيط ممكن يخلص بنفس اليوم إذا القطعة متوفرة. تجهيز ويندوز أو نقل نظام كبير ممكن ياخذ لليوم التالي. نأكد المدة بعد فحص توافق الجهاز والقرص.</p>
        </section>

        <section className={light} data-kcroc-surface="light" aria-labelledby="ssd-ram-brands">
          <h2 id="ssd-ram-brands" className={head}>الأجهزة اللي نفحصها للترقية</h2>
          <div className="mt-4 grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <div>
              <p className="leading-7">نفحص اللابتوبات وأجهزة القيمنق والكمبيوتر المكتبي الموجودة عندك، وبعض أجهزة ماك بوك حسب قابلية الموديل للترقية. KCROC مختبر مستقل لشغل الأجهزة خارج ضمان الشركة المصنّعة.</p>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                {SSD_RAM_BRANDS.map(([brand, models]) => <div key={brand} className="border-t border-stone-300 pt-2"><dt className="font-bold"><bdi lang="en">{brand}</bdi></dt><dd className="text-sm leading-7"><bdi lang="en">{models}</bdi></dd></div>)}
              </dl>
            </div>
            <UpgradePhoto src={IMAGES.upgrades.laptopRamSticksComparisonUpgrade.src} alt="شرائح ذاكرة لابتوب للمقارنة قبل ترقية الرام" caption="نطابق الجيل والسعة ومقاس الذاكرة مع الجهاز." />
          </div>
        </section>

        <section className={light} data-kcroc-surface="light" aria-labelledby="ssd-ram-intake">
          <h2 id="ssd-ram-intake" className={head}>دز لنا 3 تفاصيل عشان نراجع التوافق</h2>
          <ol className="mt-3 list-decimal space-y-2 ps-5 leading-7"><li>رقم الموديل أو صورة ملصق الجهاز، وللمكتبي رقم المذربورد إذا تعرفه.</li><li>سعة SSD أو الرام اللي تحتاجها، أو وصف البطء إذا للحين مو متأكد.</li><li>منطقتك بالكويت عشان نرتب الاستلام المجاني.</li></ol>
          <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => trackConversion('whatsapp_click', { cta_name: 'service_body_whatsapp_srv-ssd-ram_ar', button_position: 'body' })} className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#25D366] px-4 font-bold text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f4f2c]"><MessageCircle size={20} aria-hidden="true" /> دز التفاصيل على واتساب</a>
        </section>

        <section className={light} data-kcroc-surface="light" aria-labelledby="ssd-ram-related">
          <h2 id="ssd-ram-related" className={head}>إذا البطء له سبب ثاني</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {SSD_RAM_RELATED_SERVICES.map(({ path, ar: [name, detail] }) => <li key={path} className="rounded-xl border border-stone-300 bg-white px-4 py-2"><Link to={localizedSitePath(path, "ar")} className={link}>{name}</Link><p className="pb-2 text-sm leading-7">{detail}</p></li>)}
          </ul>
        </section>

        <section className={light} data-kcroc-surface="light" aria-labelledby="ssd-ram-faq">
          <h2 id="ssd-ram-faq" className={head}>أسئلة عن تركيب SSD وزيادة الرام</h2>
          <div data-kcroc-faq-list="true" className="mt-4 space-y-3">
            {faqs.map(({ q, a }) => <details key={q} data-kcroc-faq-item="true" className="group px-4">
              <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8f4f2c]"><span>{q}</span><ChevronDown size={20} aria-hidden="true" className="shrink-0 group-open:rotate-180" /></summary>
              <p className="pb-4">{a}</p>
            </details>)}
          </div>
        </section>
      </div>
    </div>
  );
}

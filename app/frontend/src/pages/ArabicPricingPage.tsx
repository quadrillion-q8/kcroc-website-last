import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { SEOEngine } from '../core/components/SEOEngine';
import SchemaMarkup from '../components/seo/SchemaMarkup';
import { KCROC_GRAPH } from '../data/graph';
import { KCROC_POLICY } from '../constants/businessPolicy';
import { IMAGES } from '../constants/images';
import { buildWhatsAppLink } from '../utils/whatsappIntent';

const PRICE_GROUPS = [
  {
    id: 'arabic-pricing-diagnostics',
    jumpLabel: 'الفحص والبرامج',
    title: 'الفحص والبرامج',
    subtitle: 'ابدأ بتحديد المشكلة قبل دفع تكلفة الإصلاح',
    items: [
      { name: 'الفحص والتشخيص الأولي', price: 'مجاني', note: 'تقييم أولي بدون التزام بالإصلاح' },
      { name: 'إعادة تثبيت Windows وضبط النظام', price: '10–15 د.ك', note: 'أجرة الشغل المعتادة. الترخيص والقطع بعرض منفصل. خذ نسخة احتياطية من ملفاتك المتاحة قبل الموافقة على التثبيت النظيف، لأنه ممكن يمسح الملفات والتطبيقات.' },
      { name: 'تبديل مروحة اللابتوب', price: 'السعر بعد الفحص', note: 'نطابق المروحة مع موديل الجهاز ونتأكد من توفر القطعة قبل عرض السعر.' },
      { name: 'استعادة BIOS أو Firmware', price: '20–40 د.ك', note: 'السعر يعتمد على موديل الجهاز وطريقة الاستعادة المدعومة.', secondaryLink: { href: '/guides/ar/bios-uefi-recovery-kuwait', label: 'اقرأ دليل استعادة BIOS وUEFI' } },
    ],
  },
  {
    id: 'arabic-pricing-cooling',
    jumpLabel: 'التبريد وتحسين الأداء',
    title: 'التبريد وتحسين الأداء',
    subtitle: 'للتعامل مع الحرارة والغبار وبطء الأداء',
    items: [
      { name: 'تنظيف اللابتوب وخدمة التبريد', price: '15–20 د.ك', note: 'تنظيف داخلي للابتوبات ويندوز العادية وفحص التهوية، وتبديل المعجون حسب حالة الجهاز.' },
      { name: 'خدمة تبريد Gaming PC', price: '20–30 د.ك', note: 'للبي سي القيمنق المكتبي الكامل. القطع والشغل الإضافي بعرض منفصل.' },
      { name: 'ضبط أداء Gaming PC', price: '20–40 د.ك', note: 'فحص وضبط الإعدادات والأداء' },
      { name: 'تركيب RAM أو SSD', price: `${KCROC_POLICY.ssdRamInstallationLabour.min}–${KCROC_POLICY.ssdRamInstallationLabour.max} د.ك`, note: 'هذي أجرة التركيب. سعر القطعة منفصل، ونأكد إمكانية نقل البيانات من وحدة تخزين سليمة وتكلفته عند الحاجة.' },
    ],
  },
  {
    id: 'arabic-pricing-hardware',
    jumpLabel: 'تبديل القطع والهيكل',
    title: 'تبديل القطع والإصلاحات الميكانيكية',
    subtitle: 'السعر يتأثر بموديل الجهاز وتوفر القطعة',
    items: [
      { name: 'تبديل بطارية اللابتوب', price: 'خارجية من 15 د.ك / داخلية من 25 د.ك', note: 'التركيب مجاني؛ نتأكد من توافق البطارية مع الموديل' },
      { name: 'تبديل كيبورد اللابتوب', price: '10–20 د.ك + القطعة', note: 'قد يختلف العمل حسب تصميم الكيبورد' },
      { name: 'تبديل شاشة اللابتوب وماك بوك', price: 'يبدأ من 30 د.ك + القطعة', note: 'السعر لأجرة التركيب. سعر لوحة شاشة اللابتوب أو تجميعة شاشة الماك بوك منفصل ويتحدد بعد مطابقة الموديل.', secondaryLink: { href: '/ar/macbook-screen-replacement-kuwait', label: 'تفاصيل تبديل شاشة ماك بوك' } },
      { name: 'إصلاح المفصلات والهيكل', price: '15–30 د.ك', note: 'حسب مستوى الكسر وطريقة إعادة التثبيت' },
    ],
  },
  {
    id: 'arabic-pricing-motherboard',
    jumpLabel: 'اللوحة الأم',
    title: 'إصلاح اللوحة الأم والأعطال المتقدمة',
    subtitle: 'تشخيص على مستوى المكونات بدل التخمين',
    items: [
      { name: 'إصلاح منفذ الشحن', price: '20–35 د.ك', note: 'حسب نوع المنفذ والعطل في مسار الطاقة' },
      { name: 'إصلاح مكونات اللوحة الأم', price: '25–60 د.ك', note: 'مثل دوائر الطاقة وMOSFET وبعض الشرائح' },
      { name: 'إصلاح متقدم للوحة الأم', price: '50–90+ د.ك', note: 'أعطال معقدة وعمليات إعادة عمل متقدمة' },
      { name: 'إصلاح أضرار السوائل', price: '35–90+ د.ك', note: 'يتحدد السعر حسب التآكل والدوائر المتضررة' },
      { name: 'إصلاح لوحة MacBook', price: '45–100+ د.ك', note: 'حسب الموديل والعطل وقابلية إصلاح اللوحة' },
    ],
  },
] as const;

type PriceItemName = (typeof PRICE_GROUPS)[number]['items'][number]['name'];

const PRICE_LINKS: Record<PriceItemName, { href: string; label: string }> = {
  'الفحص والتشخيص الأولي': { href: '/ar/computer-repair-kuwait', label: 'تفاصيل خدمة التصليح والفحص' },
  'إعادة تثبيت Windows وضبط النظام': { href: '/ar/windows-installation-kuwait', label: 'تفاصيل فورمات وتنزيل ويندوز' },
  'تبديل مروحة اللابتوب': { href: '/ar/laptop-fan-replacement-kuwait', label: 'تفاصيل تبديل مروحة اللابتوب' },
  'استعادة BIOS أو Firmware': { href: '/ar/bios-repair-kuwait', label: 'تفاصيل تصليح BIOS وUEFI' },
  'تنظيف اللابتوب وخدمة التبريد': { href: '/ar/laptop-cleaning-thermal-paste-kuwait', label: 'تفاصيل تنظيف اللابتوب وتبريده' },
  'خدمة تبريد Gaming PC': { href: '/ar/gaming-pc-cleaning-kuwait', label: 'تفاصيل تنظيف وتبريد بي سي قيمنق' },
  'ضبط أداء Gaming PC': { href: '/ar/gaming-pc-repair-kuwait', label: 'تفاصيل تصليح Gaming PC' },
  'تركيب RAM أو SSD': { href: '/ar/ssd-ram-upgrade-kuwait', label: 'تفاصيل ترقية SSD وRAM' },
  'تبديل بطارية اللابتوب': { href: '/ar/laptop-battery-replacement-kuwait', label: 'تفاصيل تبديل البطارية' },
  'تبديل كيبورد اللابتوب': { href: '/ar/laptop-keyboard-replacement-kuwait', label: 'تفاصيل تبديل الكيبورد' },
  'تبديل شاشة اللابتوب وماك بوك': { href: '/ar/laptop-screen-repair-kuwait', label: 'تفاصيل تبديل شاشة اللابتوب' },
  'إصلاح المفصلات والهيكل': { href: '/ar/laptop-hinge-repair-kuwait', label: 'تفاصيل تصليح المفصلات والهيكل' },
  'إصلاح منفذ الشحن': { href: '/ar/laptop-charging-port-repair-kuwait', label: 'تفاصيل إصلاح منفذ الشحن' },
  'إصلاح مكونات اللوحة الأم': { href: '/ar/motherboard-repair-kuwait', label: 'تفاصيل إصلاح اللوحة الأم' },
  'إصلاح متقدم للوحة الأم': { href: '/ar/motherboard-repair-kuwait', label: 'تفاصيل إصلاح اللوحة الأم' },
  'إصلاح أضرار السوائل': { href: '/ar/laptop-liquid-damage-repair-kuwait', label: 'تفاصيل إصلاح أضرار السوائل' },
  'إصلاح لوحة MacBook': { href: '/ar/macbook-repair-kuwait', label: 'تفاصيل تصليح MacBook' },
};

const PRICE_HIGHLIGHTS = [
  { label: 'الفحص الأولي', price: 'مجاني', note: 'تقييم أولي بدون التزام بالإصلاح', href: '/ar/computer-repair-kuwait' },
  { label: 'أجرة تبديل الشاشة', price: 'من 30 د.ك + الشاشة', note: 'سعر اللوحة يختلف حسب المواصفات والموديل', href: '/ar/laptop-screen-repair-kuwait' },
  { label: 'تبديل بطارية اللابتوب', price: 'خارجية من 15 د.ك / داخلية من 25 د.ك', note: 'التركيب مجاني؛ نتحقق من رقم الموديل وتوافق القطعة', href: '/ar/laptop-battery-replacement-kuwait' },
  { label: 'تركيب SSD أو RAM', price: `من ${KCROC_POLICY.ssdRamInstallationLabour.min} د.ك`, note: 'القطع ونقل البيانات منفصلة عند الحاجة', href: '/ar/ssd-ram-upgrade-kuwait' },
] as const;

const FAQS = [
  {
    q: 'هل الفحص الأولي مجاني؟',
    a: 'نعم، الفحص والتقييم الأولي مجانيان وبدون التزام بالموافقة على الإصلاح. بعد تحديد المشكلة نشرح لك السعر والخطوة المناسبة قبل بدء أي عمل مدفوع.',
  },
  {
    q: 'هل السعر النهائي هو نفسه المذكور في الجدول؟',
    a: 'الأسعار المعروضة هي أسعار بداية أو نطاقات للخدمة. السعر النهائي يعتمد على موديل الجهاز والعطل والقطعة المطلوبة وتوفرها. نعطيك عرض سعر واضحًا قبل بدء الإصلاح.',
  },
  {
    q: 'هل أسعار الشاشة والبطارية تشمل القطعة؟',
    a: 'بطاريات اللابتوب تشمل التركيب المجاني. عندما يظهر بجانب سعر خدمة أخرى «+ القطعة»، فالسعر المعروض لا يشمل تكلفة القطعة. نتحقق من رقم الموديل والتوافق ثم نوضح إجمالي السعر قبل الطلب أو التركيب.',
  },
  {
    q: 'هل توفرون استلامًا وتوصيلًا من كل مناطق الكويت؟',
    a: 'نعم، نوفر استلامًا وتوصيلًا مجانيين من مناطق الكويت. أرسل منطقتك على واتساب لتأكيد موعد الاستلام. المختبر الفعلي موجود في حولي، ومناطق الخدمة ليست فروعًا مستقلة.',
  },
  {
    q: 'كم يستغرق الإصلاح؟',
    a: 'تنجز بعض الإصلاحات الشائعة خلال يوم إلى يومين إذا كانت القطع متوفرة، وقد تحتاج أعطال اللوحة الأم والقطع التي تتطلب طلبًا إلى وقت أطول. نعطيك تقديرًا بعد الفحص.',
  },
  {
    q: 'هل أوافق على الإصلاح قبل أن تبدأوا؟',
    a: 'نعم. نشرح العطل والتكلفة المتوقعة أولًا، ولا يبدأ العمل المدفوع إلا بعد موافقتك على عرض السعر.',
  },
  {
    q: 'هل سعر تبديل الشاشة يشمل الشاشة نفسها؟',
    a: 'لا، السعر الذي يظهر بصيغة «من 30 د.ك + الشاشة» هو أجرة العمل المبدئية، وتضاف تكلفة لوحة الشاشة المتوافقة. المقاس والدقة واللمس ومعدل التحديث ونوع اللوحة وتوفرها كلها عوامل تؤثر في السعر النهائي.',
  },
  {
    q: 'هل يوجد ضمان على الإصلاح؟',
    a: 'في إصلاحات الأجهزة المكتملة المشمولة، الضمان 30 يومًا على القطع اللي بدّلناها والشغل اللي سوّيناه. نوضح لك نطاق الضمان وشروطه قبل الموافقة.',
  },
  {
    q: 'شنو المعلومات المطلوبة للحصول على سعر أدق؟',
    a: 'أرسل نوع الجهاز ورقم الموديل وصورة واضحة للعطل إن أمكن، واشرح متى بدأت المشكلة وهل تعرض الجهاز لسائل أو سقوط. اذكر منطقتك في الكويت إذا كنت تحتاج الاستلام والتوصيل.',
  },
  {
    q: 'هل أسعار MacBook مثل أسعار اللابتوبات العادية؟',
    a: 'ليس بالضرورة؛ تختلف قطع MacBook وطريقة تفكيكها ومستوى إصلاح اللوحة حسب الجيل والموديل والعطل. نعطيك تقديرًا أوليًا ثم نوضح السعر النهائي بعد التشخيص وتأكيد توفر القطعة عند الحاجة.',
  },
  {
    q: 'هل يمكن ضمان الإصلاح في نفس اليوم؟',
    a: 'لا يمكن تأكيد المدة قبل معرفة العطل وتوفر القطع وجدول الاستلام. بعض الإصلاحات البسيطة قد تنجز سريعًا، بينما قد تحتاج أعطال اللوحة الأم أو القطع الخاصة إلى وقت أطول.',
  },
] as const;

const canonicalUrl = 'https://www.computerrepairkuwait.com/ar/pricing';
const business = KCROC_GRAPH.business!;
const waQuote = buildWhatsAppLink('السلام عليكم KCROC، أبي أعرف جم يكلّف التصليح. الموديل: ____. شنو يصير بالجهاز: ____. منطقتي: ____. ممكن تفصّلون لي سعر القطعة وأجرة الشغل والمجموع؟');

const schema = {
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${business.websiteUrl}/ar` },
        { '@type': 'ListItem', position: 2, name: 'أسعار التصليح', item: canonicalUrl },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@type': 'ItemList',
      '@id': canonicalUrl + '#price-highlights',
      name: 'أسعار بداية خدمات تصليح الكمبيوتر واللابتوب في الكويت',
      itemListElement: PRICE_HIGHLIGHTS.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.label,
        description: item.price + ' — ' + item.note,
        url: business.websiteUrl + item.href,
      })),
    },
  ],
};

export default function ArabicPricingPage() {
  return (
    <div data-pricing-page dir="rtl" lang="ar-KW" className="min-h-screen bg-transparent text-slate-100">
      <SEOEngine entityId="page-ar-pricing" />
      <SchemaMarkup schema={schema} />

      <section data-pricing-visual="hero" className="relative overflow-hidden border-b border-slate-800 px-4 pb-12 pt-7 sm:px-6 sm:pb-16 sm:pt-10">
        <div className="relative mx-auto max-w-6xl">
          <nav aria-label="مسار التنقل" className="mb-7 text-sm text-slate-300">
            <Link to="/ar" className="hover:text-cyan-300">الرئيسية</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span aria-current="page" className="text-slate-300">أسعار التصليح</span>
          </nav>

          <div className="max-w-4xl">
            <h1 className="text-3xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              أسعار تصليح الكمبيوتر واللابتوب في الكويت
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
              الفحص الأولي مجاني. بعض <Link to="/ar/laptop-repair-kuwait" className="font-semibold underline underline-offset-4">تصليحات اللابتوب</Link> تبدأ من 15 د.ك و<Link to="/ar/motherboard-repair-kuwait" className="font-semibold underline underline-offset-4">تصليح المذربورد</Link> من 25 د.ك. نبلغك بالسعر الإجمالي مع القطع وأجرة الشغل قبل ما توافق.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a data-premium-action="whatsapp" href={waQuote} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-cyan-500 px-5 py-3 font-black text-slate-950 transition hover:bg-cyan-400">
                اطلب عرض سعر على واتساب
              </a>
              <Link data-premium-action="booking" to="/ar/book" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/60 px-5 py-3 font-bold text-white transition hover:border-cyan-500/50 hover:text-cyan-200">
                اطلب استلام جهازك مجانًا
              </Link>
              <a href="#arabic-pricing-list" className="inline-flex min-h-12 items-center gap-2 rounded-md px-2 text-sm font-bold text-cyan-300 underline underline-offset-4 hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
                شوف قائمة الأسعار <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="arabic-pricing-list">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <h2 id="arabic-pricing-list" tabIndex={-1} className="scroll-mt-32 text-2xl font-black text-white sm:text-4xl">كم يكلف تصليح جهازك؟</h2>
            <p className="mt-3 leading-7 text-slate-400">هذي أسعار البداية والنطاقات الإرشادية لخدمات KCROC بالدينار الكويتي. السعر النهائي يعتمد على الموديل والعطل والقطعة المطلوبة. «+ القطعة» يعني إن سعرها ينحسب فوق أجرة الشغل.</p>
            <p className="mt-3 leading-7 text-slate-300">مثلاً، إذا شاشة اللابتوب انكسرت، أجرة التبديل تبدأ من 30 د.ك وسعر الشاشة ينحسب بروحه. دزّ لنا رقم الموديل الكامل على واتساب وقول لنا إذا الشاشة لمس أو عادية، عشان نحدّد القطعة المناسبة. وإذا اللابتوب يشتغل بس الشاشة سودة، <Link className="underline" to="/ar/laptop-screen-repair-kuwait">شيّك على أعراض عطل الشاشة</Link> قبل لا تطلب تبديلها.</p>
          </div>

          <nav aria-label="أقسام قائمة الأسعار" className="mb-6 flex flex-wrap gap-2">
            {PRICE_GROUPS.map((group) => (
              <a key={group.id} href={`#${group.id}`} className="inline-flex min-h-11 items-center rounded-lg border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm font-bold text-slate-200 hover:border-cyan-500/50 hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
                {group.jumpLabel}
              </a>
            ))}
          </nav>

          <div className="mb-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {PRICE_HIGHLIGHTS.map((item) => (
              <Link key={item.href} to={item.href} className="group rounded-2xl border border-cyan-500/20 bg-slate-900/70 p-5 transition hover:border-cyan-400/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                <span className="block text-sm font-bold text-slate-300 underline underline-offset-4 group-hover:text-cyan-200">{item.label}</span>
                <span className="mt-2 block text-xl font-semibold tabular-nums text-[#efc697]">{item.price}</span>
                <span className="mt-2 block text-sm leading-6 text-slate-400">{item.note}</span>
              </Link>
            ))}
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-2">
            {PRICE_GROUPS.map((group) => (
              <section key={group.id} id={group.id} tabIndex={-1} aria-labelledby={`${group.id}-heading`} className="scroll-mt-32 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/45">
                <div className="border-b border-slate-800 bg-slate-900/70 p-5 sm:p-6">
                  <h3 id={`${group.id}-heading`} className="text-lg font-black text-white sm:text-xl">{group.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{group.subtitle}</p>
                </div>
                <ul className="divide-y divide-slate-800/80">
                  {group.items.map((item) => {
                    const primaryLink = PRICE_LINKS[item.name];
                    const links = 'secondaryLink' in item ? [primaryLink, item.secondaryLink] : [primaryLink];

                    return (
                      <li key={item.name} className="p-5 sm:p-6">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                          <h4 className="font-bold leading-6 text-slate-100">{item.name}</h4>
                          <p className="shrink-0 text-base font-black text-cyan-300 sm:text-end">{item.price}</p>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-slate-400">{item.note}</p>
                        <div className="mt-3 flex flex-wrap gap-x-5">
                          {links.map((link) => (
                            <Link key={link.href} to={link.href} className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-cyan-300 underline-offset-4 hover:text-cyan-200 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                              {link.label} <span aria-hidden="true">←</span>
                            </Link>
                          ))}
                          <a
                            href={buildWhatsAppLink(`السلام عليكم KCROC، أبي أستفسر عن ${item.name}. الموديل: ____. المشكلة: ____. المنطقة: ____. ممكن تأكدون لي السعر الإجمالي مع القطع وأجرة الشغل قبل التصليح؟`)}
                            aria-label={`اسأل عن سعر ${item.name} على واتساب`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-current"
                          >
                            اسأل على واتساب
                          </a>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>

          <p className="mt-6 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm leading-7 text-slate-300 sm:p-5">إذا ما لقيت العطل أو نوع جهازك بالقائمة، أرسل لنا الموديل وصورة العطل إذا تقدر. لأجهزة آبل، شوف <Link to="/ar/macbook-battery-replacement-kuwait" className="font-bold text-cyan-300 underline underline-offset-2 hover:text-cyan-200">سعر تبديل بطارية ماك بوك شامل التركيب</Link>.</p>
        </div>
      </section>


      <section className="border-y border-slate-800 bg-slate-900/30 px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="arabic-pricing-visual-guide">
        <div className="mx-auto max-w-6xl">
          <h2 id="arabic-pricing-visual-guide" className="text-2xl font-black text-white sm:text-3xl">أمثلة على قطع وأعمال التصليح</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {[
              {
                image: IMAGES.laptopHardware.laptopLcdPanelReplacementPart,
                alt: 'لوحة شاشة LCD بديلة لفحص المقاس والتوصيل قبل تبديل شاشة اللابتوب',
                title: 'شاشة اللابتوب',
                desc: 'تتأثر تكلفة الشاشة بالمقاس والدقة واللمس ومعدل التحديث ونوع اللوحة وتوفرها. أجرة العمل تبدأ من 30 د.ك، وتضاف قيمة الشاشة.',
                href: '/ar/laptop-screen-repair-kuwait',
                link: 'شوف تفاصيل تبديل الشاشة',
              },
              {
                image: IMAGES.laptopHardware.laptopDustRemovalCoolingService,
                alt: 'تنظيف الغبار من نظام تبريد اللابتوب لتحسين تدفق الهواء',
                title: 'التبريد والتنظيف الداخلي',
                desc: 'يختلف وقت العمل حسب تصميم الجهاز وحالة المراوح والمشتت الحراري. الغبار والحرارة يستدعيان تشخيصًا قبل تحديد الخدمة المناسبة.',
                href: '/ar/laptop-cleaning-thermal-paste-kuwait',
                link: 'تفاصيل تنظيف اللابتوب وتبريده',
              },
              {
                image: IMAGES.laptopHardware.laptopMotherboardDiagnosticBenchRepair,
                alt: 'تشخيص اللوحة الأم للابتوب على طاولة إصلاح مخصصة',
                title: 'اللوحة الأم والأعطال المتقدمة',
                desc: 'قبل تسعير إصلاح اللوحة نحدد دائرة الطاقة أو المكوّن المتأثر ونقيّم إمكانية إصلاحه بدل استبدال اللوحة كاملة.',
                href: '/ar/motherboard-repair-kuwait',
                link: 'تفاصيل إصلاح اللوحة الأم',
              },
            ].map((item) => (
              <article key={item.href} className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/70">
                <Link to={item.href} className="block overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                  <img src={item.image.src} alt={item.alt} width={item.image.width} height={item.image.height} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover transition duration-300 hover:scale-[1.02]" />
                </Link>
                <div className="p-5">
                  <h3 className="text-lg font-black text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{item.desc}</p>
                  <Link to={item.href} className="mt-4 inline-flex min-h-10 items-center font-bold text-cyan-300 hover:text-cyan-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">{item.link} ←</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="arabic-pricing-cost-factors">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          <div>
            <h2 id="arabic-pricing-cost-factors" className="text-2xl font-black text-white sm:text-3xl">شنو يحدد سعر التصليح؟</h2>
            <p className="mt-4 leading-7 text-slate-300">نفحص الجهاز ونحدد سبب العطل قبل لا نأكد لك السعر النهائي.</p>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
              <li><strong className="text-white">الموديل والجيل:</strong> قد تختلف القطع وطريقة الفك بين جهازين من السلسلة نفسها.</li>
              <li><strong className="text-white">نوع القطعة ومواصفاتها:</strong> مثل شاشة لمس أو OLED أو معدل تحديث مرتفع، أو بطارية ذات رقم قطعة محدد.</li>
              <li><strong className="text-white">أجرة العمل مقابل ثمن القطعة:</strong> أي سعر مكتوب بجانبه «+ القطعة» لا يمثل إجمالي الفاتورة.</li>
              <li><strong className="text-white">مدى الضرر:</strong> قد يحتاج السائل أو الشحن أو اللوحة الأم إلى فحوصات إضافية لتحديد المكونات المتأثرة.</li>
              <li><strong className="text-white">التوفر ووقت التوريد:</strong> نعتمد التوافق قبل طلب القطعة ونوضح لك إن كان الطلب سيؤثر في موعد الإنجاز.</li>
              <li><strong className="text-white">الاختبار بعد الإصلاح:</strong> نحدد العمل المطلوب للتأكد من أن العطل الأساسي عولج، لا أن العرض اختفى مؤقتًا فقط.</li>
            </ul>
          </div>
          <aside className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-7">
            <h3 className="text-xl font-black text-white">شلون تحصل على عرض سعر أدق؟</h3>
            <ol className="mt-5 space-y-4">
              {[
                ['١', 'اكتب نوع الجهاز والموديل أو رقم المنتج الموجود على الملصق.'],
                ['٢', 'اشرح العَرَض ومتى بدأ، وأخبرنا إذا تعرض الجهاز لسائل أو سقوط.'],
                ['٣', 'أرسل صورة واضحة للعطل إن أمكن، واذكر المنطقة داخل الكويت.'],
                ['٤', 'نوضح نتيجة الفحص والسعر قبل بدء أي عمل مدفوع، ولا نبدأ دون موافقتك.'],
              ].map(([number, text]) => (
                <li key={number} className="flex gap-3 text-sm leading-7 text-slate-300">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-cyan-500/30 text-xs font-black text-cyan-300">{number}</span>
                  <span>{text}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4 text-sm leading-7 text-slate-300">مختبر KCROC في حولي، مع استلام وتوصيل مجاني من مناطق الكويت. نؤكد موعد الاستلام حسب المنطقة والتوفر.</p>
          </aside>
        </div>
      </section>

      <section className="border-y border-slate-800 bg-slate-900/30 px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="arabic-pricing-trust">
        <div data-pricing-visual="terms" data-kcroc-surface="light" className="mx-auto max-w-6xl p-5 sm:p-8">
          <h2 id="arabic-pricing-trust" className="text-2xl font-black text-white sm:text-3xl">شروط الفحص والتصليح</h2>
          <dl className="mt-6 grid gap-6 border-y border-slate-800 py-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-sm font-black text-white">فحص أولي مجاني</dt>
              <dd className="mt-2 text-sm leading-7 text-slate-400">تقدر تقرر بعد الفحص إذا تبي تكمل التصليح.</dd>
            </div>
            <div>
              <dt className="text-sm font-black text-white">عرض سعر مكتوب قبل الشغل</dt>
              <dd className="mt-2 text-sm leading-7 text-slate-400">نوضح لك العطل وتكلفة القطع والشغل. نبدأ بعد موافقتك على العرض.</dd>
            </div>
            <div>
              <dt className="text-sm font-black text-white">إذا ما صلحناه، ما تدفع</dt>
              <dd className="mt-2 text-sm leading-7 text-slate-400">إذا كان الضرر شديد وتبيّن إن تصليح الجهاز مو مجدي، ما نحسب أجرة فحص أو شغل.</dd>
            </div>
            <div>
              <dt className="text-sm font-black text-white">ضمان 30 يوم على القطع والشغل</dt>
              <dd className="mt-2 text-sm leading-7 text-slate-400">يشمل الشغل على العطل اللي صلحناه والقطع اللي بدّلناها، حسب شروط التصليح اللي نتفق عليها معاك.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="arabic-pricing-faq">
        <div className="mx-auto max-w-4xl">
          <h2 id="arabic-pricing-faq" className="text-2xl font-black text-white sm:text-3xl">أسئلة شائعة عن أسعار التصليح</h2>
          <div data-kcroc-faq-list="true" className="mt-6 divide-y divide-slate-800 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/45">
            {FAQS.map((item) => (
              <details key={item.q} data-kcroc-faq-item="true" className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 p-5 text-start font-bold sm:p-6 [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-[var(--kcroc-faq-copper)] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                </summary>
                <p className="px-5 pb-5 text-sm leading-7 text-slate-400 sm:px-6 sm:pb-6">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 rounded-3xl border border-cyan-500/20 bg-gradient-to-l from-cyan-500/10 to-slate-900/70 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-black text-white sm:text-3xl">اطلب عرض سعر للتصليح</h2>
            <p className="mt-3 leading-7 text-slate-300">أرسل موديل الجهاز واشرح المشكلة. نأكد لك السعر بعد الفحص.</p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <Link to="/ar/computer-repair-kuwait" className="font-bold text-cyan-300 hover:text-cyan-200">تصليح الكمبيوتر في الكويت</Link>
              <Link to="/ar/laptop-repair-kuwait" className="font-bold text-cyan-300 hover:text-cyan-200">تصليح اللابتوب</Link>
              <Link to="/ar/near-me" className="font-bold text-cyan-300 hover:text-cyan-200">فني كمبيوتر بالقرب مني</Link>
              <Link to="/pricing" className="font-bold text-cyan-300 hover:text-cyan-200">English pricing</Link>
            </div>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:min-w-56">
            <a data-premium-action="whatsapp" href={waQuote} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-cyan-500 px-5 py-3 font-black text-slate-950 hover:bg-cyan-400">اطلب عرض سعر على واتساب</a>
            <Link data-premium-action="booking" to="/ar/book" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-700 px-5 py-3 font-bold text-white hover:border-cyan-500/50">اطلب استلام جهازك مجانًا</Link>
            <a href={`tel:+${business.telephone}`} className="inline-flex min-h-11 items-center justify-center text-sm font-semibold text-slate-300 hover:text-white">اتصل بـ KCROC</a>
          </div>
        </div>
      </section>
    </div>
  );
}

import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ARABIC_PROBLEMS } from '../../data/arabicProblems';

const keyboard = ARABIC_PROBLEMS['laptop-keyboard-not-working'];

const faultPatterns = [
  ['كيبورد اللابتوب كله لا يعمل', 'كيبل شريطي مرتخٍ أو تالف، قفل موصل ZIF، الكيبورد نفسه أو دائرة الإدخال.', 'قارن بكيبورد USB سليم. بالمختبر نفحص الكيبل والموصل ومسار الإدخال، حتى لو زر التشغيل أو التاتش باد شغّال.'],
  ['بعض أزرار الكيبورد لا تعمل', 'صف أو عمود ممكن يشترك بمسار في المصفوفة أو الغشاء، أو يتأثر برطوبة أو توصيل مرتخٍ.', 'سجّل الأزرار المتأثرة. نختبر المصفوفة والكيبل والموصل قبل تحديد إذا تحتاج تبديل.'],
  ['الحروف تتكرر أو الأزرار تعلق', 'بقايا سائل لزجة، تلف مشبك الزر أو تماس داخل غشاء المفاتيح.', 'خل الأزرار بمكانها ولا ترش شي عليها. نراجع آلية الزر ونفحص آثار السوائل والتوصيل.'],
  ['الحروف تطلع غلط أو تظهر أرقام بدلها', 'تخطيط إدخال مختلف أو تفعيل NumLock أو وضع Fn حسب الموديل.', 'بدّل لغة الإدخال وراجع إعدادات القفل أول. إذا الأزرار تسجّل طبيعي، نبدأ بالإعدادات.'],
  ['الكيبورد توقف بعد انسكاب ماي أو قهوة', 'السائل ممكن يوصل من الأزرار للكيبل والموصل أو يتسبب بتآكل بالمذربورد.', 'طفّ الجهاز وافصل الشاحن إذا كان آمن. خله مطفي. نعزل الطاقة ونفحص التآكل تحت التكبير قبل الاختبار.'],
  ['الكيبورد أو التاتش باد مرتفع', 'ممكن بطارية داخلية منتفخة تضغط على الغطاء أو التاتش باد.', 'وقف الاستخدام والشحن ولا تضغط على الغطاء. تواصل معنا أول عشان نرتب التعامل الآمن مع الجهاز.'],
  ['الأزرار تشتغل والإضاءة الخلفية طافية', 'اختصار الإضاءة، كيبل الإضاءة إذا كان منفصل، أو عطل بوحدة الإضاءة أو دائرة تغذيتها.', 'راجع اختصار الإضاءة للموديل. نفحص توافق الكيبورد وكيبل الإضاءة ومسارها إذا استمر العطل.'],
];

const labSteps = [
  ['نسجّل الموديل ونمط العطل', 'نحدد الأزرار اللي ما تستجيب ونراجع تخطيط عربي أو إنجليزي ونوع الإضاءة. نستخدم رقم الموديل الدقيق أو رقم Axxxx للماك بوك مع جيل الجهاز.'],
  ['نفحص كيبل الكيبورد والموصل', 'نعزل الطاقة على طاولة محمية من الكهرباء الساكنة. نفحص سلامة الكيبل الشريطي وقفل موصل ZIF ونقاط التلامس تحت التكبير حسب الموديل.'],
  ['نفحص المصفوفة والقطع اللي تحتها', 'نختبر نمط المفاتيح، ونبحث عن آثار سائل أو تآكل أو ضغط من بطارية منتفخة إذا كان الوصول للقطعة آمن.'],
  ['نتتبع الإدخال على المذربورد عند الحاجة', 'إذا الكيبل والموصل سليمين والكيبورد الاختباري المطابق ما رجّع الإدخال، نفحص المسارات ومتحكم EC أو دائرة الإدخال حسب تصميم الجهاز.'],
  ['نأكد السعر ونختبر بعد التصليح', 'نطابق رقم القطعة والتثبيت والتخطيط والإضاءة قبل الطلب، ونبدأ بعد موافقتك. نختبر كل زر، ومفاتيح Shift وEnter وFn والتاتش باد والإضاءة المدعومة قبل التسليم.'],
];

const repairPrices = [
  ['الفحص الأولي', 'تحديد سبب العطل قبل أي شغل مدفوع.', 'مجاني'],
  ['تبديل كيبورد اللابتوب', 'مطابقة القطعة والتخطيط والإضاءة. التثبيت بالبرشام أو تجميعة الغطاء العلوي له عرض حسب الموديل.', 'من 10 إلى 20 د.ك أجرة تركيب + سعر القطعة'],
  ['بطارية منتفخة', 'تبديل آمن للبطارية وفحص الكيبورد والهيكل بعده. ما في أجرة تركيب منفصلة.', 'بطارية خارجية من 15 د.ك، وداخلية من 25 د.ك'],
  ['أضرار السوائل', 'تنظيف التآكل وإصلاح الدوائر المتأثرة حسب الفحص.', 'من 35 إلى 90 د.ك أو أكثر'],
  ['عطل دائرة الإدخال على المذربورد', 'إصلاح على مستوى المكونات حسب الموديل وقابلية إصلاح اللوحة.', 'لابتوب من 25 إلى 60 د.ك، وماك بوك من 45 إلى 100 د.ك أو أكثر'],
];

const nextSteps = [
  { symptom: 'تلف الكيبورد أو تعذر إصلاح زر مكسور', path: '/ar/laptop-keyboard-replacement-kuwait', label: 'تبديل كيبورد اللابتوب والأسعار والتخطيط' },
  { symptom: 'وصل سائل تحت الكيبورد', path: '/ar/laptop-liquid-damage-repair-kuwait', label: 'فحص وتصليح أضرار السوائل' },
  { symptom: 'الغطاء أو التاتش باد ارتفع', path: '/ar/laptop-battery-replacement-kuwait', label: 'فحص وتبديل بطارية اللابتوب' },
  { symptom: 'الفحص حدّد العطل بمسار الإدخال', path: '/ar/motherboard-repair-kuwait', label: 'تصليح المذربورد على مستوى المكونات' },
  { symptom: 'عطل كيبورد أو تراك باد في ماك بوك', path: '/ar/macbook-keyboard-trackpad-replacement-kuwait', label: 'فحص كيبورد وتراك باد ماك بوك' },
];

const brands = [
  ['Dell', 'Inspiron, XPS, Latitude, Vostro, G Series, Alienware'],
  ['HP', 'Pavilion, Envy, Spectre, EliteBook, ProBook, Victus, OMEN'],
  ['Lenovo', 'IdeaPad, ThinkPad, Yoga, Legion, LOQ'],
  ['ASUS', 'VivoBook, ZenBook, ROG, TUF'],
  ['Acer', 'Aspire, Swift, Nitro, Predator'],
  ['MSI', 'Modern, Prestige, Katana, Stealth, Raider'],
  ['Apple', 'MacBook Air, MacBook Pro'],
];

const labPhotos = [
  { src: '/images/gallery/laptop-keyboard-replacement-removed-keyboard-top-case-kuwait.webp', size: 1080, alt: 'كيبورد لابتوب مفصول عن الغطاء العلوي في مختبر KCROC بحولي', caption: 'كيبورد مفصول عن الغطاء العلوي. طريقة فكه وتثبيته تختلف حسب الموديل.' },
  { src: '/images/gallery/dell-vostro-palmrest-touchpad-synaptics-underside.webp', size: 1400, alt: 'الوجه الداخلي للغطاء العلوي للابتوب Dell Vostro وتوصيلة التاتش باد', caption: 'داخل غطاء لابتوب Dell Vostro. نفحص التوصيلات والأجزاء القريبة من الكيبورد حسب تصميم الجهاز.' },
];

const panel = 'min-w-0 rounded-2xl border border-slate-700 bg-slate-900/50 p-4 sm:p-7';
const heading = 'mb-4 text-2xl font-bold leading-snug text-white';
const textLink = 'inline-flex min-h-11 items-center font-bold text-cyan-300 underline underline-offset-4';

export default function ArabicKeyboardDiagnostics({ actions }: { actions: ReactNode }) {
  return <>
    <section className={panel} data-problem-editorial-panel="quick-answer">
      <h2 className={heading}>كيبورد اللابتوب لا يعمل: شنو تفحص أول؟</h2>
      <div className="grid gap-3 md:grid-cols-3">
        {[
          ['إذا انكب سائل أو ارتفع الغطاء', keyboard.caution],
          ['جرّب كيبورد USB شغّال', 'إذا الكيبورد الخارجي يكتب والداخلي ما يستجيب، نضيّق الفحص على الكيبورد الداخلي والكيبل والموصل ودائرة الإدخال.'],
          ['قارن الإدخال قبل دخول النظام', 'إذا مفاتيح الجهاز تشتغل في قائمة التشخيص أو BIOS/UEFI المدعومة وتوقف داخل النظام، راجع اللغة والتخطيط وإعدادات سهولة الوصول أول.'],
        ].map(([title, description], index) => (
          <div key={title} className={index === 0 ? 'rounded-xl border border-rose-400 p-4 ring-1 ring-inset ring-rose-700/40' : 'rounded-xl border border-slate-700 p-4'}>
            <h3 className="mb-2 font-bold text-white">{title}</h3>
            <p className="leading-relaxed">{description}</p>
          </div>
        ))}
      </div>
    </section>

    <section className={panel} data-problem-editorial-panel="diagnostic-path">
      <h2 className={heading}>حدد نمط العطل في كيبورد اللابتوب</h2>
      <div className="rounded-xl border border-slate-700">
        <table aria-label="أعراض أعطال الكيبورد والأسباب المحتملة والخطوة التالية" className="w-full table-fixed text-sm leading-relaxed sm:text-base">
          <thead className="bg-slate-800 text-white">
            <tr><th scope="col" className="w-[26%] p-2 text-start sm:p-3">العَرَض</th><th scope="col" className="w-[34%] p-2 text-start sm:p-3">السبب المحتمل</th><th scope="col" className="p-2 text-start sm:p-3">الخطوة التالية</th></tr>
          </thead>
          <tbody>
            {faultPatterns.map(([symptom, cause, next]) => (
              <tr key={symptom} data-diagnostic-row className="border-t border-slate-700 align-top">
                <th scope="row" className="break-words p-2 text-start text-white sm:p-3">{symptom}</th>
                <td className="break-words p-2 sm:p-3">{cause}</td>
                <td className="break-words p-2 sm:p-3">{next}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    <section className={panel} data-problem-editorial-panel="safe-checks">
      <h2 className={heading}>خطوات فحص آمنة قبل التصليح</h2>
      <p className="mb-3">جرّب هالخطوات إذا ما صار انسكاب وما في انتفاخ أو ارتفاع بالغطاء.</p>
      <ol className="list-decimal space-y-2 ps-6 leading-relaxed">{keyboard.checks.map(check => <li key={check}>{check}</li>)}</ol>
      <p className="mt-4 rounded-xl border border-rose-400 p-4 ring-1 ring-inset ring-rose-700/40 leading-relaxed">
        <strong>بعد الانسكاب:</strong> لا تعيد التشغيل للتجربة، ولا تستخدم سشوار أو رز أو ترش منظف أو كحول على الأزرار. لا تقلع غطاء الزر بأداة حادة، لأن مشبكه ممكن ينكسر.
      </p>
    </section>

    <section className={panel} data-problem-editorial-panel="lab">
      <h2 className={heading}>شلون نفحص كيبورد اللابتوب في مختبر حولي؟</h2>
      <ol className="list-decimal space-y-3 ps-6 leading-relaxed">
        {labSteps.map(([step, detail]) => <li key={step}><strong className="text-white">{step}.</strong> {detail}</li>)}
      </ol>
      <div className="mt-5 grid items-start gap-4 sm:grid-cols-2">
        {labPhotos.map(photo => (
          <figure key={photo.src} className="overflow-hidden rounded-xl border border-slate-700">
            <img src={photo.src} alt={photo.alt} width={photo.size} height={photo.size} loading="lazy" decoding="async" className="block aspect-[4/3] h-auto w-full object-cover" />
            <figcaption className="p-3 text-sm leading-relaxed">{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
      <Link to="/ar/gallery" className={textLink}>صور أعمال مختبر حولي</Link>
    </section>

    <section className={panel} data-problem-editorial-panel="price-estimates">
      <h2 className={heading}>كم تكلفة تصليح كيبورد اللابتوب في الكويت؟</h2>
      <div className="rounded-xl border border-slate-700">
        <table aria-label="سعر الفحص ومسارات إصلاح الكيبورد" className="w-full table-fixed text-sm leading-relaxed sm:text-base">
          <thead className="bg-slate-800 text-white">
            <tr><th scope="col" className="w-[28%] p-2 text-start sm:p-3">نتيجة الفحص</th><th scope="col" className="w-[40%] p-2 text-start sm:p-3">الشغل المطلوب</th><th scope="col" className="p-2 text-start sm:p-3">السعر الإرشادي</th></tr>
          </thead>
          <tbody>
            {repairPrices.map(([result, work, price]) => (
              <tr key={result} className="border-t border-slate-700 align-top">
                <th scope="row" className="break-words p-2 text-start text-white sm:p-3">{result}</th>
                <td className="break-words p-2 sm:p-3">{work}</td>
                <td className="break-words p-2 sm:p-3">{price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 leading-relaxed">نأكد السعر والمدة بعد الفحص ومعرفة الموديل وتوفر القطعة. الإصلاح المكتمل عليه ضمان 30 يوم، وتطبق سياسة «إذا ما تصلّح، ما تدفع» وفق الشروط.</p>
    </section>

    <section className={panel} data-problem-editorial-panel="brands-covered">
      <h2 className={heading}>ماركات اللابتوب اللي نفحص كيبوردها</h2>
      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {brands.map(([brand, models]) => (
          <div key={brand} className="rounded-xl border border-slate-700 p-3">
            <dt className="font-bold text-white"><bdi lang="en">{brand}</bdi></dt>
            <dd className="text-sm leading-relaxed"><bdi lang="en">{models}</bdi></dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 leading-relaxed">في بعض الأجهزة الكيبورد قطعة بروحه، وفي غيرها يكون مثبّت بالبرشام أو مدمج مع الغطاء العلوي. نحدد طريقة التثبيت حسب الجيل والموديل. KCROC مختبر مستقل للإصلاح خارج ضمان الشركة المصنّعة.</p>
    </section>

    <section className={panel} data-problem-editorial-panel="services" data-diagnostic-service-links="laptop-keyboard-not-working">
      <h2 className={heading}>الخطوة التالية حسب نتيجة الفحص</h2>
      <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {nextSteps.map(({ symptom, path, label }) => <li key={path} className="border-t border-slate-700 pt-3"><p>{symptom}</p><Link to={path} className={textLink}>{label}</Link></li>)}
        <li className="border-t border-slate-700 pt-3"><p>تشخيص أعطال أجهزة Apple</p><Link to="/ar/macbook-repair-kuwait" className={textLink}>تصليح ماك بوك في حولي</Link></li>
      </ul>
    </section>

    <section className={panel} data-problem-editorial-panel="whatsapp-triage">
      <h2 className={heading}>دز لنا 3 تفاصيل على واتساب</h2>
      <ol className="mb-4 list-decimal space-y-2 ps-6 leading-relaxed">
        <li>الموديل الدقيق أو صورة الكيبورد وملصق الموديل إذا تقدر تصورهم بأمان.</li>
        <li>وصف العطل. اذكر الأزرار المتأثرة وأي انسكاب أو انتفاخ، واذكر التخطيط والإضاءة اللي تحتاجهم إذا كان المطلوب تبديل.</li>
        <li>منطقتك بالكويت عشان نرتب الاستلام والتوصيل المجاني من البيت أو المكتب.</li>
      </ol>
      <p className="mb-4 leading-relaxed">الفحص والتصليح في <Link to="/ar/computer-repair-hawalli" className="text-cyan-300 underline">مختبر حولي</Link>، شارع ابن خلدون، مجمع الملا، السرداب، محل 19. يوميًا من 10 الصبح إلى 10 بالليل.</p>
      {actions}
    </section>
  </>;
}

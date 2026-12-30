// File: app/frontend/src/pages/ArabicChargingTroubleshootingPage.tsx
// Arabic diagnostic hub for the distinct "plugged in, not charging" search intent.
// Keep this page diagnostic-first; the charging-port service page owns physical port-repair intent.

import React, { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  PlugZap,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { COMMERCIAL as KCROC_GRAPH } from '../data/commercial.generated';
import { SEOEngine } from '../core/components/CommercialSEO';
import SchemaMarkup from '../components/seo/SchemaMarkup';
import { useAnalytics } from '../core/analytics/AnalyticsProvider';

import './ArabicChargingTroubleshootingPage.css';

const business = KCROC_GRAPH.business!;
const heading = 'اللابتوب متصل بالشاحن ولا يشحن؟ فحص وتصليح في الكويت';
const intro = 'اللابتوب ما يشحن أو البطارية ثابتة على صفر؟ حتى لو الشحن يقطع مع حركة السلك أو الجهاز يطفي أول ما تفصل الشاحن، نفحص الشاحن والمدخل والبطارية ودائرة الشحن في مختبر KCROC بحولي قبل اقتراح أي قطعة. الاستلام والتوصيل مجاني من كل محافظات الكويت.';
const lightPanel = 'charging-paper mt-10 rounded-2xl border border-stone-300 p-4 sm:p-7';
const lightHeading = 'text-2xl font-bold leading-snug sm:text-3xl';
const laptopBatteryPrice = 'خارجية من 15 د.ك، وداخلية من 25 د.ك';
const chargingPortPrice = 'من 20 إلى 35 د.ك';
const chargingCircuitPrice = 'من 35 د.ك';
const macBookBatteryPrice = 'أجرة التركيب من 8 د.ك وسعر البطارية منفصل';

const FAQ = [
  {
    q: 'ليش اللابتوب متصل بالشاحن ولا يشحن والبطارية ثابتة على 0%؟',
    a: 'عند 0% نفحص هل الجهاز يتعرّف على الشاحن وهل يصل تيار للبطارية، خصوصاً إذا يطفي أول ما تفصل السلك. السبب ممكن يكون الشاحن أو المدخل أو البطارية أو دائرة الشحن. إذا النسبة ثابتة عند 60% أو 80% والجهاز يشتغل طبيعي، راجع حد حماية البطارية أول.',
  },
  {
    q: 'إذا ظهرت رسالة AC Adapter Wattage and Type Cannot Be Determined في Dell، هل المنفذ خربان؟',
    a: 'ليس بالضرورة. بعض موديلات Dell وHP تقرأ قدرة الشاحن من سنّ تعريف في القابس أو من مسار التعريف PS_ID. قد يكون الخلل في الشاحن نفسه، أو السنّ، أو مدخل DC، أو مسار التعريف على اللوحة الأم. وقد يحد الجهاز من الأداء أو يوقف الشحن عندما لا يتعرّف على المحول. لا تحاول تعديل السنّ بدبوس؛ نختبر بشاحن متوافق ونفحص المسار حسب تصميم الموديل.',
  },
  {
    q: 'اللابتوب يشحن فقط إذا حرّكت السلك أو ضغطت عليه بزاوية، شنو أسوي؟',
    a: 'أوقف تحريك السلك أو الضغط عليه فوراً. هذا العرض قد ينتج عن تآكل الموصل الداخلي أو ارتخاء قواعد المنفذ أو تشقق نقاط اللحام. الاستمرار في ليّ القابس قد يزيد الضرر أو يسبب حرارة وشرراً أو يقتلع نقاط التوصيل من اللوحة. افصل الشاحن إذا كان ذلك آمناً، وصوّر المنفذ من الخارج لإرسال الصورة مع رقم الموديل.',
  },
  {
    q: 'هل كل شاحن USB-C يقدر يشحن أي لابتوب؟',
    a: 'لا. يجب أن يدعم منفذ الجهاز نفسه إدخال الطاقة عبر USB-C، وأن يدعم الشاحن والكابل بروتوكول USB Power Delivery والقدرة المطلوبة بالواط. شاحن هاتف بقدرة 20W أو 30W غالباً لا يكفي لجهاز يتطلب 65W أو 100W أو أكثر، وبعض منافذ USB-C مخصصة للبيانات فقط. استخدم مواصفات الشاحن والكابل الموصى بها لموديلك، ولا تعتمد على شكل القابس وحده.',
  },
  {
    q: 'هل مشكلة الشحن في MacBook ممكن تكون من شريحة USB-C وليس البطارية؟',
    a: 'نعم، بحسب الجيل ورقم اللوحة. قد تشمل نقاط الفحص متحكمات تفاوض USB-C Power Delivery مثل CD3215 أو CD3217 أو SN2600، إضافة إلى دائرة تنظيم الشحن مثل ISL9239 أو ISL9240 في بعض التصاميم. وجود اسم شريحة في هذا الدليل لا يعني أنها موجودة في كل MacBook؛ نحدد القطعة ومسار الطاقة من رقم الموديل واللوحة والقياسات.',
  },
  {
    q: 'هل يجي الفني يصلح مشكلة الشحن بالبيت في الكويت؟',
    a: 'لا، الفحص والتصليح يصيرون في مختبر KCROC بحولي، شارع ابن خلدون، مجمع الملا، السرداب، محل 19. نرتب استلام وتوصيل مجاني من البيت أو المكتب في كل محافظات الكويت.',
  },
  {
    q: 'شنو أقدر أفحص بنفسي بدون مخاطرة قبل إرسال الجهاز؟',
    a: 'جرّب مقبس حائط آخر، وتأكد من إحكام توصيل الشاحن من الطرفين، واستخدم الشاحن والكابل المتوافقين مع موديلك. راجع إعدادات حد الشحن في Lenovo Vantage أو MyASUS أو برامج الشركة، وأنشئ تقرير البطارية المدمج في Windows بالأمر powercfg /batteryreport. افحص المنفذ بالنظر فقط. لا تدخل دبوساً أو عوداً أو أداة معدنية، ولا تفتح الجهاز أو تحدّث BIOS أثناء عدم استقرار الطاقة. أوقف الاستخدام إذا ظهرت انتفاخات أو حرارة غير طبيعية أو رائحة احتراق.',
  },
  {
    q: 'كم يكلف فحص أو إصلاح مشكلة الشحن في الكويت؟',
    a: `الفحص الأولي مجاني. إصلاح مدخل الشحن عادةً ${chargingPortPrice}. بطارية اللابتوب ${laptopBatteryPrice} مع تركيب مجاني. بطارية MacBook لها تسعيرة منفصلة: ${macBookBatteryPrice}. إصلاح دائرة الشحن ${chargingCircuitPrice}. نأكد السعر بعد الفحص وقبل أي شغل مدفوع.`,
  },
];

const symptomRows = [
  {
    symptom: 'النسبة ثابتة عند 60% أو 80% رغم ظهور الشاحن',
    causes: 'قد يكون حد حماية البطارية مفعّلاً في Lenovo Vantage أو MyASUS أو BIOS أو ميزة الشحن المحسّن في macOS.',
    risk: 'منخفضة غالباً',
    action: 'راجع إعدادات حماية البطارية أولاً قبل طلب تبديلها.',
  },
  {
    symptom: 'النسبة ثابتة عند 0%، والجهاز ينطفئ عند فصل الشاحن',
    causes: 'احتمال تدهور خلايا البطارية أو قفل BMS، أو خلل في BATFET أو آيسي الشحن أو خط اتصال SMBus.',
    risk: 'متوسطة إلى عالية',
    action: 'لا تشترِ بطارية بالتجربة؛ يلزم اختبار البطارية ومسار الطاقة والاتصال على اللوحة.',
  },
  {
    symptom: 'AC Adapter Wattage and Type Cannot Be Determined',
    causes: 'قد يكون الشاحن أو سنّ التعريف PS_ID أو مدخل DC أو مسار التعريف على اللوحة.',
    risk: 'متوسطة',
    action: 'اختبر بشاحن أصلي أو متوافق معروف السلامة. لا تحاول تقويم السنّ بأداة.',
  },
  {
    symptom: 'الشحن يبدأ ويتوقف عند لمس الكابل أو تحريكه',
    causes: 'ارتخاء أو تآكل داخل المنفذ، أو تشقق نقاط اللحام أو تلف قواعد التثبيت.',
    risk: 'عالية',
    action: 'توقف عن تحريك القابس؛ الفحص يحدد هل يلزم إصلاح المنفذ أو استبداله.',
  },
  {
    symptom: 'USB-C متصل لكن اللابتوب لا يشحن أو يشحن ببطء',
    causes: 'شاحن أو كابل بقدرة غير كافية، منفذ لا يدعم إدخال الطاقة، أو خلل في تفاوض USB-PD أو متحكمه.',
    risk: 'متوسطة إلى عالية',
    action: 'استخدم شاحناً وكابلاً متوافقين ومنفذاً يدعم الشحن حسب دليل الجهاز؛ لا تفترض أن كل منفذ USB-C للشحن.',
  },
  {
    symptom: 'يشحن في الاستخدام الخفيف ويتوقف أو تنخفض النسبة أثناء الألعاب',
    causes: 'قدرة محول أقل من احتياج الجهاز تحت الحمل، أو هبوط في خرج الشاحن، أو حرارة في دائرة الطاقة.',
    risk: 'متوسطة',
    action: 'طابق قدرة المحول بالواط مع مواصفات الجهاز، واطلب فحصاً إذا استمر الخلل مع الشاحن الصحيح.',
  },
  {
    symptom: 'لمبة الشاحن تنطفئ فور توصيله باللابتوب',
    causes: 'قد تدخل حماية القصر في الشاحن بسبب تماس في مدخل الطاقة أو على أحد خطوط اللوحة.',
    risk: 'حرجة',
    action: 'افصل الشاحن ولا تعاود توصيله للتجربة؛ يلزم فحص متخصص قبل إعادة تشغيل الجهاز.',
  },
];

const brandRows = [
  { brand: 'Dell', models: 'Inspiron, XPS, Latitude, G Series', symptom: 'اللابتوب ما يشحن أو تظهر رسالة أن نوع الشاحن وقدرته غير معروفين.', check: 'نجرّب محولاً متوافقاً ونفحص قراءة القدرة. في موديلات القابس الدائري المتوافقة نفحص سن تعريف الشاحن (Center-Pin ID) ومدخل الطاقة ومسار التعريف على اللوحة.' },
  { brand: 'HP', models: 'Pavilion, Envy, Spectre, EliteBook, Victus', symptom: 'لمبة الشحن تومض والبطارية ثابتة، أو الشحن يقطع.', check: 'نراجع خرج المحول ونوع المدخل. في الموديلات اللي تدعم Smart Pin نفحص سن التعريف، ثم نفحص البطارية ودائرة الشحن حسب الموديل.' },
  { brand: 'Lenovo', models: 'IdeaPad, ThinkPad, Yoga, Legion', symptom: 'شاحن Slim Tip أو USB-C يقطع، أو قدرة الشاحن أقل من المطلوب.', check: 'نطابق الواط والمنفذ المدعوم. نفحص ثبات مدخل Slim Tip أو تفاوض USB Power Delivery والكابل في موديلات USB-C.' },
  { brand: 'ASUS / Acer / MSI', models: 'VivoBook, ROG, Aspire, Nitro, Katana', symptom: 'اللابتوب يشحن بزاوية معيّنة أو تنزل النسبة وقت اللعب.', check: 'نقيس استقرار خرج المحول تحت الحمل ونفحص مدخل الطاقة ونقاط تثبيته. إذا المدخل والخرج سليمين، نفحص دائرة الشحن على المذربورد.' },
  { brand: 'Apple MacBook', models: 'MacBook Air, MacBook Pro', symptom: 'الماك بوك لا يشحن أو يظهر Not Charging رغم توصيل USB-C أو MagSafe.', check: 'نراجع حالة البطارية وحد الشحن ونختبر الشاحن والكابل والمدخل حسب الجيل. نتابع تفاوض الشحن ودائرة الطاقة بالقياس إذا احتجنا.' },
];

const repairPaths = [
  { symptom: 'المدخل مكسور أو الشحن يقطع مع الحركة', links: [['/ar/laptop-charging-port-repair-kuwait', 'تصليح مدخل الشحن']] },
  { symptom: 'البطارية تالفة أو منتفخة أو تفضى بسرعة', links: [['/ar/laptop-battery-replacement-kuwait', 'بطارية لابتوب Windows'], ['/ar/macbook-battery-replacement-kuwait', 'بطارية ماك بوك']] },
  { symptom: 'خلل دائرة الشحن على المذربورد', links: [['/ar/motherboard-repair-kuwait', 'تصليح المذربورد']] },
  { symptom: 'الشحن وقف بعد انسكاب ماي أو قهوة', links: [['/ar/laptop-liquid-damage-repair-kuwait', 'تصليح أضرار السوائل']] },
];

function ChargingTable({ labelledBy, columns, rows }: {
  labelledBy: string;
  columns: string[];
  rows: { key: string; heading: ReactNode; cells: ReactNode[] }[];
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-stone-300">
      <table role="table" aria-labelledby={labelledBy} className="charging-table text-sm leading-7 md:text-base">
        <thead role="rowgroup">
          <tr role="row">
            {columns.map(label => <th key={label} scope="col" role="columnheader">{label}</th>)}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map(row => (
            <tr key={row.key} role="row">
              <th scope="row" role="rowheader" className="font-bold">{row.heading}</th>
              {row.cells.map((cell, index) => (
                <td key={columns[index + 1]} role="cell">
                  <span aria-hidden="true" className="me-2 font-bold md:hidden">{columns[index + 1]}</span>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const safeChecks = [
  {
    title: '١. استبعد حد الشحن البرمجي',
    body: 'إذا توقف الشحن عند 60% أو 80% والجهاز يعمل طبيعياً، فقد تكون هذه ميزة إطالة عمر البطارية وليست عطلاً مادياً.',
    bullets: [
      'Lenovo: افتح Lenovo Vantage وراجع Conservation Mode أو إعدادات حدود الشحن.',
      'ASUS: افتح MyASUS وراجع Battery Health Charging؛ قد يحدد الوضع المتوازن أو وضع العمر الأقصى سقفاً للشحن.',
      'Dell وHP: راجع Dell Power Manager أو HP Support Assistant أو إعدادات Battery Care في BIOS.',
      'MacBook: راجع System Settings ثم Battery؛ قد يؤخر Optimized Battery Charging اكتمال الشحن مؤقتاً.',
    ],
  },
  {
    title: '٢. اقرأ تقرير البطارية من Windows',
    body: 'افتح Command Prompt واكتب powercfg /batteryreport ثم اضغط Enter. ينشئ Windows تقريراً محلياً يوضح بيانات البطارية المسجلة.',
    bullets: [
      'قارن Design Capacity بالسعة Full Charge Capacity؛ انخفاض السعة الفعلية بشكل كبير قد يشير إلى تدهور البطارية.',
      'راجع Battery Capacity History وRecent Usage بحثاً عن تغيرات واضحة أو انقطاعات.',
      'التقرير مؤشر تشخيصي وليس حكماً نهائياً؛ قد تكون المشكلة في مسار الشحن حتى لو ظهرت بيانات البطارية.',
    ],
  },
  {
    title: '٣. تحقق من الشاحن والكابل والمقبس',
    body: 'جرّب مقبس حائط مباشر، وتأكد أن خرج الشاحن وقدرته بالواط متوافقان مع ملصق الجهاز أو مواصفات الشركة.',
    bullets: [
      'لا تعتمد على تطابق رأس USB-C؛ تحقق أن الموديل يدعم الشحن من هذا المنفذ.',
      'قد لا يكفي شاحن الهاتف أو كابل غير مصنف للقدرة المطلوبة لجهاز يحتاج 65W أو 100W أو 140W.',
      'في Dell وHP وبعض الموديلات الأخرى، قد يمنع تعطل تعريف الشاحن التعرف على قدرته حتى لو كان الجهاز يتلقى بعض الطاقة.',
    ],
  },
  {
    title: '٤. افحص المنفذ بالنظر فقط',
    body: 'افصل الشاحن وانظر بضوء الهاتف إلى القابس والمنفذ من الخارج، دون إدخال أي شيء أو محاولة تحريك الأجزاء الداخلية.',
    bullets: [
      'لاحظ إن كان سنّ التعريف الأوسط مائلاً أو مفقوداً في الشواحن التي تستخدمه.',
      'لاحظ إن كان لسان USB-C الداخلي معوجاً أو متآكلاً أو إن كان القابس لا يثبت بشكل طبيعي.',
      'إذا كان المنفذ ساخناً أو متفحماً أو يصدر شرراً، توقف عن استخدامه ولا تعاود توصيل الشاحن.',
    ],
  },
];

const labChecks = [
  {
    title: 'اختبار الشاحن وتفاوض USB-C Power Delivery',
    body: 'نبدأ بقياس خرج الشاحن وفحص الكابل. وفي الأجهزة التي تشحن عبر USB-C نراقب تفاوض الطاقة؛ يبدأ الاتصال عادة بجهد أساسي ثم ينتقل إلى ملف جهد وقدرة يدعمه الشاحن والجهاز. تعطل التفاوض قد يوجّه الفحص إلى المنفذ أو متحكم PD، مثل CD3215 أو CD3217 أو SN2600 أو RTS5455 في بعض التصاميم.',
  },
  {
    title: 'تتبع بوابات الدخول وآيسي الشحن',
    body: 'إذا كان مصدر الطاقة والمنفذ يعملان، نتتبع مسار الطاقة عبر عناصر الحماية مثل ACFET وRBFET ومقاومات قياس التيار إلى آيسي الشحن وخط الطاقة الرئيسي. قد تظهر شرائح مثل ISL9239 أو ISL9240 أو BQ24780S أو BQ25710 بحسب الشركة ورقم اللوحة؛ هذه أمثلة وليست قائمة قطع موحدة لكل الأجهزة.',
  },
  {
    title: 'فحص اتصال البطارية الذكية SMBus وPS_ID',
    body: 'قد تكون البطارية سليمة لكن المتحكم لا يستطيع قراءة بياناتها بسبب خلل في خط SMBus مثل SDA أو SCL أو مقاومة أو دايود حماية، أو بسبب انقطاع مسار تعريف الشاحن PS_ID في بعض الأجهزة. نتحقق من الاتصال والقياسات قبل الحكم على البطارية أو المذربورد.',
  },
  {
    title: 'عزل حالة الخلايا ودائرة الحماية BMS',
    body: 'نقيس جهد البطارية وسلوكها تحت الحمل ونراجع استجابتها للشحن، ونفحص مؤشرات الانتفاخ أو التلف. عند الحاجة نستخدم الملتيميتر وعدادات USB-C والمجهر والكاميرا الحرارية لتحديد موضع الخلل؛ قرار التبديل يعتمد على نتيجة الفحص الفعلية.',
  },
];

const priceRows = [
  { route: 'فحص وتشخيص مبدئي', scope: 'تحديد ما إذا كان السبب من الشاحن أو المنفذ أو البطارية أو دائرة الطاقة.', price: 'مجاناً (0 د.ك)', href: '/ar/contact', label: 'التواصل مع KCROC' },
  { route: 'فحص أو تبديل الشاحن', scope: 'عند ثبوت ضعف خرج الشاحن أو عدم توافقه مع متطلبات الموديل؛ نختبر المحول والكابل قبل اقتراح البديل.', price: 'حسب الموديل والتوفر', href: '/ar/laptop-charger-replacement-kuwait', label: 'فحص وتبديل الشاحن' },
  { route: 'إصلاح أو تبديل مدخل الشحن', scope: 'عند ثبوت تلف DC Jack أو USB-C أو نقاط تثبيته ولحامه.', price: chargingPortPrice, href: '/ar/laptop-charging-port-repair-kuwait', label: 'خدمة مدخل الشحن' },
  { route: 'بطارية اللابتوب', scope: 'عند ثبوت تدهور البطارية وسلامة دائرة الشحن؛ التركيب مجاني والسعر حسب الموديل والتوفر.', price: laptopBatteryPrice, href: '/ar/laptop-battery-replacement-kuwait', label: 'تبديل بطارية اللابتوب' },
  { route: 'بطارية MacBook', scope: 'لأجهزة MacBook Air وPro بعد التحقق من رقم الموديل وتوفر البطارية المناسبة.', price: macBookBatteryPrice, href: '/ar/macbook-battery-replacement-kuwait', label: 'تبديل بطارية MacBook' },
  { route: 'إصلاح دائرة الشحن بالمذربورد', scope: 'عند تعطل متحكم PD أو آيسي الشحن أو بوابات MOSFET أو مسار اتصال البطارية.', price: chargingCircuitPrice, href: '/ar/motherboard-repair-kuwait', label: 'تصليح المذربورد' },
];

const pageUrl = business.websiteUrl + '/ar/laptop-plugged-in-not-charging';

const chargingPhotos = {
  hero: {
    src: '/images/discover/laptop-motherboard-diagnostic-bench-repair-1200x675.webp',
    alt: 'لابتوب مفتوح وموصل بأسلاك فحص على طاولة مختبر KCROC بحولي',
    caption: 'فحص لابتوب على طاولة المختبر. نقارن خرج الشاحن واستجابة مدخل الطاقة والبطارية قبل تحديد القطعة.',
    width: 1200,
    height: 675,
  },
  dcHarness: {
    src: '/images/gallery/laptop-dc-jack-cable-harness-charging-port-replacement-kuwait.webp',
    mobileSrc: '/images/gallery/laptop-dc-jack-cable-harness-charging-port-replacement-kuwait.w640.webp',
    alt: 'كابل ووحدة مدخل طاقة DC Jack للابتوب مع موصل التوصيل',
    caption: 'مثال حقيقي لوحدة DC Jack وكابلها؛ يختلف شكل الوحدة وطريقة توصيلها حسب موديل اللابتوب.',
    width: 1200,
    height: 1200,
  },
  dcConnector: {
    src: '/images/gallery/laptop-dc-power-jack-connector-replacement-part-kuwait.webp',
    mobileSrc: '/images/gallery/laptop-dc-power-jack-connector-replacement-part-kuwait.w640.webp',
    alt: 'قطعة موصل طاقة DC Jack بديلة للابتوب مع فتحة القابس الداخلية',
    caption: 'موصل DC Jack بديل كمثال على القطعة التي قد تُفحص أو تُستبدل عند ثبوت تلف المدخل.',
    width: 1200,
    height: 1200,
  },
  usbController: {
    src: '/images/gallery/macbook-pro-logic-board-power-section-usb-c-controller-chips.webp',
    mobileSrc: '/images/gallery/macbook-pro-logic-board-power-section-usb-c-controller-chips.w640.webp',
    alt: 'لقطة قريبة لمنطقة الطاقة ومتحكمات USB-C على لوحة MacBook Pro',
    caption: 'صورة فعلية لمنطقة الطاقة ومتحكمات USB-C على لوحة MacBook Pro؛ أسماء الشرائح ومساراتها تختلف حسب رقم اللوحة.',
    width: 1400,
    height: 1400,
  },
  usbPort: {
    src: '/images/gallery/macbook-pro-thunderbolt-usb-c-port-replacement-board-repair.webp',
    mobileSrc: '/images/gallery/macbook-pro-thunderbolt-usb-c-port-replacement-board-repair.w640.webp',
    alt: 'منفذ Thunderbolt USB-C مثبت على لوحة MacBook Pro أثناء فحص أو إصلاح اللوحة',
    caption: 'مثال قريب لمنفذ USB-C على لوحة MacBook Pro؛ سلامة المنفذ لا تثبت وحدها سلامة تفاوض USB Power Delivery.',
    width: 1400,
    height: 1400,
  },
};

const schema = {
  '@graph': [
    {
      '@type': 'TechArticle',
      '@id': pageUrl + '#article',
      headline: heading,
      description: intro,
      url: pageUrl,
      mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
      image: business.websiteUrl + chargingPhotos.hero.src,
      inLanguage: 'ar-KW',
      datePublished: '2026-10-26',
      dateModified: '2026-12-10',
      author: { '@type': 'Organization', name: business.title, url: business.websiteUrl },
      publisher: { '@id': business.websiteUrl + '/#business' },
      articleSection: 'تشخيص أعطال اللابتوب والشحن',
      keywords: [
        'اللابتوب متصل بالشاحن ولا يشحن',
        'اللابتوب ما يشحن',
        'اللاب توب لا يشحن',
        'اللابتوب يطفي بدون شاحن',
        'اللابتوب ثابت على 0% ولا يشحن',
        'الشاحن موصل بس البطارية ما تزيد',
        'MacBook متصل بالشاحن ولا يشحن',
      ],
      about: [
        { '@type': 'Thing', name: 'Laptop Charging Troubleshooting' },
        { '@type': 'Thing', name: 'USB Power Delivery' },
        { '@type': 'Thing', name: 'Laptop Battery Management System' },
        { '@type': 'Thing', name: 'Motherboard Charging Circuit Repair' },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': pageUrl + '#faq',
      inLanguage: 'ar-KW',
      mainEntity: FAQ.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ],
};

export default function ArabicChargingTroubleshootingPage() {
  const { trackConversion } = useAnalytics();
  const track = (action: 'whatsapp' | 'booking', position: 'hero' | 'body') => trackConversion(action === 'whatsapp' ? 'whatsapp_click' : 'cta_click', { cta_name: 'arabic_charging_' + action, button_position: position, entity_id: 'problem-not-charging' });
  const whatsappText =
    'السلام عليكم KCROC، اللابتوب عندي متصل بالشاحن لكنه لا يشحن. الماركة والموديل: ____. نسبة البطارية والرسالة الظاهرة: ____. نوع الشاحن وقدرته: ____. منطقتي بالكويت: ____. أرفق صورة للشاحن والمنفذ إذا كان ذلك آمنًا فقط. لا أرسل كلمات مرور أو مفاتيح استرداد. فضلاً أكدوا مسار الفحص والسعر وهل السعر يشمل القطعة قبل أي إصلاح مدفوع.';
  const whatsappUrl = 'https://wa.me/' + business.telephone + '?text=' + encodeURIComponent(whatsappText);

  return (
    <div dir="rtl" lang="ar-KW" data-arabic-charging-guide className="min-h-screen bg-transparent text-slate-100">
      <SEOEngine entityId="page-ar-laptop-plugged-in-not-charging" />
      <SchemaMarkup schema={schema} />

      <div className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
        <nav aria-label="مسار التنقل" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-300">
          <Link to="/ar" className="hover:text-cyan-300">الرئيسية</Link>
          <span aria-hidden="true">/</span>
          <Link to="/ar/problems" className="hover:text-cyan-300">الأعطال</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-slate-300">اللابتوب متصل بالشاحن ولا يشحن</span>
        </nav>

        <header className="overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-slate-950/90 to-slate-950 p-6 shadow-2xl sm:p-10">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(280px,0.92fr)] lg:items-center">
            <div>
              <h1 className="text-3xl font-black leading-tight text-white sm:text-5xl">
                {heading}
              </h1>
              <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
                {intro} إذا ظهرت رسالة <bdi lang="en">Plugged in, not charging</bdi>، سجّلها مع نسبة البطارية.
              </p>
            </div>
            <figure className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-950/70 shadow-xl">
              <div className="aspect-video overflow-hidden">
                <img
                  src={chargingPhotos.hero.src}
                  alt={chargingPhotos.hero.alt}
                  width={chargingPhotos.hero.width}
                  height={chargingPhotos.hero.height}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs leading-6 text-slate-300">{chargingPhotos.hero.caption}</figcaption>
            </figure>
          </div>

          <div data-charging-price-summary className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <article className="rounded-2xl border border-cyan-500/25 bg-cyan-500/5 p-4">
              <div className="text-2xl font-black text-white">0 د.ك</div>
              <h2 className="mt-1 font-bold text-cyan-200">فحص مبدئي مجاني</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">نفحص الشاحن والمنفذ والبطارية ومسار الطاقة، ونوضح النتيجة قبل أي عمل مدفوع.</p>
            </article>
            <article className="rounded-2xl border border-slate-800 bg-black/20 p-4">
              <div className="text-xl font-bold text-white">{chargingPortPrice}</div>
              <h2 className="mt-1 font-bold text-white">مدخل الشحن</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">سعر بداية إصلاح أو تبديل DC Jack أو USB-C حسب الموديل والتصميم.</p>
            </article>
            <article className="rounded-2xl border border-slate-800 bg-black/20 p-4">
              <div className="text-lg font-bold text-white">{laptopBatteryPrice}</div>
              <h2 className="mt-1 font-bold text-white">بطارية لابتوب Windows</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">التركيب مجاني. أسعار MacBook منفصلة في جدول التكلفة.</p>
            </article>
            <article className="rounded-2xl border border-slate-800 bg-black/20 p-4">
              <div className="text-2xl font-black text-white">{chargingCircuitPrice}</div>
              <h2 className="mt-1 font-bold text-white">دائرة الشحن بالمذربورد</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">إصلاح على مستوى المكوّن عندما تسمح حالة اللوحة بذلك، بدلاً من افتراض تبديلها كاملة.</p>
            </article>
          </div>
          <p className="mt-4 text-xs leading-6 text-slate-300">
            الأسعار المذكورة أسعار بداية لمسارات محددة وليست عرضاً نهائياً لكل جهاز. تختلف حسب الموديل والقطعة والتوفر ونتيجة القياس؛ نؤكد التكلفة ونطاق العمل قبل بدء أي إصلاح مدفوع.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a data-charging-action="whatsapp-hero" onClick={() => track('whatsapp', 'hero')} href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="إرسال موديل اللابتوب وأعراض عدم الشحن إلى KCROC عبر واتساب" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cyan-400 px-6 py-3 font-black text-slate-950 transition hover:bg-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200">
              <MessageCircle className="h-5 w-5" aria-hidden="true" /> أرسل الموديل وصورة العرض على واتساب
            </a>
            <Link data-charging-action="booking-hero" to="/ar/book" onClick={() => track('booking', 'hero')} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-700 px-6 py-3 font-bold text-white transition hover:border-cyan-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
              احجز استلاماً مجانياً من منطقتك <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/laptop-plugged-in-not-charging" lang="en" aria-label="Open the English laptop plugged-in-but-not-charging guide" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-700 px-6 py-3 font-bold text-slate-300 transition hover:border-cyan-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
              English guide <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-cyan-300" aria-hidden="true" /> ضمان 30 يوماً على الإصلاحات المكتملة</span>
            <span className="inline-flex items-center gap-2"><PlugZap className="h-4 w-4 text-cyan-300" aria-hidden="true" /> استلام وتوصيل مجاني في مناطق الكويت</span>
            <span className="inline-flex items-center gap-2"><Wrench className="h-4 w-4 text-cyan-300" aria-hidden="true" /> الفحص والإصلاح في مختبر حولي</span>
          </div>
        </header>

        <section data-charging-safety-gate data-kcroc-surface="dark" className="mt-8 rounded-2xl border border-amber-500/40 bg-slate-950 p-5" aria-labelledby="charging-safety-gate">
          <h2 id="charging-safety-gate" className="font-black text-xl text-amber-200">متى توقف الفحص المنزلي فوراً؟</h2>
          <p className="mt-3 leading-7">إذا في انتفاخ بالبطارية أو ريحة احتراق أو شرر أو حرارة غير طبيعية، وقف الاستخدام والشحن وافصل الكهرباء إذا كان آمن. إذا الجهاز يدخن لا تلمسه. إذا لمبة الشاحن تطفي عند التوصيل، لا تعيد المحاولة.</p>
          <p className="mt-3 leading-7">لا تفتح الجهاز ولا تدخل أدوات في المنفذ ولا تحدث BIOS مع طاقة غير مستقرة. الخطوات التالية فقط إذا الجهاز آمن وما فيه علامات خطر.</p>
          <div className="mt-4 flex flex-wrap gap-4"><Link to="/ar/laptop-wont-turn-on" className="text-cyan-300 underline">الجهاز ما يشتغل نهائياً</Link><Link to="/ar/spilled-water-on-laptop" className="text-cyan-300 underline">تعرض الجهاز لسائل</Link></div>
        </section>

        <section className={lightPanel} data-kcroc-surface="light" aria-labelledby="charging-symptoms-heading">
          <h2 id="charging-symptoms-heading" className={lightHeading}>اللابتوب ما يشحن؟ شوف شنو يعني كل عَرَض</h2>
          <p className="mb-5 mt-3 max-w-3xl leading-7">طابق اللي يصير بجهازك مع الخطوة الآمنة التالية. نفس العَرَض ممكن يطلع من أكثر من قطعة.</p>
          <ChargingTable
            labelledBy="charging-symptoms-heading"
            columns={['العَرَض', 'الأسباب المحتملة', 'الخطورة', 'الإجراء الآمن']}
            rows={symptomRows.map(row => ({ key: row.symptom, heading: row.symptom, cells: [row.causes, row.risk, row.action] }))}
          />
          <div className="mt-7">
            <h3 className="mb-4 text-lg font-black text-white">أمثلة مصوّرة لوحدات مدخل الشحن</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <figure className="overflow-hidden rounded-2xl border border-stone-300 bg-white">
                <div className="aspect-[16/10] overflow-hidden">
                  <picture>
                    <source media="(max-width: 640px)" srcSet={chargingPhotos.dcHarness.mobileSrc} />
                    <img
                      src={chargingPhotos.dcHarness.src}
                      alt={chargingPhotos.dcHarness.alt}
                      width={chargingPhotos.dcHarness.width}
                      height={chargingPhotos.dcHarness.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </picture>
                </div>
                <figcaption className="px-4 py-3 text-sm leading-7 text-slate-300">{chargingPhotos.dcHarness.caption}</figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-stone-300 bg-white">
                <div className="aspect-[16/10] overflow-hidden">
                  <picture>
                    <source media="(max-width: 640px)" srcSet={chargingPhotos.dcConnector.mobileSrc} />
                    <img
                      src={chargingPhotos.dcConnector.src}
                      alt={chargingPhotos.dcConnector.alt}
                      width={chargingPhotos.dcConnector.width}
                      height={chargingPhotos.dcConnector.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </picture>
                </div>
                <figcaption className="px-4 py-3 text-sm leading-7 text-slate-300">{chargingPhotos.dcConnector.caption}</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className={lightPanel} data-kcroc-surface="light" aria-labelledby="charging-brands-heading">
          <h2 id="charging-brands-heading" className={lightHeading}>أعطال الشحن حسب الماركة ونوع المدخل</h2>
          <p className="mb-5 mt-3 max-w-3xl leading-7">نطابق نوع الشاحن والقدرة وطريقة التوصيل مع مواصفات الموديل. هذي أمثلة للأعراض اللي نبدأ منها الفحص.</p>
          <ChargingTable
            labelledBy="charging-brands-heading"
            columns={['الماركة والموديلات', 'العَرَض', 'شنو نفحص أول في مختبر حولي؟']}
            rows={brandRows.map(row => ({
              key: row.brand,
              heading: <><bdi lang="en">{row.brand}</bdi><span className="mt-1 block text-sm font-normal"><bdi lang="en">{row.models}</bdi></span></>,
              cells: [row.symptom, row.check],
            }))}
          />
          <p className="mt-4 text-sm leading-7">KCROC مختبر تصليح مستقل في حولي للإصلاحات خارج الضمان، ومو مركز صيانة معتمد من هالشركات.</p>
        </section>

        <section className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/45 p-6 sm:p-8" aria-labelledby="charging-safe-checks-heading">
          <p className="text-sm font-black tracking-wide text-amber-300">بروتوكول الفحص المنزلي الآمن</p>
          <h2 id="charging-safe-checks-heading" className="mt-2 text-2xl font-black text-white sm:text-3xl">أربع طبقات فحص قبل إرسال الجهاز للمختبر</h2>
          <p className="mt-3 max-w-4xl leading-8 text-slate-300">ابدأ من الإعدادات البسيطة وانتقل إلى الفحوصات الظاهرية فقط. لا تحتاج إلى فتح اللابتوب أو لمس نقاط التوصيل لتحديد المعلومات الأولية.</p>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {safeChecks.map((check) => (
              <article key={check.title} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <h3 className="text-lg font-black text-white">{check.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{check.body}</p>
                <ul className="mt-3 space-y-2">
                  {check.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-7 text-slate-300">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5">
            <div className="flex items-center gap-2 font-black text-amber-200">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" /> تحذيرات سلامة مهمة
            </div>
            <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-300">
              <li>لا تدخل عود أسنان أو دبوساً أو ملقطاً أو أداة معدنية داخل DC Jack أو USB-C. قد تلامس الأداة نقاط الطاقة أو البيانات وتتسبب بقصر كهربائي أو تلف إضافي.</li>
              <li>لا تحدّث BIOS أو Firmware بينما الشحن غير مستقر أو الجهاز ينطفئ فجأة؛ انقطاع الطاقة أثناء التحديث قد يمنع الجهاز من الإقلاع.</li>
              <li>إذا كان الهيكل منتفخاً أو لوحة اللمس مرتفعة أو ظهرت حرارة غير طبيعية أو رائحة احتراق أو شرر، افصل الشاحن إذا كان ذلك آمناً وأوقف الاستخدام. لا تضغط على البطارية ولا تثقبها أو تحاول إخراجها بنفسك.</li>
              <li>إذا انطفأت لمبة الشاحن عند توصيله بالجهاز، لا تكرر التوصيل للتجربة؛ قد تكون حماية القصر قد عملت.</li>
            </ul>
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/45 p-6 sm:p-8" aria-labelledby="charging-lab-heading">
          <p className="text-sm font-black tracking-wide text-cyan-400">Component-Level Diagnosis</p>
          <h2 id="charging-lab-heading" className="mt-2 text-2xl font-black text-white sm:text-3xl">شلون نعزل سبب عطل الشحن داخل مختبر KCROC في حولي؟</h2>
          <p className="mt-3 max-w-4xl leading-8 text-slate-300">شعارنا: «نصلح اللوحة، ولا نكتفي بتبديلها» (We fix the board. We don’t just swap it). بعد التأكد من الشاحن والموديل، نتتبع مسار الطاقة ونتائج القياس على مستوى المكوّن. لا توجد شريحة واحدة أو مخطط واحد ينطبق على جميع اللابتوبات.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <figure className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/70">
              <div className="aspect-[16/10] overflow-hidden">
                <picture>
                  <source media="(max-width: 640px)" srcSet={chargingPhotos.usbController.mobileSrc} />
                  <img
                    src={chargingPhotos.usbController.src}
                    alt={chargingPhotos.usbController.alt}
                    width={chargingPhotos.usbController.width}
                    height={chargingPhotos.usbController.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </picture>
              </div>
              <figcaption className="px-4 py-3 text-sm leading-7 text-slate-300">{chargingPhotos.usbController.caption}</figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/70">
              <div className="aspect-[16/10] overflow-hidden">
                <picture>
                  <source media="(max-width: 640px)" srcSet={chargingPhotos.usbPort.mobileSrc} />
                  <img
                    src={chargingPhotos.usbPort.src}
                    alt={chargingPhotos.usbPort.alt}
                    width={chargingPhotos.usbPort.width}
                    height={chargingPhotos.usbPort.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </picture>
              </div>
              <figcaption className="px-4 py-3 text-sm leading-7 text-slate-300">{chargingPhotos.usbPort.caption}</figcaption>
            </figure>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {labChecks.map((check, index) => (
              <article key={check.title} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-cyan-400/10 font-black text-cyan-200">{index + 1}</div>
                <h3 className="mt-4 text-lg font-black text-white">{check.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{check.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
            <h3 className="font-black text-white">ما الذي نتحقق منه قبل التوصية بتبديل قطعة؟</h3>
            <p className="mt-2 text-sm leading-7 text-slate-300">خرج الشاحن واستقراره، تفاوض USB-C عند وجوده، سلامة المنفذ، جهد خطوط الدخول، بوابات MOSFET، مقاومات قياس التيار، اتصال SMBus أو PS_ID عند انطباقه، واستجابة البطارية تحت الحمل. بعد ذلك نحدد هل المسار الصحيح هو الشاحن أو المنفذ أو البطارية أو إصلاح مكوّن على المذربورد.</p>
          </div>
        </section>

        <section className={lightPanel} data-kcroc-surface="light" aria-labelledby="charging-pricing-heading">
          <h2 id="charging-pricing-heading" className={lightHeading}>كم يكلف فحص وتصليح مشكلة الشحن في الكويت؟</h2>
          <p className="mb-5 mt-3 max-w-3xl leading-7">نحدد المسار بعد الفحص، ونأكد توافق القطعة وتوفرها والسعر الشامل قبل موافقتك على أي إصلاح مدفوع.</p>
          <ChargingTable
            labelledBy="charging-pricing-heading"
            columns={['مسار الإصلاح', 'متى نختاره؟', 'السعر الإرشادي', 'التفاصيل']}
            rows={priceRows.map(row => ({
              key: row.route,
              heading: row.route,
              cells: [
                row.scope,
                <strong>{row.price}</strong>,
                <Link to={row.href} className="inline-flex min-h-11 items-center gap-2 font-bold underline underline-offset-4">{row.label}<ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" /></Link>,
              ],
            }))}
          />
        </section>

        <section className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/45 p-6 sm:p-8" aria-labelledby="charging-pickup-heading">
          <h2 id="charging-pickup-heading" className="text-2xl font-black text-white sm:text-3xl">قبل الاستلام: أربع معلومات تسرّع التشخيص</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
              <h3 className="font-black text-white">١. الماركة ورقم الموديل</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">مثلاً Dell XPS 15 9520 أو MacBook Pro A2338 أو Lenovo Legion 5. صورة الملصق السفلي تكفي غالباً لبدء تحديد الموديل.</p>
            </article>
            <article className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
              <h3 className="font-black text-white">٢. صورة رسالة الشاشة والمنفذ</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">أرسل لقطة لعبارة الخطأ أو صورة خارجية واضحة لقابس الشاحن والمنفذ إذا كان الضرر ظاهراً.</p>
            </article>
            <article className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
              <h3 className="font-black text-white">٣. أرسل الشاحن والكابل مع الجهاز</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">وجود الشاحن المستخدم مع اللابتوب يساعد على اختبار التوافق والخرج تحت الحمل بدلاً من افتراض أن الخلل من الجهاز فقط.</p>
            </article>
            <article className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
              <h3 className="font-black text-white">٤. لا ترسل كلمة المرور</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">فحوصات الشاحن والبطارية ومسار الطاقة لا تحتاج عادةً إلى فتح ملفاتك الشخصية أو كلمة مرور الحساب. لا تشارك رموز الدخول أو كلمات المرور في رسالة واتساب.</p>
            </article>
          </div>
          <div className="mt-6 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-5">
            <h3 className="font-black text-white">مختبر KCROC الفعلي في حولي</h3>
            <p className="mt-2 text-sm leading-7 text-slate-300">شارع ابن خلدون، مجمع الملا، السرداب، محل 19. يمكنك ترتيب استلام وتوصيل مجاني من منزلك أو مكتبك في مناطق الكويت؛ يتم الفحص والإصلاح في المختبر ثم اختبار استقرار الشحن قبل إعادة الجهاز.</p>
            <p className="mt-2 text-sm leading-7 text-slate-300">الاستلام متاح من مناطق مثل السالمية والجابرية ومشرف وصباح السالم والفروانية والجهراء والمنقف والفحيحيل وغيرها، مع تأكيد تفاصيل الاستلام عبر واتساب.</p>
          </div>
        </section>

        <section className={lightPanel} data-kcroc-surface="light" aria-labelledby="charging-repair-paths">
          <h2 id="charging-repair-paths" className={lightHeading}>المسار الصحيح حسب نتيجة الفحص</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {repairPaths.map(({ symptom, links }) => (
              <li key={symptom} className="rounded-xl border border-stone-300 bg-white px-4 py-3">
                <h3 className="font-bold">{symptom}</h3>
                <div className="flex flex-wrap gap-x-4">
                  {links.map(([href, label]) => <Link key={href} to={href} className="charging-service-link inline-flex min-h-11 items-center font-bold underline underline-offset-4">{label}</Link>)}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className={lightPanel} data-kcroc-surface="light" aria-labelledby="charging-faq-heading">
          <h2 id="charging-faq-heading" className={lightHeading}>الأسئلة الشائعة عن اللابتوب المتصل بالشاحن ولا يشحن</h2>
          <div className="mt-5 space-y-3">
            {FAQ.map((item) => (
              <details key={item.q} data-kcroc-faq-item="true" className="group rounded-2xl border border-slate-800 bg-slate-950/45 p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                  <span>{item.q}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-cyan-300 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-4 border-t border-slate-800 pt-4 text-sm leading-8 text-slate-300">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-slate-950/90 to-slate-950 p-6 sm:p-8" aria-labelledby="charging-next-step">
          <h2 id="charging-next-step" className="text-2xl font-black text-white sm:text-3xl">خلّ القياس يحدد القطعة، مو التخمين</h2>
          <p className="mt-3 max-w-3xl leading-8 text-slate-300">أرسل الموديل ونسبة البطارية ورسالة الشاشة وصورة الشاحن والمنفذ. نرتب الاستلام المجاني، ونوضح لك نتيجة الفحص وخيارات الإصلاح والسعر قبل بدء أي عمل مدفوع.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a data-charging-action="whatsapp-body" onClick={() => track('whatsapp', 'body')} href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cyan-400 px-6 py-3 font-black text-slate-950 transition hover:bg-cyan-300">
              <MessageCircle className="h-5 w-5" aria-hidden="true" /> أرسل التفاصيل على واتساب
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

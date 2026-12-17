import React from 'react';
import { Link } from 'react-router-dom';
import { LAPTOP_EXTRA_PRICE_ROWS } from '../../data/laptopRepairAdditions';

type Module = 'pricing' | 'comparison' | 'models' | 'trust' | 'intake' | 'location';
const brandPages: Partial<Record<string, string>> = {
  HP: 'hp', Dell: 'dell', Lenovo: 'lenovo', ASUS: 'asus', Acer: 'acer', MSI: 'msi',
};

const models = [
  ['Dell','XPS, Latitude, Inspiron, Precision, Vostro, Alienware','Charging, hinges, cooling','الشحن والمفصلات والتبريد'],
  ['HP','EliteBook, Spectre, Envy, Pavilion, ProBook, OMEN, Victus','Power input, battery, fan and chassis','مدخل الطاقة والبطارية والمروحة والهيكل'],
  ['Lenovo','ThinkPad, Yoga, IdeaPad, Legion, ThinkBook','Charging, firmware, display and hinges','الشحن والـFirmware والشاشة والمفصلات'],
  ['ASUS','ZenBook, Vivobook, ROG, TUF, ExpertBook','Thermal interface, power and display cable','التبريد والطاقة وكيبل الشاشة'],
  ['Acer','Swift, Aspire, Predator, Nitro, TravelMate','Charging, cooling, mounts and display','الشحن والتبريد والتثبيت والشاشة'],
  ['MSI','Prestige, Modern, Stealth, Katana, Raider','Cooling, hinges and power rails','التبريد والمفصلات ومسارات الطاقة'],
  ['Microsoft Surface','Surface Laptop, Surface Book','Model-specific assessment of battery, charging and display','تقييم البطارية والشحن والشاشة حسب الموديل']
];
export default function LaptopRepairAdditions({locale, module}: {locale:'en'|'ar';module:Module}) {
  const ar = locale === 'ar';
  const t = (en:string, arabic:string) => ar ? arabic : en;
  const heading = {pricing:t('Additional published laptop repair ranges','أسعار إضافية لتصليح اللابتوب'),comparison:t('Component-level repair or full motherboard replacement?','تصليح مكونات المذربورد أو تبديل اللوحة كاملة؟'),models:t('Laptop model families and diagnostic checks','موديلات اللابتوب والفحوصات حسب العطل'),trust:t('Lab accountability and parts checks','مسؤولية المختبر والتأكد من القطع'),intake:t('What to send on WhatsApp before pickup','شنو ترسل على واتساب قبل الاستلام؟'),location:t('Walk in at Hawalli or arrange free pickup','زور مختبر حولي أو اطلب استلام مجاني')}[module];
  const headingId = 'laptop-additive-'+module;
  return <section data-laptop-additive={module} aria-labelledby={headingId} data-service-editorial-panel className="mx-auto mt-8 w-full max-w-7xl rounded-2xl border border-slate-800 bg-slate-900/40 p-5 sm:p-8">
    <h2 id={headingId} className="text-2xl font-black text-white sm:text-3xl">{heading}</h2>
    {module==='pricing' && <>
      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-700" tabIndex={0} role="region" aria-label={heading}><table className={`w-full min-w-[680px] border-collapse text-sm ${ar?'text-right':'text-left'}`}><thead className="bg-slate-800 text-slate-100"><tr>{[t('Repair category','نوع التصليح'),t('Scope','شنو يشمل'),t('Guide price','السعر الإرشادي'),t('Typical timing','المدة المتوقعة')].map(h=><th key={h} scope="col" className="p-3">{h}</th>)}</tr></thead><tbody className="divide-y divide-slate-700">{LAPTOP_EXTRA_PRICE_ROWS.map(row=><tr key={row.id} data-laptop-extra-price={row.id} className="align-top"><th scope="row" className="p-3"><Link className="font-bold text-cyan-300 underline underline-offset-4" to={row[locale].path}>{row[locale].name}</Link></th><td className="p-3 text-slate-300">{row[locale].scope}</td><td className="p-3 font-bold text-white"><bdi>{row[locale].price}</bdi></td><td className="p-3 text-slate-300">{row[locale].timing}</td></tr>)}</tbody></table></div>
      <p className="mt-3 text-sm leading-7 text-slate-400">{t('Guide figures only; compatibility, stock, labour, parts and realistic timing are confirmed before paid work.','هذي أسعار إرشادية؛ نأكد التوافق والتوفر وأجرة الشغل والقطع والمدة قبل أي تصليح مدفوع.')} <Link to={ar?'/ar/pricing':'/pricing'} className="font-bold text-cyan-300 underline">{t('Full pricing guide','كل الأسعار')}</Link></p>
    </>}
    {module==='comparison' && <>
      <p className="mt-3 leading-7 text-slate-300">{t('We compare repairability, safety, value and the confirmed fault before recommending either option.','نقارن إمكانية الإصلاح والسلامة وقيمة الجهاز ونتيجة الفحص قبل تحديد الخيار.')}</p>
      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-700" tabIndex={0} role="region" aria-label={heading}><table className={`w-full min-w-[560px] text-sm ${ar?'text-right':'text-left'}`}><thead className="bg-slate-800 text-slate-100"><tr>{[t('Decision factor','نقطة المقارنة'),t('Targeted board repair','تصليح المكونات'),t('Complete board replacement','تبديل اللوحة كاملة')].map(h=><th scope="col" className="p-3" key={h}>{h}</th>)}</tr></thead><tbody className="divide-y divide-slate-700 text-slate-300">{[
        [t('Cost','التكلفة'),t('25–60 KWD guide for common component faults; advanced work separate.','25–60 د.ك للأعطال المعتادة؛ الشغل المعقد له تسعيرة منفصلة.'),t('Model-specific quote; compare total cost with device value.','السعر حسب الموديل؛ نقارن التكلفة بقيمة الجهاز.')],
        [t('Scope','نطاق العمل'),t('Failed connector, MOSFET, controller, capacitor or trace where repairable.','إصلاح الموصل أو MOSFET أو المتحكم أو المكثف أو المسار إذا أمكن.'),t('Compatible full board assembly if needed.','لوحة كاملة متوافقة عند الحاجة.')],
        [t('Hardware and data','الهاردوير والبيانات'),t('Retains the original board when viable; data access is not guaranteed.','نحافظ على اللوحة الأصلية إذا أمكن؛ الوصول للبيانات غير مضمون.'),t('Check compatibility, storage and encryption before approval.','نتأكد من التوافق والتخزين والتشفير قبل الموافقة.')],
        [t('Timing','المدة'),t('Depends on fault, testing and component availability.','حسب العطل والفحص وتوفر المكونات.'),t('Depends on availability and testing of the exact board.','حسب توفر اللوحة المطابقة وفحصها.')],
        [t('When appropriate','متى يناسب'),t('Recoverable isolated faults; safe, economical repair.','عطل محدد قابل للتصليح بشكل آمن واقتصادي.'),t('When board repair is unsafe, impractical or uneconomical.','إذا التصليح غير آمن أو غير عملي أو غير اقتصادي.')]
      ].map(([f,a,b])=><tr key={f} className="align-top"><th scope="row" className="p-3 text-white">{f}</th><td className="p-3">{a}</td><td className="p-3">{b}</td></tr>)}</tbody></table></div>
      <Link className="mt-4 inline-block font-bold text-cyan-300 underline" to={ar?'/ar/motherboard-repair-kuwait':'/motherboard-repair-kuwait'}>{t('Motherboard repair details','تفاصيل تصليح المذربورد')}</Link>
    </>}
    {module==='models' && <>
      <p className="mt-3 leading-7 text-slate-300">{t('Representative model families and examples of checks, not a claim of common failure rates or guaranteed parts availability.','أمثلة على الموديلات والفحوصات المحتملة، مو معناته إن هالأعطال شائعة بكل موديل أو إن القطع متوفرة دائماً.')}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{models.map(([brand,families,eng,arb])=><article key={brand} className="rounded-xl border border-slate-700 p-4"><h3 className="font-black text-white" dir="ltr">
        {brandPages[brand] ? (
          <Link className="inline-flex min-h-11 items-center text-cyan-300 underline underline-offset-4 focus-visible:outline focus-visible:outline-2"
            to={`${ar ? '/ar/brands' : ''}/${brandPages[brand]}-laptop-repair-kuwait`}
            aria-label={ar ? `تصليح لابتوب ${brand}` : `${brand} laptop repair`}>{brand}</Link>
        ) : brand}
      </h3><p dir="ltr" className="mt-2 text-sm text-slate-300">{families}</p><p className="mt-2 text-sm leading-6 text-slate-400">{ar?arb:eng}</p></article>)}</div>
      <p className="mt-4 text-sm leading-7 text-slate-300">{t('KCROC is an independent repair lab, not an authorized manufacturer service center. Selected Surface laptop models only; confirm exact model before work. Check your manufacturer warranty terms.','KCROC مختبر مستقل وليس مركزاً معتمداً من الشركات. نقبل موديلات محددة من لابتوبات Surface بعد التأكد من الموديل. راجع شروط ضمان الشركة قبل التصليح.')}</p>
    </>}
    {module==='trust' && <div className="mt-4 space-y-3 text-sm leading-7 text-slate-300"><p>{t('Bench diagnostics are led by founder and lead technician','الفحص في المختبر بإشراف المؤسس والفني الرئيسي')} <Link to={ar?'/ar/author/imran':'/author/imran'} className="font-bold text-cyan-300 underline">{t('Imran Natiq','عمران ناطق')}</Link>.</p><p>{t('We collect devices for repair at our ESD-safe Hawalli lab, where microscopy, bench power supplies and component-level equipment support diagnosis. No repairs are performed at customer homes.','نستلم الجهاز للفحص في مختبر حولي المجهز للحماية من الكهرباء الساكنة والمجهر ومعدات قياس الطاقة واللحام الدقيق. ما نقدم تصليح داخل المنزل.')}</p><p>{t('We check exact part compatibility and availability before confirming the quote and timing. No paid work begins without approval.','نتأكد من توافق القطعة وتوفرها قبل تأكيد السعر والمدة، وما نبدأ شغل مدفوع إلا بعد موافقتك.')}</p></div>}
    {module==='intake' && <><ul className="mt-4 grid gap-3 sm:grid-cols-2">{[t('Exact brand and model number from the label.','الماركة ورقم الموديل من الملصق.'),t('Main symptom and when it started.','العطل الرئيسي ومتى بدأ.'),t('Photo of the model label or visible damage, if safe; hide serial numbers and personal details.','صورة الموديل أو الضرر الظاهر إذا كان آمن؛ غط الرقم التسلسلي والبيانات الشخصية.'),t('Your Kuwait area for pickup and return.','منطقتك بالكويت لترتيب الاستلام والإرجاع.')].map(x=><li key={x} className="rounded-xl border border-slate-700 p-4 text-sm leading-7 text-slate-300">{x}</li>)}</ul><p className="mt-3 text-sm leading-7 text-slate-400">{t('Do not share passwords or access codes. Do not power on a liquid-damaged or swollen-battery device for a photo. Use the existing WhatsApp booking button.','لا ترسل كلمات المرور أو رموز الدخول، ولا تشغل جهاز متضرر من السوائل أو بطاريته منتفخة عشان تصور. استخدم زر الحجز عبر واتساب الموجود بالصفحة.')}</p></>}
    {module==='location' && <div className="mt-4 space-y-3 text-sm leading-7 text-slate-300"><p>{t('Walk-ins: Ibn Khaldoun Street, Al Mullah Complex, Basement Shop 19, Hawalli. Daily 10 AM–10 PM. Ask us on WhatsApp for basement entry directions before arriving if needed.','زيارة المختبر: حولي، شارع ابن خلدون، مجمع الملا، السرداب محل 19. يومياً من 10 الصبح إلى 10 بالليل. راسلنا على واتساب إذا تحتاج إرشادات دخول السرداب.')} <Link to={ar?'/ar/computer-repair-hawalli':'/location/hawalli'} className="font-bold text-cyan-300 underline">{t('Hawalli workshop details','تفاصيل مختبر حولي')}</Link></p><p>{t('One physical lab in Hawalli; free pickup and return across Hawalli, Capital, Farwaniya, Ahmadi, Mubarak Al-Kabeer and Jahra. Other service areas are not branches.','عندنا مختبر واحد بحولي، واستلام وتوصيل مجاني في حولي والعاصمة والفروانية والأحمدي ومبارك الكبير والجهراء. باقي مناطق الخدمة مو فروع.')}</p><p>{t('Bring a Windows laptop, MacBook, desktop or complete gaming PC for hardware diagnosis and repair.','نستقبل لابتوبات ويندوز والماك بوك والكمبيوتر المكتبي وكمبيوتر الألعاب الكامل للفحص وتصليح الهاردوير.')}</p></div>}
  </section>;
}

import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { DESKTOP_FAQS, DESKTOP_LINKS, DESKTOP_HEADING } from '../../data/desktopServiceContent';
type Locale = 'en' | 'ar';
export function DesktopBreadcrumb({locale}: {locale: Locale}) {
 const ar=locale==='ar';
 return <nav aria-label={ar?'مسار التنقل':'Breadcrumb'} className="mx-auto max-w-7xl px-6 py-3 text-sm text-slate-300"><Link to={ar?'/ar':'/'}>{ar?'الرئيسية':'Home'}</Link><span className="mx-2">/</span><Link to={ar?'/ar/services':'/services'}>{ar?'الخدمات':'Services'}</Link><span className="mx-2">/</span><span aria-current="page">{DESKTOP_HEADING[locale]}</span></nav>;
}
export function DesktopCommercialSections({locale, systems=true}: {locale:Locale;systems?:boolean}) {
 const ar=locale==='ar'; const p=ar?'/ar':'';
 const rows=ar?[
 ['الفحص الأولي والاستلام والتوصيل','مجاني','الفحص بمختبر حولي'],
 ['تنزيل ويندوز وإصلاح الإقلاع','10–15 د.ك','أجرة شغل إرشادية؛ الترخيص والقطع منفصلة'],
 ['بعض إصلاحات الكمبيوتر المكتبي','من 15 د.ك','حسب نتيجة الفحص'],
 ['تنظيف وتبريد بي سي قيمنق','20–30 د.ك','سعر إرشادي للخدمة المنشورة؛ الأجهزة الأخرى حسب الفحص'],
 ['إصلاح المذربورد','من 25 د.ك','حسب حالة اللوحة'],
 ['BIOS وUEFI والباور سبلاي وقطع SSD وRAM','عرض سعر','حسب الموديل والعطل والتوافق']
 ]:[
 ['Initial bench diagnosis, pickup and return','Free','Hawalli lab'],
 ['Windows installation and boot repair','10–15 KWD','Standard labour guide; licence and hardware separate'],
 ['Selected desktop hardware repairs','From 15 KWD','Depending on the confirmed fault'],
 ['Gaming PC cleaning and cooling','20–30 KWD','Published guide for gaming desktops; other towers quoted after inspection'],
 ['Motherboard component-level repair','From 25 KWD','Subject to board condition'],
 ['BIOS/UEFI, PSU, SSD and RAM replacements','Quote after inspection','Model, fault and compatibility dependent']
 ];
 const types=ar?[
 ['أجهزة المكاتب والبيت','Dell OptiPlex وInspiron، HP ProDesk وEliteDesk، Lenovo ThinkCentre وIdeaCentre، وأجهزة ASUS وAcer. نطابق الموديل والموصلات خصوصاً بأجهزة SFF.'],
 ['أجهزة All-in-One','نفحص أجهزة HP وDell وLenovo المدعومة لأعطال الطاقة والتبريد والشاشة الداخلية واللوحة حسب الموديل.'],
 ['محطات العمل والأجهزة الجاهزة','فحص الثبات تحت الحمل والتبريد والتخزين والرام وإقلاع BIOS. لأجهزة الألعاب الثقيلة راجع خدمة البي سي قيمنق.']
 ]:[
 ['Office and home towers','Dell OptiPlex and Inspiron, HP ProDesk and EliteDesk, Lenovo ThinkCentre and IdeaCentre, ASUS and Acer. Compact SFF systems need model-specific connector and part checks.'],
 ['All-in-one PCs','Supported HP, Dell and Lenovo AIO systems: internal display, power, cooling and board diagnosis, subject to exact model.'],
 ['Workstations and pre-built PCs','Sustained-load stability, cooling, storage, memory and BIOS startup checks. High-load gaming rigs have a dedicated gaming PC repair route.']
 ];
 return <div data-desktop-commercial="true" className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
 {systems&&<section aria-labelledby="desktop-system-types" className="rounded-3xl border border-[#e4dbd0] bg-[#fffdf9] p-6 text-[#172022] sm:p-8"><h2 id="desktop-system-types" className="text-2xl font-black">{ar?'أنواع الكمبيوتر المكتبي اللي نفحصها':'Desktop systems we service'}</h2><div className="mt-5 grid gap-4 md:grid-cols-3">{types.map(([name,body])=><article key={name} className="rounded-xl border border-[#e4dbd0] p-4"><h3 className="font-bold">{name}</h3><p className="mt-2 text-sm leading-7 text-[#39484a]">{body}</p></article>)}</div></section>}
 <section aria-labelledby="desktop-pricing" className="rounded-3xl border border-[#e4dbd0] bg-[#fffdf9] p-6 text-[#172022] sm:p-8"><h2 id="desktop-pricing" className="text-2xl font-black">{ar?'أسعار تصليح الكمبيوتر المكتبي':'Desktop PC repair pricing guide'}</h2><p className="mt-2 text-sm leading-7 text-[#39484a]">{ar?'أسعار إرشادية للخدمات المذكورة، مو عرض نهائي. نوضح التكلفة كاملة قبل الشغل.':'Guide prices are not a final quote. We confirm the full price before paid work.'}</p><dl className="mt-5 divide-y divide-[#e4dbd0]">{rows.map(([name,price,note])=><div key={name} className="grid gap-1 py-3 sm:grid-cols-[1.4fr_0.8fr_1.4fr]"><dt className="font-semibold">{name}</dt><dd className="font-bold text-[#8f4f2c]">{price}</dd><dd className="text-sm leading-6 text-[#39484a]">{note}</dd></div>)}</dl><Link to={p+'/pricing'} className="mt-4 inline-block font-bold text-[#8f4f2c] underline">{ar?'كل أسعار الإصلاح':'Full repair pricing'}</Link></section>
 <section aria-labelledby="desktop-scope" className="rounded-3xl border border-[#e4dbd0] bg-[#fffdf9] p-6 text-[#172022] sm:p-8"><h2 id="desktop-scope" className="text-2xl font-black">{ar?'نطاق الخدمة قبل الاستلام':'What we repair — and what we do not'}</h2><p className="mt-3 leading-7">{ar?'نستقبل الكمبيوتر المكتبي الكامل، الأبراج ومحطات العمل وأجهزة All-in-One المدعومة. الاستلام والتوصيل مجاني، والتصليح بمختبر حولي.':'We service complete desktop PCs, towers, workstations and supported all-in-one computers. Free pickup and return delivery; all repairs take place at the Hawalli lab.'}</p><p className="mt-3 leading-7 text-[#39484a]">{ar?'ما نقدم تصليح كرت الشاشة المنفصل أو إعادة لحامه أو موصل 12VHPWR، الشاشات الخارجية المنفصلة، الطابعات، الراوترات، استرجاع البيانات، إزالة الفيروسات أو تجميع أجهزة جديدة كخدمة منفصلة. ما عندنا تصليح بالمنزل.':'We do not offer standalone graphics-card repair or reballing, 12VHPWR connector repair, standalone monitor repair, printer or router repair, data recovery, virus removal, standalone new PC assembly or in-home repair.'}</p></section>
 <section aria-labelledby="desktop-related" className="rounded-3xl border border-[#e4dbd0] bg-[#fffdf9] p-6 text-[#172022] sm:p-8"><h2 id="desktop-related" className="text-2xl font-black">{ar?'خدمات الكمبيوتر المكتبي المرتبطة':'Desktop repair resources'}</h2><div className="mt-5 grid gap-3 sm:grid-cols-2">{DESKTOP_LINKS.map(([slug,en,arabic])=><Link key={slug} to={p+'/'+slug} className="rounded-xl border border-[#e4dbd0] p-4 font-bold text-[#8f4f2c] hover:underline">{ar?arabic:en}</Link>)}</div><h3 className="mt-6 font-bold">{ar?'أدلة تشخيص بالإنجليزي':'Troubleshooting guides'}</h3><div className="mt-3 flex flex-wrap gap-4"><Link className="font-semibold text-[#8f4f2c] underline" to="/guides/gaming-pc-not-turning-on-kuwait">{ar?'البي سي ما يشتغل (بالإنجليزي)':'PC not turning on'}</Link><Link className="font-semibold text-[#8f4f2c] underline" to="/guides/gaming-pc-black-screen-no-display-kuwait">{ar?'شاشة سوداء (بالإنجليزي)':'PC black screen / no display'}</Link></div><div className="mt-6 flex flex-wrap gap-4 border-t border-[#e4dbd0] pt-4"><Link className="font-bold text-[#8f4f2c] underline" to={ar?'/ar/computer-repair-hawalli':'/location/hawalli'}>{ar?'مختبر حولي':'Hawalli repair lab'}</Link><Link className="font-bold text-[#8f4f2c] underline" to={p+'/book'}>{ar?'احجز استلام مجاني':'Book free pickup'}</Link><Link className="font-bold text-[#8f4f2c] underline" to={ar?'/desktop-pc-repair-kuwait':'/ar/desktop-pc-repair-kuwait'}>{ar?'English':'العربية'}</Link></div></section>
 </div>;
}
export function DesktopFAQ({locale}: {locale:Locale}) {
 return <section data-desktop-faq="true" aria-labelledby="desktop-faq" className="mx-auto max-w-4xl px-4 py-8 sm:px-6"><h2 id="desktop-faq" className="mb-5 text-2xl font-black text-white">{locale==='ar'?'أسئلة شائعة عن تصليح الكمبيوتر المكتبي':'Desktop PC repair FAQs'}</h2><div data-kcroc-faq-list="true" className="divide-y divide-[#e4dbd0] overflow-hidden rounded-2xl border border-[#e4dbd0] bg-[#fffdf9] text-[#172022]">{DESKTOP_FAQS[locale].map(({title,answer})=><details key={title} data-kcroc-faq-item="true" className="group"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-5 font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8f4f2c] [&::-webkit-details-marker]:hidden">{title}<ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-[#8f4f2c] group-open:rotate-180"/></summary><p className="px-5 pb-5 leading-7 text-[#39484a]">{answer}</p></details>)}</div></section>;
}

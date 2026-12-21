import { Link } from 'react-router-dom';
import { localizedSitePath } from '../utils/locale';

type Props = { ar: boolean };

function Comparison({ title, columns, rows }: { title: string; columns: string[]; rows: string[][] }) {
  return <div className="min-w-0 my-6">
    <h3 className="text-xl font-semibold mb-3">{title}</h3>
    <div className="max-w-full overflow-x-auto focus-visible:outline-2 focus-visible:outline-amber-800" role="region" aria-label={title} tabIndex={0}>
      <table className="w-full min-w-[42rem] text-start text-base leading-7">
        <colgroup>
          {columns.map((label, index) => <col key={label} style={{ width: index === 0 ? '9.25rem' : index === 1 && columns.length === 4 ? '8rem' : undefined }} />)}
        </colgroup>
        <thead><tr>{columns.map(label => <th className="p-3 text-start bg-stone-100 text-stone-900" key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>{rows.map(([name, ...cells]) => <tr key={name} className="border-b border-stone-300">
          <th className="p-3 text-start align-top font-semibold" style={{ minWidth: '9.25rem', overflowWrap: 'normal' }} scope="row">{name}</th>
          {cells.map((cell, index) => <td key={cell} className="p-3 align-top" style={{ minWidth: index === cells.length - 1 ? '14rem' : '9rem', overflowWrap: 'normal' }}><bdi>{cell}</bdi></td>)}
        </tr>)}</tbody>
      </table>
    </div>
  </div>;
}

export function MacBoardPricing({ ar }: Props) {
  const t = (en: string, arabic: string) => ar ? arabic : en;
  return <div className="kcroc-repair-container min-w-0">
    <h2 id="quote-heading">{t('MacBook motherboard repair cost in Kuwait', 'سعر تصليح مذربورد ماك بوك بالكويت')}</h2>
    <p>{t('These are alternative repair routes. We quote one total for the work your Mac needs. A spill does not automatically mean you pay for two services.', 'هذي خيارات حسب نتيجة الفحص. نعطيك سعر إجمالي للشغل اللي يحتاجه جهازك. إذا انكب عليه شي ما نحسب عليك خدمتين تلقائياً.')}</p>
    <Comparison title={t('Price guide in Kuwaiti dinars','الأسعار الإرشادية بالدينار الكويتي')}
      columns={ar ? ['الخدمة','التكلفة','شنو يشمل الفحص أو التصليح؟'] : ['Service','Guide','What determines the quote']}
      rows={ar ? [
        ['الفحص الأولي','مجاني','نجرّب الشاحن ومدخل USB-C أو MagSafe ومسار البطارية، ونحدد إذا نحتاج نتتبع شورت بالملتيميتر والكاميرا الحرارية.'],
        ['تصليح البورد الأصلي','⁦45–100+⁩ د.ك','حسب القطعة والمسار، مثل مكثف أو ترانزستور أو متحكم شحن أو دائرة إضاءة. إذا تضررت عدة خطوط ممكن يتعدى السعر 100 د.ك.'],
        ['أضرار السوائل','⁦35–90+⁩ د.ك','نفك الجهاز ونفحص التآكل ونحدد طريقة التنظيف. إذا يحتاج لحام دقيق نرجع لنطاق تصليح البورد ونبلغك بالمجموع قبل الشغل.'],
        ['تبديل اللوحة كاملة','بعد التحقق','إذا الطبقات الداخلية محترقة أو التصليح مو مجدي، نطابق الإصدار والمواصفات ونتأكد من توفر البديل قبل التسعير.']
      ] : [
        ['Initial diagnosis','Free','We check the adapter, USB-C or MagSafe input and battery path. Meter readings and thermal tracing can help locate an electrical short.'],
        ['Original board repair','45–100+ KWD','Examples include a capacitor, MOSFET, charging controller, backlight circuit or damaged trace. Several affected rails can take the total above 100 KWD.'],
        ['Liquid damage','35–90+ KWD','Disassembly and corrosion inspection determine the cleaning method. If deeper micro-soldering is needed, the board repair guide applies. Ask for the combined quote before deciding.'],
        ['Full board replacement','Quoted individually','Burned internal layers or extensive damage may make repair uneconomical. We check the exact configuration, compatible board and parts availability first.']
      ]} />
    <Comparison title={t('Repair the original logic board or replace it?', 'نصلّح اللوجيك بورد الأصلي أو نبدله؟')}
      columns={ar ? ['المقارنة','تصليح الأصلية','تبديل اللوحة'] : ['Decision','Component repair','Board swap']}
      rows={ar ? [
        ['التكلفة','تدفع مقابل القطع المتضررة وشغل التصليح.','قارن تكلفة اللوحة كاملة مع قيمة جهازك.'],
        ['البصمة والملفات','في أجهزة T2 وأبل سيليكون، الاحتفاظ باللوحة يحافظ على ارتباط المكونات الأصلية إذا كانت سليمة.','التخزين مدمج باللوحة. تبديلها ما ينقل ملفاتك، ولازم نتأكد من توافق Touch ID.'],
        ['الموافقة والضمان','إذا ما صلحناه ما تدفع. ضمان 30 يوم على التصليح المشمول.','نبيّن لك التوافق والتكلفة وشروط الضمان قبل موافقتك.']
      ] : [
        ['Cost','Pay for targeted work on the failed parts.','Compare the complete assembly quote with the value of the working Mac.'],
        ['Touch ID and files','On T2 and Apple silicon Macs, keeping the original board retains the original hardware pairing if those parts still work.','Onboard storage stays on the old board. A swap does not transfer files. Check Touch ID compatibility before proceeding.'],
        ['Approval and cover','No Fix, No Fee. Covered completed repairs carry a 30-day warranty.','Confirm compatibility, the full cost and warranty terms before approving a replacement.']
      ]} />
    <Link className="underline inline-block py-3" to={localizedSitePath('/pricing', ar ? 'ar' : 'en')}>{t('Compare KCROC repair prices','قارن أسعار التصليح عندنا')}</Link>
  </div>;
}

export function MacBoardGuide({ ar }: Props) {
  const faults = ar ? [
    ['ماك بوك طافي وما يشتغل','نقيس مقاومة خطوط الباور ونستعين بالكاميرا الحرارية لتحديد مصدر السخونة. شورت بمكثف صغير ممكن يوقف خط كامل مثل PPBUS_G3H ببعض أجهزة إنتل أو PPBUS_AON ببعض أجهزة أبل سيليكون. نتحقق من القطعة قبل فكها.'],
    ['الشحن واقف على 5 فولت','نقارن الفولت والتيار بكل منفذ بشاحن وكيبل متوافقين. بعد استبعاد لوحة المنفذ والبطارية نفحص تفاوض USB-C PD. حسب التصميم ممكن نفحص CD3215 أو CD3217 ودائرة الشحن مثل ISL9240. قراءة وحدة ما تحدد الآيسي التالف.'],
    ['يشتغل بس الشاشة سودة','إذا تسمع صوت التشغيل أو تشوف صورة خفيفة، قول لنا. نفحص سوكت الشاشة والفلاتة ودائرة رفع فولت الإضاءة وحساس الغطاء وتغذية الصورة قبل ما نقترح تبديل شاشة Retina.'],
    ['انكب عليه ماي أو قهوة','افصل الشاحن إذا تقدر بأمان وخلّ الجهاز مطفي. نفحص تحت المجهر آثار السوائل بين الأرجل. حسب حالة البورد نستخدم تنظيف بالموجات فوق الصوتية ونرمم مسارات النحاس ونقاط اللحام المتآكلة.'],
    ['يطفي فجأة أو يسخن','قول لنا إذا يطفي على البطارية بس أو وقت الضغط. نقارن ثبات الفولت وقراءات الحساسات والتبريد قبل ما نحكم على دائرة تنظيم الجهد أو إدارة الطاقة.']
  ] : [
    ['Dead MacBook or no power','A shorted ceramic capacitor can hold down an entire supply. We measure resistance and trace heat on rails such as PPBUS_G3H on some Intel boards or PPBUS_AON on some Apple silicon boards. We confirm the suspect part before removing a capacitor, MOSFET or power management IC.'],
    ['USB-C stuck at 5V','We compare voltage and current at each port with a compatible adapter and cable. After isolating the port assembly and battery, we check USB-C Power Delivery negotiation. Some designs use CD3215 or CD3217 controllers and a charging IC such as ISL9240. A 5V reading alone cannot identify a failed chip.'],
    ['Starts with a black screen','A startup sound, faint image or working external display helps narrow the test. We check the display connector, cable, backlight boost circuit, lid sensor and image supply before recommending a Retina display replacement.'],
    ['Coffee or water on the board','Disconnect the charger if safe and keep the Mac off. Residue can bridge adjacent pins even after the keyboard dries. Under magnification we look for missing copper, select ultrasonic cleaning where appropriate and rebuild damaged pads or traces when sound copper remains.'],
    ['Random shutdowns or overheating','Tell us if the Mac cuts out only on battery or under sustained load. We compare voltage drops, sensor signals and cooling behaviour before attributing a shutdown to voltage regulation or power management.']
  ];
  return <section className="kcroc-repair-premium">
    <div className="kcroc-repair-container min-w-0">
      <h2>{ar ? 'شلون نحدد عطل مذربورد ماك بوك بمختبر حولي؟' : 'How we isolate MacBook logic board faults in Hawalli'}</h2>
      <p>{ar ? 'أسماء الخطوط وأرقام الشرائح تختلف. نطابق رقم اللوحة الداخلي مثل 820-xxxx مع مخطط الدائرة قبل التسعير.' : 'Rail names and chip numbers vary. We match the internal board number (820-xxxx) to its circuit diagram before quoting.'}</p>
      <dl className="mt-5 max-w-[76ch]">{faults.map(([title, copy]) => <div key={title} className="py-4 border-t border-stone-300">
        <dt className="font-semibold text-lg">{title}</dt><dd className="mt-2 leading-8">{copy}</dd>
      </div>)}</dl>
      <Comparison title={ar ? 'موديلات ماك بوك إير وبرو حسب الرقم تحت الجهاز' : 'MacBook Air and Pro model numbers on the bottom case'}
        columns={ar ? ['الفئة','الجيل','أمثلة لأرقام الموديل','مسارات الفحص'] : ['Family','Generation','Example A-numbers','Checks by design']}
        rows={[
          ['MacBook Air','M1 / M2 / M3','A2337, A2681, A2941, A3113, A3114',ar ? 'الشحن والإضاءة وشورت بخط الباور' : 'Charging, backlight and main supply shorts'],
          ['MacBook Pro 13″','M1 / M2','A2338',ar ? 'مداخل الشحن ومسار البطارية' : 'USB-C inputs and battery path'],
          ['MacBook Pro 14″ / 16″','M1 / M2 / M3 series','A2442, A2485, A2779, A2780, A2918, A2991, A2992',ar ? 'مقارنة MagSafe 3 مع USB-C وتغذية الشاشة' : 'Compare MagSafe 3 with USB-C and check display power'],
          ['Air / Pro','Intel 2016–2020','A1706, A1708, A1932, A1989, A1990, A2141, A2159, A2179, A2251, A2289',ar ? 'فيوز الإضاءة ودائرة الشحن والفيرموير إذا فيه T2' : 'Backlight fuse, charging circuit and firmware on T2 models']
        ]} />
      <p>{ar ? 'نفس رقم A2338 موجود على جيلين. إذا جهازك M4 أو أحدث أو رقمه مو بالجدول، دز الرقم وحجم الشاشة ونوع المعالج إذا تعرفه عشان نتأكد من الخيارات.' : 'A2338 spans two generations. For M4 or newer models and numbers outside this list, send the code, screen size and chip if known so we can confirm options.'}</p>
    </div>
  </section>;
}

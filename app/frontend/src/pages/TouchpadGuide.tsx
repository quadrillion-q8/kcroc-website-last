import { Link } from 'react-router-dom';
import { touchpadRates } from '../data/touchpad';
import { localizedSitePath } from '../utils/locale';

type Props = { ar:boolean };
const route = (ar:boolean,path:string) => localizedSitePath(path,ar?'ar':'en');

function GuideTable({label, headings, rows}:{label:string; headings:string[]; rows:string[][]}) {
  return <div className="upgrade-scroll" tabIndex={0} role="region" aria-labelledby={label}>
    <table aria-labelledby={label}>
      <thead><tr>{headings.map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map(([name,...cells])=><tr key={name}><th scope="row">{name}</th>{cells.map(cell=><td key={cell}><bdi>{cell}</bdi></td>)}</tr>)}</tbody>
    </table>
  </div>;
}

export function TouchpadPrices({ar}:Props) {
  const i=ar?1:0;
  return <div className="kcroc-repair-container upgrade-copy">
    <h2 id="quote-heading">{ar?'جم تكلفة تصليح تاتش باد اللابتوب بالكويت؟':'Laptop touchpad repair prices in Kuwait'}</h2>
    <p>{ar?'هذي احتمالات مختلفة حسب نتيجة الفحص. ما نجمع الأسعار على بعض. إذا تحتاج قطعة جديدة، نأكد لك التكلفة الإجمالية قبل الطلب.':'These are alternative outcomes after inspection. We do not add the rows together. If your laptop needs a part, we confirm the full cost before ordering.'}</p>
    <GuideTable label="quote-heading" headings={ar?['نتيجة الفحص','السعر الإرشادي','شنو يشمل؟']:['Finding','Price guide','What the quote covers']}
      rows={touchpadRates.map(r=>[r.name[i],r.range ? r.range+(ar?' د.ك':' KWD') : r.minimum===undefined ? (ar?'حسب الموديل':'By model') : r.minimum===0 ? (ar?'مجاني':'Free') : (ar?'من '+r.minimum+' د.ك':'From '+r.minimum+' KWD'),r.detail[i]])}/>
    <p><Link to={route(ar,'/pricing')}>{ar?'شوف أسعار التصليح بالكويت':'See all Kuwait repair prices'}</Link> · <Link to={route(ar,'/location/hawalli')}>{ar?'موقع مختبر حولي':'Hawalli workshop directions'}</Link></p>
  </div>;
}

export function TouchpadGuide({ar}:Props) {
  const t=(en:string,arabic:string)=>ar?arabic:en;
  const href=(path:string)=>route(ar,path);
  const faults=[
    [t('No pointer, but a USB mouse works','الماوس الخارجي شغّال والتاتش باد ما يستجيب'),t('An external mouse uses a different connection. Its success tells us little about the internal cable.','الماوس الخارجي له توصيل مختلف. إذا اشتغل ما يعني إن الفلاتة الداخلية سليمة.'),t('We check the disable shortcut and the option to turn off the pad when a mouse is attached. Next we inspect detection and the ribbon latch.','نفحص اختصار التعطيل وخيار إيقاف اللمس عند توصيل ماوس، بعدها نراجع تعرّف الجهاز وقفل الفلاتة.')],
    [t('Missing in Device Manager','لوحة اللمس مو ظاهرة بمدير الأجهزة'),t('An I2C HID warning after a Windows installation can come from a missing controller driver or a hardware fault.','تحذير I2C HID عقب تنزيل ويندوز ممكن يكون من تعريف المتحكم أو عطل بالقطعة.'),t('We check the hardware ID, manufacturer chipset package and Intel Serial IO where fitted. If the pad remains absent, we test its power and signal path.','نراجع معرّف القطعة وتعريفات الشريحة وIntel Serial IO إذا موجود، وإذا ما ظهرت نفحص التغذية والإشارة.')],
    [t('Tap works but one corner sticks','اللمس شغّال بس زاوية معلقة'),t('A working tap and a stiff physical click point to different parts of the pad.','استجابة اللمس تختلف عن حركة الزر الميكانيكي.'),t('We inspect battery clearance, alignment, bracket screws and the click mechanism. A bent support can limit travel even with a working sensor.','نفحص المسافة فوق البطارية ومحاذاة الحامل والبراغي وآلية الضغط. الحامل المعوّج ممكن يعيق الحركة حتى لو الحساس سليم.')],
    [t('Cursor jumps while charging','المؤشر ينط وقت الشحن'),t('Tell us whether the issue follows a particular charger or dock.','قول لنا إذا المشكلة تصير مع شاحن أو قاعدة توصيل معينة.'),t('When safe, we compare battery and adapter operation, check grounding and repeat the same movement with a compatible supply.','إذا الوضع آمن نقارن الأداء على البطارية ومع الشاحن ونفحص التأريض ونعيد نفس الحركة بشاحن متوافق.')],
    [t('Scroll or zoom stopped','التمرير أو التكبير وقف'),t('If single-finger tracking works, the gesture profile or driver may have changed.','إذا المؤشر يتحرك بإصبع واحد، ممكن إعدادات الإيماءات أو التعريف تغيّرت.'),t('We check Windows Precision Touchpad settings or the supported ELAN or Synaptics package and test the gestures your model provides.','نراجع إعدادات Precision Touchpad أو تعريف ELAN أو Synaptics المناسب ونجرب الإيماءات اللي يدعمها جهازك.')],
    [t('Intermittent after a spill','يقطع عقب انسكاب سائل'),t('Moisture can reach the flat flex cable (FFC) and its connector beneath the keyboard.','السائل ممكن يوصل للفلاتة وسوكيتها تحت الكيبورد.'),t('Stop using and charging it. Tell us what spilled and when. We inspect for corrosion before deciding whether the cable, module or board needs work.','وقف الاستخدام والشحن. قول لنا شنو انكب ومتى. نفحص التآكل ونحدد إذا المشكلة بالفلاتة أو لوحة اللمس أو المذربورد.')]
  ];
  const models=[
    ['Dell XPS, Latitude, Inspiron, Vostro',t('Service Tag or full model','رقم الموديل أو Service Tag'),t('Check the bracket, button design and cable position against the exact revision. A similar-looking palm rest may have a different mounting pattern.','نطابق الحامل وتصميم الأزرار ومكان الفلاتة مع الإصدار. مسند يد شكله مشابه ممكن يختلف بنقاط التثبيت.')],
    ['HP Spectre, Envy, Pavilion, EliteBook',t('Product Number (ProdID)','رقم المنتج ProdID'),t('Match the pad dimensions, upper cover and controller. Check whether the module releases separately from the frame.','نطابق المقاس والغطاء العلوي والمتحكم ونشوف إذا لوحة اللمس تنفك بروحها عن الإطار.')],
    ['Lenovo ThinkPad, Yoga, IdeaPad, Legion',t('Machine Type Model (MTM)','رمز الجهاز MTM'),t('Identify separate TrackPoint buttons where present and check the flex cable route. A fault in the upper buttons can leave the main surface working.','نفحص أزرار TrackPoint المنفصلة إذا موجودة ومسار الفلاتة. ممكن تتعطل الأزرار العلوية وسطح اللمس يظل شغّال.')],
    ['ASUS Zenbook, Vivobook, ROG, TUF',t('Full model including suffix','الموديل مع آخر الحروف'),t('Verify any integrated NumberPad function, cable contacts and palm rest cutout. A standard clickpad may lack functions you use.','نشيّك على ميزة NumberPad إذا موجودة ونقاط توصيل الفلاتة وفتحة المسند. القطعة العادية ممكن ما تدعم كل الوظائف.')],
    ['Acer Swift, Aspire, Nitro, Predator',t('Model code or SNID','رمز الموديل أو SNID'),t('Check bracket depth and whether the support is fixed into the upper cover. We confirm if the original frame can be reused.','نفحص عمق الحامل وطريقة تثبيته بالغطاء العلوي ونأكد لك إذا نقدر نخلي الإطار الأصلي.')],
    ['MSI Stealth, Katana, Prestige',t('Model and chassis code','الموديل ورمز الهيكل'),t('Check the ribbon length, connector orientation and clearance around battery and lighting cables before fitting.','نقيس طول الفلاتة واتجاه السوكيت والمسافة حول البطارية وأسلاك الإضاءة قبل التركيب.')]
  ];
  return <section className="upgrade-guide" aria-labelledby="pad-faults">
    <div className="kcroc-repair-container upgrade-copy">
      <aside className="touchpad-warning">
        <h2>{t('Is the touchpad lifting above the case?','التاتش باد مرتفع عن سطح اللابتوب؟')}</h2>
        <p>{t('Stop using and charging the laptop. Do not press the pad down, force the lid shut or try to remove the battery. A swollen battery may be pushing up the palm rest. Call the lab before transport.','وقف استخدام اللابتوب وشحنه. لا تضغط على لوحة اللمس ولا تسكر الغطاء بالقوة أو تحاول تفك البطارية. ممكن البطارية منتفخة ورافعة مسند اليد. اتصل بالمختبر قبل النقل.')}</p>
        <Link to={href('/battery-replacement-kuwait')}>{t('Laptop battery checks and replacement','فحص وتبديل بطارية اللابتوب')}</Link>
      </aside>
      <h2 id="pad-faults">{t('Why has my laptop touchpad stopped working?','ليش ماوس اللابتوب ما يشتغل؟')}</h2>
      <p>{t('Tell us what changed just before the problem started. A recent format, a spill or a new adapter gives the technician a different starting point. You can describe what you noticed without repeating the fault.','قول لنا شنو تغيّر قبل العطل. الفورمات أو انسكاب سائل أو استخدام شاحن جديد يفرق بطريقة الفحص. يكفي توصف اللي لاحظته من غير ما تعيد التجربة.')}</p>
      <GuideTable label="pad-faults" headings={ar?['العَرَض','شنو ممكن يكون السبب؟','فحص المختبر']:['Symptom','Possible cause','How we check']} rows={faults}/>
      <p><Link to={href('/windows-installation-kuwait')}>{t('Windows and driver repair','تصليح ويندوز والتعريفات')}</Link> · <Link to={href('/spilled-water-on-laptop')}>{t('What to do after a laptop spill','شنو تسوي إذا انكب ماي على اللابتوب؟')}</Link></p>
      <h2 id="pad-models">{t('Which touchpad fits your Windows laptop?','أي تاتش باد يركب على لابتوبك؟')}</h2>
      <p>{t('Use the series below to find the model information we need. Even within one family, a different screen size or production year can change the part. We compare the original part number and mounting points before ordering.','اختار السلسلة عشان تعرف شنو تدز لنا. حتى بنفس السلسلة، حجم الشاشة أو سنة الإنتاج ممكن يغيّر القطعة. نطابق رقم القطعة الأصلية ونقاط التثبيت قبل الطلب.')}</p>
      <GuideTable label="pad-models" headings={ar?['السلسلة','المطلوب بالخاص','شنو نطابق؟']:['Laptop family','Send privately','Fit and mounting checks']} rows={models}/>
    </div>
  </section>;
}

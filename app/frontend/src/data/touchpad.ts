import { KCROC_POLICY } from '../constants/businessPolicy';
type Pair = [string,string];

export const touchpadRates: {name:Pair; detail:Pair; minimum?:number; range?:string}[] = [
  {name:['Initial diagnosis','الفحص الأولي'],minimum:0,detail:['We check for pressure under the pad first. If safe, we compare pointer movement, clicks and Windows detection before suggesting parts.','أول شي نتأكد ما في ضغط تحت لوحة اللمس. إذا الجهاز آمن، نفحص حركة المؤشر والضغط وتعرّف ويندوز قبل اقتراح أي قطعة.']},
  {name:['Selected laptop repairs','تصليحات لابتوب محددة'],minimum:15,detail:['General starting rate for eligible work such as correcting a loose ribbon connection. We explain whether the fault qualifies. This excludes a replacement touchpad.','سعر بداية لبعض الأعطال مثل تثبيت فلاتة مفكوكة. نوضح لك إذا التصليح يدخل ضمن هالسعر. ما يشمل تاتش باد جديد.']},
  {name:['Touchpad or palm rest','تاتش باد أو مسند اليد'],detail:['We match the module, bracket and cable to your machine. You get the part cost, fitting charge and expected timing in writing before you decide.','نطابق لوحة اللمس والحامل والفلاتة مع جهازك. ندز لك سعر القطعة وأجرة التركيب والمدة المتوقعة كتابة قبل ما تقرر.']},
  {name:['Internal laptop battery','بطارية داخلية'],minimum:KCROC_POLICY.windowsLaptopBattery.internalFrom,detail:['Installation included. If battery pressure caused the stiff click, we retest the original pad once the laptop is safe.','التركيب مشمول. إذا البطارية ضاغطة على التاتش باد، نعيد فحص الضغط على القطعة الأصلية عقب ما نتأكد من سلامة الجهاز.']},
  {name:['Removable laptop battery','بطارية خارجية قابلة للفك'],minimum:KCROC_POLICY.windowsLaptopBattery.externalRemovableFrom,detail:['Installation included for compatible external batteries. The model determines which battery fits.','التركيب مشمول للبطارية الخارجية المتوافقة. نحدد النوع المناسب حسب موديل جهازك.']},
  {name:['Motherboard repair','تصليح المذربورد'],minimum:25,detail:['Applies only if testing traces the fault to the board connector, power supply to the pad or communication circuit.','إذا الفحص بيّن إن العطل بسوكيت المذربورد أو تغذية لوحة اللمس أو دائرة الاتصال.']},
  {name:['Liquid damage','ضرر السوائل'],range:'35–90+',detail:['A separate guide for spill damage. The estimate depends on corrosion and the components affected. Extensive damage can exceed 90 KWD.','سعر إرشادي منفصل لأضرار السوائل. يعتمد على التآكل والقطع المتضررة وممكن يتعدى 90 د.ك إذا الضرر كبير.']}
];

export const touchpadOffers = (ar:boolean) => touchpadRates.filter(r=>r.minimum !== undefined || r.range).map(r=>({
  '@type':'Offer', name:r.name[ar?1:0], description:r.detail[ar?1:0], priceCurrency:'KWD',
  ...(r.minimum===0 ? {price:0} : {priceSpecification:{'@type':'PriceSpecification',priceCurrency:'KWD',minPrice:r.minimum ?? 35}})
}));

export const touchpadQuestions: [Pair,Pair][] = [
  [['How much does laptop touchpad repair cost in Kuwait?','جم يكلف تصليح تاتش باد اللابتوب بالكويت؟'],
   ['The first check is free. Selected general laptop repairs start at 15 KWD. A replacement trackpad has no flat rate. We confirm the exact part and labour in writing, and work starts only with your approval.','الفحص الأولي مجاني. بعض تصليحات اللابتوب تبدأ من 15 د.ك. تبديل التاتش باد ما له سعر ثابت. نأكد لك سعر القطعة والشغل كتابة وما نبدأ إلا بموافقتك.']],
  [['My touchpad is raised or stiff. Could the battery be swollen?','التاتش باد مرتفع أو ضغطته ثقيلة، ممكن البطارية منتفخة؟'],
   ['Yes. Stop using and charging the laptop. Do not force a click or push the case closed. Call before arranging transport. If only the internal battery needs replacing, prices start at 25 KWD including installation.','إي ممكن. وقف الاستخدام والشحن ولا تضغط على التاتش باد أو تحاول تسكر الهيكل بالقوة. اتصل فينا قبل النقل. إذا المشكلة بس بالبطارية الداخلية، التبديل يبدأ من 25 د.ك شامل التركيب.']],
  [['Can I keep my keyboard and palm rest?','أقدر أبدّل لوحة اللمس وأخلي الكيبورد ومسند اليد؟'],
   ['A separately mounted pad can often be changed on its own. With a bonded assembly or damaged support frame, we check whether a complete upper cover is needed. Ask us to confirm the keyboard layout if it comes with the cover.','إذا لوحة اللمس منفصلة غالباً نقدر نبدلها بروحها. إذا ملصوقة أو الحامل مكسور نفحص إذا تحتاج الغطاء العلوي كامل. إذا الكيبورد يجي معاه نأكد لك توزيع الحروف.']],
  [['Why did the touchpad stop working after a Windows 11 update or format?','ليش التاتش باد وقف عقب تحديث ويندوز 11 أو الفورمات؟'],
   ['A disabled setting or missing controller driver can interrupt detection. We check the model’s shortcut, firmware options where available, I2C HID status and the matching manufacturer drivers before opening a safe, undamaged laptop.','ممكن الإعداد مقفل أو تعريف المتحكم ناقص. إذا الجهاز سليم وآمن، نراجع زر الاختصار وخيارات البيوس المتوفرة وحالة I2C HID وتعريفات الشركة قبل الفك.']],
  [['Why does my cursor jump only when the charger is connected?','ليش المؤشر يتحرك بروحه بس لما أشبك الشاحن؟'],
   ['Electrical interference can affect touch input. Bring the adapter you normally use. We compare it with a compatible test charger and check the power connection before quoting a new module.','التشويش الكهربائي ممكن يأثر على اللمس. جيب شاحنك المعتاد عشان نقارنه بشاحن فحص متوافق ونشيّك على توصيل الكهرباء قبل تسعير لوحة جديدة.']],
  [['Do you repair Dell, HP, Lenovo, ASUS, Acer and MSI touchpads?','تصلحون تاتش باد ديل وإتش بي ولينوفو وأسوس وأيسر وMSI؟'],
   ['Yes, including business and gaming laptops. Two machines with the same series name can use different cables or brackets. We check the exact revision and local part availability before confirming a date.','إي، حتى موديلات الشغل والقيمنق. جهازين من نفس السلسلة ممكن يختلفون بالفلاتة أو الحامل. نتأكد من الإصدار وتوفر القطعة بالكويت قبل تحديد الموعد.']],
  [['Is this the service for a MacBook Force Touch trackpad?','هالخدمة تشمل تراك باد ماك بوك Force Touch؟'],
   ['For MacBook Air or Pro, choose MacBook Keyboard & Trackpad Replacement below. Send the A-number if available. The MacBook inspection and quote are separate from the Windows prices here.','حق ماك بوك إير أو برو اختار خدمة تبديل كيبورد وتراك باد ماك بوك تحت. دز رقم الموديل اللي يبدأ بحرف A إذا متوفر. الفحص والتسعير منفصلين عن أجهزة ويندوز.']],
  [['What model details should I send on WhatsApp?','شنو أدز لكم على واتساب عشان تعرفون الموديل؟'],
   ['Check the original box or underside label if safe. Send the model, symptom and Kuwait area using the WhatsApp button above. A Dell Service Tag, HP Product Number or Lenovo MTM can help. Share identifiers privately and hide serial numbers in public photos.','شوف الكرتون أو الملصق تحت الجهاز إذا آمن. دز الموديل والعطل والمنطقة عن طريق زر الواتساب فوق. يفيدنا Service Tag لديل أو رقم المنتج لإتش بي أو MTM للينوفو. دز التفاصيل بالخاص وغطّ الرقم التسلسلي بالصور العامة.']],
  [['Where is the repair done and how does free pickup work?','وين تصلحون الجهاز وشلون الاستلام المجاني؟'],
   ['We collect and return eligible laptops across all six Kuwait governorates. Send your area and block to arrange pickup. All repairs take place at Shop 19, basement, Al Mullah Complex, Ibn Khaldoun Street, Hawalli, daily from 10 AM to 10 PM.','نستلم جهازك من البيت ونصلحه بمختبرنا في حولي ونرجعه لك. الاستلام والتوصيل مجاني للحجوزات المشمولة بالمحافظات الست. دز المنطقة والقطعة أو زورنا في شارع ابن خلدون، مجمع الملا، السرداب، محل 19، يومياً من 10 الصبح إلى 10 بالليل.']]
];

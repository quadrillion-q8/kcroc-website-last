type Pair = [string, string];
type Specialist = {
  slug: string; id: string; parent: string; related: string[];
  title: string; arabicTitle: string; primary: string;
  hero: [string, string, string]; detail: [string, string, string];
  snippet: Pair; intro: Pair; scope: Pair; intake: Pair;
  symptoms: Pair[]; checks: Pair[]; questions: [Pair, Pair][];
};

const catalogue: Specialist[] = [
  {
    id: 'srv-macbook-motherboard', slug: 'macbook-motherboard-repair-kuwait',
    title: 'MacBook Motherboard Repair Kuwait', arabicTitle: 'تصليح مذربورد ماك بوك بالكويت',
    primary: 'MacBook motherboard repair Kuwait', parent: '/macbook-repair-kuwait',
    related: ['srv-macbook-liquid', 'srv-macbook-charging-port', 'srv-motherboard'],
    hero: ['macbook-pro-logic-board-power-section-usb-c-controller-chips', 'Power circuitry and USB-C controllers on a MacBook Pro motherboard', 'دائرة الباور ومتحكمات USB-C على مذربورد ماك بوك برو'],
    detail: ['macbook-pro-m1-chip-logic-board-top-view', 'MacBook Pro motherboard with the M1 chip visible', 'مذربورد ماك بوك برو وتظهر عليها شريحة M1'],
    snippet: ["MacBook Air or Pro dead or charging intermittently? Free initial motherboard diagnosis in Hawalli, pickup across Kuwait and a quote before repair.", "ماك بوك إير أو برو ما يشتغل أو شحنه يفصل؟ فحص أولي مجاني للمذربورد بحولي، واستلام وتوصيل بكل الكويت وعرض سعر قبل التصليح."],
    intro: ['MacBook Air or Pro completely unresponsive? We check the charger, battery and power circuits in Hawalli before quoting a motherboard repair.', 'الماك بوك إير أو برو ما يشتغل؟ بمختبر حولي نفحص الشاحن والبطارية ودوائر الباور قبل ما نعطيك سعر تصليح المذربورد.'],
    scope: ['Component-level repairs for confirmed MacBook power faults. The board revision and the extent of damage determine whether we can repair the original board.', 'نصلّح أعطال الباور على مستوى القطع بعد التأكد من العطل. إصدار المذربورد وحجم الضرر يحددون إذا نقدر نصلّح البورد الأصلي.'],
    intake: ['Air or Pro and A-number if known: __. Last sign of power or spill history: __.', 'إير أو برو ورقم الموديل اللي يبدأ بحرف A إذا تعرفه: __. آخر علامة تشغيل وهل انكب عليه شي: __.'],
    symptoms: [
      ['No response with a working adapter', 'ما يستجيب مع شاحن سليم'],
      ['Charging cuts out on multiple ports', 'الشحن يفصل بأكثر من منفذ'],
      ['Starts briefly and switches off', 'يشتغل ثواني ويطفي'],
      ['Power symptoms after a previous repair', 'مشكلة بالباور عقب تصليح سابق']
    ],
    checks: [
      ['Identify the Air or Pro model and inspect the board for corrosion or prior work.', 'نحدد موديل الجهاز ونشيّك على آثار تآكل أو شغل سابق.'],
      ['Check the adapter, charging input and battery path separately.', 'نفحص الشاحن ومدخل الشحن ومسار البطارية كل واحد بروحه.'],
      ['Trace missing supply voltages or shorts and quote the affected circuit before soldering.', 'نتتبع الفولت الناقص أو الشورت ونحدد تكلفة الدائرة المتضررة قبل اللحام.'],
      ['After repair, repeat cold starts and check charging, sleep and wake where supported.', 'عقب التصليح نكرر التشغيل ونجرّب الشحن والسكون والرجوع منه حسب الموديل.']
    ],
    questions: [
      [["Can you check a MacBook already quoted for a full board replacement?", "عندي تسعيرة لتبديل المذربورد كامل، تقدرون تفحصونه؟"], ["Yes. Share the model and previous diagnosis with personal details hidden. We inspect the original board and explain whether a component repair is practical before you decide.", "إي، دز الموديل ونتيجة الفحص السابق وغطّ معلوماتك الشخصية. نفحص البورد الأصلي ونوضح إذا ينفع تصليح القطعة المتضررة قبل ما تقرر."]],
      [['Does a black screen mean the motherboard has failed?', 'الشاشة السودة تعني إن المذربورد خربان؟'], ['A startup sound or external picture can point toward the display path. Tell us what still works so we can test that first.', 'إذا تسمع صوت التشغيل أو تطلع صورة على شاشة خارجية، ممكن تكون المشكلة بمسار الشاشة. قول لنا شنو للحين يشتغل عشان نبدأ فيه.']],
      [['What if coffee spilled on it?', 'إذا انكبت عليه قهوة شسوي؟'], ['Keep it off and unplugged. Tell us when the spill happened so we can start with a liquid damage inspection.', 'خلّه مطفي ومفصول عن الشاحن. قول لنا متى انكبت القهوة عشان نبدأ بفحص أضرار السوائل.']],
      [['How is the price decided?', 'شلون تحددون السعر؟'], ['A single damaged connector and corrosion across several circuits involve different work. We explain the findings, parts and total before you decide.', 'تبديل سوكت واحد يختلف عن تصليح تآكل بأكثر من دائرة. نوضح لك نتيجة الفحص والقطع والمبلغ كامل قبل ما تقرر.']]
    ]
  },
  {
    id: 'srv-gaming-upgrade', slug: 'gaming-pc-upgrade-kuwait',
    title: 'Gaming PC Upgrade & Optimization Kuwait', arabicTitle: 'تطوير وتحسين أداء بي سي قيمنق بالكويت',
    primary: 'gaming PC upgrade Kuwait', parent: '/gaming-pc-repair-kuwait',
    related: ['srv-gaming-case', 'srv-ssd-ram', 'srv-desktop-psu'],
    hero: ['acer-predator-orion-9000-gaming-pc-repair-kuwait', 'Acer Predator Orion 9000 gaming desktop', 'بي سي قيمنق أيسر بريداتور أوريون 9000'],
    detail: ['hp-desktop-pc-cpu-cooler-fan-and-ram-slots-inside-view-kuwait', 'CPU cooler and memory slots inside an HP desktop', 'مبرد المعالج وفتحات الرام داخل جهاز HP مكتبي'],
    snippet: ["Upgrade your gaming PC in Kuwait. Check CPU, RAM, SSD and cooler compatibility before buying. Send your build and KD budget to our Hawalli lab.", "تبي تطور بي سي قيمنق بالكويت؟ دز مواصفاتك وميزانيتك بالدينار لمختبر حولي. نراجع توافق المعالج والرام والتخزين والمبرد قبل الشراء."],
    intro: ['Tell us your game, resolution and budget before buying parts. We check what limits your current PC and which upgrades fit your motherboard, case and power supply.', 'قبل لا تشتري قطع، دز لنا اسم اللعبة ودقة الشاشة وميزانيتك. نشوف شنو يحد الأداء وشنو يركب على المذربورد والكيس والباور سبلاي.'],
    scope: ['CPU, motherboard, memory, SSD and cooling upgrades for existing gaming PCs. We agree on a test you can repeat at the same settings.', 'نطور المعالج والمذربورد والرام والتخزين والتبريد لجهازك الحالي. نتفق على اختبار تقدر تعيده بنفس الإعدادات.'],
    intake: ['CPU and board: __. Game and resolution: __. Target and budget: __.', 'المعالج والمذربورد: __. اللعبة والدقة: __. الأداء المطلوب والميزانية: __.'],
    symptoms: [
      ['Frame times jump during busy scenes', 'تقطيع بالمشاهد المزدحمة'],
      ['Memory fills up when gaming and streaming', 'الرام تمتلي وقت اللعب والبث'],
      ['You want a newer CPU on your current board', 'تبي معالج أحدث على نفس المذربورد'],
      ['Your new parts need a compatibility check', 'تبي تتأكد من توافق القطع الجديدة']
    ],
    checks: [
      ['Record current specifications and reproduce the slowdown where possible.', 'نسجّل مواصفات الجهاز ونحاول نكرر البطء.'],
      ['Check CPU support, BIOS version, RAM generation, cooler clearance and power requirements.', 'نراجع دعم المعالج وإصدار البيوس وجيل الرام ومساحة المبرد ومتطلبات الطاقة.'],
      ['Quote compatible options, identify reusable parts and install only what you approve.', 'نوضح تكلفة الخيارات والقطع اللي تقدر تحتفظ فيها ونركب اللي توافق عليه.'],
      ['Test startup, temperatures and stability, then compare the same workload when available.', 'نختبر الإقلاع والحرارة والثبات ونقارن الأداء بنفس الاختبار إذا متاح.']
    ],
    questions: [
      [["Can you work within a fixed budget in KD?", "تقدرون تطوّرون الجهاز على ميزانية محددة بالدينار؟"], ["Send your spending limit including labour and the game you care about most. We can price the most useful change first and explain which parts you can keep. Performance varies by game and settings.", "دز الحد الأعلى مع أجرة التركيب واسم أهم لعبة عندك. نسعّر التغيير اللي يفيدك أكثر أول ونقول لك شنو تقدر تحتفظ فيه. الأداء يختلف حسب اللعبة والإعدادات."]],
      [['Will more RAM increase FPS?', 'زيادة الرام ترفع الفريمات؟'], ['Extra capacity helps when memory pressure is causing stalls. If the game already has enough memory, we check CPU load and temperatures before suggesting a purchase.', 'تفيد إذا نقص الذاكرة يسبب التقطيع. إذا الرام كافية نفحص ضغط المعالج والحرارة قبل ما نقترح شراء قطعة.']],
      [['Can I bring my own parts?', 'أقدر أجيب قطعي؟'], ['Send exact part numbers first. We check compatibility and quote installation and testing separately from supplied parts.', 'دز أرقام القطع أول. نتأكد من التوافق ونعطيك أجرة التركيب والاختبار منفصلة عن سعر القطع.']],
      [['Do I need a full platform change?', 'لازم أغيّر المنصة كاملة؟'], ['A supported CPU may fit the existing board. Changing socket or memory generation may require a matching board, cooler mount or RAM kit.', 'ممكن يركب معالج مدعوم على بوردك. تغيير السوكت أو جيل الذاكرة ممكن يحتاج بورد مناسب أو قاعدة مبرد أو طقم رام.']]
    ]
  },
  {
    id: 'srv-laptop-ports', slug: 'laptop-usb-hdmi-port-replacement-kuwait',
    title: 'Laptop USB & HDMI Port Replacement Kuwait', arabicTitle: 'تبديل منافذ USB وHDMI للابتوب بالكويت',
    primary: 'laptop USB and HDMI port replacement Kuwait', parent: '/laptop-repair-kuwait',
    related: ['srv-charging-port', 'srv-motherboard', 'srv-touchpad'],
    hero: ['dell-vostro-laptop-motherboard-removed-fan-heatsink-chip-level-repair', 'Dell Vostro motherboard removed for bench inspection', 'مذربورد ديل فوسترو مفصول للفحص على طاولة العمل'],
    detail: ['dell-vostro-laptop-open-chassis-motherboard-removed', 'Dell Vostro chassis with the motherboard removed', 'هيكل ديل فوسترو بعد فك المذربورد'],
    snippet: ["Loose laptop USB port or HDMI no signal? Send a port photo for a replacement quote. Free initial check in Hawalli and free pickup across Kuwait.", "منفذ USB باللابتوب يتحرك أو HDMI ما يطلع صورة؟ دز صورة المدخل للتسعير. الفحص الأولي بحولي والاستلام والتوصيل بكل الكويت مجاناً."],
    intro: ['A USB plug only works at an angle, or HDMI loses the picture when the cable moves? We isolate the cable, accessory and laptop socket before replacing a port.', 'الفلاش ما يشتغل إلا بزاوية أو صورة HDMI تفصل إذا تحرك الكيبل؟ نفحص الكيبل والملحق والمنفذ قبل التبديل.'],
    scope: ['USB data ports and laptop HDMI output. A separate I/O board may be replaceable as a unit. A soldered socket needs intact contacts or additional board work.', 'نبدل منافذ نقل البيانات ومخرج HDMI باللابتوب. بعض الأجهزة فيها بورد منافذ منفصل، والسوكت الملحوم يعتمد على سلامة نقاط اللحام والمسارات.'],
    intake: ['Laptop model: __. Which port and side: __. Data or picture fault: __.', 'موديل اللابتوب: __. أي منفذ وأي جهة: __. مشكلة نقل بيانات أو صورة: __.'],
    symptoms: [
      ['Broken plastic tongue or bent contacts', 'لسان المنفذ مكسور أو السنون معوجة'],
      ['USB supplies power but detects no device', 'فيه كهرباء بس ما يتعرف على الفلاش'],
      ['HDMI picture cuts out with movement', 'صورة HDMI تفصل مع الحركة'],
      ['One port fails while another works', 'منفذ واحد خربان والباقي يشتغل']
    ],
    checks: [
      ['Inspect the socket and mounting tabs. Leave visibly bent pins unused.', 'نفحص السوكت والتثبيت. إذا السنون معوجة لا تستخدم المنفذ.'],
      ['Test with a known working device or HDMI cable and display where safe.', 'نجرب ملحق سليم أو كيبل وشاشة إذا المنفذ آمن للتجربة.'],
      ['Match the footprint and inspect pads before quoting the connector or daughterboard.', 'نطابق شكل الأرجل ونفحص نقاط اللحام قبل تسعير السوكت أو البورد الفرعي.'],
      ['Verify data transfer or a stable external picture after assembly.', 'عقب التركيب نختبر نقل البيانات أو ثبات الصورة على شاشة خارجية.']
    ],
    questions: [
      [["Do I need a whole motherboard for one broken USB or HDMI socket?", "لازم أبدّل المذربورد كامل عشان منفذ واحد مكسور؟"], ["An intact board may only need the socket or a small side board replaced. If the impact lifted copper tracks, we assess whether those connections can be rebuilt and quote that extra work first.", "إذا البورد سليم ممكن يكفي تبديل السوكت أو بورد جانبي صغير. إذا الضربة قلعت مسارات النحاس نفحص إمكانية ترميمها ونسعّر الشغل الإضافي قبل نبدأ."]],
      [['Will a new USB-C port add video output?', 'تبديل USB-C يخليه يطلع صورة؟'], ['Only models designed for video output through that port support it. Send the exact laptop model and adapter type.', 'لازم الجهاز يدعم إخراج الصورة من هالمنفذ أساساً. دز الموديل ونوع الوصلة.']],
      [['What if my laptop only has a charging issue?', 'إذا المشكلة بالشحن بس؟'], ['Choose charging port repair. We check the adapter and power path before deciding whether the socket needs work.', 'اختار خدمة تصليح مدخل الشحن. نفحص الشاحن ومسار الباور قبل ما نقرر إذا المدخل يحتاج تصليح.']],
      [['Can you quote from a picture?', 'تقدرون تسعّرون من صورة؟'], ['A close photo helps identify the connector. Hidden damage under the socket can change the cost, so we confirm the total after inspection.', 'صورة قريبة تساعدنا نحدد النوع. ممكن يكون في تلف تحت السوكت يغيّر التكلفة، فنأكد السعر بعد الفحص.']]
    ]
  },
  {
    id: 'srv-all-in-one', slug: 'all-in-one-computer-repair-kuwait',
    title: 'All-in-One Computer Repair Kuwait', arabicTitle: 'تصليح كمبيوتر الكل في واحد بالكويت',
    primary: 'all-in-one computer repair Kuwait', parent: '/desktop-pc-repair-kuwait',
    related: ['srv-motherboard', 'srv-ssd-ram', 'srv-windows-installation'],
    hero: ['hp-all-in-one-pc-lcd-screen-panel-removal-repair', 'HP All-in-One with the display panel lifted', 'كمبيوتر HP الكل في واحد بعد رفع الشاشة'],
    detail: ['hp-all-in-one-24-motherboard-fan-heatsink-ram-inside-view', 'Motherboard, memory and cooling inside an HP All-in-One 24', 'المذربورد والرام والتبريد داخل كمبيوتر HP مقاس 24'],
    snippet: ["HP, Dell or Lenovo all-in-one PC with no power or a black screen? Send the model for a Hawalli lab check and free pickup across Kuwait.", "كمبيوتر الكل في واحد من HP أو ديل أو لينوفو ما يشتغل أو شاشته سودة؟ دز الموديل لفحصه بحولي مع استلام وتوصيل مجاني بكل الكويت."],
    intro: ['Is the computer built into the screen? We check power, internal display, cooling and startup faults on supported HP, Dell and Lenovo all-in-one PCs.', 'الكمبيوتر مدمج بالشاشة؟ نفحص الباور والشاشة الداخلية والتبريد والإقلاع لأجهزة الكل في واحد المدعومة من HP وديل ولينوفو.'],
    scope: ['For computers with an integrated display. Send the model code from the back, with the serial number covered. Panel availability and opening method affect the quote.', 'الخدمة للكمبيوتر المدمج بالشاشة. دز كود الموديل من الخلف وغطّ الرقم التسلسلي. توفر البانل وطريقة الفك يأثرون على السعر.'],
    intake: ['Rear model code: __. Power light, fan or logo: __. Screen condition: __.', 'الموديل من الخلف: __. لمبة التشغيل أو المروحة أو الشعار: __. حالة الشاشة: __.'],
    symptoms: [
      ['Power light comes on but the screen stays dark', 'لمبة التشغيل تشتغل والشاشة سودة'],
      ['No response from the power button', 'زر التشغيل ما يستجيب'],
      ['Stops at the manufacturer logo', 'يعلق على شعار الشركة'],
      ['Loud fan followed by shutdown', 'صوت المروحة يعلى والجهاز يطفي']
    ],
    checks: [
      ['Identify the model and whether power comes from an adapter or internal supply.', 'نحدد الموديل ونوع الباور الداخلي أو المحول الخارجي.'],
      ['Separate a startup failure from a panel, backlight or cable fault.', 'نفرّق بين عطل الإقلاع والبانل والإضاءة والكيبل.'],
      ['Check storage detection, memory or cooling according to the symptom.', 'نفحص تعرف الجهاز على التخزين والرام والتبريد حسب العطل.'],
      ['Retest the display, startup and affected functions after closing the unit.', 'عقب التجميع نجرب الشاشة والإقلاع والوظائف اللي تأثرت.']
    ],
    questions: [
      [["What should I include for all-in-one pickup in Kuwait?", "شنو أسلّم مع كمبيوتر الكل في واحد وقت الاستلام؟"], ["Keep the stand attached unless we arrange otherwise. Tell us the screen size and whether the glass is damaged. For a power fault, let us know if the original adapter is available so we can test it with the unit.", "خلّ القاعدة راكبة إلا إذا اتفقنا غير جذي. قول لنا مقاس الشاشة وإذا الزجاج مكسور. إذا المشكلة بالباور علّمنا إذا المحول الأصلي موجود عشان نفحصه مع الجهاز."]],
      [['Do you repair standalone monitors?', 'تصلحون شاشة منفصلة؟'], ['No. This service covers the complete PC built into the display enclosure.', 'لا، الخدمة للكمبيوتر الكامل المدمج داخل الشاشة.']],
      [['Can I upgrade the SSD while it is open?', 'أقدر أطور التخزين وقت الفك؟'], ['We check the available slot, drive format and access first, then quote the upgrade separately.', 'نتأكد من المنفذ ومقاس القرص وطريقة الوصول له، ونعطيك سعر الترقية بروحها.']],
      [['Does a dark screen need replacement?', 'الشاشة السودة تحتاج تبديل؟'], ['A PC that fails to start can leave a working screen blank. We check for startup activity before sourcing a panel.', 'إذا الكمبيوتر ما يقلع ممكن الشاشة تكون سليمة. نفحص علامات الإقلاع قبل طلب البانل.']]
    ]
  },
  {
    id: 'srv-gaming-case', slug: 'gaming-pc-case-replacement-kuwait',
    title: 'Gaming PC Case Replacement & Transfer Kuwait', arabicTitle: 'تبديل كيس البي سي القيمنق ونقل القطع بالكويت',
    primary: 'gaming PC case replacement Kuwait', parent: '/gaming-pc-repair-kuwait',
    related: ['srv-gaming-upgrade', 'srv-gaming-pc-cleaning', 'srv-desktop-psu'],
    hero: ['pc-argb-fan-hub-cable-management-white-gaming-pc-build-kuwait', 'Fan controller and cable routing inside a white gaming PC', 'متحكم المراوح وترتيب الأسلاك داخل كيس قيمنق أبيض'],
    detail: ['argb-pwm-fan-controller-hub-9-port-pc-build-wiring-kuwait', 'ARGB and PWM fan hub connections', 'توصيلات متحكم المراوح والإضاءة'],
    snippet: ["Gaming PC case swap in Kuwait. Check cooler and board fit before ordering, then get a quote for parts transfer, cable management and testing in Hawalli.", "تبديل كيس بي سي قيمنق بالكويت. نتأكد من مقاس المبرد والمذربورد قبل الطلب ونعطيك تكلفة نقل القطع وترتيب الأسلاك والاختبار بحولي."],
    intro: ['Moving your gaming PC into a new case? Send both case models before ordering. We check clearance, transfer the components, route cables and test the assembled PC.', 'تبي تنقل قطع البي سي لكيس جديد؟ دز موديل الكيسين قبل الطلب. نتأكد من المساحة وننقل القطع ونرتب الأسلاك ونجرب الجهاز.'],
    scope: ['Case transfers for existing PCs. The quote depends on cooler mounting, fan wiring, storage bays and any adapters required for the front ports.', 'ننقل قطع جهازك الحالي. السعر يعتمد على تثبيت المبرد وتوصيلات المراوح وأماكن التخزين وأي وصلات تحتاجها المنافذ الأمامية.'],
    intake: ['Current and new case: __. Board and cooler models: __. Extra fans: __.', 'الكيس الحالي والجديد: __. المذربورد والمبرد: __. المراوح الإضافية: __.'],
    symptoms: [
      ['Cracked side panel or damaged frame', 'الغطاء الجانبي مكسور أو الهيكل متضرر'],
      ['More space needed for a taller cooler', 'تحتاج مساحة لمبرد أعلى'],
      ['Moving to a smaller tower', 'تبي تنتقل لكيس أصغر'],
      ['Front ports or fan layout need changing', 'تبي تغيّر المنافذ الأمامية أو توزيع المراوح']
    ],
    checks: [
      ['Compare motherboard size, power supply length, card clearance and radiator positions.', 'نطابق حجم البورد وطول الباور ومساحة الكروت وأماكن الرديتر.'],
      ['Check startup and document existing connections before disassembly.', 'نجرب التشغيل ونسجل التوصيلات قبل الفك.'],
      ['Fit the correct standoffs and route the original compatible power cables away from fans.', 'نثبت قواعد البورد ونرتب أسلاك الباور الأصلية المتوافقة بعيد عن المراوح.'],
      ['Test front USB, audio, buttons, fan direction and temperatures after the move.', 'نجرب منافذ USB الأمامية والصوت والأزرار واتجاه المراوح والحرارة عقب النقل.']
    ],
    questions: [
      [["What should I bring for a case swap in Hawalli?", "شنو أجيب معاي لتبديل الكيس بحولي؟"], ["Bring the complete PC, the new case and its bag of screws, brackets, drive trays and fan accessories. Keep modular power cables with their original power supply and tell us which drives you want moved.", "جيب الجهاز كامل والكيس الجديد مع كيس البراغي والقواعد وحوامل الأقراص وملحقات المراوح. خلّ أسلاك الباور القابلة للفك مع الباور الأصلي وحدد الأقراص اللي تبي تنقلها."]],
      [['Will the front USB-C socket work?', 'منفذ USB-C الأمامي بيشتغل؟'], ['The motherboard needs the matching internal header or a compatible adapter. We check this before the move.', 'لازم البورد فيه مدخل داخلي مناسب أو وصلة متوافقة. نتأكد قبل النقل.']],
      [['Can I move a branded prebuilt PC?', 'تقدرون تنقلون جهاز تجميع شركة؟'], ['Some models use proprietary board mounting or front connectors. Send the full model before buying a standard case.', 'بعض الأجهزة لها قواعد أو توصيلات خاصة. دز الموديل كامل قبل لا تشتري كيس عادي.']],
      [['Will Windows need reinstalling?', 'يحتاج تنزيل ويندوز من جديد؟'], ['A chassis-only change normally keeps the same motherboard and drives. Formatting is outside the transfer service.', 'عادةً تبقى نفس المذربورد والأقراص إذا بس نغيّر الكيس. الفورمات مو ضمن نقل القطع.']]
    ]
  },
  {
    id: 'srv-touchpad', slug: 'laptop-touchpad-replacement-kuwait',
    title: 'Laptop Touchpad Replacement Kuwait', arabicTitle: 'تبديل تاتش باد اللابتوب بالكويت',
    primary: 'laptop touchpad replacement Kuwait', parent: '/laptop-repair-kuwait',
    related: ['srv-keyboard', 'srv-battery', 'srv-macbook-keyboard-trackpad'],
    hero: ['hp-stream-blue-laptop-keyboard-touchpad-closeup', 'Touchpad and keyboard on a blue HP Stream laptop', 'التاتش باد والكيبورد في لابتوب HP ستريم أزرق'],
    detail: ['dell-vostro-palmrest-touchpad-synaptics-underside', 'Underside of a Dell Vostro palm rest with a Synaptics touchpad', 'ظهر مسند اليد في ديل فوسترو مع تاتش باد سينابتكس'],
    snippet: ["Laptop touchpad not clicking or cursor jumping? We check the cable, settings and palm rest in Hawalli before fitting a part. Free pickup across Kuwait.", "تاتش باد اللابتوب ما يضغط أو المؤشر ينط؟ نفحص الفلاتة والإعدادات ومسند اليد بحولي قبل التبديل. استلام وتوصيل مجاني بكل الكويت."],
    intro: ['Cursor jumps, clicks stick or gestures stop working on a Windows laptop? We check settings, the ribbon cable and the palm rest before ordering a touchpad.', 'المؤشر ينط أو الضغط يعلق أو السحب بإصبعين ما يشتغل؟ نفحص إعدادات ويندوز والفلاتة ومسند اليد قبل طلب التاتش باد.'],
    scope: ['Windows laptops with separate touchpads or integrated palm rests. If the touchpad is lifting, stop using and charging the laptop and avoid pressing it down. A swollen battery may be underneath.', 'للابتوبات ويندوز سواء التاتش باد منفصل أو مدمج بمسند اليد. إذا التاتش باد مرتفع وقف الاستخدام والشحن ولا تضغط عليه، ممكن البطارية تحته منتفخة.'],
    intake: ['Laptop model: __. Cursor, clicks or gestures: __. Any lifting: __.', 'موديل اللابتوب: __. المشكلة بالمؤشر أو الضغط أو السحب: __. في ارتفاع بالسطح؟ __.'],
    symptoms: [
      ['Cursor freezes while an external mouse works', 'المؤشر يعلق والماوس الخارجي يشتغل'],
      ['One side no longer clicks', 'جهة وحدة ما تضغط'],
      ['Scrolling stopped after an update', 'التمرير وقف عقب تحديث'],
      ['Pad sits higher than the palm rest', 'التاتش باد مرتفع عن مسند اليد']
    ],
    checks: [
      ['Inspect the palm rest and battery area for distortion before powering on.', 'نشيّك على مسند اليد ومنطقة البطارية قبل التشغيل.'],
      ['When safe, check the touchpad shortcut, Windows settings and driver detection.', 'إذا الوضع آمن نفحص زر التعطيل وإعدادات ويندوز والتعريف.'],
      ['Inspect the ribbon latch and match the touchpad or complete palm rest by part number.', 'نفحص قفل الفلاتة ونطابق رقم التاتش باد أو مسند اليد كامل.'],
      ['Verify pointer control, clicks, dragging and supported gestures after fitting.', 'نجرب حركة المؤشر والضغط والسحب والإيماءات المدعومة عقب التركيب.']
    ],
    questions: [
      [["Can you match a touchpad without opening the laptop first?", "تقدرون تحددون التاتش باد من غير فك اللابتوب؟"], ["The model code and a photo of the keyboard area help narrow down the part. If the same model uses two connectors or different palm rests, we confirm the internal part number before ordering.", "كود الموديل وصورة منطقة الكيبورد يساعدون نحدد النوع. إذا نفس الموديل له أكثر من فيشة أو مسند يد نتأكد من رقم القطعة الداخلية قبل الطلب."]],
      [['Can a loose cable cause intermittent input?', 'الفلاتة تسبب تقطيع؟'], ['Yes. If the cable or latch is at fault, we quote that repair before considering a complete pad.', 'إي، إذا الخلل بالفلاتة أو القفل نعطيك تكلفة تصليحه قبل تبديل القطعة كاملة.']],
      [['Why do prices vary for the same laptop series?', 'ليش السعر يختلف بنفس السلسلة؟'], ['Some revisions use a separate pad. Others require the upper housing. The exact product code helps identify the assembly.', 'بعض الإصدارات فيها قطعة منفصلة وغيرها يحتاج الهيكل العلوي. كود الجهاز الكامل يحدد النوع.']],
      [['Is this the right page for a MacBook?', 'هالخدمة حق ماك بوك؟'], ['Use MacBook Keyboard & Trackpad Replacement for Air and Pro models. The parts and fitting procedure differ.', 'للإير والبرو اختار خدمة تبديل كيبورد وتراك باد ماك بوك لأن القطع وطريقة التركيب تختلف.']]
    ]
  }
];

// Original AI-generated editorial hero imagery. These are not photographs of KCROC customer jobs.
// Retain the original gallery hero only for the pre-existing social preview metadata.
const specialistHeroIllustrations: Record<string, [string, string, string]> = {
  'srv-macbook-motherboard': ["macbook-motherboard-diagnostics-kuwait", "Illustration: MacBook-style logic board beside an opened laptop and diagnostic probes", "صورة توضيحية: مذربورد ماك بوك بجانب لابتوب مفتوح ومجسات الفحص"],
  'srv-gaming-upgrade': ["gaming-pc-memory-ssd-upgrade-kuwait", "Illustration: Open gaming PC with memory modules and an M.2 SSD ready for an upgrade", "صورة توضيحية: بي سي قيمنق مفتوح بجانبه رامات وقرص M.2 SSD للترقية"],
  'srv-laptop-ports': ["laptop-usb-hdmi-connector-replacement-kuwait", "Illustration: Laptop motherboard edge with USB-A and HDMI sockets and replacement connectors", "صورة توضيحية: طرف مذربورد لابتوب مع منافذ USB-A وHDMI وسوكات بديلة"],
  'srv-all-in-one': ["all-in-one-pc-internal-diagnostics-kuwait", "Illustration: All-in-one computer with rear cover removed, showing internal cooling, memory and motherboard", "صورة توضيحية: كمبيوتر الكل في واحد بعد فك الغطاء الخلفي، وتظهر المروحة والرام والمذربورد"],
  'srv-gaming-case': ["gaming-pc-case-component-transfer-kuwait", "Illustration: Open gaming PC beside an empty replacement case and a motherboard", "صورة توضيحية: بي سي قيمنق مفتوح بجانب كيس بديل فاضي ومذربورد"],
  'srv-touchpad': ["laptop-touchpad-module-replacement-kuwait", "Illustration: Laptop palm rest with touchpad ribbon cable and a separate replacement module", "صورة توضيحية: مسند يد لابتوب مع فلاتة التاتش باد وقطعة بديلة منفصلة"],
};

export const specialistRepairs = catalogue.map(entry => {
  const hero = specialistHeroIllustrations[entry.id];
  const localized = (index: 0 | 1) => ({
    intro: entry.intro[index], scope: entry.scope[index], intake: entry.intake[index],
    symptoms: entry.symptoms.map(pair => pair[index]),
    checks: entry.checks.map(pair => pair[index]),
    faqs: entry.questions.map(([q, a]): Pair => [q[index], a[index]])
  });
  return {
    ...entry, ...localized(0), ar: localized(1),
    hero,
    photo: '/images/editorial/' + hero[0] + '.webp',
    ogPhoto: '/images/gallery/' + entry.hero[0] + '.webp',
    pricingPhoto: '/images/gallery/' + entry.detail[0] + '.webp'
  };
});

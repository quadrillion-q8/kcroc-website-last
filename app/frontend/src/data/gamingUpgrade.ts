export const gamingRates = [
  { en: 'Initial compatibility check', ar: 'الفحص الأولي والتوافق', low: 0, high: 0,
    scope: ['We check the board, BIOS version, power supply, cables, cooling and available space in your current tower.', 'نفحص المذربورد وإصدار البيوس والباور سبلاي والأسلاك والتبريد والمساحة داخل كيس جهازك الحالي.'] },
  { en: 'RAM or SSD fitting', ar: 'تركيب رام أو SSD', low: 5, high: 10,
    scope: ['Installation labour for compatible memory, NVMe or SATA storage. Includes slot and boot checks. Parts and any additional drive or Windows work cost extra.', 'أجرة تركيب الرام أو قرص NVMe أو SATA المتوافق مع فحص الفتحات والإقلاع. القطع وأي شغل إضافي على القرص أو ويندوز بحساب منفصل.'] },
  { en: 'Thermal and airflow service', ar: 'تنظيف وتبريد البي سي', low: 20, high: 30,
    scope: ['Dust removal, heatsink and radiator cleaning, fan direction and contact checks. We renew thermal paste when needed. New fans and coolers are separate.', 'تنظيف الغبار والمشتت والرديتر وفحص اتجاه المراوح وتلامس المبرد. نبدّل المعجون الحراري عند الحاجة. المراوح والمبردات الجديدة بحساب منفصل.'] },
  { en: 'Gaming PC tuning', ar: 'ضبط أداء بي سي القيمنق', low: 20, high: 40,
    scope: ['Frame stability and load tests, fan curves and supported BIOS, XMP or EXPO settings. The work depends on what the PC needs.', 'اختبار ثبات الفريمات تحت الضغط وضبط منحنى المراوح وإعدادات البيوس وXMP أو EXPO حسب دعم الجهاز وحاجته.'] },
  { en: 'Clean Windows and driver setup', ar: 'تنزيل ويندوز والتعريفات', low: 10, high: 15,
    scope: ['Standard labour for an approved clean installation, official drivers and essential updates. Licensing and hardware are separate. Back up files first.', 'أجرة التنزيل النظيف بعد موافقتك مع التعريفات الرسمية والتحديثات الأساسية. الترخيص والقطع منفصلة. احفظ ملفاتك المهمة قبل التنزيل.'] }
];

export function gamingOffers(ar: boolean) {
  return gamingRates.map(rate => ({
    '@type': 'Offer', name: ar ? rate.ar : rate.en, description: rate.scope[ar ? 1 : 0],
    priceCurrency: 'KWD',
    ...(rate.high === 0 ? { price: 0 } : {
      priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'KWD', minPrice: rate.low, maxPrice: rate.high }
    })
  }));
}

export const gamingQuestions: [[string,string],[string,string]][] = [
  [['How much does a gaming PC upgrade cost in Kuwait?', 'جم تكلفة تطوير بي سي قيمنق بالكويت؟'],
   ['The initial check is free. RAM or SSD installation labour is 5–10 KWD, thermal service 20–30 KWD, tuning 20–40 KWD and standard Windows setup labour 10–15 KWD. We quote parts and other installations separately. You approve the total first.',
    'الفحص الأولي مجاني. تركيب الرام أو التخزين 5–10 د.ك، صيانة التبريد 20–30 د.ك، ضبط الأداء 20–40 د.ك وأجرة تنزيل ويندوز 10–15 د.ك. نسعّر القطع والتركيبات الثانية بروحها ونأخذ موافقتك على الإجمالي أول.']],
  [['Can I bring parts I already bought?', 'أقدر أجيب قطع شريتها من قبل؟'],
   ['Yes. Send the model numbers of your RAM, SSD, graphics card, CPU, cooler or PSU with your current specifications. We check fit, BIOS support and power needs before arranging pickup of the complete tower.',
    'إي، دز أرقام موديلات الرام أو القرص أو كرت الشاشة أو المعالج أو المبرد أو الباور مع مواصفات جهازك الحالي. نتأكد من المقاس ودعم البيوس والطاقة قبل ترتيب استلام الكيس كامل.']],
  [['Can I bring only a box of new components?', 'أقدر أجيب قطع جديدة بروحها بدون جهاز؟'],
   ['No. We upgrade and tune an existing desktop. Bring the complete PC so we can check it before fitting parts and test it again under load. We do not assemble a new computer from loose parts or sell components individually.',
    'لا، نطوّر ونضبط جهازك الحالي. نحتاج الكيس كامل عشان نفحصه قبل التركيب ونجربه تحت الضغط عقب الشغل. ما نركّب جهاز جديد من قطع متفرقة ولا نبيع القطع بروحها.']],
  [['Why does my PC stutter even with a fast GPU?', 'ليش الفريمات تقطّع مع إن كرت الشاشة قوي؟'],
   ['A busy CPU thread, memory pressure, driver changes or clocks dropping as the system heats up can interrupt frame delivery. We compare frame times, temperatures and clock speeds in the same scene before recommending a purchase.',
    'ممكن الضغط على المعالج أو امتلاء الرام أو تغيير التعريف أو نزول التردد مع الحرارة يسبب تقطيع. نقارن وقت الإطارات والحرارة والتردد بنفس المشهد قبل اقتراح شراء قطعة.']],
  [['Will a graphics card upgrade require a new PSU?', 'إذا طورت كرت الشاشة لازم أغيّر الباور سبلاي؟'],
   ['It depends on the exact card, processor and power supply. We check the manufacturer’s requirements, sustained capacity, short power spikes and compatible cables. If replacement is needed, we quote a sealed unit for your tower.',
    'يعتمد على موديل الكرت والمعالج والباور. نراجع متطلبات الشركة والقدرة المستمرة وتحمل الارتفاع اللحظي وسلامة توافق الأسلاك. إذا يحتاج تبديل نسعّر وحدة كاملة مغلقة تناسب الكيس.']],
  [['Will I lose my games or files?', 'ألعابي وملفاتي تنمسح؟'],
   ['Adding RAM or a second SSD normally leaves the existing drive intact. A clean Windows installation can erase the target drive. Back up important files first and tell us which drive contains Windows before approving any storage work.',
    'تركيب رام أو إضافة قرص ثاني عادةً ما يمسح القرص الحالي. تنزيل ويندوز من جديد ممكن يمسح القرص المستهدف. احفظ ملفاتك المهمة وحدد لنا قرص النظام قبل الموافقة على شغل التخزين.']],
  [['Can you upgrade Alienware, HP OMEN or Lenovo Legion desktops?', 'تطورون أجهزة Alienware وHP OMEN وLenovo Legion؟'],
   ['Many models accept memory or storage changes. A nonstandard motherboard, power connector or tight case can limit processor and graphics options. A photo of the model code helps us check your exact version.',
    'وايد موديلات تقبل زيادة الرام أو التخزين. أحياناً البورد أو فيشة الباور خاصة بالجهاز أو الكيس ضيق، وهذا يحد خيارات المعالج والكرت. دز صورة كود الموديل عشان نراجع إصدارك بالضبط.']],
  [['What if the screen stays black after I fitted new parts?', 'ركبت قطع والحين الشاشة سودة، شنو أسوي؟'],
   ['Tell us what changed and which diagnostic light stays on. We check memory training, seating, BIOS support and power connections. A tower that no longer starts needs a fault check before further upgrades.',
    'قول لنا شنو ركبت وأي لمبة فحص تظل شغالة. نراجع تهيئة الرام وتركيب القطع ودعم البيوس وتوصيلات الباور. إذا الجهاز ما يقلع نحدد العطل قبل أي تطوير إضافي.']],
  [['Where do you do the work and how does pickup work?', 'وين يكون الشغل وشلون أرتب الاستلام؟'],
   ['We collect and return complete towers free across all six governorates. Send your area and block to agree on a time. Installation and testing take place in our Hawalli lab at Shop 19, basement, Al Mullah Complex, Ibn Khaldoun Street, daily 10 AM–10 PM.',
    'نستلم جهازك من البيت ونصلحه بمختبرنا في حولي ونرجعه لك. الاستلام والتوصيل مجاني للكيس كامل بالمحافظات الست. دز المنطقة والقطعة لتحديد الموعد. مختبرنا بشارع ابن خلدون، مجمع الملا، السرداب، محل 19، يومياً من 10 الصبح إلى 10 بالليل.']]
];

import { specialistRepairs } from '../data/specialistRepairs';
import React from 'react';
import { Link } from 'react-router-dom';
import { localizedSitePath } from '../utils/locale';
import './RepairExpansionPage.css';

type Pair = [string, string];
type Spec = { image: string; caption: Pair; heading: Pair; lead: Pair; rows: [string,string,string,string][]; included: Pair; separate: Pair; prepare: Pair; handover: Pair; links: [string,string,string][]; inbound: string[] };
const CONTENT: Record<string, Spec> = {
  "pc-power-supply-replacement-kuwait": {
  "image": "/images/breadboarding-motherboard-with-corsair-power-supply.webp",
  "caption": [
    "Motherboard bench setup with a Corsair power supply for component isolation",
    "لوحة أم مع باور سبلاي Corsair على طاولة الفحص لعزل سبب العطل"
  ],
  "heading": [
    "Match the PSU to your complete PC",
    "نطابق الباور سبلاي مع جهازك كامل"
  ],
  "lead": [
    "A replacement must match more than wattage. We check physical fit, connector requirements, system power demand and cable compatibility before quoting a sealed unit.",
    "التوافق مو بس بالواط. نفحص مساحة الكيس والتوصيلات واستهلاك الجهاز وتوافق الكيابل قبل عرض وحدة مغلقة بديلة."
  ],
  "rows": [
    [
      "ATX gaming towers",
      "For existing custom or pre-built PCs, assess ATX dimensions, power headroom and ATX 3.0/3.1 requirements where applicable; verify modular cables and load stability.",
      "بي سي قيمنق ATX",
      "للأجهزة الكاملة الموجودة نفحص مقاس ATX والطاقة المطلوبة ودعم ATX 3.0 أو 3.1 حسب الجهاز، ونتأكد من الكيابل والثبات تحت الضغط."
    ],
    [
      "Compact SFX and SFX-L systems",
      "Check PSU depth, cable length, airflow clearance and case compatibility rather than assuming a standard ATX unit will fit.",
      "أجهزة صغيرة SFX وSFX-L",
      "نفحص عمق الباور وطول الكيابل ومساحة التهوية وتوافق الكيس بدل افتراض إن ATX العادي يركب."
    ],
    [
      "OEM desktops and proprietary power supplies",
      "Dell, HP, Lenovo and other branded office desktops may use TFX or proprietary sizes and connectors. Verify exact model and electrical pinout before sourcing.",
      "أجهزة مكتبية بباور خاص",
      "بعض أجهزة Dell وHP وLenovo تستخدم TFX أو مقاسات وتوصيلات خاصة. نتأكد من الموديل وترتيب أطراف التوصيل قبل البحث عن البديل."
    ]
  ],
  "included": [
    "Initial diagnosis, model matching and an agreed replacement quote; installation and full-system checks after approval.",
    "فحص أولي ومطابقة الموديل وعرض سعر للتبديل؛ التركيب واختبار الجهاز كامل عقب الموافقة."
  ],
  "separate": [
    "If cooling, cables or motherboard faults are found, explain and quote the appropriate repair separately. No internal PSU circuit repair.",
    "إذا طلع العطل من التبريد أو الكيابل أو المذربورد نوضح السبب ونعطي عرض منفصل. ما نصلح دوائر الباور الداخلية."
  ],
  "prepare": [
    "Power off and disconnect mains if safe. Report burning smells, heavy components or glass panels before pickup; do not restart damaged equipment.",
    "طف الجهاز وافصل الكهرباء إذا آمن. بلغنا عن ريحة الحرق أو القطع الثقيلة والزجاج قبل الاستلام، ولا تعيد تشغيل جهاز متضرر."
  ],
  "handover": [
    "Verify matching cables, secure connections, boot and appropriate sustained load stability before return.",
    "نتأكد من الكيابل المتوافقة وثبات التوصيلات والإقلاع واستقرار الجهاز تحت ضغط مناسب قبل التسليم."
  ],
  "links": [
    [
      "/desktop-pc-repair-kuwait",
      "Desktop PC repair",
      "تصليح الكمبيوتر المكتبي"
    ],
    [
      "/gaming-pc-repair-kuwait",
      "Gaming PC diagnosis",
      "فحص وتصليح بي سي قيمنق"
    ],
    [
      "/motherboard-repair-kuwait",
      "Component-level motherboard repair",
      "تصليح المذربورد على مستوى المكونات"
    ]
  ],
  "inbound": [
    "/desktop-pc-repair-kuwait",
    "/gaming-pc-repair-kuwait",
    "/guides/gaming-pc-not-turning-on-kuwait",
    "/location/hawalli"
  ]
},
  "laptop-charger-replacement-kuwait": {
    "image": "/images/dell-65w-laptop-charger-adapter.webp",
    "caption": [
      "Dell 65W laptop power adapter for model and power-rating comparison",
      "شاحن Dell بقدرة 65 واط لمقارنة الموديل والطاقة"
    ],
    "heading": [
      "Match electrical requirements, not just plug shape",
      "نطابق المواصفات الكهربائية مو بس شكل المدخل"
    ],
    "lead": [
      "A plug that fits can still be incompatible. We check the laptop's exact power requirements and adapter recognition before quoting a replacement. Wattages below are examples, not universal compatibility ratings.",
      "الفيشة اللي تركب مو شرط تكون متوافقة. نفحص متطلبات الطاقة وتعريف الشاحن حسب الموديل قبل عرض البديل. الأرقام أمثلة مو ضمان توافق لكل جهاز."
    ],
    "rows": [
      [
        "DC barrel and proprietary connectors",
        "Dell/HP smart-pin, Lenovo Slim Tip and model-specific ASUS, Acer or MSI adapters: check exact voltage, polarity, dimensions, current capacity and adapter ID where applicable. Examples range from 45 W to 330 W.",
        "شاحن DC دائري أو خاص",
        "Dell وHP مع تعريف الشاحن وLenovo Slim Tip وشواحن ASUS وAcer وMSI حسب الموديل: نفحص الفولت والقطبية والمقاس والتيار والتعريف حسب الجهاز. أمثلة من 45 إلى 330 واط."
      ],
      [
        "USB-C Power Delivery (PD)",
        "Verify supported voltage/current profiles, laptop requirements and cable rating. Examples include 45/65/100 W and 140 W EPR where supported; above 3 A requires a suitable electronically marked cable and EPR requires an EPR-rated cable.",
        "شاحن USB-C Power Delivery",
        "نفحص بروفايلات الفولت والتيار ومتطلبات الجهاز والكيبل. أمثلة 45 و65 و100 و140 واط EPR حسب الدعم؛ فوق 3 أمبير يحتاج كيبل بتعريف إلكتروني مناسب وEPR يحتاج كيبل مصنف له."
      ],
      [
        "Apple MagSafe and USB-C",
        "Match MacBook model and generation, MagSafe 1 or 2, USB-C or USB-C to MagSafe 3, and required adapter wattage. Physical fit or LED behaviour alone does not establish compatibility.",
        "شواحن Apple MagSafe وUSB-C",
        "نطابق موديل الماك بوك وجيل MagSafe 1 أو 2 أو USB-C أو USB-C إلى MagSafe 3 والواط المطلوب. شكل المدخل أو اللمبة بروحها ما تثبت التوافق."
      ]
    ],
    "included": [
      "Free initial external adapter and cable safety assessment, power-path checks and compatible reference-adapter comparison where available; clear quote before paid work.",
      "فحص أولي مجاني لسلامة الشاحن والكيبل ومسار الطاقة وتجربة شاحن متوافق سليم إذا توفر، وعرض واضح قبل الشغل المدفوع."
    ],
    "separate": [
      "Replacement adapter or cable, port, battery and motherboard repairs require separate quotation. Laptop and MacBook service only, not general retail sales. We never open or splice sealed mains adapters or guarantee stock.",
      "الشاحن أو الكيبل البديل وتصليح المدخل والبطارية والمذربورد بعرض منفصل. الخدمة للابتوب والماك بوك مو بيع عام. ما نفتح ولا نوصل أسلاك الشواحن المغلقة ولا نضمن المخزون."
    ],
    "prepare": [
      "Send the laptop and existing charger with its mains lead if available. Share a photo of the OUTPUT rating and connector if safe, or the exact device model if the charger is missing. Do not reconnect damaged equipment.",
      "جهز اللابتوب والشاحن الموجود وكيبل الكهرباء إذا متوفر. أرسل صورة OUTPUT والمدخل إذا آمن، أو موديل الجهاز إذا الشاحن مفقود. لا ترجع توصل شاحن متضرر."
    ],
    "handover": [
      "Verify adapter recognition where supported, charging behaviour and connector condition under a suitable safe load. Explain the replacement specification and applicable warranty terms.",
      "نتأكد من تعرف الجهاز على الشاحن حسب الدعم وسلوك الشحن وحالة المدخل بحمل آمن مناسب، ونوضح مواصفات البديل وشروط الضمان."
    ],
    "links": [
      [
        "/laptop-charging-port-repair-kuwait",
        "Laptop charging-port diagnosis",
        "فحص وتصليح مدخل شحن اللابتوب"
      ],
      [
        "/macbook-charging-port-repair-kuwait",
        "MacBook charging-port diagnosis",
        "فحص مدخل شحن ماك بوك"
      ],
      [
        "/battery-replacement-kuwait",
        "Laptop battery diagnosis and replacement",
        "فحص وتبديل بطارية اللابتوب"
      ],
      [
        "/macbook-battery-replacement-kuwait",
        "MacBook battery diagnosis and replacement",
        "فحص وتبديل بطارية ماك بوك"
      ],
      [
        "/motherboard-repair-kuwait",
        "Motherboard charging circuit repair",
        "تصليح دائرة الشحن بالمذربورد"
      ]
    ],
    "inbound": [
      "/laptop-repair-kuwait",
      "/macbook-repair-kuwait",
      "/laptop-charging-port-repair-kuwait",
      "/macbook-charging-port-repair-kuwait",
      "/battery-replacement-kuwait",
      "/motherboard-repair-kuwait"
    ]
  },
  "windows-installation-kuwait": {
    "image": "/images/dell-laptop-windows-operating-system-installation.webp",
    "caption": [
      "Dell laptop during Windows operating-system installation",
      "لابتوب Dell أثناء تثبيت نظام ويندوز"
    ],
    "heading": [
      "Repair without wiping — or start clean",
      "إصلاح ويندوز بدون مسح أو تثبيت نظيف"
    ],
    "lead": [
      "A format is not the first answer. Our Hawalli lab checks the drive and boot path before recommending the right option. Standard OS labour is 10–15 KWD; typical timing is same day or within 24 hours, confirmed after diagnosis.",
      "الفورمات مو أول حل. نفحص التخزين والإقلاع بمختبر حولي قبل ما نحدد الحل المناسب. أجرة شغل ويندوز العادية 10–15 د.ك والمدة المعتادة نفس اليوم أو خلال 24 ساعة، ونأكدها عقب الفحص."
    ],
    "rows": [
      [
        "Non-destructive boot and OS repair · 10–15 KWD guide",
        "For automatic repair loops, failed updates or corrupted boot files on a healthy drive. Assess repair without wiping first.",
        "إصلاح الإقلاع والنظام بدون مسح · 10–15 د.ك إرشادي",
        "للإصلاح التلقائي المتكرر أو التحديث الفاشل أو تلف ملفات الإقلاع على تخزين سليم. نقيّم الإصلاح بدون مسح أول."
      ],
      [
        "Clean Windows 11 installation · 10–15 KWD guide",
        "Check compatibility, use official media and the correct licensed edition, install OEM drivers and verify activation.",
        "تثبيت ويندوز 11 نظيف · 10–15 د.ك إرشادي",
        "نتأكد من التوافق ونثبت النسخة المطابقة للترخيص من وسائط رسمية مع تعريفات الشركة ونفحص التفعيل."
      ],
      [
        "New SSD + Windows setup · separate quote",
        "If storage is failing or too slow, quote compatible hardware and OS labour together before approval.",
        "SSD جديد مع تنزيل ويندوز · عرض منفصل",
        "إذا التخزين خربان أو بطيء، نعطيك عرض للقطعة المتوافقة وأجرة الشغل قبل الموافقة."
      ]
    ],
    "included": [
      "Free initial boot and storage assessment, approved Windows setup, compatible OEM drivers and essential updates; startup, activation-status and supported function checks. Dell, HP, Lenovo, ASUS, Acer, MSI and standard Windows desktops.",
      "فحص أولي مجاني للإقلاع والتخزين، تثبيت ويندوز بموافقتك وتعريفات الشركة والتحديثات الأساسية، وفحص الإقلاع والتفعيل والوظائف المدعومة. لأجهزة Dell وHP وLenovo وASUS وAcer وMSI والبي سي المكتبي."
    ],
    "separate": [
      "We quote licence fees, replacement SSD or RAM and other hardware repairs separately. Windows setup requires a valid licence for the edition we install.",
      "نعطيك عرض منفصل للترخيص أو تبديل SSD أو RAM أو تصليحات الهاردوير الثانية. تثبيت ويندوز يحتاج ترخيص صالح للنسخة اللي نثبتها."
    ],
    "prepare": [
      "Back up accessible files yourself, locate your BitLocker recovery key if encryption is active, and share your model, edition and error screen. Do not send passwords or recovery keys over WhatsApp.",
      "احتفظ بنسخة من ملفاتك المتاحة وجهز مفتاح BitLocker إذا التشفير شغال. أرسل الموديل والنسخة وصورة الخطأ، ولا ترسل كلمات المرور أو مفاتيح الاستعادة على واتساب."
    ],
    "handover": [
      "Confirm startup, appropriate drivers, activation status and the agreed installation scope. We explain any remaining hardware or support limitations.",
      "نتأكد من الإقلاع والتعريفات وحالة التفعيل ونطاق التثبيت المتفق عليه. نوضح أي حدود متبقية بالتوافق أو الهاردوير."
    ],
    "links": [
      [
        "/windows-wont-boot-kuwait",
        "Windows won't boot diagnosis",
        "فحص ويندوز ما يقلع"
      ],
      [
        "/ssd-ram-upgrade-kuwait",
        "SSD and RAM upgrade",
        "ترقية SSD والرام"
      ],
      [
        "/desktop-pc-repair-kuwait",
        "Desktop PC hardware repair",
        "تصليح الكمبيوتر المكتبي"
      ],
      [
        "/bios-repair-kuwait",
        "BIOS and UEFI firmware repair",
        "تصليح BIOS وUEFI"
      ],
      [
        "/macbook-repair-kuwait",
        "MacBook repair",
        "تصليح ماك بوك"
      ]
    ],
    "inbound": [
      "/laptop-repair-kuwait",
      "/desktop-pc-repair-kuwait",
      "/windows-wont-boot-kuwait",
      "/ssd-ram-upgrade-kuwait"
    ]
  },
  "macbook-keyboard-trackpad-replacement-kuwait": {
    "image": "/images/gallery/macbook-pro-aluminium-unibody-arabic-keyboard-kuwait.webp",
    "caption": [
      "MacBook Pro aluminium unibody with Arabic keyboard layout",
      "ماك بوك Pro بهيكل ألمنيوم وكيبورد عربي"
    ],
    "heading": [
      "Targeted input repair or full assembly replacement?",
      "تصليح القطعة المتعطلة أو تبديل التجميعة كاملة؟"
    ],
    "lead": [
      "Our free initial diagnosis distinguishes a cable, connector or battery fault from a failed input module. Published keyboard installation labour is 10–20 KWD plus the matched part. Trackpad and complex top-case work require a model-specific quote.",
      "بالفحص الأولي المجاني نفرق بين عطل الفلاتة أو الموصل أو البطارية وعطل قطعة الإدخال. أجرة تركيب الكيبورد المنشورة 10–20 د.ك غير القطعة. التراك باد والتوب كيس المعقد له عرض حسب الموديل."
    ],
    "rows": [
      [
        "IPD flex cable or connector fault",
        "Check and isolate the input path; quote cable or connector work before replacing working assemblies.",
        "عطل فلاتة IPD أو الموصل",
        "نفحص مسار الإدخال ونعطيك عرض للفلاتة أو الموصل قبل تبديل قطع سليمة."
      ],
      [
        "Keyboard or trackpad module",
        "Match the A-number, layout and mechanism. Published keyboard labour 10–20 KWD plus part; trackpad work quoted separately. Standard keyboard fitting may take same day to 24 hours when the part is available.",
        "كيبورد أو تراك باد",
        "نطابق رقم A واللغة والنوع. أجرة تركيب الكيبورد 10–20 د.ك غير القطعة؛ التراك باد بعرض منفصل. تركيب الكيبورد العادي ممكن بنفس اليوم أو خلال 24 ساعة إذا القطعة متوفرة."
      ],
      [
        "Top case or underlying battery / motherboard fault",
        "Inspect chassis mounting, swelling and liquid exposure first; quote the suitable assembly or specialist repair after diagnosis.",
        "توب كيس أو عطل البطارية أو المذربورد",
        "نفحص تثبيت الهيكل والانتفاخ وآثار السوائل أول؛ نحدد التجميعة أو التصليح المناسب عقب الفحص."
      ]
    ],
    "included": [
      "Free initial diagnosis, model and layout matching, one installed quote and post-repair typing, lighting, clicking and gesture checks where supported.",
      "فحص أولي مجاني ومطابقة الموديل واللغة وعرض شامل واختبار الكتابة والإضاءة والضغط والحركات حسب دعم الجهاز."
    ],
    "separate": [
      "Parts, complex top-case installation, trackpad and flex work, battery, liquid damage and motherboard repair are quoted according to findings.",
      "القطع وتركيب التوب كيس المعقد والتراك باد والفلاتة والبطارية والسوائل وتصليح المذربورد لها عرض حسب نتيجة الفحص."
    ],
    "prepare": [
      "Back up accessible files. Find Model AXXXX on the underside and confirm year/chip in About This Mac when possible. Send symptoms, layout preference and any spill history; hide serial numbers and do not press a lifted trackpad.",
      "احتفظ بنسخة من ملفاتك المتاحة. شوف Model AXXXX تحت الجهاز وتأكد من السنة والمعالج من About This Mac إذا أمكن. أرسل الأعراض واللغة وإذا انكب سائل، واخفي الرقم التسلسلي ولا تضغط تراك باد مرتفع."
    ],
    "handover": [
      "Test repaired input functions and Touch ID where applicable, assess model-specific calibration needs and explain the installed part and covered warranty before return.",
      "نختبر وظائف الإدخال وTouch ID إذا ينطبق ونراجع المعايرة حسب الموديل ونوضح القطعة ونطاق الضمان قبل التسليم."
    ],
    "links": [
      [
        "/macbook-battery-replacement-kuwait",
        "MacBook battery and swelling diagnosis",
        "فحص وتبديل بطارية ماك بوك"
      ],
      [
        "/macbook-liquid-damage-repair-kuwait",
        "MacBook liquid damage inspection",
        "فحص أضرار السوائل للماك بوك"
      ],
      [
        "/macbook-repair-kuwait",
        "MacBook repair and motherboard diagnosis",
        "تصليح ماك بوك وفحص المذربورد"
      ],
      [
        "/laptop-keyboard-replacement-kuwait",
        "Windows laptop keyboard replacement",
        "تبديل كيبورد لابتوب ويندوز"
      ],
      [
        "/motherboard-repair-kuwait",
        "Motherboard repair",
        "تصليح المذربورد"
      ],
      [
        "/macbook-charging-port-repair-kuwait",
        "MacBook charging-port repair",
        "تصليح مدخل شحن ماك بوك"
      ]
    ],
    "inbound": [
      "/macbook-repair-kuwait",
      "/macbook-battery-replacement-kuwait",
      "/macbook-liquid-damage-repair-kuwait",
      "/laptop-keyboard-replacement-kuwait"
    ]
  },
  "gaming-pc-cleaning-kuwait": {
    "image": "/images/asus-rog-gaming-pc-fan-radiator-build.webp",
    "caption": [
      "ASUS ROG gaming desktop with fans and radiator visible",
      "بي سي قيمنق ASUS ROG مع المراوح والراديتر"
    ],
    "heading": [
      "Cooling service, cooler replacement or optional tuning?",
      "تنظيف وتبريد أو تبديل مبرد أو ضبط إضافي؟"
    ],
    "lead": [
      "We measure the tower under a suitable workload before quoting. The published 20–30 KWD thermal service is distinct from optional 20–40 KWD gaming PC tuning; neither includes replacement parts.",
      "نفحص الجهاز بحمل مناسب قبل السعر. خدمة التبريد المنشورة 20–30 د.ك غير خدمة ضبط القيمنق الاختيارية 20–40 د.ك؛ القطع بعرض منفصل."
    ],
    "rows": [
      [
        "Complete gaming PC thermal service · 20–30 KWD",
        "For dust, clogged filters and radiators, loud fans or rising CPU temperature. Accessible deep cleaning, airflow checks, condition-based CPU thermal service and comparable retest. Typically 24–48 hours, confirmed after inspection.",
        "تنظيف وتبريد البي سي الكامل · 20–30 د.ك",
        "للغبار وانسداد الفلاتر والراديتر والصوت والحرارة. تنظيف داخلي وفحص الهواء والمعجون حسب الحالة واختبار مشابه. عادة 24–48 ساعة عقب تأكيد الفحص."
      ],
      [
        "Sealed AIO or case fan replacement · separate quote",
        "For verified pump or fan faults. Check socket, mounting, radiator size (120/240/280/360 mm where compatible), clearance and connections. Part and installation quoted before work; timing subject to stock.",
        "تبديل AIO مغلق أو مروحة · عرض منفصل",
        "لخلل المضخة أو المروحة بعد التأكد. نفحص السوكت والتركيب وحجم الراديتر 120/240/280/360 مم حسب التوافق والمساحة والتوصيلات. السعر والمدة حسب القطعة."
      ],
      [
        "Optional gaming PC tuning · 20–40 KWD",
        "Separate service for otherwise stable hardware: fan curves, supported BIOS/XMP/EXPO configuration and stability verification. No guaranteed FPS gain; typically 24–48 hours after inspection.",
        "ضبط بي سي قيمنق اختياري · 20–40 د.ك",
        "خدمة منفصلة للهاردوير السليم: ضبط منحنى المراوح وإعدادات BIOS وXMP وEXPO المدعومة واختبار الثبات. ما نضمن زيادة فريمات؛ عادة 24–48 ساعة عقب الفحص."
      ]
    ],
    "included": [
      "Free initial cooling assessment, accessible dust removal, CPU cooler and airflow assessment, condition-based CPU thermal interface service and comparable safe post-service testing.",
      "فحص تبريد أولي مجاني وتنظيف الغبار المتاح وفحص مبرد المعالج والهواء والمعجون حسب الحالة واختبار آمن بحمل مشابه."
    ],
    "separate": [
      "This service covers complete gaming desktop towers. We quote replacement fans, sealed AIO units, power supplies, tuning and other motherboard or operating system work separately for your approval.",
      "هالخدمة للبي سي القيمنق المكتبي الكامل. نعطيك عرض منفصل لتبديل المراوح أو مبرد AIO أو الباور أو للضبط وأي شغل ثاني على المذربورد أو النظام، ونبدأ عقب موافقتك."
    ],
    "prepare": [
      "Shut down and disconnect peripherals. Tell us the CPU, cooler, case, peak temperatures or noise and collection area. Before pickup, disclose loose glass panels, oversized unsupported components or leaks so handling can be agreed. Do not power on a leaking or burning-smelling system.",
      "طف الجهاز وافصل الملحقات. أرسل المعالج والمبرد والكيس والحرارة أو الصوت والمنطقة. بلغنا قبل الاستلام إذا الزجاج مو ثابت أو فيه قطع كبيرة مو مدعومة أو تسريب عشان نتفق على النقل. لا تشغل الجهاز إذا فيه تسريب أو ريحة حرق."
    ],
    "handover": [
      "Compare temperatures, fan RPM and available pump telemetry under a comparable safe workload. Explain findings, limitations and the covered service warranty. No fixed temperature, noise or FPS improvement is promised.",
      "نقارن الحرارة وسرعة المراوح وقراءات المضخة المتاحة بحمل مشابه وآمن ونوضح النتيجة والقيود والضمان المشمول. ما نضمن فرق حرارة أو صوت أو فريمات محدد."
    ],
    "links": [
      [
        "/gaming-pc-repair-kuwait",
        "Complete gaming PC fault diagnosis",
        "فحص أعطال بي سي قيمنق"
      ],
      [
        "/pc-power-supply-replacement-kuwait",
        "Power supply replacement",
        "تبديل باور سبلاي الكمبيوتر"
      ],
      [
        "/gaming-laptop-cleaning-kuwait",
        "Gaming laptop thermal service",
        "تنظيف وتبريد لابتوب قيمنق"
      ],
      [
        "/desktop-pc-repair-kuwait",
        "Desktop hardware diagnosis",
        "فحص وتصليح البي سي المكتبي"
      ],
      [
        "/ssd-ram-upgrade-kuwait",
        "SSD and RAM upgrades",
        "ترقية SSD والرام"
      ],
      [
        "/laptop-cleaning-thermal-paste-kuwait",
        "Everyday laptop cooling service",
        "تنظيف وتبريد اللابتوب العادي"
      ]
    ],
    "inbound": [
      "/gaming-pc-repair-kuwait",
      "/desktop-pc-repair-kuwait",
      "/pc-power-supply-replacement-kuwait",
      "/gaming-laptop-cleaning-kuwait"
    ]
  }
};
export const isPremiumExpansion = (slug: string) => Object.prototype.hasOwnProperty.call(CONTENT, slug);
export function PremiumServiceDecision({ slug, ar }: { slug: string; ar: boolean }) {
  const spec = CONTENT[slug];
  if (!spec) return null;
  const t = (en: string, arabic: string) => ar ? arabic : en;
  const pick = (pair: Pair) => pair[ar ? 1 : 0];
  return <section className="kcroc-repair-premium" data-expansion-premium="decision" aria-labelledby="expansion-decision-title">
    <div className="kcroc-repair-container">
      <p className="kcroc-repair-eyebrow">{t('YOUR REPAIR OPTIONS','خيارات التصليح')}</p>
      <h2 id="expansion-decision-title">{pick(spec.heading)}</h2>
      <p className="kcroc-repair-premium-lead">{pick(spec.lead)}</p>
      <div className="kcroc-repair-premium-grid">
        <div className="kcroc-repair-decision-list">{spec.rows.map((row) => <article key={row[0]}><h3>{ar ? row[2] : row[0]}</h3><p>{ar ? row[3] : row[1]}</p></article>)}</div>
        <figure className="kcroc-repair-premium-figure"><img src={spec.image} alt={pick(spec.caption)} loading="lazy" decoding="async" data-kcroc-service-photo="decision" /><figcaption>{pick(spec.caption)}</figcaption></figure>
      </div>
    </div>
  </section>;
}
export function PremiumServiceHandover({ slug, ar }: { slug: string; ar: boolean }) {
  const spec = CONTENT[slug]; if (!spec) return null;
  const t = (en: string, arabic: string) => ar ? arabic : en;
  const pick = (pair: Pair) => pair[ar ? 1 : 0];
  return <section className="kcroc-repair-premium kcroc-repair-premium-handover" data-expansion-premium="handover" aria-labelledby="expansion-handover-title">
    <div className="kcroc-repair-container">
      <p className="kcroc-repair-eyebrow">{t('CLEAR SCOPE · NO SURPRISES','نطاق واضح · بدون مفاجآت')}</p>
      <h2 id="expansion-handover-title">{t('Before you approve the repair','قبل ما توافق على التصليح')}</h2>
      <div className="kcroc-repair-handover-grid">
        {[[t('Included in the agreed service','ضمن الخدمة المتفق عليها'),pick(spec.included)],[t('Separately quoted','بعرض سعر منفصل'),pick(spec.separate)],[t('Prepare for collection','جهز الجهاز للاستلام'),pick(spec.prepare)],[t('Checks before return','الاختبارات قبل التسليم'),pick(spec.handover)]].map(([title,copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}
      </div>
      {INTENT_COPY[slug] && <aside data-expansion-intent-boundary="true" className="kcroc-repair-scope"><div><h3>{pick(INTENT_COPY[slug].heading)}</h3><p>{pick(INTENT_COPY[slug].description)}</p></div></aside>}
      <nav className="kcroc-repair-context-links" aria-label={t('Related diagnostic options','خيارات الفحص المرتبطة')}>{spec.links.map(([href,en,arabic]) => <Link key={href} to={localizedSitePath(href, ar ? 'ar' : 'en')}>{t(en,arabic)}</Link>)}</nav>
    </div>
  </section>;
}
const INTENT_COPY: Record<string, {heading:Pair; description:Pair}> = {"laptop-charger-replacement-kuwait":{"heading":["External charger vs device charging fault","عطل الشاحن أو عطل الشحن داخل الجهاز"],"description":["This page is for external laptop and MacBook adapter testing and model-matched replacement. A loose charging port, failed battery or charging circuit has its own diagnosis. Replacement is quoted after compatibility and sourcing checks, not a general accessory sales offer.","هالصفحة لفحص شاحن اللابتوب وماك بوك الخارجي وتبديله ببديل متوافق. مدخل الشحن أو البطارية أو دائرة الشحن لها فحص منفصل. السعر بعد التأكد من التوافق والتوفر، مو بيع إكسسوارات عام."]},"windows-installation-kuwait":{"heading":["Choose the right Windows repair service","اختار خدمة ويندوز المناسبة"],"description":["This service is for Windows installation, formatting and operating-system repair. For a PC that cannot reach BIOS or has no power, start with hardware fault diagnosis. If you only need a faster or larger drive, use the SSD upgrade service.","هالخدمة لتنزيل ويندوز والفورمات وإصلاح النظام. إذا الجهاز ما يوصل للـBIOS أو ما فيه باور، ابدأ بفحص الهاردوير. وإذا تبي تخزين أسرع أو أكبر، شوف خدمة ترقية SSD."]},"macbook-keyboard-trackpad-replacement-kuwait":{"heading":["MacBook input repair, not general laptop keyboard replacement","تصليح إدخال ماك بوك مو تبديل كيبورد لابتوب عادي"],"description":["Choose this page for MacBook Air and Pro keyboard, trackpad, flex and top-case faults. Standard Windows laptop keyboards have their own replacement service; swollen MacBook batteries and liquid exposure require separate diagnosis.","هالصفحة لأعطال كيبورد وتراك باد وفلاتة وتوب كيس ماك بوك Air وPro. كيبورد لابتوبات ويندوز له خدمة منفصلة؛ انتفاخ بطارية الماك أو السوائل يحتاج فحص منفصل."]},"gaming-pc-cleaning-kuwait":{"heading":["Desktop gaming cooling, not laptop cleaning","تبريد بي سي مكتبي مو تنظيف لابتوب"],"description":["Choose this service for an existing complete desktop tower with restricted airflow, dust or CPU cooling concerns. Gaming laptops use a separate thermal service. No-power or display faults need full-system diagnosis, not a cleaning promise.","اختار هالخدمة للبي سي المكتبي الكامل إذا فيه غبار أو ضعف هواء أو مشكلة تبريد المعالج. لابتوب القيمنق له خدمة تبريد منفصلة. أعطال عدم التشغيل أو الصورة تحتاج فحص كامل مو وعد إن التنظيف يحلها."]}};
const LABELS: Record<string,Pair> = {
  ...Object.fromEntries(specialistRepairs.map(item => [item.slug, [item.title, item.arabicTitle]])),
  'valorant-tpm-secure-boot-fix-kuwait': ['VALORANT blocked on Windows 11? Check TPM and Secure Boot', 'فالورانت ما تفتح على ويندوز 11؟ افحص السكيور بوت ووحدة الحماية'],
  "pc-power-supply-replacement-kuwait": ["Desktop & gaming PC power supply testing and replacement","فحص وتبديل باور سبلاي الكمبيوتر المكتبي والبي سي قيمنق"],
  "laptop-charger-replacement-kuwait": ["Laptop & MacBook charger testing","فحص وتبديل شاحن لابتوب وماك بوك"],
  'windows-installation-kuwait':['Windows installation, formatting and OS repair','فورمات كمبيوتر وتنزيل ويندوز'],
  'macbook-keyboard-trackpad-replacement-kuwait':['MacBook keyboard and trackpad replacement','تبديل كيبورد وتراك باد ماك بوك'],
  'gaming-pc-cleaning-kuwait':['Gaming PC cleaning and thermal service','تنظيف وتبريد بي سي قيمنق'],
  'macbook-liquid-damage-repair-kuwait':['MacBook water and coffee spill repair','فحص وتصليح الماك بوك عقب انسكاب ماي أو قهوة']
};
export function ExpansionContextLinks({ pathname, ar }: { pathname: string; ar: boolean }) {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const clean = localizedSitePath(normalized, 'en');
  // The spill page renders its keyboard handoff with its other repair links.
  if (clean === '/macbook-liquid-damage-repair-kuwait') return null;
  const links = Object.entries(CONTENT)
    .filter(([, spec]) => spec.inbound.includes(clean) || clean === '/computer-repair-kuwait')
    .map(([slug]) => slug);
  if (['/', '/ar', '/computer-repair-kuwait', '/macbook-repair-kuwait', '/laptop-liquid-damage-repair-kuwait',
    '/motherboard-repair-kuwait', '/location/hawalli', '/location/salmiya', '/spilled-water-on-laptop'].includes(clean)) {
    links.unshift('macbook-liquid-damage-repair-kuwait');
  }
  // Surra also serves Jabriya. Its former standalone route is inactive.
  if (['/gaming-laptop-repair-kuwait', '/location/hawalli', '/location/salmiya',
    '/location/kuwait-city', '/location/surra', '/location/farwaniya', '/location/jahra',
    '/location/sabah-al-salem'].includes(clean)) {
    links.push('valorant-tpm-secure-boot-fix-kuwait');
  }
  for (const item of specialistRepairs) {
    const boardReferral = item.id === 'srv-macbook-motherboard' && [
      '/', '/ar', '/motherboard-repair-kuwait', '/location/hawalli', '/laptop-wont-turn-on',
      '/laptop-plugged-in-not-charging', '/macbook-charging-port-repair-kuwait', '/spilled-water-on-laptop',
    ].includes(clean);
    const upgradeReferral = item.id === 'srv-gaming-upgrade' && [
      '/ssd-ram-upgrade-kuwait', '/pc-power-supply-replacement-kuwait', '/location/hawalli',
      '/valorant-tpm-secure-boot-fix-kuwait', '/gaming-pc-cleaning-kuwait', '/pricing',
      '/guides/windows-gaming-performance-stutter-fix', '/guides/windows-gaming-frame-time-stutter',
      '/guides/gaming-pc-optimization-2026', '/blog/gaming-pc-cooling'
    ].includes(clean);
    const touchpadReferral = item.id === 'srv-touchpad' && [
      '/laptop-keyboard-replacement-kuwait', '/battery-replacement-kuwait', '/windows-installation-kuwait',
      '/spilled-water-on-laptop', '/location/hawalli'
    ].includes(clean);
    if (touchpadReferral || upgradeReferral || boardReferral || item.parent === clean || (clean === '/motherboard-repair-kuwait' && item.related.includes('srv-motherboard'))) {
      links.push(item.slug);
    }
  }
  if (!links.length) return null;
  return <section className="kcroc-expansion-inbound" data-expansion-inbound="true" aria-labelledby="expansion-inbound-title" dir={ar ? 'rtl' : 'ltr'}>
    <h2 id="expansion-inbound-title">{ar ? 'خدمات متخصصة مرتبطة بجهازك' : 'Related specialist repair services'}</h2>
    <div>{links.map((slug) => <Link key={slug} to={localizedSitePath('/'+slug, ar ? 'ar' : 'en')}>{slug === 'laptop-touchpad-replacement-kuwait' ? (ar ? 'التاتش باد مرتفع أو ما يستجيب؟ فحص وتصليح لوحة لمس لابتوب ويندوز' : 'Raised or unresponsive touchpad? Windows laptop touchpad repair') : slug === 'gaming-pc-upgrade-kuwait' ? (ar ? 'جهازك شغّال؟ تأكد من توافق القطع وطوّر أداء بي سي القيمنق' : 'PC working? Check gaming desktop upgrades, cooling and tuning') : LABELS[slug][ar ? 1 : 0]}</Link>)}</div>
  </section>;
}

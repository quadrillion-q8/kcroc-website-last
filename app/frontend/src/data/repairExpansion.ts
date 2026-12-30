import { imageDimensions } from '../utils/imageDimensions';
// First-wave bilingual repair offerings. Publish only after a capability/parts review.
// Each page owns a distinct repair procedure; do not add excluded services here.
import type { ServiceEntity, WebPageEntity } from '../types/knowledgeGraph';

import { specialistRepairs } from './specialistRepairs';

export const REPAIR_EXPANSION = [
  ...specialistRepairs,
  {
    "slug": "laptop-cleaning-thermal-paste-kuwait",
    "id": "srv-laptop-thermal-service",
    "title": "Laptop Cleaning & Thermal Paste Service Kuwait",
    "arabicTitle": "تنظيف اللابتوب وتبديل المعجون الحراري بالكويت",
    "primary": "laptop cleaning thermal paste Kuwait",
    "photo": "/images/gallery/laptop-fan-and-heatsink-deep-cleaning-kuwait.webp",
    "pricingPhoto": "/images/gallery/laptop-cpu-thermal-paste-reapplication-intel-core.webp",
    "parent": "/laptop-repair-kuwait",
    "related": [
      "srv-laptop",
      "srv-gaming-laptop-cleaning"
    ],
    "symptoms": [
      "Fan runs loudly during light work",
      "Airflow is weak or dust is visible in the vents",
      "Temperature rises faster than it used to",
      "Performance drops under sustained workload"
    ],
    "checks": [
      "Inspect intake, exhaust and heatsink fins for obstructed airflow",
      "Check fan behaviour and measure temperatures with a repeatable workload",
      "Clean accessible internal components safely and assess thermal-interface condition",
      "Replace thermal material only where the model and observed condition justify it; retest"
    ],
    "faqs": [
      [
            "How much does laptop cleaning and thermal paste service cost in Kuwait?",
            "Our published guide range for standard laptop thermal service is 15–20 KWD, with free initial diagnosis. Exact work and the total are quoted for your model before paid service; fan replacement or other repairs are priced separately."
      ],
      [
            "How often should I clean my laptop in Kuwait?",
            "For regularly used laptops, a cooling-system inspection roughly every 12–18 months can be useful in dusty environments, or sooner if vents become blocked or fans grow louder. Thermal paste is replaced based on condition, not a fixed calendar."
      ],
      [
            "Does every laptop need new thermal paste every year?",
            "No. Clearing dust does not automatically justify removing a heatsink. We leave a healthy factory thermal interface undisturbed unless testing or disassembly warrants replacement."
      ],
      [
            "Will cleaning and repasting fix every overheating problem?",
            "No. A failing fan, damaged heat pipe, high background load, battery issue or motherboard fault can create similar symptoms. We diagnose before recommending a repair."
      ],
      [
            "How long does the laptop thermal service take?",
            "The published typical turnaround for a straightforward thermal service is same day or within 24 hours, subject to the lab queue, model and parts availability. Timing is confirmed after inspection."
      ],
      [
            "Are my files affected during laptop cleaning?",
            "Cooling maintenance normally does not erase files, but no hardware service can guarantee data integrity. Back up accessible files before service."
      ],
      [
            "Do you clean gaming laptops and MacBooks too?",
            "Gaming-laptop cleaning has a dedicated specialist service page, and MacBook Air/Pro requests are handled through our separate MacBook repair service after model verification."
      ],
      [
            "Is pickup and delivery free throughout Kuwait?",
            "Yes. Free pickup and return are offered across Kuwait for eligible repair bookings; cleaning and testing take place at the Hawalli lab, not at customers' homes."
      ],
      [
            "Can I just spray compressed air into my laptop vents instead of booking internal cleaning?",
            "External compressed air can move lint deeper into narrow heatsink fins and, if a fan spins freely at excessive speed, stress its bearings or electronics. Safe internal cleaning uses a model-appropriate opening and clears the blocked fin stack directly after isolating power."
      ],
      [
            "Why does my office or study laptop get hot during Zoom calls, browser tabs, or charging?",
            "Video calls, background updates, browser hardware acceleration and charging power profiles can raise processor load and fan speed. Restricted airflow or degraded thermal contact may add to the heat, so we inspect workload, fan behaviour and the cooling path before recommending work."
      ],
      [
            "Do I need to share my Windows login password for laptop cleaning and thermal paste service?",
            "A Windows password is not needed for physical opening, dust removal, fan inspection or condition-based thermal material service. If a Windows-level thermal check would help, we discuss a privacy-respecting test arrangement with you first, without requesting access to personal files."
      ],
      [
            "What if inspection shows a failed fan or motherboard fault instead of a dust issue?",
            "Our Hawalli repair lab can diagnose a faulty fan, temperature-control circuit, charging or motherboard power fault. We explain the finding and provide a separate quote before any additional paid repair. For broader faults, see our laptop repair service."
      ]
],
    "scope": "Standard Windows laptop dust cleaning, airflow checks and condition-based thermal maintenance; gaming laptops and MacBooks have separate service paths.",
    "ar": {
      "intro": "صوت مروحة اللابتوب عالي أو الجهاز يسخن مع الشغل العادي؟ نفحص الحرارة والهواء أول، وننظف الغبار ونبدّل المعجون إذا احتاج فعلاً.",
      "symptoms": [
        "صوت المروحة عالي حتى مع الاستخدام الخفيف",
        "فتحات التهوية مسدودة أو دفع الهواء ضعيف",
        "الجهاز يسخن أسرع من قبل",
        "الأداء يهبط بعد فترة من الشغل"
      ],
      "checks": [
        "نفحص فتحات التهوية والمشتت وتراكم الغبار",
        "نقيس الحرارة وسلوك المروحة تحت حمل مناسب",
        "ننظف الأجزاء الداخلية الممكن الوصول لها بأمان",
        "نقيّم المعجون الحراري حسب الموديل ونعيد الاختبار بعد الخدمة"
      ],
      "faqs": [
      [
            "بكم تنظيف اللابتوب وتبديل المعجون بالكويت؟",
            "السعر الإرشادي لخدمة تبريد اللابتوب العادي 15–20 د.ك، والفحص الأولي مجاني. نحدد السعر النهائي بعد فحص الموديل وقبل الشغل، وأي مروحة أو قطعة إضافية لها عرض سعر مستقل."
      ],
      [
            "كل جم لازم أنظف اللابتوب بالكويت؟",
            "إذا الجهاز يُستخدم يومياً وفيه غبار، ممكن يفيد فحص التبريد تقريباً كل 12–18 شهر، أو قبل إذا ضعف الهواء أو ارتفع صوت المروحة. المعجون ما له جدول ثابت."
      ],
      [
            "لازم أبدّل المعجون كل سنة؟",
            "لا. إذا الحرارة طبيعية والمعجون الأصلي مناسب والمشتت ما يحتاج ينفك، ما نغيّره لمجرد مرور سنة."
      ],
      [
            "التنظيف يحل كل مشاكل الحرارة؟",
            "مو بالضرورة. ممكن العطل من المروحة أو المشتت أو برامج تستهلك المعالج أو البطارية أو دائرة الطاقة. نفحص السبب أول."
      ],
      [
            "جم تاخذ خدمة التنظيف والتبريد؟",
            "المدة المعتادة حسب قائمة الأسعار نفس اليوم أو خلال 24 ساعة للشغل البسيط، حسب زحمة المختبر والموديل وتوفر القطع. نأكدها عقب الفحص."
      ],
      [
            "ملفاتي تتأثر من التنظيف؟",
            "الخدمة المعتادة ما تمسح الملفات، لكن أي صيانة هاردوير لها مخاطر على البيانات. خذ نسخة احتياطية من الملفات اللي تقدر تفتحها قبل الصيانة."
      ],
      [
            "تنظفون لابتوبات القيمنق والماك بوك؟",
            "القيمنق له صفحة تبريد متخصصة، والماك بوك له مسار تصليح منفصل حسب الموديل وطريقة الفك."
      ],
      [
            "التوصيل والاستلام مجاني بكل الكويت؟",
            "نعم، نوفر استلام وتوصيل مجاني للحجوزات المؤهلة بجميع مناطق الكويت. الفحص والشغل في مختبر حولي، مو داخل بيت العميل."
      ],
      [
            "أقدر أنفخ هواء مضغوط من فتحات اللابتوب بدل التنظيف الداخلي؟",
            "الهواء المضغوط إذا انستخدم بطريقة غلط ممكن يدفع الوبر لداخل زعانف المشتت، أو يخلي المروحة تدور بسرعة تضرها. التنظيف الداخلي الآمن يعتمد على طريقة فتح مناسبة للموديل وعزل الطاقة وتنظيف مكان الانسداد نفسه."
      ],
      [
            "ليش لابتوب الدوام أو الدراسة يسخن وقت Zoom أو التصفح أو مع الشاحن؟",
            "مكالمات الفيديو وتحديثات Windows والخدمات اللي تشتغل بالخلفية ووضع الشحن ممكن تزيد حمل المعالج وصوت المروحة. إذا الغبار مسكر مجرى الهواء أو التلامس الحراري ضعيف، تزيد الأعراض. نفحص الحمل والمروحة والتبريد قبل ما نقترح شغل."
      ],
      [
            "لازم أعطيكم كلمة مرور Windows عشان تنظفون اللابتوب أو تبدلون المعجون؟",
            "ما نحتاج كلمة مرور Windows لفك الجهاز وتنظيف الغبار وفحص المروحة وخدمة المعجون حسب الحالة. إذا احتجنا اختبار حرارة داخل النظام، نتفق معاك أول على طريقة تحافظ على الخصوصية من غير طلب الوصول لملفاتك الشخصية."
      ],
      [
            "إذا طلع العطل من المروحة أو المذربورد مو من الغبار، شنو يصير؟",
            "مختبرنا بحولي يقدر يفحص المروحة ودوائر التحكم والشحن والطاقة بالمذربورد. نشرح لك العطل ونعطيك عرض سعر منفصل قبل أي تصليح إضافي مدفوع. للأعطال الأوسع شوف خدمة تصليح اللابتوب."
      ]
],
      "scope": "تنظيف وفحص تبريد لابتوبات Windows العادية، والمعجون حسب الفحص. القيمنق والماك بوك لهم خدمات منفصلة."
    }
  },
  {
    "slug": "laptop-fan-replacement-kuwait",
    "id": "srv-laptop-fan",
    "title": "Laptop Cooling Fan Replacement Kuwait",
    "arabicTitle": "تبديل مروحة اللابتوب بالكويت",
    "primary": "laptop fan replacement Kuwait",
    "photo": "/images/gallery/lenovo-laptop-replacement-cooling-fan-part-number-label-kuwait.webp",
    "pricingPhoto": "/images/gallery/lenovo-laptop-old-cooling-fan-removed-next-to-new-fan-installation-kuwait.webp",
    "parent": "/laptop-overheating-kuwait",
    "related": [
      "srv-laptop",
      "srv-gaming-laptop-cleaning"
    ],
    "symptoms": [
      "Fan rattles, grinds or clicks",
      "Fan remains stationary when it should run",
      "Cooling is intermittent or BIOS reports a fan error",
      "System shuts down as temperature rises"
    ],
    "checks": [
      "Verify airflow, fan speed signals and model-specific fan operation",
      "Separate dust obstruction from a failed bearing, cable or fan motor",
      "Match the fan assembly and connector to the exact model and revision",
      "Install compatible parts when available; verify fan control and operating temperature"
    ],
    "faqs": [
      [
        "Can a noisy fan be cleaned instead of replaced?",
        "Sometimes. Noise caused by debris may improve after inspection and cleaning; a worn bearing usually requires a correctly matched fan."
      ],
      [
        "Do you stock every laptop fan?",
        "No stock claim is made for every model. The model number and fan part number are checked before a replacement is ordered."
      ],
      [
        "Can a fan error be caused by the motherboard?",
        "Yes. The fan connector, control or power stage can also fail, which is why the diagnosis comes before replacement."
      ]
    ],
    "scope": "Fan replacement for compatible laptops after confirming the failed component and part availability.",
    "ar": {
      "intro": "مروحة اللابتوب تطق أو تحك أو ما تدور؟ نفحص المروحة وتوصيلاتها قبل ما نطلب قطعة بديلة.",
      "symptoms": [
        "المروحة تطق أو تطلع صوت احتكاك",
        "المروحة ما تدور وقت الحاجة",
        "تطلع رسالة Fan Error عند التشغيل",
        "الجهاز يسخن أو يطفي مع الحمل"
      ],
      "checks": [
        "نفحص دوران المروحة والتحكم فيها",
        "نفرق بين انسداد الغبار وعطل الموتور أو التوصيلة",
        "نطابق رقم المروحة مع موديل الجهاز",
        "نركّب القطعة المتوافقة بعد توفرها ونعيد اختبار الحرارة"
      ],
      "faqs": [
        [
          "إذا المروحة صوتها عالي لازم تتبدل؟",
          "مو دائمًا، مرات السبب غبار أو احتكاك. نفحصها أول، وإذا البيرنق تالف نحتاج بديل مناسب."
        ],
        [
          "عندكم مروحة لكل موديل؟",
          "ما نضمن توفر كل قطعة. نتأكد من موديل الجهاز ورقم القطعة قبل الطلب."
        ],
        [
          "ممكن تكون المشكلة من المذربورد؟",
          "نعم، خلل توصيل أو تحكم المروحة ممكن يعطي نفس الأعراض، والفحص يحدد السبب."
        ]
      ],
      "scope": "تبديل مروحة متوافقة بعد التأكد من العطل وتوفر القطعة."
    }
  },
  {
    "slug": "macbook-charging-port-repair-kuwait",
    "id": "srv-macbook-charging-port",
    "title": "MacBook USB-C Charging Port Repair Kuwait",
    "arabicTitle": "تصليح مدخل شحن ماك بوك USB-C بالكويت",
    "primary": "MacBook charging port repair Kuwait",
    "photo": "/images/gallery/macbook-pro-thunderbolt-usb-c-port-replacement-board-repair.webp",
    "pricingPhoto": "/images/gallery/macbook-pro-logic-board-power-section-usb-c-controller-chips.webp",
    "parent": "/macbook-repair-kuwait",
    "related": [
      "srv-macbook",
      "srv-charging-port",
      "srv-motherboard"
    ],
    "symptoms": [
      "MacBook charges only when a USB-C plug is held at an angle",
      "A charging port is loose, bent or visibly damaged",
      "The charger works with another device but the MacBook does not respond",
      "One port works for data but charging fails or disconnects"
    ],
    "checks": [
      "Identify the MacBook A-number, generation and supported input connectors",
      "Test a known-good compatible adapter and USB-C power-delivery negotiation",
      "Inspect port contacts and board-side charging components without forcing the connector",
      "Quote connector, daughterboard or motherboard work only after the faulty stage is established"
    ],
    "faqs": [
      [
        "Is every USB-C charging failure a broken port?",
        "No. The adapter, cable, controller and motherboard power rails can produce similar symptoms."
      ],
      [
        "Can you repair a MacBook USB-C port without replacing the whole board?",
        "Some models have a replaceable port board; others require board-level work. Feasibility depends on the exact model and damage."
      ],
      [
        "What if the port is hot or sparking?",
        "Disconnect power if safe and stop testing it. Arrange a diagnosis rather than continuing to plug and unplug the charger."
      ]
    ],
    "scope": "MacBook Air and Pro USB-C charging input diagnosis and model-dependent connector or power-path repair.",
    "ar": {
      "intro": "ماك بوك ما يشحن من USB-C أو الشحن يفصل؟ نفحص المدخل والشاحن ودائرة الطاقة ونحدد الحل حسب رقم الموديل.",
      "symptoms": [
        "الشحن يشتغل بس إذا حركت رأس USB-C",
        "مدخل الشحن مرتخٍ أو سنونه متضررة",
        "الشاحن سليم لكن الماك ما يستجيب",
        "منفذ يشتغل للداتا لكن الشحن يفصل"
      ],
      "checks": [
        "نحدد رقم موديل MacBook والجيل",
        "نختبر شاحن وكابل متوافقين وتفاوض USB-C PD",
        "نفحص سنون المنفذ ودائرة الشحن من غير ضغط على المدخل",
        "نوضح إذا الإصلاح يحتاج منفذ أو لوحة صغيرة أو عمل على اللمذربورد"
      ],
      "faqs": [
        [
          "كل عطل شحن يعني المدخل خربان؟",
          "لا. ممكن يكون من الشاحن أو الكابل أو متحكم USB-C أو دائرة الطاقة."
        ],
        [
          "ينصلح المدخل بدون تغيير المذربورد؟",
          "بعض موديلات ماك فيها لوحة منافذ منفصلة، والبعض يحتاج فحص وإصلاح على مستوى المكونات."
        ],
        [
          "المدخل يسخن أو يشرر، شسوي؟",
          "افصل الكهرباء إذا تقدر بأمان ووقف التجربة. خلّ الفني يفحصه قبل أي شحن جديد."
        ]
      ],
      "scope": "فحص منافذ USB-C للماك بوك Air وPro، والإصلاح حسب الموديل وحالة البورد."
    }
  },
  {
    "slug": "bios-repair-kuwait",
    "id": "srv-bios-repair",
    "title": "BIOS & UEFI Firmware Repair Kuwait",
    "arabicTitle": "تصليح BIOS وUEFI للابتوب والكمبيوتر بالكويت",
    "primary": "BIOS repair Kuwait",
    "photo": "/images/gallery/asus-prime-z590-p-bios-ez-mode-core-i7-10700k.webp",
    "pricingPhoto": "/images/gallery/motherboard-repair-tools-bga-stencil-holder-tweezers-kuwait.webp",
    "parent": "/motherboard-repair-kuwait",
    "related": [
      "srv-motherboard",
      "srv-laptop",
      "srv-desktop-pc"
    ],
    "symptoms": [
      "Computer no longer reaches POST after a firmware update",
      "Black display appears with repeated recovery attempts",
      "BIOS settings cannot be retained after basic checks",
      "Model-specific firmware corruption or verification errors appear"
    ],
    "checks": [
      "Confirm power, RAM and display paths before blaming firmware",
      "Identify the exact board revision and OEM-approved recovery method",
      "Assess firmware integrity and whether supported SPI programming is appropriate",
      "Explain TPM, Secure Boot and BitLocker recovery-key risks before firmware changes"
    ],
    "faqs": [
      [
        "Does a black screen always require BIOS programming?",
        "No. RAM, power delivery, display, CPU and motherboard faults can all cause no-POST symptoms."
      ],
      [
        "What should I prepare if my device uses BitLocker?",
        "Keep and verify your own BitLocker recovery key before approving firmware work."
      ],
      [
        "Do you update every BIOS chip?",
        "No. Programming depends on model support, board condition and having a verified compatible firmware image."
      ]
    ],
    "scope": "Firmware diagnosis and supported motherboard-level firmware repair.",
    "ar": {
      "intro": "الجهاز وقف بعد تحديث BIOS أو ما يوصل لشاشة الإقلاع؟ نفحص أول إذا المشكلة من الفيرموير فعلًا أو من مكوّن ثاني.",
      "symptoms": [
        "الجهاز ما يكمل POST عقب تحديث BIOS",
        "شاشة سودا ومحاولات استعادة متكررة",
        "إعدادات BIOS ما تنحفظ بعد الفحص الأساسي",
        "رسائل خطأ فيرموير متكررة حسب الموديل"
      ],
      "checks": [
        "نفحص الطاقة والرام والشاشة قبل تشخيص الفيرموير",
        "نحدد موديل اللوحة وطريقة الاستعادة الرسمية",
        "نقيّم إمكانية برمجة شريحة SPI على الأجهزة المدعومة",
        "نوضح مخاطر TPM وSecure Boot ومفتاح BitLocker قبل أي تغيير"
      ],
      "faqs": [
        [
          "أي شاشة سودا معناها BIOS خربان؟",
          "لا. ممكن السبب الرام أو الطاقة أو الشاشة أو المذربورد، لذلك الفحص أول."
        ],
        [
          "شنو أجهز إذا جهازي يستخدم BitLocker؟",
          "احتفظ بمفتاح استعادة BitLocker وتأكد إنه صحيح قبل لا توافق على شغل الفيرموير."
        ],
        [
          "تبرمجون كل شرائح BIOS؟",
          "مو كل الموديلات مدعومة. لازم نتأكد من صورة الفيرموير الصحيحة وحالة اللوحة."
        ]
      ],
      "scope": "نفحص الفيرموير ونصلحه على مستوى المذربورد إذا كان الجهاز يدعم هالإصلاح."
    }
  },
  {
    "slug": "pc-power-supply-replacement-kuwait",
    "id": "srv-desktop-psu",
    "title": "Desktop & Gaming PC Power Supply (PSU) Replacement in Kuwait",
    "arabicTitle": "فحص وتبديل باور سبلاي الكمبيوتر المكتبي والبي سي قيمنق بالكويت",
    "primary": "PC power supply replacement Kuwait",
    "photo": "/images/gallery/hp-desktop-pc-opened-motherboard-psu-ssd-and-hard-drive-kuwait.webp",
    "pricingPhoto": "/images/gallery/dell-small-form-factor-desktop-interior-seagate-hdd-psu-kuwait.webp",
    "parent": "/desktop-pc-repair-kuwait",
    "related": [
      "srv-desktop-pc",
      "srv-gaming",
      "srv-motherboard"
    ],
    "symptoms": [
      "Tower does not power on despite a working outlet",
      "PC shuts off instantly under load",
      "Power supply emits unusual electrical noise or smell",
      "Fans briefly start and stop with no successful boot"
    ],
    "checks": [
      "Inspect external AC power, front-panel switch and board power path",
      "Test using appropriate controlled diagnostic equipment and a known-good PSU",
      "Confirm required wattage, connector compatibility, form factor and system limits",
      "Replace the sealed PSU with a compatible unit when the fault is established; verify the correct cable set and test the complete PC under appropriate load"
    ],
    "faqs": [
      [
        "Do you repair a power supply internally?",
        "No. Desktop PSU assemblies contain hazardous stored energy. KCROC diagnoses the fault and replaces the sealed unit when appropriate; we do not advertise PSU circuit repair."
      ],
      [
        "Will a larger wattage always fix shutdowns?",
        "No. Instability can come from the motherboard, cables, cooling or other components. Testing comes first."
      ],
      [
        "Can I bring a custom gaming PC?",
        "Yes. Bring the complete desktop tower so we can test the system and confirm which power supply fits."
      ],
      ["How much does PC power supply replacement cost in Kuwait?","Initial diagnosis is free. The total quote includes the compatible sealed PSU and installation work, with pricing confirmed before paid work. No Fix, No Fee applies under our repair policy; covered completed repairs have a 30-day warranty."],
      ["Can you replace a PSU in Dell OptiPlex, HP or Lenovo office desktops?","We assess complete desktops and verify the exact model, proprietary power connectors, dimensions and electrical requirements before quoting a compatible unit. Availability is confirmed after sourcing."],
      ["What if the PSU is fine and the motherboard is faulty?","We explain the diagnosis and can quote component-level motherboard repair at our Hawalli lab rather than replacing a working power supply."],
      ["Can I reuse old modular PSU cables?","Do not assume modular cables are interchangeable. PSU-side pinouts may differ between brands and series. We verify compatibility and use the cable set specified for the replacement unit."],
      ["Do I need to carry my desktop tower to Hawalli?","Free pickup and delivery are available across Kuwait. Tell us about the tower's weight, glass panels or loose parts before collection. Repairs take place at Al Mullah Complex, basement shop 19, Ibn Khaldoun Street, Hawalli."]
    ],
    "scope": "Full desktop and gaming PC PSU diagnosis and compatible sealed-unit replacement, not internal PSU repair.",
    "ar": {
      "intro": "الكمبيوتر المكتبي أو بي سي القيمنق ما يشتغل أو يطفي وقت اللعب؟ بمختبر حولي نفحص الباور سبلاي ونفرّق بين عطله وعطل المذربورد أو التبريد. الفحص الأولي مجاني، ونبدّل الوحدة المغلقة المتوافقة عقب موافقتك على السعر ونختبر الجهاز كامل. الاستلام والتوصيل مجاني بكل الكويت.",
      "symptoms": [
        "الكمبيوتر ما يستجيب رغم سلامة الكهرباء",
        "يطفي فجأة وقت الضغط أو اللعب",
        "صوت كهربائي غريب أو ريحة من الباور",
        "المراوح تشتغل لحظة ثم توقف"
      ],
      "checks": [
        "نفحص الكهرباء الخارجية وزر التشغيل ومسار طاقة اللوحة",
        "نجرب فحص آمن باستخدام باور معروف سلامته",
        "نطابق الواط والتوصيلات وحجم PSU مع الجهاز",
        "نبدّل الوحدة المغلقة المتوافقة عند ثبوت العطل ونتأكد من طقم الكيابل ونختبر الجهاز كامل تحت ضغط مناسب"
      ],
      "faqs": [
        [
          "تصلحون الباور سبلاي من داخله؟",
          "لا، وحدة PSU فيها مكثفات خطرة. نفحص ونستبدل الوحدة كاملة عند الحاجة، وما نقدم إصلاح دوائرها الداخلية."
        ],
        [
          "باور أقوى يحل انطفاء الجهاز؟",
          "مو دائمًا. ممكن العطل من التبريد أو المذربورد أو التوصيلات، ولازم نشخّص أول."
        ],
        [
          "تقبلون كمبيوتر قيمنق كامل؟",
          "إي، عطنا الجهاز كامل عشان نفحصه ونتأكد من الباور سبلاي المتوافق."
        ],
        ["بكم تبديل باور سبلاي الكمبيوتر بالكويت؟","الفحص الأولي مجاني. نعطيك عرض سعر شامل الباور المتوافق وشغل التركيب قبل أي عمل مدفوع. إذا ما صلحنا ما تدفع حسب سياسة التصليح، وضمان 30 يوم على الإصلاحات المكتملة المشمولة."],
        ["تبدلون باور سبلاي لأجهزة Dell OptiPlex وHP وLenovo المكتبية؟","إي نفحص الجهاز كامل ونتأكد من الموديل والتوصيلات الخاصة والمقاسات والمواصفات الكهربائية قبل عرض بديل متوافق. نأكد التوفر عقب البحث عن القطعة."],
        ["إذا الباور سليم والعطل من المذربورد شتسوون؟","نوضح لك نتيجة الفحص ونقدر نعطيك عرض لتصليح المذربورد على مستوى المكونات بمختبر حولي بدل تبديل باور سليم."],
        ["أقدر أستخدم كيابل الباور المودولار القديم؟","لا تفترض إن الكيابل تتوافق مع كل باور. ترتيب أطراف التوصيل من جهة الباور ممكن يختلف بين الشركات والسلاسل. نتأكد من التوافق ونستخدم طقم الكيابل المحدد للوحدة البديلة."],
        ["لازم أشيل كيس الكمبيوتر وأوديه حولي؟","الاستلام والتوصيل مجاني بكل الكويت. بلغنا عن وزن الكيس والزجاج وأي قطع مو ثابتة قبل الاستلام. التصليح بمختبرنا في مجمع الملا، السرداب محل 19، شارع ابن خلدون، حولي."]
      ],
      "scope": "فحص وتبديل وحدة PSU مغلقة للكمبيوتر المكتبي والقيمنق، بدون إصلاح داخلي لها."
    }
  },
  {
    "slug": "macbook-liquid-damage-repair-kuwait",
    "id": "srv-macbook-liquid",
    "title": "MacBook Liquid Damage Repair Kuwait",
    "arabicTitle": "انكب ماي أو قهوة على الماك بوك؟ تصليح أضرار السوائل بالكويت",
    "primary": "MacBook liquid damage repair Kuwait",
    "photo": "/images/gallery/macbook-pro-16-m1-logic-board-motherboard-repair.webp",
    "pricingPhoto": "/images/gallery/macbook-pro-retina-13-inch-a1502-inside-battery-removed.webp",
    "parent": "/macbook-repair-kuwait",
    "related": [
      "srv-macbook",
      "srv-liquid-damage",
      "srv-macbook-motherboard"
    ],
    "symptoms": [
      "Plain water: moisture can reach internal connectors or the board even when the case looks dry.",
      "Coffee, tea, karak or juice: sticky residue can remain under keys and around connectors after the liquid dries.",
      "Worked after the spill, then shut down: remaining contamination or corrosion can show up later as an intermittent fault.",
      "Power or charging still works but keys, trackpad or display fail: the affected assemblies and motherboard need separate checks."
    ],
    "checks": [
      "Confirm the exact Air or Pro model and the spill location, then isolate the battery at an ESD-safe bench before applying power.",
      "Inspect the motherboard, display and input connectors, and USB-C or MagSafe area for residue and corrosion.",
      "Assess cleaning and component-level repair on the original board where feasible. Check the keyboard, trackpad, battery and display where affected.",
      "Explain the findings and quote the work and any parts before proceeding.",
      "After an approved repair, test the affected functions and confirm the covered warranty before free return."
    ],
    "faqs": [
      [
        "Can I turn it on to see if it still works?",
        "Keep it off and disconnect the charger if safe. Arrange inspection before testing or reconnecting power after a spill."
      ],
      [
        "Can rice, a hairdryer or compressed air help?",
        "Avoid all three. They do not remove contamination inside the device, and heat or forced air can make handling the spill harder."
      ],
      [
        "My MacBook Air still works after a spill. Does it need cleaning?",
        "Have it inspected first. Residue under chips or around the battery connector can cause delayed corrosion even on a working M1, M2, M3, M4 or M5 Air. We check where the liquid reached before recommending cleaning."
      ],
      [
        "How much does spill repair cost?",
        "Initial inspection is free. Published guides are 35–90+ KWD for liquid-damage work and 45–100+ KWD for MacBook board-level repairs. We quote the work and any parts after inspection."
      ],
      [
        "Which MacBook models do you check?",
        "We assess MacBook Air and MacBook Pro, including Intel and Apple silicon models, by exact model and generation."
      ],
      [
        "What happens to my files?",
        "Our work covers hardware only. Repairing the original board usually leaves storage in place, but severe damage can make files inaccessible. We cannot guarantee file preservation or retrieve files separately."
      ],
      [
        "Do you repair spill damage at my home or office?",
        "Free pickup and return are available across Kuwait. Inspection and all repair work take place at our independent workshop in Hawalli."
      ],
      [
        "Is the repair covered by warranty?",
        "Covered completed repairs carry a 30-day warranty. We explain repair feasibility, the warranty and the No Fix, No Fee terms before paid work."
      ],
      [
        "Why are coffee, karak and juice harder to clean than water?",
        "Sugar and milk can leave a sticky film under the keys. Acids and dissolved salts can damage connector pins even after the surface dries. Plain water can also reach live circuits."
      ],
      [
        "Apple quoted a board or whole MacBook replacement. Can you repair mine?",
        "Our independent Hawalli lab checks whether damage is confined to a connector, trace or power circuit. If repair is feasible, compare our itemised quote and warranty with the replacement offer before deciding."
      ],
      [
        "What if the original board is beyond repair?",
        "If corrosion has damaged several layers or critical chips, a reliable repair may be impractical. We explain the findings and apply our No Fix, No Fee policy. No replacement goes ahead without approval."
      ]
    ],
    "scope": "KCROC is an independent Hawalli lab for MacBook Air and Pro. We assess the original motherboard and affected parts, explain what can be repaired, and quote before work.",
    "ar": {
      "intro": "انكب ماي أو قهوة أو شاي أو كرك على ماك بوك إير أو برو؟ خلّه مطفي وافصل الشاحن إذا تقدر بأمان. نفحص موديلات Intel وApple Silicon من M1 إلى M5 بمختبر حولي.",
      "symptoms": [
        "ماي عادي: ممكن يوصل للموصلات والمذربورد حتى لو نشف الجهاز من برّه.",
        "قهوة أو شاي أو كرك أو عصير: ممكن تظل رواسب لزجة تحت الأزرار وحول الموصلات عقب ما ينشف السائل.",
        "اشتغل عقب الانسكاب وبعدين طفى: بقايا السائل أو التآكل ممكن يسببون عطل متقطع يبين عقب فترة.",
        "الجهاز يشتغل بس الكيبورد أو التراك باد أو الشاشة فيها خلل: نفحص القطع المتأثرة والمذربورد كل وحدة بروحها."
      ],
      "checks": [
        "نأكد موديل ماك بوك Air أو Pro ومكان دخول السائل، ونعزل البطارية على طاولة محمية من الكهرباء الساكنة قبل أي اختبار تشغيل.",
        "نفحص المذربورد وموصلات الشاشة والكيبورد والتراك باد ومنطقة USB‑C أو MagSafe عشان نحدد الرواسب والتآكل.",
        "نقيّم التنظيف وتصليح المكونات على المذربورد الأصلية إذا ممكن. نفحص الكيبورد والتراك باد والبطارية والشاشة حسب مكان الضرر.",
        "نوضح نتيجة الفحص وسعر الشغل وأي قطعة تحتاج تبديل قبل موافقتك.",
        "عقب التصليح نختبر الوظائف المتأثرة ونوضح الضمان المشمول قبل التوصيل المجاني."
      ],
      "faqs": [
        [
          "أشغّل الماك بوك وأجرب عقب الانسكاب؟",
          "خله مطفي وافصل الشاحن إذا تقدر بأمان. رتّب فحص قبل ما تجربه أو ترجع تشحنه."
        ],
        [
          "ينفع الأرز أو السشوار أو الهوا المضغوط؟",
          "تجنبهم. هالطرق ما تشيل رواسب السائل من داخل الجهاز، والحرارة أو الهوا القوي ممكن يزيدون صعوبة التعامل مع الانسكاب."
        ],
        [
          "الماك بوك إير للحين يشتغل عقب ما انكب عليه ماي، يحتاج تنظيف؟",
          "الأفضل نفحصه أول. حتى بموديلات M1 إلى M5 ممكن تظل رواسب تحت الشرائح أو عند موصل البطارية وتسبب تآكل مع الوقت. نحدد إذا يحتاج تنظيف حسب وين وصل السائل."
        ],
        [
          "كم يكلف تصليح الماك بوك عقب انسكاب سائل؟",
          "الفحص الأولي مجاني. السعر الإرشادي لأضرار السوائل 35–90+ د.ك، وتصليح مكونات مذربورد الماك بوك 45–100+ د.ك. نوضح سعر الشغل وأي قطعة عقب الفحص."
        ],
        [
          "أي موديلات ماك بوك تفحصون؟",
          "نفحص ماك بوك Air وPro بمعالجات Intel وApple silicon حسب رقم الموديل والجيل."
        ],
        [
          "شنو يصير على ملفاتي؟",
          "شغلنا على الهاردوير بس. عادةً يظل التخزين مكانه إذا صلّحنا المذربورد الأصلية، بس الضرر الشديد ممكن يمنع الوصول للملفات. ما نضمن بقاء الملفات ولا نقدم خدمة منفصلة لاستخراجها."
        ],
        [
          "تصلحون الجهاز بالبيت أو المكتب؟",
          "نستلم ونوصل مجاناً بكل الكويت. الفحص والتصليح يصيرون بمختبرنا المستقل في حولي."
        ],
        [
          "في ضمان على التصليح؟",
          "الإصلاح المكتمل المشمول عليه ضمان 30 يوم. نوضح إمكانية التصليح والضمان وسياسة «إذا ما تصلّح، ما تدفع» قبل الشغل المدفوع."
        ],
        [
          "ليش تنظيف القهوة والكرك والعصير أصعب من الماي؟",
          "السكر والحليب يخلّون طبقة لزجة تحت الأزرار. الأحماض والأملاح ممكن تضر أطراف الموصلات حتى عقب ما ينشف السطح. والماي بعد ممكن يوصل لدوائر فيها كهربا."
        ],
        [
          "آبل عطتني سعر تبديل المذربورد أو الجهاز كله، تقدرون تصلحون لوحتي؟",
          "بمختبرنا المستقل بحولي نفحص إذا الضرر محصور بموصل أو مسار أو دائرة تغذية. إذا نقدر نصلّحها، قارن عرضنا المفصّل والضمان مع عرض التبديل قبل تقرر."
        ],
        [
          "وإذا المذربورد الأصلية ما تنصلح؟",
          "إذا التآكل وصل لأكثر من طبقة أو لشرائح أساسية، ممكن ما نقدر نضمن تصليح يعتمد عليه. نشرح لك السبب وتنطبق سياسة «إذا ما صلحنا ما تدفع». ما نبدّل شي إلا بموافقتك."
        ]
      ],
      "scope": "KCROC مختبر مستقل بحولي يفحص ماك بوك Air وPro. نقيّم المذربورد الأصلية والقطع المتأثرة ونوضح شنو ينصلح والسعر قبل الشغل."
    }
  },
{
  "slug": "windows-installation-kuwait",
  "id": "srv-windows-installation",
  "title": "Windows Installation, Formatting & OS Repair in Kuwait",
  "arabicTitle": "فورمات كمبيوتر وتنزيل ويندوز في الكويت",
  "primary": "Windows installation Kuwait",
  "photo": "/images/gallery/hp-laptop-windows-installation-getting-ready-screen-kuwait.webp",
  "pricingPhoto": "/images/gallery/dell-laptop-windows-11-working-after-repair-kuwait.webp",
  "parent": "/laptop-repair-kuwait",
  "related": [
    "srv-laptop",
    "srv-desktop-pc",
    "srv-ssd-ram"
  ],
  "scope": "Official Windows installation, approved formatting and software boot repair for laptops and desktop PCs. Free initial diagnosis; standard labour guide 10–15 KWD, with licensing and hardware quoted separately.",
  "symptoms": [
    "Windows stuck on Preparing Automatic Repair, Diagnosing your PC, Inaccessible Boot Device or repeated blue-screen (BSOD) crashes",
    "Windows 10 to Windows 11 upgrade or clean installation on eligible hardware",
    "New NVMe or SATA SSD, or Windows Setup cannot detect the drive (Intel VMD/RST where applicable)",
    "Failed updates, corrupted system files, missing Wi-Fi, audio, touchpad or graphics drivers after formatting"
  ],
  "checks": [
    "Free initial storage and boot assessment: check SSD/HDD health, memory and hardware as indicated; verify Windows 11 CPU, RAM, TPM 2.0 and Secure Boot compatibility.",
    "Confirm the 10–15 KWD labour guide and exact quote, Windows edition, legitimate licence, accessible-file backup and BitLocker requirements. Obtain approval before deleting partitions or formatting.",
    "Attempt suitable non-destructive boot repair first; if a clean installation is approved, use official Microsoft media and the matching licensed edition.",
    "Install compatible OEM chipset, storage (VMD/RST if required), network, audio and display drivers and essential updates; verify startup, activation status and device functions before handover."
  ],
  "faqs": [
    [
      "How much does Windows installation or formatting cost in Kuwait?",
      "Standard Windows OS labour is typically 10–15 KWD, including approved setup, compatible drivers and essential updates. Initial diagnosis is free; the final quote is confirmed before paid work. Licences and hardware are separate."
    ],
    [
      "How long does Windows installation take?",
      "Typical turnaround is same day or within 24 hours, depending on the system condition, update requirements and lab queue. Timing is confirmed after inspection."
    ],
    [
      "Will formatting delete my files, and can you repair Windows without formatting?",
      "A clean format can erase files and apps on the target partition. We check storage and non-destructive boot repair options first and obtain your approval before erasing anything. Back up accessible files yourself."
    ],
    [
      "Should I install Windows 11 or Windows 10?",
      "Windows 11 is preferred on eligible PCs. Standard Windows 10 support ended on 14 October 2025; remaining security coverage depends on edition or Extended Security Updates eligibility. We check compatibility before recommending a supported installation."
    ],
    [
      "How does Windows activation work after reinstalling?",
      "An existing valid digital licence may reactivate the matching Windows edition automatically. If a new licence is required, legitimate options and costs are discussed separately. No unauthorized activation bypasses."
    ],
    [
      "What if my SSD is failing or too slow?",
      "We assess storage health before installation. If replacement or an upgrade is appropriate, we explain the finding and quote compatible hardware separately."
    ],
    [
      "Will Wi-Fi, sound and touchpad work after formatting?",
      "We install compatible model-specific drivers and verify supported functions before handover. Any hardware or driver support limitations are explained."
    ],
    [
      "Do you collect computers across Kuwait?",
      "Free pickup and delivery are available across Kuwait for eligible bookings. All work takes place at our Hawalli lab."
    ]
  ],
  "ar": {
    "intro": "ويندوز يعلق على الإصلاح التلقائي؟ تبي فورمات أو تنزيل ويندوز 11 على SSD جديد؟ نفحص التخزين والهاردوير أول بمختبر حولي ونصلح الإقلاع بدون مسح إذا أمكن، أو نثبت ويندوز من مايكروسوفت رسمي مع التعريفات المناسبة. استلام وتوصيل مجاني للحجوزات المؤهلة بكل الكويت.",
    "scope": "تنزيل ويندوز رسمي وفورمات بموافقتك وإصلاح إقلاع النظام للابتوب والبي سي. الفحص الأولي مجاني والسعر الإرشادي لأجرة الشغل 10–15 د.ك؛ الترخيص والقطع بعرض منفصل.",
    "symptoms": [
      "ويندوز يعلق على Preparing Automatic Repair أو Diagnosing your PC أو خطأ Inaccessible Boot Device أو شاشة زرقاء متكررة (BSOD)",
      "تبي ترقي من ويندوز 10 إلى ويندوز 11 على جهاز متوافق أو تثبيت نظيف",
      "SSD جديد NVMe أو SATA أو برنامج تثبيت ويندوز ما يتعرف على التخزين (Intel VMD/RST حسب الجهاز)",
      "تحديث فاشل أو ملفات نظام تالفة أو تعريفات الواي فاي والصوت والتراك باد والشاشة ناقصة عقب الفورمات"
    ],
    "checks": [
      "نفحص التخزين والإقلاع مجانًا بالبداية، والرام والهاردوير حسب الحاجة، ونتأكد من توافق المعالج والرام وTPM 2.0 وSecure Boot مع ويندوز 11.",
      "نوضح السعر الإرشادي 10–15 د.ك والعرض النهائي والنسخة والترخيص والنسخة الاحتياطية ومتطلبات BitLocker. ما نمسح أي قسم قبل موافقتك.",
      "نجرب إصلاح الإقلاع بدون مسح إذا أمكن؛ وإذا وافقت على تثبيت نظيف نستخدم وسائط مايكروسوفت الرسمية والنسخة المطابقة لترخيصك.",
      "نثبت تعريفات الشركة المتوافقة للتخزين والشبكة والصوت والشاشة والتحديثات الأساسية ونفحص الإقلاع والتفعيل ووظائف الجهاز قبل التسليم."
    ],
    "faqs": [
      [
        "بكم فورمات وتنزيل ويندوز بالكويت؟",
        "أجرة شغل ويندوز العادية عادة 10–15 د.ك وتشمل التثبيت المتفق عليه والتعريفات المتوافقة والتحديثات الأساسية. الفحص الأولي مجاني والسعر النهائي قبل الشغل؛ الترخيص والقطع بعرض منفصل."
      ],
      [
        "جم ياخذ وقت تنزيل ويندوز؟",
        "المدة المعتادة نفس اليوم أو خلال 24 ساعة حسب حالة الجهاز والتحديثات ودور المختبر. نأكد المدة عقب الفحص."
      ],
      [
        "الفورمات يمسح ملفاتي؟ وتصلحون ويندوز بدون فورمات؟",
        "الفورمات ممكن يمسح الملفات والبرامج بالقسم المحدد. نفحص التخزين وخيارات الإصلاح بدون مسح أول، وما نمسح شي قبل موافقتك. احتفظ بنسخة من ملفاتك المتاحة."
      ],
      [
        "أنزل ويندوز 11 أو ويندوز 10؟",
        "نفضل ويندوز 11 للأجهزة المتوافقة. الدعم العادي لويندوز 10 انتهى 14 أكتوبر 2025؛ التحديثات الأمنية المتبقية تعتمد على الإصدار أو أهلية الدعم الأمني الممتد. نفحص التوافق أول."
      ],
      [
        "شلون يتم تفعيل ويندوز عقب التثبيت؟",
        "إذا عندك ترخيص رقمي صالح ممكن تتفعل النسخة المطابقة تلقائيًا. إذا احتجت ترخيص جديد نوضح الخيارات القانونية والتكلفة بشكل منفصل. بدون تجاوز التفعيل."
      ],
      [
        "إذا الـSSD خربان أو بطيء شنو الحل؟",
        "نفحص صحة التخزين أول. إذا يحتاج تبديل أو ترقية نوضح نتيجة الفحص ونعطيك عرض منفصل لقطعة متوافقة."
      ],
      [
        "الواي فاي والصوت والتراك باد يشتغلون عقب الفورمات؟",
        "نثبت تعريفات الشركة المتوافقة مع الموديل ونختبر الوظائف المدعومة قبل التسليم. نوضح لك أي مشكلة هاردوير أو قيود بالتعريفات."
      ],
      [
        "تستلمون الأجهزة بكل الكويت؟",
        "إي، استلام وتوصيل مجاني للحجوزات المؤهلة بكل الكويت. كل الشغل داخل مختبر حولي."
      ]
    ]
  }
},
{
  "slug": "macbook-keyboard-trackpad-replacement-kuwait",
  "id": "srv-macbook-keyboard-trackpad",
  "title": "MacBook Keyboard & Trackpad Replacement in Kuwait",
  "arabicTitle": "تبديل كيبورد وتراك باد ماك بوك في الكويت",
  "primary": "MacBook keyboard replacement Kuwait",
  "photo": "/images/gallery/macbook-air-arabic-keyboard-display-test-kuwait.webp",
  "pricingPhoto": "/images/gallery/macbook-pro-retina-13-inch-opened-on-repair-bench.webp",
  "parent": "/macbook-repair-kuwait",
  "related": [
    "srv-macbook",
    "srv-macbook-screen",
    "srv-motherboard"
  ],
  "scope": "Independent MacBook Air and Pro keyboard, Force Touch trackpad, flex cable and top-case diagnosis and compatible replacement. Published keyboard installation labour reference 10–20 KWD plus matched parts; other input repairs quoted after inspection.",
  "symptoms": [
    "Sticky, double-typing or dead keys and entire rows failing on Butterfly, Magic or older scissor keyboards",
    "Uneven keyboard backlight, stuck modifier keys or function-row faults",
    "Force Touch click or gesture failure, erratic cursor, or keyboard and trackpad failing together",
    "Raised trackpad, warped palm rest or lid no longer closing flat: stop using and charging; do not press a raised trackpad"
  ],
  "checks": [
    "Confirm A-number, model year, chip, chassis finish, keyboard mechanism and bilingual Arabic/English or US/UK English layout; verify compatible parts.",
    "Inspect keyboard and trackpad connectors, IPD flex cable where applicable, battery swelling and signs of liquid corrosion on an ESD-safe bench; isolate unsafe batteries.",
    "Distinguish cable or motherboard input faults from failed keyboard, trackpad or top-case assemblies; provide one itemized installed quote. Preserve the original intact Touch ID sensor where feasible and assess model-specific calibration requirements.",
    "After approved work, test keys and modifiers, language switching, backlight, clicks, gestures and sleep/wake where supported; verify Touch ID if applicable and explain any limitations."
  ],
  "faqs": [
    [
      "How much does MacBook keyboard or trackpad replacement cost in Kuwait?",
      "Published keyboard installation labour is 10–20 KWD plus the matched part. Trackpad, flex cable and complex top-case work are quoted after free initial diagnosis. We confirm the complete installed total before paid work."
    ],
    [
      "Can I choose Arabic/English or English-only MacBook keys?",
      "Yes, subject to model-specific availability. We check bilingual Arabic/English, US or UK English layout and ANSI/ISO mounting and key shape before ordering."
    ],
    [
      "Will Touch ID work after keyboard or top-case replacement?",
      "We preserve the original intact paired Touch ID sensor where feasible and test it after work. Damaged sensors, motherboard faults or model-specific calibration may limit functionality; we explain this before repair."
    ],
    [
      "Why has my MacBook trackpad lifted or stopped clicking?",
      "Battery swelling may push against the trackpad. Stop using and charging the MacBook and do not press the raised surface. Arrange safe inspection before any input repair."
    ],
    [
      "Does a faulty keyboard or trackpad always need replacement?",
      "No. Flex cables, connectors, settings, battery swelling or motherboard input faults can cause similar symptoms. We isolate the fault first."
    ],
    [
      "Does keyboard replacement require a whole top case?",
      "Not always. The safest durable option depends on the generation, rivets, mounting points, backlight and chassis condition. We explain the options and total quote."
    ],
    [
      "Will keyboard or trackpad replacement erase my files?",
      "These input-hardware procedures do not normally require formatting storage. Keep a personal backup of accessible files before hardware work; data integrity cannot be guaranteed."
    ],
    [
      "What if coffee, tea or water spilled on my MacBook?",
      "Switch it off, disconnect charging if safe, avoid pressing keys or using hot air, and arrange liquid-damage inspection before installing new input parts."
    ]
  ],
  "ar": {
    "intro": "كيبورد الماك بوك يكرر الحروف أو التراك باد ما يضغط؟ بمختبر حولي نفحص الفلاتات والبطارية وموصلات المذربورد أول، ونحدد القطعة المتوافقة مع موديلك واللغة عربي/إنجليزي أو إنجليزي قبل عرض السعر. استلام وتوصيل مجاني للحجوزات المؤهلة بكل الكويت.",
    "scope": "فحص وتبديل كيبورد وتراك باد Force Touch وفلاتات وتوب كيس ماك بوك Air وPro حسب الموديل. أجرة تركيب الكيبورد المنشورة 10–20 د.ك غير القطعة؛ باقي أعطال الإدخال بعرض بعد الفحص.",
    "symptoms": [
      "الحروف تعلق أو تتكرر أو صف كامل ما يشتغل بكيبورد Butterfly أو Magic أو النوع القديم",
      "إضاءة الكيبورد مو متساوية أو أزرار Shift وOption وCommand أو صف الوظائف ما يشتغل",
      "ضغط Force Touch أو الحركات ما تستجيب أو المؤشر يتحرك بشكل غريب أو الكيبورد والتراك باد يتعطلون مع بعض",
      "تراك باد مرتفع أو الهيكل متغير أو الغطاء ما يسكر عدل: وقف الاستخدام والشحن ولا تضغط عليه"
    ],
    "checks": [
      "نتأكد من رقم A وسنة الجهاز والمعالج ولون الهيكل ونوع الكيبورد واللغة عربي/إنجليزي أو أمريكي أو بريطاني وتوافق القطعة.",
      "نفحص الموصلات وفلاتة IPD حسب الموديل وانتفاخ البطارية وآثار السوائل على طاولة آمنة من الكهرباء الساكنة، ونعزل البطارية الخطرة.",
      "نفرق بين عطل الفلاتة أو المذربورد وعطل الكيبورد أو التراك باد أو التوب كيس ونعطيك عرض شامل. نحافظ على حساس Touch ID الأصلي السليم إذا أمكن ونراجع متطلبات المعايرة حسب الموديل.",
      "عقب الموافقة نختبر الأزرار وتبديل اللغة والإضاءة والضغط والحركات والسكون والاستيقاظ حسب دعم الجهاز، ونتأكد من Touch ID إذا ينطبق ونوضح أي قيود."
    ],
    "faqs": [
      [
        "بكم تبديل كيبورد أو تراك باد ماك بوك بالكويت؟",
        "أجرة تركيب الكيبورد المنشورة 10–20 د.ك غير القطعة المتوافقة. التراك باد والفلاتة والتوب كيس المعقد لها عرض عقب الفحص الأولي المجاني. نأكد السعر الشامل قبل الشغل."
      ],
      [
        "أقدر أختار كيبورد عربي/إنجليزي أو إنجليزي فقط؟",
        "إي حسب توفر القطعة لموديلك. نتأكد من اللغة عربي/إنجليزي أو أمريكي أو بريطاني وشكل الأزرار والتركيب ANSI أو ISO قبل الطلب."
      ],
      [
        "Touch ID يشتغل عقب تبديل الكيبورد أو التوب كيس؟",
        "نحافظ على حساس Touch ID الأصلي السليم المرتبط بالجهاز إذا أمكن ونختبره عقب الشغل. تلف الحساس أو عطل المذربورد أو متطلبات المعايرة ممكن تحد من الوظيفة ونوضح هالشي قبل التصليح."
      ],
      [
        "ليش التراك باد مرتفع أو ما يضغط؟",
        "ممكن البطارية منتفخة وتضغط عليه. وقف الاستخدام والشحن ولا تضغط على التراك باد المرتفع ورتب فحص آمن قبل تصليح الإدخال."
      ],
      [
        "كل عطل بالكيبورد أو التراك باد يحتاج تبديل؟",
        "لا، ممكن السبب الفلاتة أو الموصلات أو الإعدادات أو البطارية أو المذربورد. نحدد العطل أول."
      ],
      [
        "لازم أبدل التوب كيس كامل؟",
        "مو دايم. يعتمد على الجيل والتثبيت والإضاءة وحالة الهيكل. نشرح لك الخيار المناسب والسعر الشامل."
      ],
      [
        "تبديل الكيبورد أو التراك باد يمسح ملفاتي؟",
        "هالشغل بالهاردوير عادة ما يحتاج فورمات للتخزين. احتفظ بنسخة من ملفاتك المتاحة قبل أي تصليح؛ ما نضمن سلامة البيانات."
      ],
      [
        "إذا انكب قهوة أو شاي أو ماي على الماك بوك؟",
        "طف الجهاز وافصل الشاحن إذا كان آمن ولا تضغط الأزرار ولا تستخدم هواء حار. رتب فحص أضرار السوائل قبل تركيب قطع جديدة."
      ]
    ]
  }
},
{
  "slug": "gaming-pc-cleaning-kuwait",
  "id": "srv-gaming-pc-cleaning",
  "title": "Gaming PC Cleaning & Thermal Service in Kuwait",
  "arabicTitle": "تنظيف وتبريد بي سي قيمنق بالكويت",
  "primary": "Gaming PC cleaning Kuwait",
  "photo": "/images/gallery/acer-predator-gaming-pc-cooler-master-liquid-cooler-and-z37h4-aa-motherboard-kuwait.webp",
  "pricingPhoto": "/images/gaming-motherboard-cpu-fresh-thermal-paste.webp",
  "parent": "/gaming-pc-repair-kuwait",
  "related": [
    "srv-gaming",
    "srv-desktop-pc",
    "srv-desktop-psu"
  ],
  "scope": "Complete gaming desktop cooling maintenance: free initial assessment, accessible dust cleaning, airflow checks, condition-based CPU thermal interface service and safe comparable workload verification. Published guide 20–30 KWD; replacement components and optional tuning quoted separately.",
  "symptoms": [
    "CPU temperatures rise, clocks throttle or FPS drops during sustained gaming, streaming or rendering",
    "Loud fans at light load or dust mats on intake mesh, radiator fins and accessible PSU filters",
    "AIO pump rattling, fan or pump warnings, or rapidly rising CPU temperatures with poor heat transfer",
    "Sudden shutdowns under heavy load: cooling, power supply and motherboard faults need to be distinguished"
  ],
  "checks": [
    "Record baseline CPU temperature, fan RPM and available pump readings under a safe workload; distinguish cooling problems from power or motherboard instability.",
    "Isolate power and clean accessible filters, fans, heatsinks, radiator fins and external PSU intakes on an ESD-safe bench. Keep fan blades stationary during cleaning; never open the PSU or a sealed AIO.",
    "Assess cooler contact and mounting; renew CPU thermal material only when justified, matching the cooler and processor requirements. Quote compatible fans or sealed AIO replacement separately.",
    "Secure panels and compare CPU temperatures, fan/pump behaviour and stability under a comparable safe workload. Explain measured findings and any remaining limitations before return."
  ],
  "faqs": [
    [
      "How much does gaming PC cleaning and thermal service cost in Kuwait?",
      "The published guide is 20–30 KWD for complete desktop thermal assessment, accessible internal dust cleaning, airflow checks, condition-based CPU thermal service and safe post-service verification. Initial diagnosis is free; parts and additional work are quoted separately."
    ],
    [
      "How long does gaming PC cleaning take?",
      "Typical complete gaming PC service takes 24–48 hours, confirmed after inspection. If a replacement fan or sealed AIO is approved, timing depends on availability."
    ],
    [
      "Do you replace failing AIO liquid coolers or noisy case fans?",
      "We check pump and fan operation, supported socket mounting and radiator clearance, then quote a compatible sealed AIO or fans separately. We do not open sealed units."
    ],
    [
      "Do I need fresh CPU thermal paste every time?",
      "No. If cleaning restores appropriate cooling and the mount is sound, we leave it intact. Thermal material is renewed when inspection, performance or cooler removal justifies it."
    ],
    [
      "How much will my temperatures or fan noise improve?",
      "We compare CPU temperatures and available fan and pump readings under a comparable safe workload. Results depend on initial condition, CPU power, cooler, airflow and ambient temperature; no fixed temperature drop or FPS gain is guaranteed."
    ],
    [
      "How do I prepare a heavy tempered-glass gaming tower for free pickup?",
      "Power down, disconnect peripherals and tell us about loose glass, oversized or unsupported components before collection. We confirm appropriate handling arrangements or you can arrange Hawalli drop-off."
    ],
    [
      "How often should a gaming PC be cleaned in Kuwait?",
      "Check filters regularly. A cooling inspection every 6–12 months can be useful for dusty systems, or sooner when airflow, noise or temperatures worsen. Repasting depends on condition, not a fixed interval."
    ],
    [
      "Is this service for gaming laptops or desktop towers?",
      "This 20–30 KWD guide applies to complete gaming desktop towers. Gaming laptops have a separate specialist cooling service with model-specific thermal assembly care."
    ]
  ],
  "ar": {
    "intro": "بي سي القيمنق يسخن أو صوت المراوح عالي أو الفريمات تنزل وقت اللعب؟ غبار الكويت ممكن يسد الفلاتر وزعانف الراديتر. بمختبر حولي نفحص الحرارة وسرعة المراوح أول وننظف الجهاز الكامل ونبدل معجون المعالج عند الحاجة، ونعيد الاختبار قبل التوصيل المجاني للحجوزات المؤهلة.",
    "scope": "تنظيف وتبريد بي سي قيمنق مكتبي كامل: فحص أولي مجاني وتنظيف الغبار المتاح وفحص الهواء ومعجون المعالج عند الحاجة واختبار بحمل مشابه وآمن. السعر الإرشادي 20–30 د.ك والقطع والضبط الإضافي بعرض منفصل.",
    "symptoms": [
      "حرارة المعالج ترتفع أو سرعته والفريمات تنزل وقت اللعب أو البث أو الرندر",
      "صوت المراوح عالي حتى بالاستخدام الخفيف أو الغبار متراكم على الشبك والراديتر وفلتر الباور",
      "صوت مضخة AIO أو تنبيه المروحة أو المضخة أو ارتفاع سريع بحرارة المعالج مع ضعف نقل الحرارة",
      "البي سي يطفي وقت الضغط: نفرق بين عطل التبريد والباور والمذربورد"
    ],
    "checks": [
      "نسجل حرارة المعالج وسرعة المراوح وقراءات المضخة المتاحة بحمل آمن ونفرق بين عطل التبريد والطاقة والمذربورد.",
      "نفصل الكهرباء وننظف الفلاتر والمراوح والمشتت وزعانف الراديتر ومداخل الباور الخارجية على طاولة آمنة من الكهرباء الساكنة. نثبت ريش المراوح وما نفتح الباور أو AIO المغلق.",
      "نفحص تركيب وتلامس المبرد ونبدل معجون المعالج إذا احتاج حسب مواصفات المعالج والمبرد. المراوح أو AIO المتوافق بعرض منفصل.",
      "نثبت ألواح الكيس ونعيد الاختبار بحمل مشابه وآمن ونقارن الحرارة والمراوح والمضخة والثبات ونوضح النتائج وأي قيود قبل التسليم."
    ],
    "faqs": [
      [
        "بكم تنظيف وتبريد بي سي قيمنق بالكويت؟",
        "السعر الإرشادي 20–30 د.ك لفحص تبريد الجهاز المكتبي الكامل وتنظيف الغبار المتاح وفحص الهواء ومعجون المعالج عند الحاجة واختبار آمن. الفحص الأولي مجاني والقطع والشغل الإضافي بعرض منفصل."
      ],
      [
        "جم ياخذ وقت تنظيف بي سي القيمنق؟",
        "المدة المعتادة لخدمة البي سي الكامل 24–48 ساعة ونأكدها عقب الفحص. إذا احتاج مراوح أو AIO جديد تعتمد المدة على توفر القطعة."
      ],
      [
        "تبدلون مبرد AIO أو مراوح الكيس اللي صوتها عالي؟",
        "نفحص المضخة والمراوح وتوافق سوكت المعالج ومساحة الراديتر ونعطيك عرض منفصل لقطعة متوافقة. ما نفتح الوحدات المغلقة."
      ],
      [
        "لازم أبدل معجون المعالج كل مرة؟",
        "لا، إذا التنظيف رجع التبريد للوضع المناسب وتركيب المبرد سليم نخليه. نبدل المعجون حسب الفحص والأداء أو إذا احتاج فك المبرد."
      ],
      [
        "جم تنزل الحرارة أو صوت المراوح عقب التنظيف؟",
        "نقارن حرارة المعالج وقراءات المراوح والمضخة المتاحة بحمل مشابه وآمن. النتيجة تعتمد على حالة الجهاز والمعالج والمبرد والهواء وحرارة الغرفة؛ ما نضمن نزول درجات أو زيادة فريمات محددة."
      ],
      [
        "شلون أجهز كيس قيمنق ثقيل بزجاج للاستلام المجاني؟",
        "طف الجهاز وافصل الملحقات وبلغنا قبل الاستلام إذا الزجاج مو ثابت أو فيه قطع كبيرة مو مدعومة. نأكد طريقة النقل المناسبة أو تقدر ترتب تسليم بمختبر حولي."
      ],
      [
        "كل جم أنظف بي سي القيمنق بالكويت؟",
        "شيك الفلاتر بشكل منتظم. فحص التبريد كل 6–12 شهر ممكن يفيد مع الغبار أو قبل إذا ضعف الهواء أو زاد الصوت والحرارة. المعجون حسب الحالة مو موعد ثابت."
      ],
      [
        "هالخدمة للابتوب القيمنق أو البي سي المكتبي؟",
        "السعر الإرشادي 20–30 د.ك للبي سي المكتبي الكامل. لابتوب القيمنق له خدمة تبريد خاصة حسب موديل الجهاز."
      ]
    ]
  }
}
,
{
  "slug": "laptop-charger-replacement-kuwait",
  "id": "srv-laptop-charger",
  "title": "Laptop & MacBook Charger Testing & Replacement in Kuwait",
  "arabicTitle": "فحص وتبديل شاحن اللابتوب والماك بوك في الكويت",
  "primary": "laptop charger replacement Kuwait",
  "photo": "/images/gallery/macbook-box-magsafe-charger-uk-plug-accessories-kuwait.webp",
  "pricingPhoto": "/images/lenovo-laptop-usb-c-charger-adapter.webp",
  "parent": "/laptop-charging-port-repair-kuwait",
  "related": [
    "srv-charging-port",
    "srv-battery",
    "srv-motherboard",
    "srv-macbook-charging-port"
  ],
  "scope": "Free initial external charger, cable and laptop charging-path assessment. Compatible replacement quoted after model, electrical requirements and sourcing checks. Sealed mains adapters are not opened or repaired.",
  "symptoms": [
    "Laptop reports plugged in, not charging, or an unrecognized AC adapter; battery charge stays unchanged or performance drops",
    "USB-C slow charger or insufficient power warnings, intermittent connections or battery drain under load",
    "MagSafe indicator stays dark or flickers; laptop runs on battery but does not charge",
    "Frayed insulation, damaged connector, unusual heat, buzzing or burning smell: stop using the adapter"
  ],
  "checks": [
    "Inspect the rating label, mains lead, casing, strain relief and connector; isolate damaged or unsafe equipment before electrical testing.",
    "Check DC output stability and manufacturer adapter identification where applicable; verify supported USB-C PD profiles and cable current rating, or match MagSafe generation and wattage.",
    "Compare the laptop with a known-good compatible reference adapter where available; distinguish external adapter or cable failure from charging port, battery and motherboard faults.",
    "Confirm compatible replacement sourcing and total quote before approval; verify recognition and charging behaviour under suitable safe load and explain remaining limitations."
  ],
  "faqs": [
    [
      "How much does laptop or MacBook charger testing and replacement cost in Kuwait?",
      "Initial charger, cable and charging-path assessment is free (0 KWD). Replacement cost depends on exact model, power rating, connector and availability. We confirm the total quote before paid work."
    ],
    [
      "Can you test my charger without replacing it?",
      "Yes. We assess the laptop and existing adapter together. If the adapter is healthy and the fault is inside the laptop, we explain the appropriate diagnostic path instead of selling an unnecessary replacement."
    ],
    [
      "Why does my laptop say plugged in, not charging or slow charger?",
      "Possible causes include adapter identification, insufficient power, cable limitations, charging port or battery faults, and motherboard charging circuits. Testing the laptop and charger together helps isolate the cause."
    ],
    [
      "Can I use a higher-wattage or USB-C phone charger on my laptop?",
      "Only if all electrical and manufacturer requirements are compatible: voltage, polarity, connector and identification for conventional adapters, or supported PD profiles and cable rating for USB-C. An underpowered adapter may fail to charge under load. Wattage alone is not enough."
    ],
    [
      "Do you test MacBook USB-C and MagSafe chargers?",
      "Yes. We check the exact MacBook model, MagSafe 1, 2 or USB-C to MagSafe 3 generation where applicable, supported USB-C PD requirements and cable, then quote a compatible replacement subject to availability."
    ],
    [
      "What if a known-good charger still does not charge my laptop?",
      "The charging port, battery or motherboard may need further assessment. A known-good adapter comparison helps narrow the cause; internal repairs are quoted separately after diagnosis."
    ],
    [
      "Can you repair or splice a sealed laptop power brick?",
      "No. Sealed mains adapters are tested externally only. Stop using damaged or overheating equipment and disconnect it from mains power if safe; we assess compatible replacement options."
    ],
    [
      "Should I send both laptop and charger for free pickup?",
      "Yes, whenever available. Include the existing charger and mains lead so we can assess the complete power path. Free pickup and delivery are available for eligible bookings across Kuwait; work is performed at our Hawalli lab."
    ]
  ],
  "ar": {
    "intro": "لا تشتري شاحن جديد قبل ما تعرف سبب العطل. اللابتوب أو الماك بوك ما يشحن أو يعطي plugged in, not charging؟ بمختبر حولي نفحص الشاحن والكيبل والجهاز مع بعض مجانًا ونفرق بين عطل الشاحن والمدخل والبطارية والمذربورد. إذا احتاج بديل نتأكد من التوافق والتوفر والسعر أول. استلام وتوصيل مجاني للحجوزات المؤهلة.",
    "scope": "فحص أولي مجاني للشاحن والكيبل ومسار الشحن باللابتوب والماك بوك. سعر البديل عقب مطابقة الموديل والمواصفات والتوفر. ما نفتح ولا نصلح محولات الكهرباء المغلقة.",
    "symptoms": [
      "الجهاز يعطي plugged in, not charging أو الشاحن مو متعرف عليه والبطارية ما تزيد أو الأداء ينزل",
      "شحن USB-C بطيء أو الطاقة مو كافية أو الشحن يقطع أو البطارية تنزل وقت الضغط",
      "لمبة MagSafe مطفية أو تومض والجهاز يشتغل على البطارية بس ما يشحن",
      "كيبل متشقق أو مدخل متضرر أو حرارة وصوت أو ريحة حرق غير طبيعية: وقف استخدام الشاحن"
    ],
    "checks": [
      "نفحص ملصق المواصفات وكيبل الكهرباء والغلاف والموصل ونعزل القطع الخطرة قبل أي اختبار كهربائي.",
      "نفحص استقرار خرج DC وتعريف الشاحن حسب الموديل أو بروفايلات USB-C PD وتصنيف الكيبل، أو نطابق جيل MagSafe والواط.",
      "نجرب شاحن متوافق سليم إذا متوفر ونفرق بين عطل الشاحن والكيبل ومدخل الشحن والبطارية والمذربورد.",
      "نتأكد من توفر البديل المتوافق ونوضح السعر الشامل قبل الموافقة، ونختبر التعرف والشحن بحمل آمن ونوضح أي قيود."
    ],
    "faqs": [
      [
        "بكم فحص وتبديل شاحن اللابتوب والماك بوك بالكويت؟",
        "الفحص الأولي للشاحن والكيبل ومسار الشحن مجاني (0 د.ك). سعر البديل حسب الموديل والطاقة والمدخل والتوفر ونأكد السعر قبل الشغل."
      ],
      [
        "تفحصون الشاحن بدون تبديل؟",
        "إي نفحص الجهاز والشاحن الموجود مع بعض. إذا الشاحن سليم والعطل داخل الجهاز نوضح لك الفحص المناسب بدل شراء شاحن ما تحتاجه."
      ],
      [
        "ليش اللابتوب يعطي plugged in, not charging أو شحن بطيء؟",
        "ممكن تعريف الشاحن أو الطاقة مو كافية أو الكيبل أو المدخل أو البطارية أو دائرة الشحن بالمذربورد. فحص الجهاز والشاحن مع بعض يساعدنا نحدد السبب."
      ],
      [
        "أقدر أستخدم شاحن واط أعلى أو شاحن USB-C للتلفون؟",
        "لازم تتطابق المتطلبات الكهربائية وتعليمات الشركة: الفولت والقطبية والمدخل والتعريف للشاحن العادي أو بروفايلات PD وتصنيف الكيبل للـUSB-C. الشاحن الضعيف ممكن ما يشحن وقت الضغط؛ الواط بروحه مو كافي."
      ],
      [
        "تفحصون شواحن ماك بوك USB-C وMagSafe؟",
        "إي نتأكد من موديل الماك بوك وجيل MagSafe 1 أو 2 أو USB-C إلى MagSafe 3 حسب الجهاز ومتطلبات PD والكيبل، ونعطيك عرض لبديل متوافق حسب التوفر."
      ],
      [
        "إذا شاحن سليم ما شحن اللابتوب شنو السبب؟",
        "ممكن يحتاج مدخل الشحن أو البطارية أو المذربورد فحص إضافي. تجربة شاحن سليم تساعد بتحديد السبب، وتصليح الجهاز بعرض منفصل عقب الفحص."
      ],
      [
        "تصلحون أو توصلون أسلاك الشاحن الكهربائي المغلق؟",
        "لا، نفحص الشواحن المغلقة من الخارج فقط. وقف استخدام الشاحن المتضرر أو الحار وافصله عن الكهرباء إذا آمن، ونقيم البديل المتوافق."
      ],
      [
        "أرسل اللابتوب والشاحن مع بعض للاستلام المجاني؟",
        "إي إذا موجودين، جهز الشاحن وكيبل الكهرباء مع الجهاز عشان نفحص مسار الشحن كامل. استلام وتوصيل مجاني للحجوزات المؤهلة بكل الكويت والفحص بمختبر حولي."
      ]
    ]
  }
},
  {
    slug: 'valorant-tpm-secure-boot-fix-kuwait',
    id: 'srv-valorant',
    title: 'VALORANT VAN 9001 & 9003 Fix in Kuwait — TPM 2.0 & Secure Boot',
    arabicTitle: 'حل مشكلة فالورانت بالكويت — أخطاء VAN 9001 و9003 والسكيور بوت',
    primary: 'VALORANT Secure Boot fix Kuwait',
    photo: '/images/gallery/asus-rog-strix-z790-a-i9-14900k-64gb-ddr5-bios.webp',
    pricingPhoto: '/images/gallery/gigabyte-b760-ds3h-ax-bios-core-i7-14700f-pc-build-kuwait.webp',
    detailPhoto: '/images/gallery/asus-prime-z590-p-bios-ez-mode-core-i7-10700k.webp',
    parent: '/gaming-pc-repair-kuwait',
    related: ['srv-gaming', 'srv-gaming-laptop', 'srv-bios-repair', 'srv-windows-installation'],
    symptoms: [
      'VAN 9001 — Vanguard cannot detect an enabled TPM 2.0.',
      'VAN 9003 — Windows reports Secure Boot off despite the BIOS setting.',
      'VAN 9090 — TPM initialization failed, sometimes after a reset.',
      'Windows stopped starting after a change to CSM or UEFI.'
    ],
    checks: [
      'Match the full Vanguard message to the Windows build and exact laptop or motherboard model.',
      'Check TPM readiness, Intel PTT or AMD fTPM, UEFI mode and the active Secure Boot policy.',
      'Check BitLocker and the system disk before proposing a firmware update, MBR-to-GPT conversion or EFI boot repair.',
      'Apply only the agreed settings or repair. Update firmware only when the model and fault call for it.',
      'Restart and check for BitLocker prompts. Confirm TPM 2.0 in tpm.msc and UEFI with Secure Boot On in msinfo32. Retest Vanguard with you if sign-in is required.'
    ],
    scope: 'Back up your files and confirm you can access your BitLocker recovery key before firmware work. Keep it private. We cannot lift account bans, bypass Vanguard or make unsupported hardware compatible.',
    faqs: [
      ['What do VAN 9001, 9003 and 1067 mean?', 'Windows 11 requires TPM 2.0 and UEFI Secure Boot for VALORANT. VAN 9001 concerns TPM detection and 9003 concerns Secure Boot. For 1067, restart the client and PC first. If you see VAN 9090, check TPM initialization without clearing it.'],
      ['Can you fix a black screen after enabling Secure Boot?', 'We check whether the board completes startup and initializes the display. On MSI, Gigabyte and ASUS boards, the revision and previous settings matter. Firmware recovery is an option on supported boards after diagnosis.'],
      ['Will I lose my installed games or files?', 'Enabling a supported setting normally leaves files in place. Conversion carries risk. Back up first. We check encryption and drive health and ask before changing partitions or reinstalling Windows. We do not offer standalone data recovery.'],
      ['Do I need a physical TPM chip?', 'Many boards offer Intel PTT or AMD fTPM. Check the exact model and TPM specification version before buying anything.'],
      ['Is Memory Integrity the same issue as VAN 9005?', 'No. RESTRICTION 5 points to HVCI or Memory Integrity. VAN 9005 concerns UEFI and TPM 2.0 with virtualization-based security. Send the full message.'],
      ['Can an older PC run VALORANT?', 'Processor generation alone cannot tell us. We check firmware, Windows support and the actual Vanguard requirements for free. If the hardware cannot meet them, we explain the limit before quoting.'],
      ['Can you change the BIOS at my home?', 'All work is in our Hawalli lab, Basement Shop 19, Al Mullah Complex, Ibn Khaldoun Street, daily 10 AM–10 PM. We offer free pickup and delivery across all six governorates.'],
      ['What should I send on WhatsApp?', 'Send a cropped error photo, laptop or motherboard model and pickup area using the WhatsApp button. For a blank screen, describe the last setting changed. Hide passwords, recovery keys and serial numbers.']
    ],
    ar: {
      intro: 'فالورانت ما تفتح؟ الشاشة صارت سودة أو الجهاز يرجع للبيوس عقب تفعيل السكيور بوت؟ بمختبر حولي نفحص TPM وتقسيم القرص وتشفير BitLocker أول. الاستلام والتوصيل مجاني بكل الكويت.',
      symptoms: [
        'خطأ VAN 9001 يعني إن فانغارد ما قدر يتعرّف على TPM 2.0 مفعّل.',
        'خطأ VAN 9003 يظهر إذا السكيور بوت مو شغّال بويندوز حتى لو مفعّل بالبيوس.',
        'خطأ VAN 9090 يعني إن تهيئة وحدة الحماية ما تمّت، وأحياناً يصير عقب إعادة الضبط.',
        'ويندوز وقف عن الإقلاع عقب تغيير إعدادات CSM أو UEFI.'
      ],
      checks: [
        'نطابق رسالة فانغارد كاملة مع إصدار ويندوز وموديل اللابتوب أو المذربورد بالضبط.',
        'نفحص جاهزية وحدة الحماية وإعداد Intel PTT أو AMD fTPM ووضع UEFI وحالة السكيور بوت الفعلية.',
        'نراجع تشفير BitLocker وتقسيم القرص قبل ما نقترح تحديث البيوس أو تحويل MBR إلى GPT أو تصليح إقلاع EFI.',
        'نطبّق التعديلات اللي وافقت عليها ونحدّث البيوس بس إذا الموديل والعطل يحتاجونه.',
        'نعيد التشغيل ونشيّك إذا طلع طلب استرداد. نتأكد من TPM 2.0 في tpm.msc ومن UEFI والسكيور بوت في msinfo32 ونجرب فانغارد معاك إذا احتاج تسجيل دخول.'
      ],
      scope: 'خذ نسخة احتياطية من ملفاتك وتأكد إن مفتاح استرداد BitLocker عندك قبل شغل البيوس. خله عندك ولا تدزه لنا. ما نفك حظر الحسابات أو نتجاوز فانغارد، وإذا الجهاز ما يدعم المتطلبات نوضح لك السبب.',
      faqs: [
        ['شنو الفرق بين VAN 9001 و9003 و1067؟', 'فالورانت على ويندوز 11 تحتاج TPM 2.0 وسكيور بوت بنظام UEFI. رمز 9001 يخص وحدة الحماية و9003 يخص السكيور بوت. مع 1067 جرّب تعيد تشغيل البرنامج والجهاز أول. إذا طلع VAN 9090 شيّك على تهيئة الوحدة من غير ما تصفّرها.'],
        ['تقدرون تصلحون الشاشة السودة عقب تفعيل السكيور بوت؟', 'نفحص إذا المذربورد تكمل بدء التشغيل وتطلع صورة. بلوحات MSI وGigabyte وASUS الإصدار والإعدادات السابقة تفرق. نقدر ندرس استعادة البيوس للموديلات المدعومة عقب التشخيص.'],
        ['ألعابي وملفاتي تنمسح؟', 'تفعيل إعداد مدعوم عادة ما يمسح الملفات، بس تحويل التقسيم فيه مخاطرة. خذ نسخة احتياطية أول. نفحص التشفير وحالة القرص ونطلب موافقتك قبل تغيير الأقسام أو تنزيل ويندوز. ما نقدّم خدمة استرجاع بيانات منفصلة.'],
        ['لازم أشتري قطعة TPM؟', 'وايد لوحات تدعم Intel PTT أو AMD fTPM. تأكد من الموديل وإصدار وحدة الحماية قبل لا تشتري.'],
        ['تكامل الذاكرة نفس مشكلة VAN 9005؟', 'لا، قيد RESTRICTION 5 يخص تكامل الذاكرة أو HVCI. رمز VAN 9005 يخص توافق UEFI ووحدة TPM 2.0 مع الحماية القائمة على المحاكاة الافتراضية. دز الرسالة كاملة.'],
        ['جهازي قديم، يشغّل فالورانت؟', 'جيل المعالج بروحه ما يكفي. نفحص دعم البيوس وويندوز ومتطلبات فانغارد مجاناً. إذا الجهاز ما يدعمها نوضح لك السبب قبل عرض السعر.'],
        ['تعدّلون البيوس بالبيت؟', 'الشغل كله بمختبر حولي، شارع ابن خلدون، مجمع الملا، السرداب، محل 19، يومياً من 10 الصبح إلى 10 بالليل. الاستلام والتوصيل مجاني بالمحافظات الست.'],
        ['شنو أدز لكم على واتساب؟', 'دز صورة الخطأ وموديل اللابتوب أو المذربورد ومنطقتك من زر الواتساب. إذا الشاشة سودة قول لنا آخر إعداد غيّرته. غطّ كلمات السر ومفاتيح الاسترداد والأرقام التسلسلية.']
      ]
    }
  }
] as const;


const ROOT = 'https://www.computerrepairkuwait.com';
const stamp = '2026-11-23T00:00:00+03:00';
export const PHASE_TWO_SERVICE_IDS = new Set<string>([...specialistRepairs.map(service => service.id), "srv-valorant", "srv-windows-installation", "srv-macbook-keyboard-trackpad", "srv-gaming-pc-cleaning", "srv-laptop-charger", "srv-desktop-psu"]);
const PREMIUM_SNIPPETS: Record<string, [string,string,string,string]> = {
  ...Object.fromEntries(specialistRepairs.map(service => [service.slug, [
    service.id === 'srv-touchpad' ? 'Laptop Touchpad Replacement & Repair Kuwait | Hawalli Lab' : service.id === 'srv-gaming-upgrade' ? 'Gaming PC Upgrade & Optimization Kuwait | Lab Tuning | KCROC' : service.id === 'srv-macbook-motherboard' ? 'MacBook Motherboard & Logic Board Repair Kuwait | KCROC Lab' : service.title + ' | KCROC',
    service.snippet[0],
    service.id === 'srv-touchpad' ? 'تبديل وتصليح تاتش باد اللابتوب بالكويت | مختبر حولي' : service.id === 'srv-gaming-upgrade' ? 'تطوير بي سي قيمنق بالكويت وضبط الأداء في حولي | KCROC' : service.id === 'srv-macbook-motherboard' ? 'تصليح مذربورد ماك بوك بالكويت | لوجيك بورد إير وبرو | KCROC' : service.arabicTitle + ' | KCROC',
    service.snippet[1]
  ]])),
  "macbook-liquid-damage-repair-kuwait": [
    "MacBook Water & Liquid Damage Repair Kuwait | 35–90+ KWD | KCROC",
    "Spilled water, coffee or karak on a MacBook Air or Pro? Keep it off. Free Kuwait pickup and inspection at our Hawalli lab. Board cleaning and micro-soldering.",
    "تصليح أضرار السوائل للماك بوك بالكويت | 35–90+ د.ك | KCROC",
    "انكب ماي أو قهوة أو كرك على ماك بوك إير أو برو؟ خلّه مطفي. نستلم جهازك مجاناً بكل الكويت ونفحصه بمختبر حولي قبل تنظيف المذربورد أو تصليح مكوناتها."
  ],
  "pc-power-supply-replacement-kuwait": ["PC Power Supply (PSU) Replacement Kuwait | Desktop & Gaming | KCROC","Desktop or gaming PC not powering on? Free initial PSU diagnosis in Hawalli, compatible replacement quote, free Kuwait pickup and covered 30-day warranty.","فحص وتبديل باور سبلاي كمبيوتر وبي سي قيمنق بالكويت | KCROC","الكمبيوتر أو بي سي القيمنق ما يشتغل أو يطفي فجأة؟ فحص أولي مجاني للباور سبلاي بمختبر حولي، بديل متوافق، استلام وتوصيل مجاني وضمان 30 يوم للإصلاح المشمول."],
  "laptop-charger-replacement-kuwait": ["Laptop & MacBook Charger Testing & Replacement Kuwait | KCROC","Laptop or MacBook not charging in Kuwait? Free initial charger, USB-C PD and MagSafe testing in Hawalli. Matched replacement quote and free eligible pickup.","فحص وتبديل شاحن لابتوب وماك بوك بالكويت | KCROC","اللابتوب أو الماك بوك ما يشحن؟ فحص أولي مجاني لشواحن DC وUSB-C PD وMagSafe بمختبر حولي. بديل متوافق حسب الموديل واستلام مجاني."],
  "windows-installation-kuwait": [
    "Windows Installation & OS Repair Kuwait | 10–15 KWD | KCROC",
    "Windows 11 installation, formatting and boot repair in Kuwait. Free initial diagnosis, official media and OEM drivers. Guide 10–15 KWD; free pickup.",
    "فورمات كمبيوتر وتنزيل ويندوز بالكويت | 10–15 د.ك | KCROC",
    "فورمات كمبيوتر وتنزيل ويندوز 11 وإصلاح الإقلاع بالكويت. فحص أولي مجاني وتثبيت رسمي وتعريفات. السعر الإرشادي 10–15 د.ك واستلام مجاني."
  ],
  "macbook-keyboard-trackpad-replacement-kuwait": [
    "MacBook Keyboard & Trackpad Replacement Kuwait | Air & Pro | KCROC",
    "MacBook Air & Pro keyboard, Force Touch trackpad and flex cable repair in Kuwait. Arabic/English layouts, free diagnosis and pickup to our Hawalli lab.",
    "تبديل كيبورد وتراك باد ماك بوك بالكويت | KCROC",
    "تبديل كيبورد ماك بوك Air وPro وتراك باد بالكويت. مطابقة اللغة عربي/إنجليزي والفلاتات، فحص أولي واستلام مجاني لمختبر حولي."
  ],
  'valorant-tpm-secure-boot-fix-kuwait': [
    'VALORANT TPM 2.0 & Secure Boot Fix Kuwait | VAN 9001 & 9003',
    'VAN 9001, 9003, HVCI or black screen after enabling Secure Boot? Get a free initial check at our Hawalli lab and free pickup across Kuwait.',
    'حل مشكلة فالورانت بالكويت | TPM 2.0 وSecure Boot',
    'يطلع لك VAN 9001 أو VAN 9003 أو شاشة سودة عقب تفعيل السكيور بوت؟ فحص أولي مجاني بمختبر حولي واستلام وتوصيل مجاني بكل الكويت.'
  ],
  "gaming-pc-cleaning-kuwait": [
    "Gaming PC Cleaning & Thermal Service Kuwait | 20–30 KWD | KCROC",
    "Gaming PC dust cleaning, AIO radiator and CPU thermal service in Kuwait. Hawalli lab, comparable load tests and free pickup. Guide 20–30 KWD.",
    "تنظيف وتبريد بي سي قيمنق بالكويت | 20–30 د.ك | KCROC",
    "تنظيف بي سي قيمنق والراديتر وفحص حرارة المعالج والمعجون حسب الحالة بمختبر حولي. السعر الإرشادي 20–30 د.ك واستلام مجاني بالكويت."
  ]
};
export const REPAIR_EXPANSION_ENTITIES: Record<string, ServiceEntity | WebPageEntity> =
  Object.fromEntries(REPAIR_EXPANSION.flatMap((item) => {
    const enUrl = ROOT + '/' + item.slug;
    const arUrl = ROOT + '/ar/' + item.slug;
    const alternates = { 'en-KW': enUrl, 'ar-KW': arUrl, 'x-default': enUrl };
    const enFaqs = item.faqs.map(([title, answer], i) => ({ id: item.id + '-faq-' + i, title, answer }));
    const service = {
      id: item.id, slug: item.slug, entityType: 'Service', isActive: true,
      title: item.title, primaryKeyword: item.primary,
      description: item.scope + ' ' + item.checks.join('. '),
      shortDescription: item.scope, iconKey: 'cpu', repairLevel: 'specialist',
      estimatedTurnaround: item.id === 'srv-valorant' ? 'Confirmed after diagnosis' : 'Confirmed after model inspection and parts availability',
      relatedServiceIds: [...item.related], relatedProblemIds: [],
      relatedBrandIds: [], relatedResourcePaths: [{ label: 'Related repair service', path: item.parent }],
      relatedLocationIds: ['loc-hawalli'], relatedCaseStudyIds: [],
      contentImages: [
        { src: item.photo, alt: 'hero' in item ? item.hero[1] : item.title + ' - repair process illustration from KCROC image library', placement: 'hero', ...('ogPhoto' in item ? { width: 1440, height: 810 } : imageDimensions(item.photo)) },
        { src: item.pricingPhoto, alt: 'detail' in item ? item.detail[1] : item.title + ' - complementary internal component view', placement: 'coreFeatures' },
      ],
      coreFeatures: [...item.checks], faqs: enFaqs,
      seo: { title: PREMIUM_SNIPPETS[item.slug]?.[0] ?? (item.slug === 'laptop-cleaning-thermal-paste-kuwait' ? 'Laptop Cleaning & Thermal Paste Service Kuwait (15–20 KWD) | KCROC' : item.title + ' | KCROC'), description: PREMIUM_SNIPPETS[item.slug]?.[1] ?? (item.slug === 'laptop-cleaning-thermal-paste-kuwait'
        ? 'Loud fan or hot everyday laptop in Kuwait? Free initial diagnosis, internal dust cleaning and condition-based thermal paste at our Hawalli lab. Guide 15–20 KWD. Free pickup.'
        : item.scope + ' Diagnosis at our Hawalli lab. Kuwait-wide pickup, quote before work and 30-day warranty on covered completed repairs.'),
        canonicalUrl: enUrl, locale: 'en_KW', alternates, ogType: 'website',
        ogImage: 'ogPhoto' in item ? item.ogPhoto : item.photo, ogImageAlt: item.title + ' - KCROC technical service image',
        schemaTypes: (item.slug === 'laptop-cleaning-thermal-paste-kuwait' || PHASE_TWO_SERVICE_IDS.has(item.id)) ? ['Service', 'WebPage', 'BreadcrumbList', 'LocalBusiness', 'FAQPage'] : ['Service', 'WebPage', 'BreadcrumbList', 'LocalBusiness', ...(item.id === 'srv-macbook-liquid' ? ['FAQPage'] : [])],
        lastModified: item.id === 'srv-touchpad' || item.id === 'srv-gaming-upgrade' || item.id === 'srv-macbook-motherboard' ? '2026-12-22T00:00:00+03:00' : 'intake' in item ? '2026-12-21T00:00:00+03:00' : item.id === 'srv-valorant' ? '2026-12-10T18:00:00+03:00' : item.slug === 'laptop-cleaning-thermal-paste-kuwait' ? '2026-11-24T00:00:00+03:00' : item.id === 'srv-macbook-liquid' ? '2026-12-20T00:00:00+03:00' : item.id === 'srv-desktop-psu' ? '2026-11-30T00:00:00+03:00' : PHASE_TWO_SERVICE_IDS.has(item.id) ? '2026-11-29T00:00:00+03:00' : stamp,
        breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }, { name: item.title, url: '/' + item.slug }] }
    } as ServiceEntity;
    const arPage = {
      id: 'page-ar-' + item.id, slug: 'ar/' + item.slug,
      entityType: 'WebPage', isActive: true, title: item.arabicTitle,
      description: item.ar.intro + ' ' + item.ar.scope,
      relatedServiceIds: [item.id],
      seo: { title: PREMIUM_SNIPPETS[item.slug]?.[2] ?? (item.slug === 'laptop-cleaning-thermal-paste-kuwait' ? item.arabicTitle + ' | السعر 15–20 د.ك | KCROC' : item.arabicTitle + ' | KCROC'), description: PREMIUM_SNIPPETS[item.slug]?.[3] ?? (item.slug === 'laptop-cleaning-thermal-paste-kuwait' ? 'اللابتوب يسخن أو المروحة صوتها عالي؟ فحص أولي مجاني وتنظيف داخلي ومعجون حراري حسب الحالة بمختبر حولي. السعر الإرشادي 15–20 د.ك واستلام وتوصيل مجاني بالكويت.' : item.ar.intro + ' فحص في مختبر حولي واستلام وتوصيل بالكويت، وعرض سعر قبل التصليح.'),
        canonicalUrl: arUrl, locale: 'ar_KW', alternates, ogType: 'website',
        ogImage: 'ogPhoto' in item ? item.ogPhoto : item.photo, ogImageAlt: item.arabicTitle,
        schemaTypes: (item.slug === 'laptop-cleaning-thermal-paste-kuwait' || PHASE_TWO_SERVICE_IDS.has(item.id)) ? ['Service', 'WebPage', 'BreadcrumbList', 'LocalBusiness', 'FAQPage'] : ['WebPage', 'BreadcrumbList', 'LocalBusiness', ...(item.id === 'srv-macbook-liquid' ? ['FAQPage'] : [])],
        lastModified: item.id === 'srv-touchpad' || item.id === 'srv-gaming-upgrade' || item.id === 'srv-macbook-motherboard' ? '2026-12-22T00:00:00+03:00' : 'intake' in item ? '2026-12-21T00:00:00+03:00' : item.id === 'srv-valorant' ? '2026-12-10T18:00:00+03:00' : item.slug === 'laptop-cleaning-thermal-paste-kuwait' ? '2026-11-24T00:00:00+03:00' : item.id === 'srv-macbook-liquid' ? '2026-12-20T00:00:00+03:00' : item.id === 'srv-desktop-psu' ? '2026-11-30T00:00:00+03:00' : PHASE_TWO_SERVICE_IDS.has(item.id) ? '2026-11-29T00:00:00+03:00' : stamp,
        breadcrumbs: [{ name: 'الرئيسية', url: '/ar' }, { name: 'الخدمات', url: '/ar/services' }, { name: item.arabicTitle, url: '/ar/' + item.slug }] }
    } as WebPageEntity;
    return [[service.id, service], [arPage.id, arPage]];
  }));

// Shared authoritative bilingual additions. Published pricing reference: /pricing.
export const LAPTOP_EXTRA_PRICE_ROWS = [
  {
    "id": "initial",
    "min": 0,
    "max": 0,
    "en": {
      "name": "Initial hardware assessment",
      "price": "Free",
      "scope": "Initial bench assessment of the reported fault.",
      "timing": "Usually same day / 24 hours after arrival; confirmed at intake.",
      "path": "/pricing"
    },
    "ar": {
      "name": "الفحص الأولي للهاردوير",
      "price": "مجاني",
      "scope": "فحص مبدئي للعطل في المختبر.",
      "timing": "عادةً بنفس اليوم أو خلال 24 ساعة بعد وصول الجهاز؛ نأكد الموعد عند الاستلام.",
      "path": "/ar/pricing"
    }
  },
  {
    "id": "battery",
    "min": 8,
    "max": 15,
    "en": {
      "name": "Laptop battery replacement",
      "price": "External removable from 15 KD; internal from 25 KD (installation included)",
      "scope": "Battery and charging-path checks; installation included.",
      "timing": "After exact model and battery availability are checked.",
      "path": "/battery-replacement-kuwait"
    },
    "ar": {
      "name": "تبديل بطارية اللابتوب",
      "price": "الخارجية القابلة للإزالة من 15 د.ك، والداخلية من 25 د.ك، والتركيب مجاني",
      "scope": "فحص البطارية ومسار الشحن؛ التركيب مجاني.",
      "timing": "بعد التأكد من الموديل وتوفر البطارية.",
      "path": "/ar/laptop-battery-replacement-kuwait"
    }
  },
  {
    "id": "keyboard",
    "min": 10,
    "max": 20,
    "en": {
      "name": "Laptop keyboard replacement",
      "price": "10–20 KWD labour + part",
      "scope": "Input diagnosis and model-matched fitting; keyboard or assembly extra.",
      "timing": "Same day to 24 hours only when the compatible part is available.",
      "path": "/laptop-keyboard-replacement-kuwait"
    },
    "ar": {
      "name": "تبديل كيبورد اللابتوب",
      "price": "10–20 د.ك أجرة + القطعة",
      "scope": "فحص الكيبورد والتوصيلات وتركيب القطعة المطابقة؛ سعر القطعة منفصل.",
      "timing": "بنفس اليوم أو خلال 24 ساعة إذا توفرت القطعة المناسبة.",
      "path": "/ar/laptop-keyboard-replacement-kuwait"
    }
  },
  {
    "id": "firmware",
    "min": 20,
    "max": 40,
    "en": {
      "name": "BIOS / UEFI firmware recovery",
      "price": "20–40 KWD",
      "scope": "Firmware diagnosis and programmer recovery where appropriate.",
      "timing": "Typically 24–48 hours; underlying faults can extend timing.",
      "path": "/guides/bios-uefi-recovery-kuwait"
    },
    "ar": {
      "name": "استعادة BIOS / UEFI",
      "price": "20–40 د.ك",
      "scope": "فحص الـFirmware والاستعادة بالمبرمجة إذا كانت مناسبة للعطل.",
      "timing": "عادةً 24–48 ساعة؛ الأعطال الإضافية ممكن تطوّل المدة.",
      "path": "/guides/ar/bios-uefi-recovery-kuwait"
    }
  },
  {
    "id": "liquid",
    "min": 35,
    "max": null,
    "en": {
      "name": "Liquid-damage repair",
      "price": "35–90+ KWD",
      "scope": "Corrosion assessment, controlled cleaning and repair where viable.",
      "timing": "Typically 24–72 hours; corrosion and parts can extend timing.",
      "path": "/laptop-liquid-damage-repair-kuwait"
    },
    "ar": {
      "name": "تصليح أضرار السوائل",
      "price": "35–90+ د.ك",
      "scope": "تقييم التآكل وتنظيف وإصلاح اللوحة إذا كانت قابلة للإصلاح.",
      "timing": "عادةً 24–72 ساعة حسب التآكل والقطع؛ ممكن تطوّل المدة.",
      "path": "/ar/laptop-liquid-damage-repair-kuwait"
    }
  },
  {
    "id": "windows",
    "min": 10,
    "max": 15,
    "en": {
      "name": "Windows OS restoration",
      "price": "10–15 KWD",
      "scope": "Clean Windows installation and drivers when hardware is healthy. Back up first.",
      "timing": "Often same day / 24 hours, subject to condition.",
      "path": "/windows-installation-kuwait"
    },
    "ar": {
      "name": "تنزيل واستعادة ويندوز",
      "price": "10–15 د.ك",
      "scope": "تنزيل ويندوز نظيف والتعريفات إذا كان الهاردوير سليم؛ خذ نسخة احتياطية أولاً.",
      "timing": "عادةً بنفس اليوم أو خلال 24 ساعة حسب حالة الجهاز.",
      "path": "/ar/windows-installation-kuwait"
    }
  }
];
export const LAPTOP_EXTRA_FAQS_EN = [
  {
    "id": "faq-laptop-extra-parts",
    "title": "How do you check parts before I approve a repair?",
    "answer": "We check the exact model, connector or assembly specification, availability, labour and part cost before confirming the quote and realistic timing. Stock is not guaranteed before those checks."
  },
  {
    "id": "faq-laptop-extra-independent",
    "title": "Are you an authorized manufacturer service center?",
    "answer": "KCROC is an independent repair laboratory, not an authorized Dell, HP, Lenovo, ASUS, Acer, MSI or Microsoft service center. Check your manufacturer warranty terms before approving independent work."
  },
  {
    "id": "faq-laptop-extra-data-scope",
    "title": "Does hardware repair include data recovery?",
    "answer": "Hardware diagnosis does not normally require erasing storage. Back up accessible files first; any OS reinstall or storage operation that may affect data needs separate approval. Data preservation is not guaranteed, and specialist data recovery is not offered."
  }
];
export const LAPTOP_EXTRA_FAQS_AR = [
  {
    "q": "أقدر أزور مختبركم بحولي بدون طلب استلام؟",
    "a": "إي نعم، مختبر KCROC في شارع ابن خلدون، مجمع الملا، السرداب محل 19، مفتوح يومياً من 10 الصبح إلى 10 بالليل. تواصل معنا على واتساب إذا تحتاج إرشادات الوصول."
  },
  {
    "q": "شلون تحددون إذا المذربورد تحتاج تصليح أو تبديل كامل؟",
    "a": "نفحص مسار الطاقة والمكونات حسب تصميم الجهاز. تصليح المكونات المعتاد 25–60 د.ك كسعر إرشادي؛ الأعطال المعقدة تُسعّر بعد الفحص. إذا التصليح غير آمن أو غير اقتصادي نوضح لك خيار التبديل وسعره قبل الموافقة."
  },
  {
    "q": "شلون تتأكدون من القطعة قبل لا أوافق على التصليح؟",
    "a": "نتأكد من الموديل ومواصفات القطعة وتوفرها، ونوضح أجرة الشغل وسعر القطعة والمدة المتوقعة قبل الموافقة. ما نضمن توفرها قبل التحقق."
  },
  {
    "q": "هل أنتم مركز صيانة معتمد من الشركات؟",
    "a": "لا، KCROC مختبر تصليح مستقل وليس مركزًا معتمدًا من Dell أو HP أو Lenovo أو ASUS أو Acer أو MSI أو Microsoft. راجع شروط ضمان الشركة قبل الموافقة على التصليح."
  },
  {
    "q": "هل تصليح الهاردوير يشمل استرجاع البيانات؟",
    "a": "عادةً فحص الهاردوير ما يحتاج مسح التخزين. خذ نسخة احتياطية إذا تقدر؛ أي تنزيل ويندوز أو عمل على التخزين ممكن يأثر على الملفات يحتاج موافقتك. ما نضمن بقاء البيانات، وما نقدم استرجاع البيانات المتخصص."
  }
];
export function laptopExtraOfferCatalog(locale: 'en' | 'ar') {
  return { '@type': 'OfferCatalog', name: locale === 'ar' ? 'أسعار إرشادية إضافية لتصليح اللابتوب' : 'Additional laptop repair guide prices', itemListElement: LAPTOP_EXTRA_PRICE_ROWS.map(row => ({ '@type': 'Offer', name: row[locale].name, description: row[locale].scope + ' — ' + row[locale].price, priceCurrency: 'KWD', priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'KWD', minPrice: row.min, ...(row.max === null ? {} : { maxPrice: row.max }) } })) };
}

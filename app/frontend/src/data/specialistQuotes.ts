type Pair = [string, string];
type Quote = {
  action: Pair;
  prompt: Pair;
  price: Pair;
  send: Pair;
  // Same order as the four customer situations in specialistRepairs.
  advice: [Pair, Pair, Pair, Pair];
};

export const specialistQuotes: Record<string, Quote> = {
  'srv-macbook-motherboard': {
    action: ['Ask about my MacBook on WhatsApp', 'اسأل عن الماك بوك على واتساب'],
    prompt: ['What happens when you try to start your MacBook?', 'شنو يصير لما تحاول تشغّل الماك بوك؟'],
    price: ['The quote depends on the affected power circuit, the condition of the solder pads and whether the fault reaches more than one area. If a charger or port is the cause, we quote that separately.', 'السعر يعتمد على دائرة الباور المتضررة وحالة نقاط اللحام وإذا الضرر واصل لأكثر من مكان. إذا السبب الشاحن أو المدخل نعطيك سعره بروحه.'],
    send: ['Send the A-number from the base if visible. If liquid got inside, leave the MacBook off and unplugged.', 'دز رقم الموديل اللي يبدأ بحرف A من تحت الجهاز إذا واضح. إذا انكب عليه شي خلّه مطفي ومفصول عن الشاحن.'],
    advice: [
      ['Tell us the last time it powered on and whether the charger showed any light. We check the input path before tracing the board.', 'قول لنا متى آخر مرة اشتغل وهل لمبة الشاحن كانت تنوّر. نبدأ من مدخل الباور قبل تتبّع الدوائر.'],
      ['Mention which side still takes a charge. We compare the ports and their controller circuits with the same adapter.', 'أي جهة للحين تقبل الشحن؟ نقارن المنافذ ودوائر التحكم بنفس الشاحن.'],
      ['Was there a startup sound, logo or keyboard light? The last visible sign tells us where to start testing.', 'طلع صوت تشغيل أو شعار أو إضاءة بالكيبورد؟ آخر علامة تساعدنا نحدد من وين نبدأ الفحص.'],
      ['Tell us which part was changed. We inspect that area and its connectors before quoting more work.', 'دز لنا شنو تبدّل. نفحص مكان الشغل والتوصيلات قبل ما نسعّر أي شغل إضافي.']
    ]
  },
  'srv-gaming-upgrade': {
    action: ['Check my upgrade on WhatsApp', 'تأكد من توافق القطع على واتساب'],
    prompt: ['What do you want to improve in your gaming PC?', 'شنو تبي تطوّر بالبي سي؟'],
    price: ['Keeping the motherboard can save the cost of a platform change. We separate installation and testing from the cost of any new CPU, memory, storage or cooling parts.', 'إذا نقدر نحتفظ بالمذربورد ممكن توفر تكلفة تغيير المنصة. نفصّل أجرة التركيب والاختبار عن سعر المعالج والرام والتخزين والتبريد.'],
    send: ['Send a photo of the parts list or the CPU and motherboard names, your main game, screen resolution and budget in KD.', 'دز صورة قائمة القطع أو اسم المعالج والمذربورد مع اللعبة ودقة الشاشة وميزانيتك بالدينار.'],
    advice: [
      ['Name one game and the scene that stutters. We compare frame times at the same settings before recommending a CPU or cooling change.', 'اذكر لعبة ومشهد يقطّع معاك. نقارن وقت الإطارات بنفس الإعدادات قبل اقتراح تغيير المعالج أو التبريد.'],
      ['Tell us your RAM capacity and what runs alongside the game. We check memory use and free slots before pricing a kit.', 'جم حجم الرام وشنو تشغّل مع اللعبة؟ نفحص الاستخدام والفتحات الفاضية قبل تسعير طقم جديد.'],
      ['Send the board model and the processor you want. We check socket, firmware support and cooler fit before you order.', 'دز موديل البورد والمعالج اللي تبيه. نراجع السوكت ودعم البيوس وتركيب المبرد قبل الطلب.'],
      ['Share the exact part numbers, including the power supply. We flag incompatible parts and quote fitting and stability testing.', 'دز أرقام القطع مع الباور سبلاي. نوضح لك أي تعارض ونسعّر التركيب واختبار الثبات.']
    ]
  },
  'srv-laptop-ports': {
    action: ['Send a port photo on WhatsApp', 'دز صورة المنفذ على واتساب'],
    prompt: ['Which laptop connection is giving you trouble?', 'شنو مشكلة المنفذ باللابتوب؟'],
    price: ['A plug-in port board, a soldered USB socket and a torn HDMI mounting pad involve different work. A photo helps identify the part. We confirm the cost after checking the contacts underneath.', 'بورد المنافذ المنفصل يختلف عن سوكت USB ملحوم أو نقاط تثبيت HDMI مقلوعة. الصورة تساعدنا نحدد القطعة ونأكد التكلفة عقب فحص التوصيلات تحتها.'],
    send: ['Send a close photo of the empty port and a wider photo showing which side of the laptop it is on. No need to insert a cable.', 'دز صورة قريبة للمنفذ وهو فاضي وصورة أبعد تبيّن أي جهة باللابتوب. ما يحتاج تدخل كيبل.'],
    advice: [
      ['Leave that socket unused. A photo taken straight on helps us distinguish a broken insert from damage to the frame.', 'لا تستخدم هالمنفذ. صورة من جدام تبيّن إذا الكسر بالقطعة الداخلية أو بالإطار.'],
      ['Tell us which accessory charges but does not appear in Windows. We check the data contacts and controller as well as the socket.', 'شنو الملحق اللي يشحن بس ما يطلع بويندوز؟ نفحص أطراف البيانات والمتحكم مع السوكت.'],
      ['Mention whether the same display and cable work with another device. We inspect the HDMI anchors and signal connections.', 'قول لنا إذا نفس الشاشة والكيبل يشتغلون على جهاز ثاني. نفحص تثبيت HDMI وتوصيلات الإشارة.'],
      ['Point out the working and failed ports in a photo. This helps identify whether they share a replaceable side board.', 'حدد المنفذ السليم والخربان بالصورة عشان نشوف إذا يركبون على نفس البورد الجانبي.']
    ]
  },
  'srv-all-in-one': {
    action: ['Send my PC model on WhatsApp', 'دز موديل الكمبيوتر على واتساب'],
    prompt: ['What does your all-in-one PC do at startup?', 'شنو يصير أول ما تشغّل الكمبيوتر المدمج؟'],
    price: ['Access varies by model. Some units open from the back, while others require panel removal. We identify the access method and price the confirmed fault, whether it involves power, storage or the built-in screen.', 'طريقة الفك تختلف حسب الموديل. أجهزة تنفتح من الخلف وأجهزة لازم نفك الشاشة أول. نحدد طريقة الفك ونسعّر العطل سواء بالباور أو التخزين أو الشاشة المدمجة.'],
    send: ['Send the brand and model from the rear label. Hide the serial number. Mention whether there is an external power adapter.', 'دز اسم الشركة والموديل من الملصق الخلفي وغطّ الرقم التسلسلي. قول لنا إذا فيه محول كهربا خارجي.'],
    advice: [
      ['Mention any startup sound or faint picture. We check for signs of a successful boot before quoting a replacement display.', 'في صوت تشغيل أو صورة خفيفة؟ نتأكد إذا الجهاز يقلع قبل تسعير شاشة بديلة.'],
      ['A photo of the adapter label, if fitted, helps us check the power source before opening the computer.', 'إذا فيه محول خارجي دز صورة بياناته عشان نفحص مصدر الكهرباء قبل فتح الجهاز.'],
      ['Send the exact message under the logo. We check drive detection and startup settings before discussing storage work.', 'دز صورة الرسالة تحت الشعار. نفحص تعرف الجهاز على القرص وإعدادات الإقلاع قبل اقتراح شغل بالتخزين.'],
      ['Tell us roughly how long it runs. Fan speed, blocked vents and heatsink contact are checked before quoting a fan.', 'تقريباً جم دقيقة يشتغل؟ نفحص سرعة المروحة وفتحات الهوا وتلامس المشتت قبل تسعير مروحة.']
    ]
  },
  'srv-gaming-case': {
    action: ['Check my new case on WhatsApp', 'تأكد من مقاس الكيس على واتساب'],
    prompt: ['Why are you moving your PC to another case?', 'ليش تبي تنقل قطع البي سي لكيس ثاني؟'],
    price: ['The labour quote depends on how much needs to come apart, including the cooler, drives and fan controllers. We list any required brackets, cables or adapters separately before the transfer.', 'أجرة النقل تعتمد على القطع اللي تحتاج فك مثل المبرد والأقراص ومتحكمات المراوح. نوضح تكلفة القواعد والأسلاك والوصلات المطلوبة قبل النقل.'],
    send: ['Send the current PC model or an interior photo, plus the name or product link of the new case. We can check fit before you buy.', 'دز موديل الجهاز أو صورة من داخل الكيس مع اسم الكيس الجديد أو رابط المنتج. نراجع المقاسات قبل لا تشتري.'],
    advice: [
      ['Show the damage from outside. Tell us if the PC was dropped so we can check component mounts before moving parts.', 'صوّر الضرر من برّه. إذا الجهاز طاح قول لنا عشان نفحص تثبيت القطع قبل النقل.'],
      ['Send the cooler model. We compare tower height or radiator and fan thickness with the available space.', 'دز موديل المبرد. نقارن ارتفاعه أو سماكة الرديتر والمراوح بالمساحة المتوفرة.'],
      ['Send the motherboard size, power supply model and expansion card length if known. A compact case can limit all three.', 'دز مقاس المذربورد وموديل الباور وطول الكرت إذا تعرفه. الكيس الصغير ممكن يحد المساحة للثلاثة.'],
      ['List the front ports and fans you want to use. We check internal headers and controller compatibility before assembly.', 'اذكر المنافذ الأمامية والمراوح اللي تبيها. نطابق التوصيلات الداخلية والمتحكم قبل التجميع.']
    ]
  },
  'srv-touchpad': {
    action: ['Ask about my touchpad on WhatsApp', 'اسأل عن التاتش باد على واتساب'],
    prompt: ['What changed on your laptop touchpad?', 'شنو تغيّر بالتاتش باد؟'],
    price: ['The price depends on whether the fault is in a cable, a separate touchpad or a complete palm rest. We check the part number and explain what needs replacing before you order.', 'التكلفة تعتمد إذا العطل بالفلاتة أو التاتش باد بروحه أو مسند اليد كامل. نطابق رقم القطعة ونوضح شنو يحتاج تبديل قبل الطلب.'],
    send: ['Send the model and a side photo if the pad is raised. If it is lifting, stop using and charging the laptop. Do not press it down.', 'دز الموديل وصورة من الجنب إذا التاتش باد مرتفع. بهالحالة وقف الاستخدام والشحن ولا تضغط عليه.'],
    advice: [
      ['Tell us if the cursor ever comes back after startup. We check Windows detection and the ribbon connection before ordering a part.', 'يرجع المؤشر يشتغل عقب التشغيل؟ نفحص تعرف ويندوز وتوصيل الفلاتة قبل طلب قطعة.'],
      ['Mention which side sticks and whether tapping still works. We compare the click mechanism with the palm rest alignment.', 'أي جهة تعلق وهل اللمس يشتغل؟ نقارن آلية الضغط مع وضعية مسند اليد.'],
      ['Tell us whether single-finger movement works. We check gesture settings and driver support before considering replacement.', 'الحركة بإصبع واحد تشتغل؟ نراجع إعدادات الإيماءات ودعم التعريف قبل التفكير بالتبديل.'],
      ['Stop using and charging the laptop. A swollen battery can push the pad up. Leave it unpressed and call us before arranging transport.', 'وقف استخدام اللابتوب وشحنه. ممكن البطارية المنتفخة ترفع التاتش باد. لا تضغط عليه واتصل فينا قبل ترتيب النقل.']
    ]
  }
};

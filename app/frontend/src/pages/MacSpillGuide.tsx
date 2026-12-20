import React from 'react';

export default function MacSpillGuide({ ar }: { ar: boolean }) {
  const t = (en: string, arabic: string) => ar ? arabic : en;
  const money = (value: string) => <><bdi dir="ltr">{value}</bdi> {t('KWD', 'د.ك')}</>;
  const prices = [
    [t('Initial inspection', 'الفحص الأولي'), money('0'),
      t('We isolate the battery, open the MacBook and check for corrosion and shorts under magnification.', 'نفصل البطارية ونفحص داخل الجهاز تحت التكبير عشان نحدد أماكن التآكل وأي قصر كهربائي.'),
      t('Free inspection and a written quote before paid work.', 'الفحص مجاني ونعطيك عرض مكتوب قبل أي شغل مدفوع.')],
    [t('1. Local cleaning', '١. تنظيف موضعي'), <>{t('From', 'من')} {money('35')}</>,
      t('Residue around the keyboard, trackpad cable or port connectors, with no confirmed board power fault.', 'رواسب حول الكيبورد أو كيبل التراك باد أو المداخل، من غير عطل مؤكد بدوائر التغذية.'),
      t('Replacement cables, keys or assemblies cost extra if needed.', 'إذا احتجنا نبدّل كيبل أو كيبورد أو تراك باد نحسب القطعة بروحها.')],
    [t('2. Logic board cleaning', '٢. تنظيف المذربورد'), money('45–65'),
      t('Residue or oxidation on the removed board. We choose targeted or ultrasonic cleaning where suitable for the components.', 'إذا لقينا رواسب أو تأكسد على اللوحة عقب فكها، نختار تنظيف موضعي أو بالموجات فوق الصوتية حسب المكونات.'),
      t('After cleaning and drying, we retest the affected circuits.', 'عقب التنظيف والتجفيف نعيد فحص الدوائر المتأثرة.')],
    [t('3. Circuit repair', '٣. تصليح الدوائر'), money('45–100+'),
      t('Micro-soldering for damaged traces, shorted capacitors, fuses or charging and backlight components on the original board.', 'لحام دقيق لإصلاح المسارات أو تبديل مكثف فيه شورت أو فيوز تالف أو مكونات بدائرة الشحن أو الإضاءة.'),
      t('If repair is impractical, No Fix, No Fee applies under our policy.', 'إذا ما قدرنا نصلّحها، تنطبق سياسة «إذا ما صلحنا ما تدفع».')],
  ];
  const checks = [
    [t('No power or charging', 'ما يشتغل أو ما يشحن'), t('We follow the USB-C or MagSafe 3 input through protection components and charging controllers to the main power rails, looking for shorts or abnormal current draw.', 'نتتبع مسار الشحن من مدخل USB-C أو MagSafe 3 مروراً بقطع الحماية وشريحة الشحن لخطوط التغذية الرئيسية ونقيس إذا فيه شورت أو سحب غير طبيعي.')],
    [t('Black or dim Retina display', 'شاشة ريتنا سودا أو إضاءتها ضعيفة'), t('A startup sound with a dark screen can point to more than a damaged panel. We inspect display pins, the eDP cable path and the backlight driver before quoting a screen.', 'إذا تسمع صوت التشغيل والشاشة سودا، نفحص أطراف الموصل ومسار كيبل الشاشة ودائرة الإضاءة الخلفية قبل ما نعطيك سعر تبديل الشاشة.')],
    [t('Sticky keys or a dead trackpad', 'الأزرار تلصق أو التراك باد ما يستجيب'), t('We trace sugary deposits through the keyboard matrix and check the Touch ID connector and Force Touch trackpad flex for corrosion or intermittent contact.', 'نتتبع رواسب السكر عند مسارات الكيبورد ونفحص موصل البصمة وكيبل التراك باد عشان نعرف إذا فيه تآكل أو تماس متقطع.')],
    [t('Repair the original board or replace it?', 'نصلّح المذربورد الأصلية أو نبدّلها؟'), t('On Apple silicon, memory and storage are tied to the board. For a localised fault, compare the cost of repairing that circuit with an out-of-warranty replacement. Widespread corrosion may make replacement more reliable.', 'بأجهزة آبل سيليكون، الذاكرة والتخزين مرتبطين باللوحة. إذا العطل بمسار واحد قارن سعر تصليحه بسعر التبديل خارج الضمان. إذا التآكل منتشر ممكن يكون التبديل أضمن.')],
  ];
  const models = [
    ['MacBook Air 13″ / 15″', 'M1 (A2337) · M2 (A2681, A2941) · M3 (A3113, A3114) · M4 (A3240, A3241) · M5', t('Under the keyboard and speaker openings, near the board and battery connector.', 'تحت الكيبورد وفتحات السماعات وعند اللوحة وموصل البطارية.')],
    ['MacBook Pro 14″ / 16″', 'M1–M5 · A2442, A2485, A2779, A2780, A2918, A2992, A2991', t('Charging ports, keyboard deck, hinge vents and display connector.', 'مداخل الشحن وسطح الكيبورد وفتحات المفصل وموصل الشاشة.')],
    ['MacBook Pro 13″', 'M1 / M2 (A2338) · Intel (A1706, A1708, A1989, A2159, A2251, A2289)', t('Keyboard flex, Touch Bar where fitted and the USB-C controller area.', 'كيبل الكيبورد وشريط اللمس إذا موجود ومنطقة شريحة الشحن.')],
    ['MacBook Air 13″', 'Intel · A1932, A2179', t('Trackpad cable, backlight connector and port area.', 'كيبل التراك باد وموصل الإضاءة ومنطقة المداخل.')],
  ];

  return <section className="kcroc-repair-premium spill-guide" aria-labelledby="mac-spill-pricing">
    <div className="kcroc-repair-container">
      <h2 id="mac-spill-pricing">{t('MacBook liquid damage repair cost in Kuwait', 'كم يكلف تصليح الماك بوك عقب انسكاب ماي بالكويت؟')}</h2>
      <p>{t('The general spill repair guide is', 'السعر الإرشادي لمعالجة أضرار السوائل')} {money('35–90+')}. {t('If the board needs circuit repair, use the third tier. We quote one total without adding the tiers together.', 'إذا احتاجت اللوحة تصليح دوائر شوف المستوى الثالث. نعطيك سعر واحد وما نجمع أسعار المستويات.')}</p>
      <div className="spill-scroll" role="region" tabIndex={0} aria-labelledby="mac-spill-pricing">
        <table aria-labelledby="mac-spill-pricing">
          <thead><tr>{[t('Work', 'الشغل'), t('Guide price', 'السعر الإرشادي'), t('What we find and check', 'شنو نفحص'), t('Before you approve', 'قبل موافقتك')].map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{prices.map(([name, price, scope, note]) => <tr key={String(name)}><th scope="row">{name}</th><td className="spill-price">{price}</td><td>{scope}</td><td>{note}</td></tr>)}</tbody>
        </table>
      </div>
      <p>{t('Your quote depends on the model and how far the spill spread. We list any replacement keyboard, battery, display or trackpad separately for approval.', 'السعر يعتمد على الموديل ووين وصل السائل. إذا احتجنا نبدّل الكيبورد أو البطارية أو الشاشة أو التراك باد نوضح سعر القطعة قبل موافقتك.')}</p>
      <h2>{t('What the symptoms tell us at the bench', 'شنو نفحص حسب العطل؟')}</h2>
      <div className="spill-checks">{checks.map(([name, copy]) => <div key={name}><h3>{name}</h3><p>{copy}</p></div>)}</div>
      <h2 id="spill-models">{t('MacBook Air and Pro models we inspect', 'موديلات ماك بوك إير وبرو اللي نفحصها')}</h2>
      <div className="spill-scroll" role="region" tabIndex={0} aria-labelledby="spill-models">
        <table aria-labelledby="spill-models">
          <thead><tr>{[t('Model', 'الموديل'), t('Generations and example A-numbers', 'الأجيال وأمثلة لأرقام الموديلات'), t('Where we look for residue', 'وين ندوّر على الرواسب')].map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{models.map(([name, codes, area]) => <tr key={name}><th scope="row"><bdi dir="ltr">{name}</bdi></th><td><bdi dir="ltr">{codes}</bdi></td><td>{area}</td></tr>)}</tbody>
        </table>
      </div>
      <p>{t('The A-number is printed underneath. Leave the MacBook off. We verify the exact board revision and compatible parts during free inspection. Listing a model does not imply parts are in stock.', 'رقم الموديل مكتوب تحت الجهاز. خلّه مطفي. بالفحص المجاني نتأكد من إصدار اللوحة والقطع المتوافقة. وجود الموديل بالجدول ما يعني إن قطعه متوفرة.')}</p>
      <h2>{t('Free pickup across Kuwait or drop-off in Hawalli', 'استلام وتوصيل مجاني بكل الكويت أو سلّمنا الجهاز بحولي')}</h2>
      <p>{t('Our only lab is in Hawalli, Ibn Khaldoun Street, Al Mullah Complex, basement, Shop 19. Open daily from 10 am to 10 pm.', 'مختبرنا الوحيد بحولي، شارع ابن خلدون، مجمع الملا، السرداب، محل 19. يومياً من 10 الصبح إلى 10 بالليل.')}</p>
      <p>{t('We collect and return your MacBook free across Kuwait, including Salmiya, Kuwait City, Jabriya, Mishref, Sabah Al Salem, Farwaniya, Shuwaikh, Fahaheel, Mangaf, Mahboula, Ahmadi and Jahra.', 'نستلم جهازك من البيت ونصلحه بمختبرنا في حولي ونرجعه لك. الاستلام والتوصيل مجاني بكل الكويت، منها السالمية والعاصمة والجابرية ومشرف وصباح السالم والفروانية والشويخ والفحيحيل والمنقف والمهبولة والأحمدي والجهراء.')}</p>
    </div>
  </section>;
}

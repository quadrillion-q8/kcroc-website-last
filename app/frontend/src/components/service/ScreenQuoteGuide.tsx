const families = [
  ['Dell', 'Inspiron, Latitude, Vostro, XPS, G Series, Alienware'],
  ['HP', 'Pavilion, ProBook, EliteBook, Envy, Spectre, Victus, OMEN, ZBook'],
  ['Lenovo', 'IdeaPad, ThinkPad, ThinkBook, Yoga, LOQ, Legion'],
  ['ASUS', 'VivoBook, Zenbook, TUF Gaming, ROG'],
  ['Acer', 'Aspire, Swift, Nitro, Predator'],
  ['MSI', 'Modern, Prestige, Katana, Cyborg, Stealth'],
];

const checks = {
  en: [
    ['A crack with ink-like patches', 'Inspect the panel, bezel and hinges. A fractured panel usually needs replacement.'],
    ['Lines change as the lid moves', 'Check the eDP cable and connectors near the hinge before ordering a panel.'],
    ['A faint picture on an LCD', 'Test the backlight, fuse and driver. A motherboard circuit fault may be repairable.'],
    ['Picture works but touch fails', 'Test the digitizer. The model determines whether the touch layer can be replaced separately.'],
  ],
  ar: [
    ['كسر وبقع تشبه الحبر', 'نفحص الشاشة والإطار والمفصلات. إذا لوحة العرض مكسورة، غالباً تحتاج تبديل.'],
    ['الخطوط تتغيّر مع حركة الغطا', 'نفحص كابل الشاشة وموصلاته عند المفصلة قبل طلب شاشة جديدة.'],
    ['الصورة خافتة على شاشة LCD', 'نفحص الإضاءة الخلفية والفيوز ودائرة التشغيل. إذا العطل باللوحة الأم، ممكن نصلّح الدائرة.'],
    ['الصورة شغّالة بس اللمس ما يستجيب', 'نفحص طبقة اللمس. حسب الموديل، ممكن تتبدّل بروحها أو مع الشاشة كاملة.'],
  ],
};

export function ScreenQuoteGuide({ locale, href }: { locale: 'en' | 'ar'; href: string }) {
  const ar = locale === 'ar';
  return (
    <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 text-slate-950 sm:p-8">
      <h2 className="text-2xl font-bold">{ar ? 'شنو ترسل لنا على واتساب؟' : 'What to send for a screen repair quote'}</h2>
      <ol className="my-4 list-decimal space-y-1 ps-6">
        <li>{ar ? 'صورة ملصق الموديل أسفل اللابتوب. لأجهزة HP نحتاج رقم المنتج، ولأجهزة Lenovo رقم MTM إذا موجود.' : 'Photograph the model label underneath the laptop. Include the HP product number or Lenovo MTM if shown.'}</li>
        <li>{ar ? 'صورة تبين الكسر أو الخطوط. إذا الشاشة سوداء، اذكر إذا تبين صورة خافتة.' : 'Photograph the fault. For a black screen, tell us whether you can see a faint picture.'}</li>
        <li>{ar ? 'اسم منطقتك عشان نرتّب الاستلام المجاني لمختبر حولي.' : 'Include your Kuwait area so we can arrange free pickup to our Hawalli lab.'}</li>
      </ol>
      <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-xl bg-slate-950 px-5 font-bold text-white">{ar ? 'أرسل تفاصيل الشاشة على واتساب' : 'Send screen details on WhatsApp'}</a>
      <h3 className="mb-2 mt-6 text-xl font-bold">{ar ? 'متى تحتاج الشاشة تبديل؟' : 'When does the screen need replacing?'}</h3>
      <dl className="divide-y divide-slate-200">{checks[locale].map(([symptom, check]) => (
        <div key={symptom} className="grid gap-1 py-3 sm:grid-cols-[1fr_2fr] sm:gap-4">
          <dt className="font-bold">{symptom}</dt><dd>{check}</dd>
        </div>
      ))}</dl>
      <details className="mt-4 border-t border-slate-200 pt-4">
        <summary className="cursor-pointer font-bold">{ar ? 'موديلات لابتوبات ويندوز اللي نفحص شاشاتها' : 'Windows laptop model families we assess'}</summary>
        <p className="mt-3">{ar ? 'نطابق رقم القطعة والدقة والموصل واللمس قبل تأكيد السعر والتوفر.' : 'We match the panel part number, resolution, connector and touch support before confirming price and availability.'}</p>
        <table className="mt-3 w-full text-start text-sm"><tbody>{families.map(([brand, models]) => (
          <tr key={brand} className="border-t border-slate-200"><th scope="row" className="py-2 pe-3 text-start">{brand}</th><td dir="ltr" className="py-2 text-start">{models}</td></tr>
        ))}</tbody></table>
      </details>
    </section>
  );
}

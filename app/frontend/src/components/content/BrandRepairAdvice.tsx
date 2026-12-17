import { Link } from 'react-router-dom';
import { localizedSitePath } from '../../utils/locale';

const warrantyPages: Partial<Record<string, string>> = {
  'brand-hp': 'https://support.hp.com/emea_middle_east-en/check-warranty',
  'brand-lenovo': 'https://pcsupport.lenovo.com/kw/en/warranty-lookup',
  'brand-dell': 'https://www.dell.com/support/contents/en-kw/category/warranty',
  'brand-asus': 'https://www.asus.com/me-en/support/warranty-status-inquiry/',
};

type Props = { id: string; locale: 'en' | 'ar' };

export function WarrantyCheck({ id, locale }: Props) {
  const href = warrantyPages[id];
  if (!href) return null;
  return (
    <a href={href} data-brand-warranty={id} rel="noreferrer"
       className="inline-flex min-h-11 items-center font-semibold text-cyan-300 underline underline-offset-4 focus-visible:outline focus-visible:outline-2">
      {locale === 'ar' ? 'تحقّق من ضمانك على موقع الشركة' : 'Check coverage on the manufacturer’s site'}
    </a>
  );
}

export function BrandFaultAdvice({ id, locale }: Props) {
  const ar = locale === 'ar';
  const link = (path: string, en: string, arabic: string) => (
    <Link to={localizedSitePath(path, locale)} className="font-semibold text-cyan-300 underline underline-offset-4 focus-visible:outline focus-visible:outline-2">
      {ar ? arabic : en}
    </Link>
  );

  const charging = link('/laptop-plugged-in-not-charging', 'charging checks', 'فحص مشكلة الشحن');
  const battery = link('/battery-replacement-kuwait', 'battery replacement prices', 'أسعار تبديل البطارية');
  const display = link('/laptop-black-screen-kuwait', 'black screen checks', 'فحص الشاشة السوداء');
  const power = link('/laptop-wont-turn-on', 'no signs of power', 'ما يشتغل');
  const heat = link('/laptop-overheating-kuwait', 'overheating', 'ارتفاع الحرارة');
  const gaming = link('/gaming-laptop-repair-kuwait', 'gaming laptop diagnosis', 'فحص لابتوب الألعاب');

  switch (id) {
    case 'brand-hp':
      return ar
        ? <>إذا لابتوب <bdi>HP</bdi> يشتغل على الشاحن ونسبة البطارية ثابتة، ابدأ بخطوات {charging}. إذا تأكدت إن البطارية تحتاج تبديل، شوف {battery} ودز لنا رقم المنتج عشان نطابق القطعة.</>
        : <>If your HP runs on the adapter but the battery percentage stays flat, start with the {charging}. If the battery needs replacing, compare {battery} and send the HP product number so we can match the part.</>;
    case 'brand-lenovo':
      return ar
        ? <>إذا لابتوب لينوفو {power}، قل لنا إذا لمبة التشغيل تنوّر. إذا المروحة تشتغل بس ما تطلع صورة، شوف خطوات {display}. دز لنا الموديل الكامل لأن اسم السلسلة بروحه ما يكفي لمطابقة القطع.</>
        : <>Does your ThinkPad or IdeaPad show {power} at all? If the fan runs but the display stays dark, start with the {display}. Include the full model when you ask for a quote so we can match the parts.</>;
    case 'brand-dell':
      return ar
        ? <>إذا طلع لك تنبيه إن لابتوب ديل ما تعرّف على الشاحن، دز لنا نص التنبيه وقدرة الشاحن بالواط. ابدأ بخطوات {charging} قبل طلب بطارية. وإذا الجهاز يشتغل بدون صورة، راجع خطوات {display}.</>
        : <>If your Dell reports an unrecognized adapter, send the exact warning and the wattage on the charger label. Follow the {charging} before ordering a battery. If it starts without a picture, use the {display}.</>;
    case 'brand-asus':
      return ar
        ? <>إذا جهاز <bdi>ROG</bdi> أو <bdi>TUF</bdi> يطفي وقت اللعب، قل لنا شنو اللعبة ومتى يطفي. راجع علامات {heat} أو اطلب {gaming} إذا المشكلة تتكرر مع أكثر من لعبة.</>
        : <>If your ROG or TUF shuts down during a game, tell us which game and how long it runs before shutdown. Check for signs of {heat} or request {gaming} if it happens across several games.</>;
    default:
      return ar ? <>اختَر العطل الأقرب لمشكلة جهازك وشوف شلون نفحصه.</> : <>Choose the symptom that best matches what you see on your laptop.</>;
  }
}

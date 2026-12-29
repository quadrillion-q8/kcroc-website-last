import { BookOpen, Cpu, MapPin, Newspaper, Tag, Wrench, Info, Stethoscope, Images } from 'lucide-react';
import { localizedSitePath, isArabicPath } from '../../utils/locale';
import type { MenuCopy, MenuItem, MenuSection } from './types';

const icons = { book: BookOpen, laptop: Cpu, pin: MapPin, news: Newspaper, price: Tag, wrench: Wrench, info: Info, diagnosis: Stethoscope, gallery: Images };
type Group = {
  label: string; icon: keyof typeof icons; allLabel: string; subtitle: string;
  sections: { heading: [string, string]; items: { slug: string; title: string; ar: string; id?: string }[] }[];
};

// Order reflects repair intent. Keep paired labels together and resolve language twins only once.
const groups = {
  services: {
    label: 'Services', icon: 'wrench', allLabel: 'All repair services', subtitle: 'Choose your device or the part you need.',
    sections: [
      { heading: ['Laptops', 'اللابتوبات'], items: [
        { slug: 'laptop-repair-kuwait', title: 'Laptop repair', ar: 'تصليح لابتوب' },
        { slug: 'laptop-screen-repair-kuwait', title: 'Screen repair', ar: 'تصليح الشاشة' },
        { slug: 'battery-replacement-kuwait', title: 'Battery replacement', ar: 'تبديل البطارية' },
        { slug: 'laptop-charging-port-repair-kuwait', title: 'Charging port', ar: 'مدخل الشحن' },
        { slug: 'laptop-liquid-damage-repair-kuwait', title: 'Liquid damage', ar: 'تصليح أضرار السوائل' },
        { slug: 'laptop-keyboard-replacement-kuwait', title: 'Keyboard', ar: 'تبديل الكيبورد' },
        { slug: 'laptop-hinge-repair-kuwait', title: 'Hinges', ar: 'تصليح المفصلات' },
        { slug: 'laptop-touchpad-replacement-kuwait', title: 'Touchpad', ar: 'تبديل التاتش باد' },
        { slug: 'laptop-charger-replacement-kuwait', title: 'Charger', ar: 'تبديل الشاحن' },
        { slug: 'laptop-usb-hdmi-port-replacement-kuwait', title: 'USB & HDMI ports', ar: 'مداخل USB وHDMI' },
      ] },
      { heading: ['MacBook', 'ماك بوك'], items: [
        { slug: 'macbook-repair-kuwait', title: 'MacBook repair', ar: 'تصليح ماك بوك' },
        { slug: 'macbook-screen-replacement-kuwait', title: 'MacBook screen', ar: 'شاشة ماك بوك' },
        { id: 'macbook_battery_replacement', slug: 'macbook-battery-replacement-kuwait', title: 'MacBook Battery Replacement', ar: 'تبديل بطارية ماك بوك' },
        { slug: 'macbook-charging-port-repair-kuwait', title: 'MacBook charging port', ar: 'مدخل شحن الماك بوك' },
        { slug: 'macbook-motherboard-repair-kuwait', title: 'MacBook motherboard', ar: 'مذربورد الماك بوك' },
        { slug: 'macbook-keyboard-trackpad-replacement-kuwait', title: 'Keyboard & trackpad', ar: 'الكيبورد والتراك باد' },
        { slug: 'macbook-liquid-damage-repair-kuwait', title: 'MacBook liquid damage', ar: 'أضرار السوائل بالماك بوك' },
      ] },
      { heading: ['Cooling', 'التبريد'], items: [
        { slug: 'laptop-cleaning-thermal-paste-kuwait', title: 'Laptop cleaning & thermal paste', ar: 'تنظيف اللابتوب وتبديل المعجون' },
        { slug: 'laptop-fan-replacement-kuwait', title: 'Laptop fan', ar: 'تبديل مروحة اللابتوب' },
        { slug: 'gaming-laptop-cleaning-kuwait', title: 'Gaming laptop cleaning', ar: 'تنظيف لابتوب قيمنق' },
        { slug: 'gaming-pc-cleaning-kuwait', title: 'Gaming PC cleaning', ar: 'تنظيف بي سي قيمنق' },
      ] },
      { heading: ['Desktop & gaming', 'المكتبي والقيمنق'], items: [
        { slug: 'gaming-pc-repair-kuwait', title: 'Gaming PC repair', ar: 'تصليح بي سي قيمنق' },
        { slug: 'gaming-laptop-repair-kuwait', title: 'Gaming laptop repair', ar: 'تصليح لابتوب قيمنق' },
        { slug: 'desktop-pc-repair-kuwait', title: 'Desktop PC repair', ar: 'تصليح كمبيوتر مكتبي' },
        { slug: 'all-in-one-computer-repair-kuwait', title: 'All-in-one PC', ar: 'كمبيوتر الكل في واحد' },
        { slug: 'gaming-pc-upgrade-kuwait', title: 'Gaming PC upgrades', ar: 'تطوير بي سي قيمنق' },
        { slug: 'pc-power-supply-replacement-kuwait', title: 'Power supply', ar: 'تبديل الباور سبلاي' },
        { slug: 'gaming-pc-case-replacement-kuwait', title: 'PC case replacement', ar: 'تبديل كيس الكمبيوتر' },
      ] },
      { heading: ['Components & software', 'القطع والبرامج'], items: [
        { slug: 'motherboard-repair-kuwait', title: 'Motherboard repair', ar: 'تصليح المذربورد' },
        { slug: 'ssd-ram-upgrade-kuwait', title: 'SSD & RAM upgrades', ar: 'ترقية SSD والرام' },
        { slug: 'windows-installation-kuwait', title: 'Windows installation', ar: 'تنزيل ويندوز' },
        { slug: 'bios-repair-kuwait', title: 'BIOS repair', ar: 'تصليح البيوس' },
        { slug: 'valorant-tpm-secure-boot-fix-kuwait', title: 'Valorant TPM & Secure Boot', ar: 'حل مشكلة TPM وSecure Boot بفالورانت' },
      ] },
    ],
  },
  problems: {
    label: 'Problems', icon: 'diagnosis', allLabel: 'Find your problem', subtitle: 'Start with what your computer does.',
    sections: [
      { heading: ['Power & startup', 'التشغيل والشحن'], items: [
        { slug: 'laptop-wont-turn-on', title: 'Laptop won’t turn on', ar: 'اللابتوب ما يشتغل' },
        { slug: 'laptop-black-screen-kuwait', title: 'Power on, black screen', ar: 'يشتغل بس الشاشة سودة' },
        { slug: 'laptop-plugged-in-not-charging', title: 'Plugged in, not charging', ar: 'الشاحن مشبوك وما يشحن' },
        { slug: 'windows-wont-boot-kuwait', title: 'Windows won’t start', ar: 'ويندوز ما يفتح' },
      ] },
      { heading: ['Heat & performance', 'الحرارة والأداء'], items: [
        { slug: 'laptop-overheating-kuwait', title: 'Laptop overheating', ar: 'اللابتوب يسخن' },
        { slug: 'laptop-running-very-slow', title: 'Slow laptop', ar: 'اللابتوب بطيء' },
        { slug: 'computer-freezing-crashing-kuwait', title: 'Freezes or crashes', ar: 'الجهاز يعلّق أو يطفي' },
        { slug: 'blue-screen-of-death-bsod-fix-kuwait', title: 'Blue screen errors', ar: 'الشاشة الزرقا' },
      ] },
      { heading: ['Damage & input', 'الكسر والسوائل والكيبورد'], items: [
        { slug: 'spilled-water-on-laptop', title: 'Spilled liquid', ar: 'انكب ماي على اللابتوب' },
        { slug: 'laptop-screen-cracked-kuwait', title: 'Cracked screen', ar: 'الشاشة مكسورة' },
        { slug: 'laptop-hinge-broken', title: 'Broken hinge', ar: 'المفصل مكسور' },
        { slug: 'laptop-keyboard-not-working', title: 'Keyboard not working', ar: 'الكيبورد ما يشتغل' },
      ] },
    ],
  },
  brands: {
    label: 'Brands', icon: 'laptop', allLabel: 'All laptop brands', subtitle: 'Find support for your laptop model.',
    sections: [
      { heading: ['Laptop repair by brand', 'تصليح حسب الماركة'], items: [
        { slug: 'dell-laptop-repair-kuwait', title: 'Dell', ar: 'ديل' },
        { slug: 'hp-laptop-repair-kuwait', title: 'HP', ar: 'إتش بي' },
        { slug: 'lenovo-laptop-repair-kuwait', title: 'Lenovo', ar: 'لينوفو' },
        { slug: 'asus-laptop-repair-kuwait', title: 'ASUS', ar: 'أسوس' },
        { slug: 'acer-laptop-repair-kuwait', title: 'Acer', ar: 'إيسر' },
        { slug: 'msi-laptop-repair-kuwait', title: 'MSI', ar: 'إم إس آي' },
      ] },
    ],
  },
  pricing: {
    label: 'Pricing', icon: 'price', allLabel: 'Pricing', subtitle: '',
    sections: [],
  },
  locations: {
    label: 'Service Areas', icon: 'pin', allLabel: 'Locations & Service Areas', subtitle: 'Find the Hawalli lab or arrange pickup.',
    sections: [
      { heading: ['Lab & nearby areas', 'المختبر والمناطق القريبة'], items: [
        { slug: 'location/hawalli', title: 'Hawalli lab', ar: 'مختبر حولي' },
        { slug: 'near-me', title: 'Repair near me', ar: 'تصليح قريب مني' },
        { slug: 'location/salmiya', title: 'Salmiya', ar: 'السالمية' },
        { slug: 'location/jabriya', title: 'Jabriya', ar: 'الجابرية' },
        { slug: 'location/bayan', title: 'Bayan', ar: 'بيان' },
        { slug: 'location/rumaithiya', title: 'Rumaithiya', ar: 'الرميثية' },
        { slug: 'location/mishref', title: 'Mishref', ar: 'مشرف' },
      ] },
      { heading: ['Kuwait City & suburbs', 'العاصمة وضواحيها'], items: [
        { slug: 'location/kuwait-city', title: 'Kuwait City', ar: 'مدينة الكويت' },
        { slug: 'location/abdullah-al-salem', title: 'Abdullah Al Salem', ar: 'ضاحية عبدالله السالم' },
        { slug: 'location/shuwaikh-residential', title: 'Shuwaikh Residential', ar: 'الشويخ السكنية' },
        { slug: 'location/adailiya', title: 'Adailiya', ar: 'العديلية' },
        { slug: 'location/nuzha', title: 'Nuzha', ar: 'النزهة' },
        { slug: 'location/shamiya', title: 'Shamiya', ar: 'الشامية' },
        { slug: 'location/kaifan', title: 'Kaifan', ar: 'كيفان' },
        { slug: 'location/yarmouk', title: 'Yarmouk', ar: 'اليرموك' },
        { slug: 'location/qortuba', title: 'Qortuba', ar: 'قرطبة' },
        { slug: 'location/surra', title: 'Surra', ar: 'السرة' },
      ] },
      { heading: ['Farwaniya & Jahra', 'الفروانية والجهراء'], items: [
        { slug: 'location/farwaniya', title: 'Farwaniya', ar: 'الفروانية' },
        { slug: 'location/jahra', title: 'Jahra', ar: 'الجهراء' },
        { slug: 'location/khaitan', title: 'Khaitan', ar: 'خيطان' },
        { slug: 'location/riggae', title: 'Riggae', ar: 'الرقعي' },
      ] },
      { heading: ['South & coast', 'الجنوب والساحل'], items: [
        { slug: 'location/ahmadi', title: 'Ahmadi', ar: 'الأحمدي' },
        { slug: 'location/fahaheel', title: 'Fahaheel', ar: 'الفحيحيل' },
        { slug: 'location/mangaf', title: 'Mangaf', ar: 'المنقف' },
        { slug: 'location/abu-halifa', title: 'Abu Halifa', ar: 'أبو حليفة' },
        { slug: 'location/mahboula', title: 'Mahboula', ar: 'المهبولة' },
        { slug: 'location/messila', title: 'Messila', ar: 'المسيلة' },
        { slug: 'location/mubarak-al-kabeer', title: 'Mubarak Al Kabeer', ar: 'مبارك الكبير' },
        { slug: 'location/sabah-al-salem', title: 'Sabah Al Salem', ar: 'صباح السالم' },
      ] },
    ],
  },
  about: {
    label: 'About', icon: 'info', allLabel: 'About KCROC', subtitle: 'Meet the team behind the repairs.',
    sections: [
      { heading: ['Workshop & support', 'المختبر والتواصل'], items: [
        { slug: 'gallery', title: 'Repair gallery', ar: 'صور التصليح' },
        { slug: 'contact', title: 'Contact us', ar: 'تواصل معانا' },
        { slug: 'faq', title: 'Frequently asked questions', ar: 'أسئلة متكررة' },
        { slug: 'privacy-security-kuwait', title: 'Privacy & security', ar: 'خصوصيتك وأمان جهازك' },
      ] },
    ],
  },
  guides: {
    label: 'Guides', icon: 'book', allLabel: 'Troubleshooting guides', subtitle: 'Step-by-step checks for hardware and Windows.',
    sections: [
      { heading: ['Laptop checks', 'فحص اللابتوب'], items: [
        { slug: 'guides/laptop-wont-turn-on', title: 'Laptop won’t start', ar: 'اللابتوب ما يشتغل' },
        { slug: 'guides/dell-laptop-overheating', title: 'Dell overheating', ar: 'حرارة لابتوب ديل' },
        { slug: 'guides/why-is-my-laptop-so-hot', title: 'Laptop temperatures', ar: 'حرارة اللابتوب' },
        { slug: 'guides/laptop-battery-warning-signs', title: 'Battery warning signs', ar: 'علامات تلف البطارية' },
        { slug: 'guides/bios-uefi-recovery-kuwait', title: 'BIOS & UEFI recovery', ar: 'استرجاع البيوس' },
        { slug: 'guides/bitlocker-recovery-key-after-bios-update', title: 'BitLocker after a BIOS update', ar: 'مفتاح BitLocker بعد تحديث البيوس' },
      ] },
      { heading: ['Windows & storage', 'ويندوز والتخزين'], items: [
        { slug: 'guides/windows-troubleshooting-complete-guide', title: 'Windows troubleshooting', ar: 'حل مشاكل ويندوز' },
        { slug: 'guides/ssd-not-detected-windows-11', title: 'SSD not detected', ar: 'ويندوز ما يتعرّف على SSD' },
        { slug: 'guides/windows-11-connected-to-wifi-but-no-internet', title: 'Wi-Fi with no internet', ar: 'الواي فاي مشبوك بس ما في نت' },
        { slug: 'guides/windows-11-wifi-keeps-disconnecting', title: 'Wi-Fi disconnects', ar: 'الواي فاي يفصل' },
        { slug: 'guides/windows-11-update-problems', title: 'Update failures', ar: 'مشاكل التحديث' },
        { slug: 'guides/windows-11-100-cpu-usage', title: 'CPU at 100%', ar: 'استخدام المعالج ١٠٠٪' },
        { slug: 'guides/windows-11-settings-tweaks', title: 'Windows 11 settings', ar: 'إعدادات ويندوز ١١' },
        { slug: 'guides/windows-11-background-services-audit', title: 'Background services', ar: 'خدمات الخلفية' },
        { slug: 'guides/windows-10-end-of-support', title: 'Windows 10 support', ar: 'دعم ويندوز ١٠' },
      ] },
      { heading: ['Gaming', 'القيمنق'], items: [
        { slug: 'guides/gaming-pc-not-turning-on-kuwait', title: 'PC won’t start', ar: 'البي سي ما يشتغل' },
        { slug: 'guides/gaming-pc-black-screen-no-display-kuwait', title: 'No display', ar: 'ما في صورة' },
        { slug: 'guides/gaming-gpu-artifacts-repair-kuwait', title: 'GPU artifacts', ar: 'تشويش كرت الشاشة' },
        { slug: 'guides/gaming-pc-random-shutdown-kuwait', title: 'Random shutdowns', ar: 'البي سي يطفي فجأة' },
        { slug: 'guides/windows-gaming-performance-stutter-fix', title: 'Game stutter', ar: 'تقطيع الألعاب' },
        { slug: 'guides/gaming-pc-optimization-2026', title: 'Gaming PC settings', ar: 'إعدادات بي سي القيمنق' },
        { slug: 'guides/windows-gaming-frame-time-stutter', title: 'Frame timing', ar: 'وقت عرض الفريمات' },
        { slug: 'guides/shader-compilation-stutter-windows', title: 'Shader compilation', ar: 'تقطيع تجميع الشيدرز' },
        { slug: 'guides/dpc-latency-gaming-stutter', title: 'DPC latency', ar: 'تأخير DPC' },
        { slug: 'guides/gamebar-presence-writer-fix', title: 'Game Bar issues', ar: 'مشاكل Game Bar' },
        { slug: 'guides/valorant-van-9001-9003', title: 'Valorant VAN 9001 / 9003', ar: 'أخطاء فالورانت 9001 و9003' },
      ] },
    ],
  },
  blog: {
    label: 'Blog', icon: 'book', allLabel: 'Repair blog', subtitle: 'Buying advice, upgrades and maintenance.',
    sections: [
      { heading: ['Buying & upkeep', 'الشراء والعناية'], items: [
        { slug: 'blog/laptop-buying-guide-kuwait-2026', title: 'Buying a laptop in Kuwait', ar: 'شلون تختار لابتوب بالكويت' },
        { slug: 'blog/how-often-clean-laptop-replace-thermal-paste-kuwait', title: 'When to clean a laptop', ar: 'متى تنظف اللابتوب؟' },
        { slug: 'blog/laptop-temperatures-kuwait-safe-cpu-gpu-temperatures', title: 'CPU & GPU temperatures', ar: 'حرارة المعالج وكرت الشاشة' },
        { slug: 'blog/how-to-protect-laptop-screen', title: 'Protecting the screen', ar: 'حماية الشاشة' },
        { slug: 'blog/laptop-repair-kuwait-2026', title: 'Repair options in Kuwait', ar: 'خيارات التصليح بالكويت' },
      ] },
      { heading: ['PC performance', 'أداء الكمبيوتر'], items: [
        { slug: 'blog/why-is-my-laptop-so-slow', title: 'Why laptops slow down', ar: 'ليش اللابتوب يبطّئ؟' },
        { slug: 'blog/why-8gb-ram-is-no-longer-enough-for-windows-11', title: 'Is 8 GB enough?', ar: 'تكفي ٨ جيجا رام؟' },
        { slug: 'blog/windows-11-100-disk-usage-causes-solutions', title: 'Disk usage at 100%', ar: 'استخدام القرص ١٠٠٪' },
        { slug: 'blog/intel-core-ultra-vs-amd-ryzen-ai', title: 'Core Ultra vs Ryzen AI', ar: 'مقارنة Core Ultra وRyzen AI' },
        { slug: 'blog/pc-gaming-graphics-settings-better-visuals-fps', title: 'Game graphics settings', ar: 'إعدادات الجرافيكس' },
        { slug: 'blog/gaming-pc-mistakes-kuwait', title: 'Gaming PC mistakes', ar: 'أخطاء تجميع البي سي' },
        { slug: 'blog/gaming-pc-cooling', title: 'Gaming PC cooling', ar: 'تبريد البي سي' },
        { slug: 'blog/10-reasons-why-people-are-dumping-windows-11', title: 'Windows 11 concerns', ar: 'ملاحظات على ويندوز ١١' },
      ] },
    ],
  },
  news: {
    label: 'News', icon: 'news', allLabel: 'Technology news', subtitle: 'Windows, hardware and gaming updates.',
    sections: [
      { heading: ['Updates', 'المستجدات'], items: [
        { slug: 'news/micron-mobile-nand-laptop-ssd-upgrade', title: 'Micron NAND & laptop SSDs', ar: 'ذاكرة Micron وأقراص SSD' },
        { slug: 'news/windows-11-boot-loop-after-update-pxhlpa64', title: 'Windows update boot loop', ar: 'تكرار الإقلاع بعد التحديث' },
        { slug: 'news/apple-m6-macbook-pro-imac-official-specs', title: 'Apple M6 specifications', ar: 'مواصفات Apple M6' },
        { slug: 'news/nvidia-dlss-5-neural-rendering-explained', title: 'NVIDIA DLSS 5', ar: 'تقنية NVIDIA DLSS 5' },
        { slug: 'news/ibm-quantum-system-two-nighthawk-r2-chicago', title: 'IBM Quantum System Two', ar: 'كمبيوتر IBM الكمي' },
        { slug: 'news/microsoft-windows-surface-event-october-7-2026', title: 'Windows & Surface event', ar: 'مؤتمر ويندوز وسيرفس' },
        { slug: 'news/windows-11-26h2-iso-released', title: 'Windows 11 26H2 ISO', ar: 'ملف ويندوز ١١ 26H2' },
      ] },
      { heading: ['Topics', 'المواضيع'], items: [
        { slug: 'news?category=windows', title: 'Windows', ar: 'ويندوز' },
        { slug: 'news?category=hardware', title: 'Hardware', ar: 'الهاردوير' },
        { slug: 'news?category=gaming', title: 'Gaming technology', ar: 'تقنيات القيمنق' },
        { slug: 'news?category=apple', title: 'Apple & Mac', ar: 'أبل وماك' },
        { slug: 'news?category=ai', title: 'AI & PCs', ar: 'الذكاء الاصطناعي والكمبيوتر' },
      ] },
    ],
  },
  gallery: { label: 'Gallery', icon: 'gallery', allLabel: 'Gallery', subtitle: '', sections: [] },
} satisfies Record<string, Group>;

type Key = keyof typeof groups;
const arabic: Record<`nav_${Key}`, Omit<MenuCopy, 'allHref'> & { label: string }> = {
  nav_services: { label: 'الخدمات', allLabel: 'كل خدمات التصليح', subtitle: 'اختار جهازك أو القطعة اللي تبي تصلحها.' },
  nav_problems: { label: 'الأعطال', allLabel: 'شوف كل الأعطال', subtitle: 'شنو يصير لما تشغّل الجهاز؟' },
  nav_brands: { label: 'الماركات', allLabel: 'كل الماركات', subtitle: 'اختار ماركة لابتوبك.' },
  nav_pricing: { label: 'الأسعار', allLabel: 'الأسعار', subtitle: '' },
  nav_locations: { label: 'مناطق الخدمة', allLabel: 'كل مناطق الخدمة', subtitle: 'شوف مكان مختبر حولي أو رتّب استلام جهازك.' },
  nav_about: { label: 'عن KCROC', allLabel: 'عن المختبر', subtitle: 'تعرّف على فريق التصليح.' },
  nav_guides: { label: 'الأدلة', allLabel: 'أدلة حل المشاكل', subtitle: 'خطوات لفحص الجهاز وحل مشاكل ويندوز.' },
  nav_blog: { label: 'المدونة', allLabel: 'مدونة التصليح', subtitle: 'نصايح للشراء والتطوير والعناية بالجهاز.' },
  nav_news: { label: 'الأخبار', allLabel: 'أخبار التقنية', subtitle: 'آخر أخبار ويندوز والهاردوير والألعاب.' },
  nav_gallery: { label: 'الصور', allLabel: 'صور التصليح', subtitle: '' },
};

export function getMenuCopy(id: string): MenuCopy {
  const key = id.replace(/_mega$/, '') as Key;
  const { allLabel, subtitle } = groups[key];
  return { allLabel, subtitle, allHref: '/' + key };
}

export function localizeMenuCopy(id: string, copy: MenuCopy, ar: boolean): MenuCopy {
  if (!ar) return copy;
  const key = id.replace(/_mega$/, '') as Key;
  return { ...arabic[`nav_${key}`], allHref: localizedSitePath(copy.allHref, 'ar') };
}

function compile(ar: boolean, editorial: boolean): MenuItem[] {
  const path = (slug: string) => localizedSitePath('/' + slug, ar ? 'ar' : 'en');
  const item = (key: Key): MenuItem => {
    const group: Group = groups[key];
    const sections: MenuSection[] = group.sections.map(({ heading, items }) => ({
      title: heading[ar ? 1 : 0],
      items: items.filter(row => !(editorial && row.slug === 'gallery')).map(row => ({
        href: path(row.slug), label: ar ? row.ar : row.title,
      })),
    }));
    return {
      id: 'nav_' + key, label: ar ? arabic[`nav_${key}`].label : group.label,
      href: path(key), icon: icons[group.icon], megaMenuId: key + '_mega', sections,
    };
  };
  if (editorial) return [item('guides'), item('blog'), item('news'), item('about'), item('gallery')];

  const resources = item('guides');
  resources.id = 'nav_resources';
  resources.label = ar ? 'المصادر' : 'Resources';
  for (const key of ['blog', 'news'] as const) {
    const { href, label, sections } = item(key);
    resources.sections.push({ title: label, items: [{ href, label }, ...sections.flatMap(s => s.items)] });
  }
  return [item('services'), item('problems'), item('brands'), item('pricing'), item('locations'), resources, item('about')];
}

const standard = { en: compile(false, false), ar: compile(true, false) };
const editorialLinks = compile(false, true);
export function getLocalizedNavigation(pathname: string, editorial = false) {
  return editorial ? editorialLinks : standard[isArabicPath(pathname) ? 'ar' : 'en'];
}

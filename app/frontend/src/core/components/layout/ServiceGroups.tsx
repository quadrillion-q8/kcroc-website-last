import { Link } from 'react-router-dom';
import type { NavEntity } from '../../navigation/types';
import { ARABIC_SERVICE_COPY } from '../../../components/home/homeLocale';
import { localizedSitePath } from '../../../utils/locale';

const headings = [
  ['Laptop repair', 'تصليح اللابتوب'],
  ['MacBook repair', 'تصليح ماك بوك'],
  ['Desktop & gaming PC', 'الكمبيوتر المكتبي والقيمنق'],
  ['Boards & connectors', 'المذربورد والمنافذ'],
  ['Software & performance', 'البرامج والأداء']
];

function category(slug: string) {
  if (slug.startsWith('macbook-')) return 1;
  if (/^(desktop-|gaming-pc-|pc-power-|all-in-one-)/.test(slug)) return 2;
  if (/motherboard|usb-hdmi|charging-port|bios-repair/.test(slug)) return 3;
  if (/^(windows-|valorant-|ssd-ram-)/.test(slug)) return 4;
  return 0;
}

type Props = {
  items: NavEntity[]; ar: boolean; active: boolean; mobile?: boolean; onSelect: () => void;
};

export function ServiceGroups({ items, ar, active, mobile, onSelect }: Props) {
  const groups = headings.map((heading, i) => (
    <section key={heading[0]}>
      <h3 className={mobile ? 'py-2 font-bold text-[#efb585]' : 'border-b border-stone-200 py-2 text-sm font-bold text-[#814321]'}>{heading[ar ? 1 : 0]}</h3>
      <ul className="m-0 list-none p-0">
        {items.filter(item => category(item.slug) === i).map(item => {
          const label = ar
            ? ARABIC_SERVICE_COPY[item.slug]?.title ?? (item.slug === 'macbook-battery-replacement-kuwait' ? 'تبديل بطارية ماك بوك' : item.title)
            : item.title;
          return <li key={item.slug}>
            <Link to={localizedSitePath('/' + item.slug, ar ? 'ar' : 'en')} tabIndex={active ? 0 : -1} onClick={onSelect}
              className={'flex min-h-11 items-center rounded-lg px-2 py-1 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c9804d] ' +
                (mobile ? 'text-white hover:bg-white/10' : 'text-slate-800 hover:bg-[#f7f3ed]')}>
              {label.replace(/ (in Kuwait|Kuwait|بالكويت|في الكويت)$/, '')}
            </Link>
          </li>;
        })}
      </ul>
    </section>
  ));
  return <div data-service-groups="" dir={ar ? 'rtl' : 'ltr'} className={mobile ? 'space-y-4' : 'grid grid-cols-3 gap-6 px-5 py-3'}>
    <div>{groups[0]}</div>
    <div className="space-y-3">{groups[1]}{groups[3]}</div>
    <div className="space-y-3">{groups[2]}{groups[4]}</div>
  </div>;
}

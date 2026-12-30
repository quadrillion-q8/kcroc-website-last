import { useHomeLocale } from './homeLocale';
import { HOME_GRAPH as KCROC_GRAPH } from '../../data/home.generated';

const ARABIC_LABELS: Record<string, string> = {
  'badge-privacy': 'خصوصية الملفات أثناء الفحص',
  'badge-warranty': 'ضمان 30 يوم',
  'badge-esd': 'مختبر آمن من الكهرباء الساكنة',
};

export const TrustBar = () => {
  const { ar } = useHomeLocale();
  const badges = KCROC_GRAPH.trustBadges.filter(({ id }) => id !== 'badge-pickup');

  return (
    <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 border-y border-white/[0.06] bg-brand-dark/30 px-4 py-4 text-center text-xs font-semibold text-[#C4CDD1] sm:gap-x-10 sm:py-5 sm:text-sm">
      {badges.map(({ id, title }) => (
        <li key={id} className="relative flex items-center justify-center gap-1">
          <span>{ar ? ARABIC_LABELS[id] ?? title : id === 'badge-privacy' ? 'File privacy during diagnosis' : title}</span>
          {id === 'badge-warranty' && (
            <span className="group relative inline-flex">
              <button type="button" aria-label={ar ? 'تفاصيل ضمان 30 يوم' : '30-day warranty coverage details'} aria-describedby="home-warranty-detail" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full underline decoration-dotted underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#dfa86f]" title={ar ? 'يشمل القطع المستبدلة وشغل تصليح المذربورد' : 'Covers replaced parts and board-level workmanship'}>ⓘ</button>
              <span id="home-warranty-detail" role="tooltip" className="pointer-events-none absolute bottom-full start-1/2 z-20 mb-2 w-56 -translate-x-1/2 rounded-lg border border-white/20 bg-[#141b1e] px-3 py-2 text-start text-xs font-normal text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none">{ar ? 'يشمل القطع المستبدلة وشغل تصليح المذربورد، حسب شروط الضمان.' : 'Covers replaced parts and board-level workmanship, subject to warranty terms.'}</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
};

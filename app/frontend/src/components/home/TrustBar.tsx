import { useHomeLocale } from './homeLocale';
import { KCROC_GRAPH } from '../../data/graph';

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
        <li key={id}>{ar ? ARABIC_LABELS[id] ?? title : id === 'badge-privacy' ? 'File privacy during diagnosis' : title}</li>
      ))}
    </ul>
  );
};

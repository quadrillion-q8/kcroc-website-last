import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Search } from 'lucide-react';
import { getLocalizedNavigation } from '../navigation/NavigationCompiler';
import { isArabicPath } from '../../utils/locale';
import { useAnalytics } from '../analytics/AnalyticsProvider';

const normalize = (value: string) => value.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/[\u064B-\u065F]/g, '').replace(/[-’']/g, ' ').trim();

export function SearchBar({ onResultSelect, autoFocus }: { onResultSelect?: () => void; autoFocus?: boolean }) {
  const { pathname } = useLocation();
  const ar = isArabicPath(pathname);
  const { trackConversion } = useAnalytics();
  const [query, setQuery] = useState('');
  const term = normalize(query);
  const matches = term.length < 2 ? [] : getLocalizedNavigation(pathname)
    .flatMap(group => [...group.sections.flatMap(section => section.items), group]
      .map(item => ({ ...item, kind: group.label })))
    .filter(item => normalize(item.label + ' ' + item.href).includes(term))
    .sort((a, b) => Number(normalize(b.label).startsWith(term)) - Number(normalize(a.label).startsWith(term)))
    .slice(0, 8);
  const label = ar ? 'دور على خدمة أو عطل' : 'Search repairs, symptoms and guides';
  return (
    <div role="search">
      <label><Search size={18} aria-hidden="true" />
        <input type="search" aria-label={label} placeholder={label} value={query}
          onChange={event => setQuery(event.target.value)} autoFocus={autoFocus} />
      </label>
      {term.length >= 2 && !matches.length && <p role="status">{ar ? 'ما لقينا نتيجة، جرّب كلمة ثانية' : 'No matches. Try another word.'}</p>}
      {matches.map(result => (
        <Link key={result.href} to={result.href} onClick={() => {
          trackConversion('cta_click', { cta_name: 'search_result_click', button_position: 'search_bar',
            result_kind: result.kind, result_title: result.label });
          onResultSelect?.();
        }}>
          <span>{result.label}</span><small>{result.kind}</small>
        </Link>
      ))}
    </div>
  );
}

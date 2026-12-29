import { ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { isArabicPath } from '../../../utils/locale';
import { useAnalytics } from '../../analytics/AnalyticsProvider';
import { getMenuCopy as getMeta, localizeMenuCopy } from '../../navigation/NavigationCompiler';
import type { MenuItem } from '../../navigation/types';

export function MenuLinks({ link, mobile = false }: { link: MenuItem; mobile?: boolean }) {
  const { pathname } = useLocation();
  const { trackConversion } = useAnalytics();
  return (
    <div className="kc-groups" data-group={link.id}>
      {link.sections.map(section => (
        <div key={section.title} className="kc-group">
          <strong>{section.title}</strong>
          <ul>
            {section.items.map(item => (
              <li key={item.href}>
                <Link to={item.href} aria-current={pathname === item.href ? 'page' : undefined}
                  onClick={() => trackConversion('cta_click', {
                    cta_name: link.id === 'nav_services' ? 'service_matrix_link' : 'mega_menu_structured_link',
                    button_position: mobile ? 'mobile_menu' : 'header',
                  })}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function DesktopMegaMenu({ link, open }: { link: MenuItem; open: boolean }) {
  const { pathname } = useLocation();
  const config = { id: link.megaMenuId };
  const meta = localizeMenuCopy(config.id, getMeta(config.id), isArabicPath(pathname));
  const { trackConversion } = useAnalytics();
  return (
    <div id={'mega-menu-' + config.id} className="kc-panel" data-premium-chrome="mega-menu"
      role="group" aria-labelledby={'toggle-' + link.id} aria-hidden={!open} inert={!open}
      dir={isArabicPath(pathname) ? 'rtl' : 'ltr'}>
      <div className="kc-sheet">
        <Link className="kc-start" to={meta.allHref} aria-current={pathname === meta.allHref ? 'page' : undefined}
          onClick={() => trackConversion('cta_click', { cta_name: 'mega_menu_index', button_position: 'header' })}>
          <link.icon size={20} aria-hidden="true" />
          <span>{meta.allLabel}<small>{meta.subtitle}</small></span>
          <ArrowRight className="rtl:rotate-180" size={18} aria-hidden="true" />
        </Link>
        <MenuLinks link={link} />
      </div>
    </div>
  );
}

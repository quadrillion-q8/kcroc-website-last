import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, X } from 'lucide-react';
import { useAnalytics } from '../../analytics/AnalyticsProvider';
import { getMenuCopy, localizeMenuCopy } from '../../navigation/NavigationCompiler';
import type { MenuItem } from '../../navigation/types';
import { getLanguageSwitchPath, isArabicPath, localizedSitePath } from '../../../utils/locale';
import { buildWhatsAppLink } from '../../../utils/whatsappIntent';
import { MenuLinks } from './DesktopMegaMenu';

type Props = {
  links: MenuItem[]; cleanTel: string; phoneDisplay: string;
  onClose: () => void; hideConversionActions?: boolean;
};

export default function MobileMenu({ links, cleanTel, phoneDisplay, onClose, hideConversionActions }: Props) {
  const [expanded, setExpanded] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const location = useLocation();
  const isArabicRoute = isArabicPath(location.pathname);
  const languageSwitch = getLanguageSwitchPath(location.pathname);
  const { trackConversion } = useAnalytics();
  const mobileMenuWhatsAppLink = buildWhatsAppLink(
    isArabicRoute ? 'هلا KCROC، عندي كمبيوتر أو لابتوب يحتاج تصليح وأبي أرتب استلام مجاني.' : 'Hi KCROC, I need help with a computer or laptop repair and would like to arrange free pickup.',
    cleanTel,
  );

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} id="mobile-nav-panel" data-premium-chrome="mobile-menu" className="kc-drawer z-[110]"
      dir={isArabicRoute ? "rtl" : undefined} lang={isArabicRoute ? 'ar-KW' : 'en'}
      aria-label={isArabicRoute ? 'القائمة' : 'Menu'}
      onCancel={e => { e.preventDefault(); onClose(); }}
      onClick={e => {
        if ((e.target as Element).closest('a')) onClose();
        if (e.target === e.currentTarget) {
          const box = e.currentTarget.getBoundingClientRect();
          if (e.clientX < box.left || e.clientX > box.right) onClose();
        }
      }}>
      <div className="kc-drawer-top">
        <button type="button" onClick={onClose} aria-label={isArabicRoute ? 'إغلاق القائمة' : 'Close menu'}>
          <X size={20} aria-hidden="true" />{isArabicRoute ? 'إغلاق' : 'Close'}
        </button>
        <Link to={languageSwitch.href} lang={isArabicRoute ? 'en' : 'ar'}>{isArabicRoute ? 'English' : 'عربي'}</Link>
      </div>
      <div className="kc-drawer-scroll">
        {!hideConversionActions && (
          <div className="kc-contact">
            <a href={`tel:+${cleanTel}`} onClick={() => trackConversion('phone_call_click', { cta_name: 'mobile_menu_quick_call', button_position: 'mobile_menu' })}>
              {isArabicRoute ? 'اتصال' : 'Call'} <bdi dir="ltr">{phoneDisplay}</bdi>
            </a>
            <a href={mobileMenuWhatsAppLink} target="_blank" rel="noreferrer"
              aria-label={isArabicRoute ? 'راسل فنيًا عبر واتساب' : 'WhatsApp a technician'}
              onClick={() => trackConversion('whatsapp_click', { cta_name: 'mobile_menu_quick_whatsapp', button_position: 'mobile_menu' })}>
              {isArabicRoute ? 'واتساب' : 'WhatsApp'}
            </a>
            <Link to={localizedSitePath('/book', isArabicRoute ? 'ar' : 'en')}
              onClick={() => trackConversion('cta_click', { cta_name: 'mobile_menu_quick_book', button_position: 'mobile_menu' })}>
              {isArabicRoute ? 'احجز استلام' : 'Book pickup'}
            </Link>
          </div>
        )}
        <nav aria-label={isArabicRoute ? 'التنقل الرئيسي' : 'Main Navigation'}>
          {links.map(link => {
            const open = expanded === link.id;
            const copy = localizeMenuCopy(link.megaMenuId, getMenuCopy(link.megaMenuId), isArabicRoute);
            const name = <><link.icon size={18} aria-hidden="true" />{link.label}</>;
            if (!link.sections.length) return <Link key={link.id} to={link.href}
              aria-current={location.pathname === link.href ? 'page' : undefined}>{name}</Link>;
            return (
              <div key={link.id}>
                <button type="button" aria-expanded={open} aria-controls={'mobile-' + link.id}
                  onClick={event => {
                    const button = event.currentTarget;
                    setExpanded(open ? '' : link.id);
                    requestAnimationFrame(() => button.scrollIntoView({ block: 'nearest' }));
                  }}>
                  {name}<ChevronDown size={18} aria-hidden="true" />
                </button>
                <div id={'mobile-' + link.id} hidden={!open} className="kc-accordion">
                  {open && <>
                    <Link to={copy.allHref} aria-current={location.pathname === copy.allHref ? 'page' : undefined}>
                      {copy.allLabel}<ArrowRight className="rtl:rotate-180" size={18} aria-hidden="true" />
                    </Link>
                    <MenuLinks link={link} mobile />
                  </>}
                </div>
              </div>
            );
          })}
        </nav>
      </div>
    </dialog>
  );
}

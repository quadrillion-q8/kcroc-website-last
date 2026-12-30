import React from 'react';
import { NAV_GRAPH as KCROC_GRAPH } from '../../data/navGraph.generated';
import MotherboardEnquiry from './MotherboardEnquiry';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, MessageCircle, Tag, Truck } from 'lucide-react';
import { useAnalytics } from '../../core/analytics/AnalyticsProvider';
import { localizedSitePath, type SiteLocale } from '../../utils/locale';

type Props = {
  locale: SiteLocale;
  entityId: string;
  whatsappHref: string;
  whatsappLabel?: string;
  bookingLabel?: string;
  showPricing?: boolean;
  localQuote?: boolean;
  className?: string;
};
export default function ServiceConversionActions(props: Props) {
  if (props.entityId !== 'srv-motherboard') return <Actions {...props} />;
  return (
    <MotherboardEnquiry key={props.locale} locale={props.locale} defaultHref={props.whatsappHref}>
      {href => <Actions {...props} whatsappHref={href} whatsappLabel={props.locale === 'ar' ? 'اطلب فحص المذربورد على واتساب' : 'Request a board check on WhatsApp'} />}
    </MotherboardEnquiry>
  );
}

function Actions({ localQuote, locale, entityId, whatsappHref, whatsappLabel, bookingLabel, showPricing: pricingRequested = false, className }: Props) {
  const { trackConversion } = useAnalytics();
  const spill = entityId.endsWith('srv-macbook-liquid');
  const showPricing = pricingRequested && !spill && !localQuote;
  const ar = locale === 'ar';
  const t = (en: string, arabic: string) => ar ? arabic : en;
  const eventName = (kind: string) => 'service_hero_' + kind + '_' + entityId + (ar ? '_ar' : '');
  const common = 'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold';
  const booking = (
      <Link data-service-action="booking" to={localizedSitePath('/book', locale)} onClick={() => trackConversion('cta_click', { cta_name: eventName('book_pickup'), button_position: 'service_hero' })} className={common + ' border border-cyan-500/40 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400'}>
        {ar ? <Truck className="h-5 w-5" aria-hidden="true" /> : <ArrowRight className="h-5 w-5" aria-hidden="true" />} {bookingLabel ?? t('Book Free Pickup', 'احجز استلام مجاني')}
      </Link>
  );
  return (
    <div data-service-conversion={locale} data-service-entity={entityId} className={className ?? "mt-2 mb-6 flex flex-wrap gap-3"}>
      <a data-service-action="whatsapp" href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => trackConversion('whatsapp_click', { cta_name: eventName('whatsapp'), button_position: 'service_hero' })} className={common + ' bg-[#25D366] text-slate-950 shadow-lg shadow-emerald-950/20 hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300'}>
        <MessageCircle className="h-5 w-5" aria-hidden="true" /> {whatsappLabel ?? t('Get a Free Quote on WhatsApp', 'راسل فني على واتساب واطلب عرض سعر')}
      </a>
      {spill && booking}
      {['srv-macbook-screen', 'srv-macbook-liquid', 'page-ar-srv-macbook-liquid'].includes(entityId) && KCROC_GRAPH.business?.telephone && (
        <a data-service-action="call" href={'tel:+' + KCROC_GRAPH.business.telephone.replace(/\D/g, '')}
          onClick={() => trackConversion('phone_call_click', { cta_name: eventName('call'), button_position: 'service_hero' })}
          className={common + ' min-h-11 border border-current text-white underline-offset-4 hover:underline'}>
          <Phone className="h-5 w-5" aria-hidden="true" /> {t('Call', 'اتصل')} <bdi dir="ltr">{spill && '+965 '}{KCROC_GRAPH.business.telephone.slice(-8)}</bdi>
        </a>
      )}
      {!spill && booking}
      {pricingRequested && spill && <a data-service-action="pricing" href="#mac-spill-pricing"
        onClick={() => trackConversion('cta_click', { cta_name: eventName('pricing'), button_position: 'service_hero' })}
        className={common}>{t('See spill prices', 'شوف أسعار التصليح')}</a>}
      {pricingRequested && localQuote && <a data-service-action="pricing" href="#service-quote" className={common}
        onClick={() => trackConversion('cta_click', { cta_name: eventName('pricing'), button_position: 'service_hero' })}>
        <Tag className="h-4 w-4" aria-hidden="true" /> {t('What affects the price?', 'شلون نحسب السعر؟')}
      </a>}
      {showPricing && <Link data-service-action="pricing" to={localizedSitePath('/pricing', locale)} onClick={() => trackConversion('cta_click', { cta_name: eventName('pricing'), button_position: 'service_hero' })} className={common + ' border border-slate-700 text-slate-200 hover:border-cyan-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400'}>
        <Tag className="h-4 w-4" aria-hidden="true" /> {t('View repair pricing', 'راجع أسعار التصليح')}
      </Link>}
    </div>
  );
}

import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { localizedSitePath, type SiteLocale } from '../../utils/locale';

type Props = {
  locale: SiteLocale;
  locationSlug: string;
  whatsappHref: string;
  onBook: () => void;
  onWhatsApp: () => void;
  showPricing?: boolean;
};

export default function LocationHeroActions({ locale, locationSlug, whatsappHref, onBook, onWhatsApp, showPricing = false }: Props) {
  const ar = locale === 'ar';
  return (
    <div data-location-hero-actions={locale} data-location-slug={locationSlug} className="flex flex-col sm:flex-row gap-3 pt-2 sm:flex-wrap">
      <Button size="lg" className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black px-8 w-full sm:w-auto" asChild>
        <Link data-location-action="booking" to={localizedSitePath('/book', locale)} onClick={onBook}>
          {ar ? 'احجز استلام مجاني' : 'Book Free Pickup'}
        </Link>
      </Button>
      <Button size="lg" variant="outline" className="border-slate-700 text-white hover:bg-slate-800 w-full sm:w-auto" asChild>
        <a data-location-action="whatsapp" href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={onWhatsApp}>
          {ar ? 'راسلنا على واتساب' : 'WhatsApp KCROC'}
        </a>
      </Button>
      {showPricing && <Button size="lg" variant="outline" className="border-slate-700 text-white hover:bg-slate-800 w-full sm:w-auto" asChild>
        <Link data-location-action="pricing" to={localizedSitePath('/pricing', locale)}>
          {ar ? 'راجع الأسعار' : 'View pricing'}
        </Link>
      </Button>}
    </div>
  );
}

import { useHomeLocale } from './homeLocale';
import { HOME_GRAPH as KCROC_GRAPH } from '../../data/home.generated';
import { useAnalytics } from '../../core/analytics/AnalyticsProvider';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../../utils/whatsappIntent';

const featuredPricingIds = [
  'srv-laptop',
  'srv-macbook',
  'srv-screen',
  'srv-battery',
  'srv-charging-port',
  'srv-keyboard',
  'srv-motherboard',
];

export const PricingTable = () => {
  const { ar, t, path, serviceCopy, priceLabel: localizedPrice, trackName } = useHomeLocale();
  const { trackConversion } = useAnalytics();
  const featuredServices = featuredPricingIds.flatMap((id) => {
    const service = KCROC_GRAPH.services.find((item) => item.id === id);
    const label = service?.pricing?.displayLabel;
    return service && label && service.pricing?.startingFrom != null ? [{ service, label }] : [];
  });

  return (
    <section
      aria-labelledby="homepage-pricing-title"
      className="kcroc-section-light kcroc-editorial-section w-full border-y border-[#e7ded3] px-4 py-9 sm:px-6 lg:py-12"
    >
      <div className="mx-auto max-w-5xl">
        <h2 id="homepage-pricing-title">{t('Transparent Pricing', 'أسعار التصليح بكل وضوح')}</h2>
        <p className="mb-5 mt-2 text-sm leading-relaxed text-[#4a5658] sm:text-base">
          {t('Diagnosis is free. You approve the quote before any paid work.', 'الفحص مجاني. نوضح لك السعر وتوافق عليه قبل لا نبدأ أي شغل مدفوع.')}
        </p>

        <table aria-labelledby="homepage-pricing-title" className="w-full table-fixed border-separate border-spacing-0 overflow-hidden rounded-xl border border-[#e3dace] bg-white text-start">
          <thead className="bg-[#efe8de] text-sm text-[#303b3d]">
            <tr>
              <th className="w-[42%] px-3 py-3 text-start font-semibold sm:px-5" scope="col">{t('Repair', 'التصليح')}</th>
              <th className="px-3 py-3 text-start font-semibold sm:px-5" scope="col">{t('Price guide', 'السعر التقريبي')}</th>
            </tr>
          </thead>
          <tbody>
            {featuredServices.map(({ service, label }) => {
              const englishPrice = label.split(' — ')[0].replace(/\bKD\b/g, 'KWD').replace(/\bLabor\b/g, 'Labour');
              const displayPrice = localizedPrice(service, englishPrice);
              return (
                <tr key={service.id} data-home-pricing-service={service.id} className="align-middle">
                  <th scope="row" className="border-t border-[#e3dace] px-3 text-start text-sm font-semibold text-[#172022] sm:px-5 sm:text-base">
                    <Link
                      to={path(`/${service.slug}`)}
                      onClick={() => trackConversion('cta_click', {
                        cta_name: trackName('pricing_service_card'),
                        button_position: 'pricing_table',
                        service_id: service.id,
                      })}
                      className="inline-flex min-h-12 items-center break-words rounded-sm py-2 underline decoration-[#9d735a] underline-offset-4 hover:text-[#8f4f2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8f4f2c]"
                    >
                      {serviceCopy(service)?.title ?? service.title.replace(/ Kuwait$/, '')}
                    </Link>
                    {service.id === 'srv-screen' && (
                      <Link to={path('/macbook-screen-replacement-kuwait')}
                        className="flex min-h-11 items-center rounded-sm pb-1 text-sm font-semibold underline decoration-[#9d735a] underline-offset-4 hover:text-[#8f4f2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8f4f2c]">
                        {t('MacBook Air & Pro screens', 'تبديل شاشة ماك بوك إير وبرو')}
                      </Link>
                    )}
                  </th>
                  <td className="break-words border-t border-[#e3dace] px-3 py-2.5 text-sm leading-relaxed tabular-nums text-[#263234] sm:px-5 sm:text-base">
                    {ar ? displayPrice.split(/(\d+–\d+)/).map((part, index) => (
                      index % 2 ? <bdi key={index} dir="ltr">{part}</bdi> : part
                    )) : displayPrice}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="max-w-xl text-sm leading-relaxed text-[#4a5658]">
            {t('Complex board faults and model-specific parts are quoted after diagnosis. No Fix, No Fee applies.', 'أعطال المذربورد المعقّدة والقطع اللي تختلف حسب الموديل نحدد سعرها بعد الفحص. إذا ما صلحناه ما تدفع.')}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={buildWhatsAppLink(t('Hi KCROC, I would like a free repair diagnosis. I can share my device model and symptoms.', 'هلا KCROC، أبي فحص مجاني لجهازي. أقدر أدز لكم الموديل والأعراض.'))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion('whatsapp_click', {
                cta_name: trackName('pricing_whatsapp_cta'),
                button_position: 'pricing_table',
              })}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-center text-sm font-semibold text-[#062B15] hover:bg-[#4AE487] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f4f2c]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {t('Request a free diagnosis', 'اطلب فحص مجاني')}
            </a>
            <Link to={path('/pricing')} className="inline-flex min-h-12 items-center rounded-sm text-sm font-semibold text-[#793e22] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f4f2c]">
              {t('See full pricing', 'شوف كل الأسعار')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

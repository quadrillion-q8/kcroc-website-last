import { homepagePricingImage } from './homeImagePlan';
import { useHomeLocale } from './homeLocale';
import { KCROC_GRAPH } from '../../data/graph';
import { useAnalytics } from '../../core/analytics/AnalyticsProvider';
import { SectionHeader } from '@/components/ui/section-header';
import { Link } from 'react-router-dom';
import { ChevronDown, MessageCircle, Wrench } from 'lucide-react';
import { buildWhatsAppLink } from '../../utils/whatsappIntent';
import type { ServiceEntity } from '../../types/knowledgeGraph';

const featuredPricingIds = [
  'srv-laptop',
  'srv-macbook',
  'srv-screen',
  'srv-battery',
  'srv-charging-port',
  'srv-motherboard',
];

const pricingGridClass = 'grid grid-cols-1 gap-4 min-[560px]:grid-cols-2 sm:gap-5 lg:grid-cols-3';

const conciseTurnaround = (value?: string): string => {
  const text = value?.split(';')[0].trim() || 'Confirmed after diagnosis';
  return text
    .replace(/Same Day \/ 24 Hours/i, 'Same day or within 24 hours')
    .replace(/(\d+)-(\d+) Hours/i, '$1–$2 hours')
    .replace(/Hours/g, 'hours');
};

export const PricingTable = () => {
  const { ar, t, path, serviceCopy, priceLabel: localizedPrice, trackName } = useHomeLocale();
  const services = [...KCROC_GRAPH.services].sort(
    (a, b) => (b.navigationPriority ?? 0) - (a.navigationPriority ?? 0)
  );
  const featuredServices = featuredPricingIds
    .map((id) => services.find((service) => service.id === id))
    .filter((service): service is ServiceEntity => service !== undefined);
  const additionalServices = services.filter((service) => !featuredPricingIds.includes(service.id));
  const { trackConversion } = useAnalytics();

  if (services.length === 0) return null;

  const renderService = (service: ServiceEntity) => {
    const thumb = homepagePricingImage(service.id);
    const title = serviceCopy(service)?.title ?? service.title;
    const whatsappLink = buildWhatsAppLink(
      ar ? `هلا KCROC، أبي أسأل عن ${title}. شنو سعر البداية وشنو تحتاجون عشان تأكدون السعر النهائي؟` : `Hi KCROC, I'd like to ask about ${service.title}. What is the starting price and what do you need to confirm the exact quote?`
    );
    const priceLabel =
      service.pricing?.displayLabel?.split(' — ')[0] ??
      (service.pricing?.startingFrom != null && service.pricing?.currency
        ? `From ${service.pricing.startingFrom} ${service.pricing.currency}`
        : 'Contact for quote');

    const isThermalService = service.id === 'srv-laptop-thermal-service';
    const displayPrice = isThermalService
      ? t('15–20 KWD', '15–20 د.ك')
      : localizedPrice(service, priceLabel.replace(/\bKD\b/g, 'KWD').replace(/\bLabor\b/g, 'Labour'));

    return (
      <article
        key={service.id}
        data-home-pricing-service={service.id}
        className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#e3dace] bg-white"
      >
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <div className="flex aspect-[16/9] w-24 sm:w-28 shrink-0 rounded-md items-center justify-center overflow-hidden bg-[#f4efe7]">
              {thumb ? (
                <img
                  src={thumb.src}
                  alt={ar ? `فحص وتصليح ${title}` : thumb.alt}
                  width={thumb.width || 640}
                  height={thumb.height || 360}
                  loading={featuredPricingIds.includes(service.id) ? "eager" : "lazy"}
                  fetchPriority="low"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : (
                <Wrench className="h-8 w-8 text-[#8f4f2c]" aria-hidden="true" />
              )}
            </div>
            <h3 className="text-base font-semibold leading-snug text-[#172022] sm:text-lg">
              <Link
                to={path(`/${service.slug}`)}
                onClick={() =>
                  trackConversion('cta_click', {
                    cta_name: trackName('pricing_service_card'),
                    button_position: 'pricing_table',
                    service_id: service.id,
                  })
                }
                className="inline-flex min-h-12 w-full items-center break-words underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c]"
              >
                {title}
              </Link>
            </h3>
          </div>

          <div className="mt-3">
            <p className="text-xs font-medium text-[#5b6669]">
              {t("Typical turnaround","مدة التصليح المتوقعة")}
            </p>
            <p className="mt-1 text-sm leading-5 text-[#566467]">
              {ar ? 'نأكد المدة بعد الفحص وتوفر القطع' : conciseTurnaround(service.estimatedTurnaround)}
            </p>
          </div>

          <div className="mt-4 border-t border-[#e3dace] pt-3">
            <p className="text-xs font-medium text-[#5b6669]">
              {t("Price guide","السعر التقريبي")}
            </p>
            <span className="mt-1 block break-words text-lg font-semibold leading-snug tabular-nums text-[#172022]">
              {displayPrice}
            </span>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ar ? `اسأل عن سعر ${title} على واتساب` : `Ask KCROC about pricing for ${service.title} on WhatsApp`}
            onClick={() =>
              trackConversion('whatsapp_click', {
                cta_name: trackName('pricing_service_whatsapp'),
                button_position: 'pricing_table',
                service_id: service.id,
              })
            }
            className="mt-auto inline-flex min-h-12 items-center gap-2 self-start rounded-md px-1 pt-2 text-sm font-semibold text-[#8f4f2c] underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {t("Ask about pricing","اسأل عن السعر")}
          </a>
        </div>
      </article>
    );
  };

  return (
    <section
      aria-label={t("Transparent Pricing","أسعار واضحة")}
      className="kcroc-section-light kcroc-editorial-section w-full border-y border-[#e7ded3] px-4 py-10 sm:px-6 sm:py-10"
    >
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeader
          tone="ink"
          title={t("Transparent Pricing","أسعار التصليح بكل وضوح")}
          description={t("Diagnosis is free. Approve the quote before paid work begins.","الفحص مجاني. نوضح لك السعر وتوافق عليه قبل بدء أي عمل مدفوع.")}
          align="center"
          className="mb-6"
        />

        <div data-home-pricing-grid className={pricingGridClass}>
          {featuredServices.map(renderService)}
          {additionalServices.length > 0 && (
            <details className="group col-span-full">
              <summary className="mx-auto flex min-h-12 w-fit cursor-pointer list-none items-center gap-2 rounded-xl border border-[#d8cfc3] bg-white px-5 py-3 text-sm font-semibold text-[#263234] hover:border-[#8f4f2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f4f2c] [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">
                  {t(`Show ${additionalServices.length} more prices`, `عرض ${additionalServices.length} سعر إضافي`)}
                </span>
                <span className="hidden group-open:inline">
                  {t("Hide additional prices","إخفاء الأسعار الإضافية")}
                </span>
                <ChevronDown className="h-4 w-4 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className={`mt-4 ${pricingGridClass}`}>
                {additionalServices.map(renderService)}
              </div>
            </details>
          )}
        </div>

        <p className="mt-4 text-center text-sm leading-relaxed text-[#5b6669]">
          {t("Prices are guides. We confirm your quote after diagnosis. No Fix, No Fee applies.","الأسعار المعروضة تقريبية. نأكد السعر بعد الفحص، وإذا ما صلحناه ما تدفع.")}
        </p>

        <div className="mt-6 text-center sm:mt-8">
          <a
            href={buildWhatsAppLink(t('Hi KCROC, I would like a free repair quote. Can you advise me on the next step?', 'هلا KCROC، أبي عرض سعر مجاني للتصليح. شنو الخطوة التالية؟'))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversion('whatsapp_click', {
                cta_name: trackName('pricing_whatsapp_cta'),
                button_position: 'pricing_table',
              })
            }
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-center text-sm font-extrabold text-[#062B15] transition-colors hover:bg-[#4AE487] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8f4f2c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4efe7] sm:px-8 sm:text-base"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {t("Ask for a quote on WhatsApp","اطلب عرض سعر مجاني على واتساب")}
          </a>
        </div>
      </div>
    </section>
  );
};

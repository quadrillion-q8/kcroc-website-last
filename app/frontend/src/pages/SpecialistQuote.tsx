import { TouchpadPrices } from './TouchpadGuide';
import { UpgradePrices } from './GamingUpgradeGuide';
import { MacBoardPricing } from './MacBoardGuide';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { useAnalytics } from '../core/analytics/AnalyticsProvider';
import { specialistQuotes } from '../data/specialistQuotes';
import type { specialistRepairs } from '../data/specialistRepairs';
import { buildWhatsAppLink, specialistRequest } from '../utils/whatsappIntent';

type Props = { service: typeof specialistRepairs[number]; ar: boolean };

export function SpecialistQuote({ service, ar }: Props) {
  const { trackConversion } = useAnalytics();
  const index = ar ? 1 : 0;
  const quote = specialistQuotes[service.id];
  const touchpad = service.id === 'srv-touchpad';
  const upgrade = service.id === 'srv-gaming-upgrade';
  const board = service.id === 'srv-macbook-motherboard';
  const local = ar ? service.ar : service;
  return (
    <section className="kcroc-repair-symptoms" id="service-quote" aria-labelledby="quote-heading">
      {touchpad && <TouchpadPrices ar={ar} />}
      {upgrade && <UpgradePrices ar={ar} />}
      {board && <MacBoardPricing ar={ar} />}
      <div className="kcroc-repair-container kcroc-quote-grid">
        <div>
          <p className="kcroc-repair-eyebrow">{ar ? 'الفحص الأولي مجاني' : 'Free initial assessment'}</p>
          {board || upgrade || touchpad ? <h3>{ar ? 'شنو تحتاج تدز لنا؟' : 'Before you request a quote'}</h3> : <h2 id="quote-heading">{ar ? 'شلون نحسب التكلفة؟' : 'What affects your quote?'}</h2>}
          <p>{upgrade ? quote.send[index] : quote.price[index]}</p>
          {!upgrade && <p>{ar ? 'نأكد لك المبلغ بالدينار وموعد الإنجاز حسب توفر القطع قبل ما توافق.' : 'We confirm the total in KWD and the expected turnaround based on parts availability before you approve any work.'}</p>}
        </div>
        <div>
          <h3>{quote.prompt[index]}</h3>
          <p>{ar ? 'اختار الأقرب لحالتك عشان تعرف شنو تدز لنا.' : 'Choose the closest match to see what to send.'}</p>
          {local.symptoms.map((symptom, i) => (
            <details key={symptom} className="kcroc-quote-option">
              <summary>{symptom}<ChevronDown aria-hidden="true" size={20} /></summary>
              <p>{quote.advice[i][index]}</p>
              <a href={buildWhatsAppLink(specialistRequest(service, ar, symptom))}
                 target="_blank" rel="noopener noreferrer"
                 onClick={() => trackConversion('whatsapp_click', { cta_name: service.id + '_quote_' + i, button_position: 'service_quote' })}>
                <MessageCircle aria-hidden="true" size={18} />
                {ar ? 'افتح واتساب بهالتفاصيل' : 'Open WhatsApp with this request'}
              </a>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

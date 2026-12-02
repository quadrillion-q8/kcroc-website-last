import { useHomeLocale } from './homeLocale';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { buildWhatsAppLink } from '../../utils/whatsappIntent';
import { useAnalytics } from '../../core/analytics/AnalyticsProvider';

export default function RepairProofCTA() {
  const { t, path, trackName } = useHomeLocale();
  const { trackConversion } = useAnalytics();
  const whatsappLink = buildWhatsAppLink(
    t("Hi KCROC, I'd like help diagnosing my device before deciding on a repair. I'll share the model and symptoms. Can you advise on repair options and free pickup?", 'هلا KCROC، أبي أفحص جهازي قبل لا أقرر أصلحه أو أبدله. ممكن أرسل الموديل والعطل ونرتب الاستلام؟')
  );

  return (
    <section
      className="w-full px-4 sm:px-6 py-7 sm:py-12"
      aria-labelledby="repair-proof-cta-title"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-7 rounded-2xl border border-white/[0.08] bg-[#11171b] p-5 sm:p-8 lg:grid-cols-[1fr_auto] lg:gap-10 lg:p-10">
        <div>
          <h2 id="repair-proof-cta-title" className="text-white text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
            {t("Find out if your device can be repaired","خلّنا نفحص جهازك ونشوف إذا يتصلح")}
          </h2>
          <p className="text-slate-400 mt-3 max-w-2xl text-sm sm:text-base leading-relaxed">
            {t("Send the model and symptoms on WhatsApp or book free pickup. We’ll explain the fault and quote before paid work.","دزّ لنا الموديل والأعراض على واتساب أو احجز استلام مجاني. نوضح لك العطل والسعر قبل لا نبدأ التصليح.")}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-2.5 min-w-[220px]">
          <Link
            to={path(ROUTES.BOOKING)}
            onClick={() => trackConversion('cta_click', { cta_name: trackName('repair_proof_book_pickup'), button_position: 'repair_proof_cta' })}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#dfa86f] hover:bg-[#efc697] text-[#17110c] px-5 py-3.5 min-h-[48px] font-semibold text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dfa86f] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 touch-manipulation"
          >
            {t("Book Free Pickup","احجز استلام مجاني")}
          </Link>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion('whatsapp_click', { cta_name: trackName('repair_proof_whatsapp'), button_position: 'repair_proof_cta' })}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 text-slate-100 hover:bg-white/5 px-5 py-3.5 min-h-[48px] font-semibold text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dfa86f] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 touch-manipulation"
          >
            {t("WhatsApp a Technician","راسل فني على واتساب")}
          </a>
        </div>
      </div>
    </section>
  );
}

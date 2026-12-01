// File: app/frontend/src/pages/BookingPage.tsx
import React, { useEffect, useRef, useState } from 'react';
import './KCROCEditorialRollout.css';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

// SEO & Data
import SchemaMarkup from '../components/seo/SchemaMarkup';
import { SEOEngine } from '../core/components/SEOEngine';
import { KCROC_GRAPH } from '../data/graph';
import { useAnalytics } from '../core/analytics/AnalyticsProvider';
import { buildWhatsAppLink, handoffWhatsApp } from '../utils/whatsappIntent';

const business = KCROC_GRAPH.business!;
const BASE_URL = business.websiteUrl;

// SEOEngine owns the page metadata and WebPage graph. This block adds only the
// Service node; the visible questions below intentionally do not emit FAQPage markup.
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Computer Repair Pickup Booking",
      "description": "Request free computer and laptop repair pickup across Kuwait, with diagnosis and a quote before paid repair work.",
      "provider": { "@id": BASE_URL + "/#business" },
      "areaServed": { "@type": "Country", "name": "Kuwait" }
    }
  ]
};

const DEVICE_OPTIONS = ['Windows Laptop', 'MacBook', 'Desktop PC', 'Gaming PC', 'Motherboard', 'Other'];
export default function BookingPage() {
  const { trackConversion } = useAnalytics();
  const [deviceType, setDeviceType] = useState('');
  const [issue, setIssue] = useState('');
  const [location, setLocation] = useState('');
  const [deviceModel, setDeviceModel] = useState('');
  const [preferredPickup, setPreferredPickup] = useState('');
  const bookingStarted = useRef(false);
  const submitting = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [handoffError, setHandoffError] = useState(false);
  useEffect(() => {
    // Keep prerendered controls disabled until the submit handler is attached.
    setIsReady(true);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);

  // Count a booking start only once per visit to this form. A WhatsApp handoff
  // is tracked separately and is not treated as a completed booking.
  const trackBookingStart = () => {
    if (bookingStarted.current) return;
    bookingStarted.current = true;
    trackConversion('begin_booking', {
      booking_type: 'pickup',
      cta_name: 'booking_form_interaction',
      button_position: 'booking_page',
    });
  };

  const handleWhatsAppRedirect = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isReady || submitting.current) return;
    submitting.current = true;
    setIsSubmitting(true);
    setHandoffError(false);
    trackBookingStart();
    // Static categorical flags only; never send form values or WhatsApp message to analytics.
    trackConversion('booking_request_handoff', {
      booking_type: 'pickup', cta_name: 'booking_form_submit', button_position: 'booking_page',
      form_details_present: Boolean(issue.trim() && location.trim()),
      model_provided: Boolean(deviceModel.trim()), pickup_preference_provided: Boolean(preferredPickup),
    });
    trackConversion('whatsapp_click', { cta_name: 'booking_form_submit', button_position: 'booking_page' });

    const model = deviceModel.trim();
    const device = deviceType && model ? `${deviceType} (${model})` : deviceType || model || 'Not provided';
    const text = `*New Repair Inquiry*\n\n*Device:* ${device}\n*Location:* ${location.trim() || 'Not provided'}\n*Preferred pickup:* ${preferredPickup || 'Flexible / discuss on WhatsApp'}\n*Issue:* ${issue.trim() || 'Needs diagnostic'}\n\n_Hi KCROC, I would like to request free pickup and an initial diagnostic. Please confirm the pickup details with me._`;
    try {
      handoffWhatsApp(text);
    } catch {
      setHandoffError(true);
    } finally {
      timer.current = setTimeout(() => { submitting.current = false; setIsSubmitting(false); }, 800);
    }
  };

  const phoneHref = `tel:+${business.telephone}`;

  return (
    <div className="w-full min-h-screen bg-transparent text-slate-100 font-sans pt-24 pb-16" data-kcroc-rollout="booking">
      <SEOEngine entityId="page-booking" />
      <SchemaMarkup schema={STRUCTURED_DATA} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <header className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
            Book Laptop &amp; Computer Repair <span className="text-cyan-400">Pickup in Kuwait</span>
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">
            We collect your laptop or computer from your home or office and return it for free across Kuwait.
          </p>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-5 lg:gap-12">
          <Card className="rounded-3xl border border-slate-800 bg-slate-900/50 lg:col-span-3">
            <CardContent className="p-5 sm:p-8">
              {!isReady && (
                <p data-booking-contact-fallback className="mb-5 text-sm leading-relaxed text-[var(--kcroc-rollout-muted)]">
                  If the form is unavailable, <a href={buildWhatsAppLink()} className="font-semibold text-[var(--kcroc-rollout-copper)] underline underline-offset-4">message KCROC on WhatsApp</a> or <a href={phoneHref} className="font-semibold text-[var(--kcroc-rollout-copper)] underline underline-offset-4">call our team</a>.
                </p>
              )}
              <form onFocusCapture={trackBookingStart} onSubmit={handleWhatsAppRedirect}>
                <fieldset disabled={!isReady} className="min-w-0 space-y-6">
                  <div className="space-y-2">
                    <p id="device-type-label" className="text-sm font-semibold text-white">
                      Device type <span className="font-normal text-slate-500">(optional)</span>
                    </p>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-labelledby="device-type-label">
                      {DEVICE_OPTIONS.map((type) => (
                        <button
                          key={type}
                          type="button"
                          aria-pressed={deviceType === type}
                          onClick={() => {
                            trackBookingStart();
                            setDeviceType((current) => current === type ? '' : type);
                          }}
                          className="min-h-12 touch-manipulation rounded-xl border border-slate-800 bg-brand-dark px-2 py-2.5 text-sm font-semibold text-slate-200"
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="booking-model" className="block text-sm font-semibold text-white">
                      Device model <span className="font-normal text-slate-500">(if known)</span>
                    </label>
                    <input
                      id="booking-model"
                      name="deviceModel"
                      type="text"
                      autoComplete="off"
                      dir="auto"
                      className="w-full rounded-xl border border-slate-800 bg-brand-dark px-3 py-3 text-base text-slate-200"
                      placeholder="e.g. Dell XPS 15"
                      value={deviceModel}
                      onChange={(event) => setDeviceModel(event.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="booking-issue" className="block text-sm font-semibold text-white">
                      What’s wrong? <span className="font-normal text-slate-500">(optional)</span>
                    </label>
                    <textarea
                      id="booking-issue"
                      name="issue"
                      rows={3}
                      dir="auto"
                      className="w-full rounded-xl border border-slate-800 bg-brand-dark px-3 py-3 text-base text-slate-200"
                      placeholder="e.g. It won’t turn on"
                      value={issue}
                      onChange={(event) => setIssue(event.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="booking-location" className="block text-sm font-semibold text-white">
                      Pickup area in Kuwait <span className="font-normal text-slate-500">(optional)</span>
                    </label>
                    <input
                      id="booking-location"
                      name="location"
                      type="text"
                      autoComplete="address-level2"
                      aria-describedby="booking-area-help"
                      dir="auto"
                      className="w-full rounded-xl border border-slate-800 bg-brand-dark px-3 py-3 text-base text-slate-200"
                      placeholder="e.g. Salmiya"
                      value={location}
                      onChange={(event) => setLocation(event.target.value)}
                    />
                    <p id="booking-area-help" className="text-sm text-slate-500">Your area is enough. We’ll confirm your address in chat.</p>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="booking-pickup-time" className="block text-sm font-semibold text-white">
                      Preferred pickup window <span className="font-normal text-slate-500">(optional)</span>
                    </label>
                    <select
                      id="booking-pickup-time"
                      name="preferredPickup"
                      className="w-full rounded-xl border border-slate-800 bg-brand-dark px-3 py-3 text-base text-slate-200"
                      value={preferredPickup}
                      onChange={(event) => setPreferredPickup(event.target.value)}
                    >
                      <option value="">Flexible</option>
                      <option value="Morning (10 AM–1 PM)">Morning (10 AM–1 PM)</option>
                      <option value="Afternoon (1 PM–5 PM)">Afternoon (1 PM–5 PM)</option>
                      <option value="Evening (5 PM–10 PM)">Evening (5 PM–10 PM)</option>
                    </select>
                  </div>

                  <div className="space-y-3 border-t border-[var(--kcroc-rollout-line)] pt-4">
                    <p id="booking-handoff-help" className="text-sm leading-relaxed text-slate-500" data-booking-handoff-instruction>
                      WhatsApp opens a draft with the details you enter. Review it and tap Send. KCROC confirms your pickup window in chat.
                    </p>
                    <Button
                      type="submit"
                      disabled={!isReady || isSubmitting}
                      aria-busy={isSubmitting}
                      aria-describedby="booking-handoff-help"
                      size="lg"
                      className="h-auto min-h-14 w-full whitespace-normal rounded-2xl bg-cyan-400 px-4 py-3 text-base font-bold text-slate-950"
                    >
                      Continue to WhatsApp
                    </Button>
                    <p className="text-sm leading-relaxed text-slate-500">
                      Keep passwords and sensitive information out of the message. <a href="/privacy-policy" className="font-semibold text-[var(--kcroc-rollout-copper)] underline underline-offset-4">Privacy policy</a>
                    </p>
                    <p className="sr-only" role="status">{isSubmitting ? 'Preparing your WhatsApp request…' : ''}</p>
                    {handoffError && <p role="alert" className="text-sm text-slate-500">Couldn’t open WhatsApp. Try again or <a href={phoneHref} className="font-semibold text-[var(--kcroc-rollout-copper)] underline underline-offset-4">call our team</a>.</p>}
                  </div>
                </fieldset>
              </form>
            </CardContent>
          </Card>

          <aside className="rounded-3xl border border-slate-800 bg-slate-900/30 p-5 sm:p-8 lg:col-span-2" aria-labelledby="booking-service-title">
            <h2 id="booking-service-title" className="text-xl font-bold text-white">What’s included</h2>
            <ul className="mt-4 space-y-4 text-sm leading-relaxed text-slate-400">
              <li>Free pick-up and delivery across all Kuwait governorates.</li>
              <li>Free initial diagnostics and a quote before any paid work.</li>
              <li><strong className="text-white">No Fix, No Fee</strong> under our <a href="/terms-of-service" className="font-semibold text-cyan-300 underline underline-offset-4">service terms</a>.</li>
              <li>30-day warranty on covered repairs.</li>
            </ul>
          </aside>
        </div>

        <section className="mt-12 grid gap-6 lg:grid-cols-2" aria-label="Booking details and pricing">
          <div className="rounded-3xl border border-cyan-500/20 bg-slate-900/50 p-6 sm:p-8">
            <h2 className="text-2xl font-black text-white">Clear pricing before repair</h2>
            <p className="mt-3 leading-relaxed text-slate-400">The initial diagnostic and pickup are free. We explain the recommended repair and quote before any paid work begins.</p>
            <ul className="mt-5 space-y-2 text-sm text-slate-300">
              <li>Screen replacement labor from <strong className="text-white">30 KWD</strong>, plus the panel.</li>
              <li>Windows laptop batteries start at <strong className="text-white">15 KWD external or 25 KWD internal</strong>, with free installation.</li>
              <li>Keyboard replacement labor from <strong className="text-white">10 KWD</strong>, plus the part.</li>
            </ul>
            <a href="/pricing" className="mt-5 inline-flex min-h-11 items-center font-semibold text-cyan-300 underline underline-offset-4">View repair pricing</a>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/30 p-6 sm:p-8">
            <h2 className="text-2xl font-black text-white">Booking questions</h2>
            <div data-kcroc-faq-list="true" className="mt-4 divide-y divide-slate-800 overflow-hidden rounded-2xl border border-slate-800">
              <details data-kcroc-faq-item="true" className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 p-4 text-start">
                  <span>Is the initial diagnostic free?</span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-[var(--kcroc-faq-copper)] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                </summary>
                <p className="px-4 pb-4 text-sm leading-relaxed text-slate-400">Yes. The initial diagnostic is free. We share the recommended work and quote before any paid repair begins.</p>
              </details>
              <details data-kcroc-faq-item="true" className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 p-4 text-start">
                  <span>Is pickup and delivery free across Kuwait?</span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-[var(--kcroc-faq-copper)] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                </summary>
                <p className="px-4 pb-4 text-sm leading-relaxed text-slate-400">KCROC arranges free pickup and return across Kuwait governorates. Our team confirms collection details with you on WhatsApp.</p>
              </details>
              <details data-kcroc-faq-item="true" className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 p-4 text-start">
                  <span>How long will a repair take?</span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-[var(--kcroc-faq-copper)] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                </summary>
                <p className="px-4 pb-4 text-sm leading-relaxed text-slate-400">Timing depends on the fault, device model and parts availability. Many standard hardware repairs take around 24–48 hours; complex repairs may take longer.</p>
              </details>
            </div>
          </div>
        </section>

        <section className="mt-10 border-t border-[var(--kcroc-rollout-line)] pt-6" aria-labelledby="booking-next-steps">
          <h2 id="booking-next-steps" className="text-xl font-bold text-white">After pickup</h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-slate-400">We assess your device at our Hawalli lab. You’ll get a quote and decide whether to proceed. Photos or a short video in WhatsApp can help show what happened.</p>
          <p className="mt-3 text-sm text-slate-300"><a href="/services" className="font-semibold text-cyan-300 underline underline-offset-4">Browse repair services</a> or <a href="/near-me" className="font-semibold text-cyan-300 underline underline-offset-4">read about local pickup</a>.</p>
        </section>
      </div>
    </div>
  );
}

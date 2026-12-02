// File: app/frontend/src/pages/Contact.tsx
import React, { useEffect, useRef, useState } from 'react';
import './KCROCEditorialRollout.css';
import { Link } from 'react-router-dom';
import { ChevronDown, MessageCircle, Navigation, Phone } from 'lucide-react';
import { ROUTES } from '../constants/routes';
import MapComponent from '../components/MapComponent';
import { KCROC_GRAPH } from '../data/graph';

import { SEOEngine } from '../core/components/SEOEngine';
import { useAnalytics } from '../core/analytics/AnalyticsProvider';
import { buildWhatsAppLink, handoffWhatsApp } from '../utils/whatsappIntent';
import { keepContactFocusVisible } from '../utils/keepContactFocusVisible';

const business = KCROC_GRAPH.business!;

const EMAIL = business.email;
const PHONE_CLEAN = business.telephone.replace(/\D/g, '');
const PHONE_DISPLAY = '+965 ' + PHONE_CLEAN.replace(/^965/, '');
const PHONE_HREF = 'tel:+' + PHONE_CLEAN;
const MAPS_URL = business.socialLinks.googleMaps;
const WHATSAPP_URL = buildWhatsAppLink(
  'Hi KCROC, I would like to ask about computer or laptop repair in Kuwait. Please help me arrange a visit or free pickup.'
);

const LOCATION_PHOTOS = [
  {
    src: '/images/kcroc-al-mullah-complex-hawalli-exterior.webp',
    alt: 'Exterior of Al Mullah Complex in Hawalli, where the KCROC repair laboratory is located.',
    caption: 'Al Mullah Complex — Hawalli',
  },
  {
    src: '/images/kcroc-commercial-complex-view-dusk.webp',
    alt: 'Al Mullah commercial complex viewed at dusk in Hawalli, Kuwait.',
    caption: 'The commercial complex at dusk',
  },
  {
    src: '/images/kcroc-al-mullah-complex-hawalli-night-view.webp',
    alt: 'Night view of Al Mullah Complex in Hawalli, Kuwait.',
    caption: 'Al Mullah Complex at night',
  },
  {
    src: '/images/kcroc-al-mullah-complex-basement-shop-entrance.webp',
    alt: 'Basement entrance to KCROC repair laboratory at Shop 19, Al Mullah Complex, Hawalli.',
    caption: 'Basement entrance — Shop 19',
  },
  {
    src: '/images/gallery/computer-repair-shop-glass-entrance-used-monitors-kuwait.webp',
    alt: 'Genuine KCROC repair laboratory entrance with computer monitors visible inside.',
    caption: 'The KCROC repair laboratory',
  },
];

type FormData = {
  name: string;
  device: string;
  pickupArea: string;
  symptoms: string;
};

const initialFormData: FormData = {
  name: '',
  device: '',
  pickupArea: '',
  symptoms: '',
};

export default function Contact() {
  const { trackConversion } = useAnalytics();
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isReady, setIsReady] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [handoffError, setHandoffError] = useState(false);
  const submitting = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Prevent native submission until React has attached the handler.
    setIsReady(true);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isReady || submitting.current) return;

    const missing = (Object.keys(formData) as Array<keyof FormData>).find((key) => !formData[key].trim());
    if (missing) {
      const field = event.currentTarget.elements.namedItem(missing);
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement || field instanceof HTMLSelectElement) {
        field.setCustomValidity('Please fill in this field.');
        field.reportValidity();
      }
      return;
    }

    const whatsappMessage = [
      '*New Repair Enquiry*',
      '',
      `*Name:* ${formData.name}`,
      `*Device type / model:* ${formData.device}`,
      `*Pickup area / governorate:* ${formData.pickupArea}`,
      '',
      '*Fault / symptoms:*',
      formData.symptoms,
    ].join('\n');

    submitting.current = true;
    setIsSubmitting(true);
    setHandoffError(false);
    try {
      // A completed local enquiry form is a handoff attempt, not proof of delivery.
      trackConversion('contact_request_handoff', { cta_name: 'contact_form_submit', button_position: 'contact_page', form_details_present: true });
      trackConversion('whatsapp_click', { cta_name: 'contact_form_submit', button_position: 'contact_page' });
      handoffWhatsApp(whatsappMessage);
    } catch {
      setHandoffError(true);
    } finally {
      timer.current = setTimeout(() => {
        submitting.current = false;
        setIsSubmitting(false);
      }, 800);
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    event.target.setCustomValidity('');
    setFormData((current) => ({ ...current, [name]: value }));
  };

  return (
    <div className="w-full min-h-screen bg-transparent text-white font-sans selection:bg-cyan-500/30 pt-8 sm:pt-16 lg:pt-32" data-kcroc-rollout="contact">
      <SEOEngine entityId="page-contact" />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="max-w-6xl mx-auto px-6 mb-8 relative z-10">
        <ol className="flex items-center space-x-2 text-sm text-slate-400 font-medium">
          <li><Link to={ROUTES.HOME} className="hover:text-cyan-400 transition-colors">Home</Link></li>
          <li aria-hidden="true"><span className="text-slate-400">/</span></li>
          <li aria-current="page" className="text-cyan-400">Contact</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex flex-col items-center px-6 pb-8 text-center sm:pb-12">
        <h1 className="mb-4 text-3xl font-black tracking-tight text-white sm:text-5xl">
          Contact <span className="text-cyan-400">KCROC</span> in Hawalli
        </h1>
        <p className="text-slate-300 max-w-3xl mx-auto text-base md:text-lg leading-8">
          Ask about computer repair, visit our Hawalli lab, or arrange free pickup and delivery across Kuwait.
        </p>
        <div className="mt-5 flex w-full max-w-4xl flex-col justify-center gap-3 sm:flex-row">
          <a href={PHONE_HREF} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 font-black text-slate-950 transition-colors hover:bg-cyan-400">
            <Phone size={19} aria-hidden="true" /> Call {PHONE_DISPLAY}
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-3 font-bold text-emerald-300 transition-colors hover:bg-emerald-500/20">
            <MessageCircle size={19} aria-hidden="true" /> WhatsApp KCROC
          </a>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-6 py-3 font-bold text-white transition-colors hover:border-cyan-500/50 hover:text-cyan-300">
            <Navigation size={19} aria-hidden="true" /> Get Directions
          </a>
        </div>
      </section>

      <section className="relative z-10 border-t border-slate-800/50 px-6 py-8 md:py-12" data-kcroc-editorial-panel="contact-conversion">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-700/50 bg-slate-900/40 p-6 sm:p-8">
            <h2 id="contact-form-title" className="mb-5 text-2xl font-black">Tell us about the repair</h2>
            <p className="mb-5 text-sm leading-relaxed">Initial diagnostics are free. We share a quote before any paid repair.</p>
            {!isReady && (
              <p data-contact-fallback className="mb-5 text-sm leading-relaxed">
                If the form is unavailable, <a href={buildWhatsAppLink()} className="font-semibold text-cyan-300 underline">message KCROC on WhatsApp</a> or <a href={PHONE_HREF} className="font-semibold text-cyan-300 underline">call our team</a>.
              </p>
            )}
            <form aria-labelledby="contact-form-title" onFocusCapture={keepContactFocusVisible} onSubmit={handleSubmit}>
              <fieldset disabled={!isReady} className="min-w-0 space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-semibold" htmlFor="contact-name">Full name</label>
                  <input id="contact-name" autoComplete="name" name="name" value={formData.name} onChange={handleInputChange} required className="w-full rounded-xl border border-slate-700 bg-brand-dark/50 px-3 py-3 text-base text-white" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold" htmlFor="contact-device">Device type or model</label>
                  <input id="contact-device" name="device" value={formData.device} onChange={handleInputChange} required placeholder="e.g. MacBook Pro" className="w-full rounded-xl border border-slate-700 bg-brand-dark/50 px-3 py-3 text-base text-white" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold" htmlFor="contact-area">Pickup area in Kuwait</label>
                  <select id="contact-area" name="pickupArea" value={formData.pickupArea} onChange={handleInputChange} aria-describedby="contact-area-help" required className="w-full rounded-xl border border-slate-700 bg-brand-dark/50 px-3 py-3 text-base text-white">
                    <option value="" disabled>Select your area</option>
                    <option value="Hawalli">Hawalli</option>
                    <option value="Salmiya">Salmiya</option>
                    <option value="Kuwait City">Kuwait City</option>
                    <option value="Farwaniya">Farwaniya</option>
                    <option value="Ahmadi">Ahmadi</option>
                    <option value="Jahra">Jahra</option>
                    <option value="Fahaheel">Fahaheel</option>
                    <option value="Mangaf">Mangaf</option>
                    <option value="Other Kuwait area">Other Kuwait area</option>
                  </select>
                  <p id="contact-area-help" className="mt-2 text-sm leading-relaxed">If you select Other, add your area to the WhatsApp draft.</p>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold" htmlFor="contact-symptoms">What’s wrong?</label>
                  <textarea id="contact-symptoms" name="symptoms" value={formData.symptoms} onChange={handleInputChange} required rows={3} placeholder="e.g. It won’t turn on" className="w-full resize-y rounded-xl border border-slate-700 bg-brand-dark/50 px-3 py-3 text-base text-white" />
                </div>
                <div className="space-y-3 border-t border-[var(--kcroc-rollout-line)] pt-4">
                  <p id="contact-handoff-help" className="text-sm leading-relaxed" data-contact-handoff-instruction>
                    WhatsApp opens a draft with your details. Review it, then tap Send in WhatsApp.
                  </p>
                  <p className="text-sm leading-relaxed">
                    Keep passwords and sensitive information out of the message. <Link to="/privacy-policy" className="font-semibold text-cyan-300 underline">Privacy policy</Link>
                  </p>
                  <button type="submit" disabled={!isReady || isSubmitting} aria-busy={isSubmitting} aria-describedby="contact-handoff-help" className="inline-flex min-h-14 w-full items-center justify-center rounded-xl bg-cyan-500 px-4 py-3 text-base font-bold text-slate-950">
                    Continue to WhatsApp
                  </button>
                  <p className="sr-only" aria-live="polite">{isSubmitting ? 'Preparing your WhatsApp repair enquiry.' : ''}</p>
                  {handoffError && (
                    <p role="alert" className="text-sm leading-relaxed">
                      Couldn’t open WhatsApp. Try again, <a href={buildWhatsAppLink()} className="font-semibold text-cyan-300 underline">open WhatsApp directly</a>, or <a href={PHONE_HREF} className="font-semibold text-cyan-300 underline">call our team</a>.
                    </p>
                  )}
                </div>
              </fieldset>
            </form>
          </div>

          <div className="h-fit rounded-3xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8">
            <h2 className="mb-5 text-2xl font-black">Call, email, or visit</h2>
            <dl className="space-y-4">
              <div>
                <dt className="font-semibold">Phone</dt>
                <dd><a href={PHONE_HREF} className="inline-flex min-h-11 items-center text-cyan-300 underline">{PHONE_DISPLAY}</a></dd>
              </div>
              <div>
                <dt className="font-semibold">Email</dt>
                <dd><a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 max-w-full items-center break-all text-cyan-300 underline">{EMAIL}</a></dd>
              </div>
              <div>
                <dt className="font-semibold">Repair lab</dt>
                <dd><address className="not-italic">{business.streetAddress}, {business.addressLocality}, Kuwait</address></dd>
              </div>
              <div>
                <dt className="font-semibold">Hours</dt>
                <dd>{business.openingHours}</dd>
              </div>
            </dl>
            <Link to="/book" className="mt-3 inline-flex min-h-11 items-center font-semibold text-cyan-300 underline underline-offset-4">Request free pickup</Link>
          </div>
        </div>
      </section>

      {/* Real photos help visitors identify the actual complex, basement entrance and lab. */}
      <section className="border-t border-slate-800/50 px-6 py-14 md:py-20" aria-labelledby="contact-location-photos" data-kcroc-editorial-panel="contact-photos">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <h2 id="contact-location-photos" className="text-2xl font-black text-white md:text-3xl">Find the KCROC Lab at Al Mullah Complex</h2>
            <p className="mx-auto mt-3 max-w-3xl leading-7 text-slate-300">
              Look for the Al Mullah Complex entrance and Shop 19 in the basement.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LOCATION_PHOTOS.map((photo) => (
              <figure key={photo.src} className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-sm font-medium text-slate-300">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-20 px-6 border-t border-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-black mb-4 text-center">Find Us in Hawalli</h2>
          <p className="mx-auto mb-6 max-w-3xl text-center leading-7 text-slate-300">
            <strong className="text-white">Dropping off in person?</strong> Visit our ESD-safe repair lab at Ibn Khaldoun Street, Al Mullah Complex, Basement Shop 19, Hawalli. We&apos;re open daily from 10:00 AM to 10:00 PM, and no appointment is needed.
          </p>
          <div className="rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
            <MapComponent />
          </div>
        </div>
      </section>

      {/* Short, contact-specific answers; FAQPage markup is intentionally not added. */}
      <section className="border-t border-slate-800/50 px-6 py-14" aria-labelledby="contact-questions" data-kcroc-editorial-panel="contact-faq">
        <div className="mx-auto max-w-5xl">
          <h2 id="contact-questions" className="mb-6 text-center text-2xl font-black text-white">Visiting and Contact Questions</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <details data-kcroc-faq-item="true" className="group rounded-2xl border border-slate-800 bg-slate-900/40">
              <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 p-5 text-start">
                <span>Can I visit KCROC in person?</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-[var(--kcroc-faq-copper)] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 leading-7 text-slate-300">Yes. Dropping off in person? Visit our ESD-safe repair lab at Ibn Khaldoun Street, Al Mullah Complex, Basement Shop 19, Hawalli. We are open daily from 10:00 AM to 10:00 PM.</p>
            </details>
            <details data-kcroc-faq-item="true" className="group rounded-2xl border border-slate-800 bg-slate-900/40">
              <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 p-5 text-start">
                <span>Do you have repair branches outside Hawalli?</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-[var(--kcroc-faq-copper)] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 leading-7 text-slate-300">Our only repair lab is in Hawalli. We arrange free pickup and delivery across Kuwait.</p>
            </details>
            <details data-kcroc-faq-item="true" className="group rounded-2xl border border-slate-800 bg-slate-900/40">
              <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 p-5 text-start">
                <span>Can I arrange pickup without visiting the lab?</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-[var(--kcroc-faq-copper)] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 leading-7 text-slate-300">Yes. Use WhatsApp or the <Link to="/book" className="underline">free pickup booking page</Link> to coordinate collection.</p>
            </details>
            <details data-kcroc-faq-item="true" className="group rounded-2xl border border-slate-800 bg-slate-900/40">
              <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 p-5 text-start">
                <span>What should I send before contacting a technician?</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-[var(--kcroc-faq-copper)] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 leading-7 text-slate-300">Share the device brand and model, a short description of the fault, and your area. You can use the form above to prepare those details in WhatsApp.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-800/50 px-6 py-12" aria-labelledby="contact-helpful-pages" data-kcroc-editorial-panel="contact-links">
        <div className="mx-auto max-w-6xl">
          <h2 id="contact-helpful-pages" className="mb-4 text-2xl font-black text-white">Repair services and pickup</h2>
          <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
            <li><Link to="/location/hawalli" className="inline-flex min-h-11 items-center font-semibold text-cyan-300 underline underline-offset-4">Hawalli repair lab</Link></li>
            <li><Link to="/computer-repair-kuwait" className="inline-flex min-h-11 items-center font-semibold text-cyan-300 underline underline-offset-4">Computer repair in Kuwait</Link></li>
            <li><Link to="/laptop-repair-kuwait" className="inline-flex min-h-11 items-center font-semibold text-cyan-300 underline underline-offset-4">Laptop repair in Kuwait</Link></li>
            <li><Link to="/pricing" className="inline-flex min-h-11 items-center font-semibold text-cyan-300 underline underline-offset-4">Repair prices</Link></li>
            <li><Link to="/book" className="inline-flex min-h-11 items-center font-semibold text-cyan-300 underline underline-offset-4">Request free pickup</Link></li>
          </ul>
        </div>
      </section>
    </div>
  );
}

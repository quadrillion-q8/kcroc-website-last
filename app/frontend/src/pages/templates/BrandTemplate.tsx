// File: app/frontend/src/pages/templates/BrandTemplate.tsx
import React from 'react';
import '../KCROCEditorialRollout.css';
import { useLocation, Navigate, Link } from 'react-router-dom';
import { KCROC_GRAPH } from '../../data/graph';
import { SEOEngine } from '../../core/components/SEOEngine';
import { buildWhatsAppLink, getPageWhatsAppLink } from '../../utils/whatsappIntent';
import CoreRepairPillars from '../../components/content/CoreRepairPillars';
import ArabicBrandContent from './ArabicBrandContent';
import { BrandFaultAdvice, WarrantyCheck } from '../../components/content/BrandRepairAdvice';
import ServiceConversionActions from '../../components/content/ServiceConversionActions';
import {
  Wrench,
  CheckCircle,
  AlertTriangle,
  MonitorSmartphone,
  ArrowRight,
  ShieldCheck,
  Thermometer,
  CircuitBoard,
  MapPin,
  MessageCircle,
} from 'lucide-react';

const BrandTemplate: React.FC = () => {
  const location = useLocation();
  const ar = location.pathname.startsWith('/ar/brands/');
  const slug = location.pathname.replace(/^\/+/, '').replace(/^ar\/brands\//, '');
  const brand = KCROC_GRAPH.brands.find((b) => b.slug === slug);

  if (!brand) return <Navigate to="/404" replace />;
  if (ar) return <ArabicBrandContent brand={brand} />;

  // Rich-brand hub fields are optional in the graph, so the template remains
  // null-safe while allowing each supported brand to carry its own family,
  // repair-process, capability, FAQ and location content. The KnowledgeGraph zod schema
  // marks these as defaulting to [] when absent, but that default is only
  // applied inside scripts/validate-build.ts's throwaway RawGraphSchema.parse()
  // call — it never gets written back onto the KCROC_GRAPH object that the app
  // actually renders from. So for every other brand (Dell, HP, Asus, Acer, MSI)
  // these fields are genuinely `undefined` at runtime, and calling `.map()` on
  // them crashes SSG. Default them here so the template degrades gracefully.
  const relatedServiceIds = brand.relatedServiceIds ?? [];
  const relatedProblemIds = brand.relatedProblemIds ?? [];
  const commonIssues = brand.commonIssues ?? [];
  const repairProcess = brand.repairProcess ?? [];
  const relatedResourcePaths = brand.relatedResourcePaths ?? [];
  const relatedLocationIds = brand.relatedLocationIds ?? [];
  const technicalCapabilities = brand.technicalCapabilities ?? [];
  const faqs = brand.faqs ?? [];
  const familyGroups = brand.familyGroups ?? [];
  const symptomTriage = brand.symptomTriage ?? [];
  const repairMatrix = brand.repairMatrix ?? [];
  const diagnosticCodeGuide = brand.diagnosticCodeGuide ?? [];
  const priceGuide = brand.priceGuide ?? [];
  const relatedServices = relatedServiceIds
    .map((id) => KCROC_GRAPH.services.find((service) => service.id === id))
    .filter(Boolean);

  const relatedProblems = relatedProblemIds
    .map((id) => KCROC_GRAPH.problems.find((problem) => problem.id === id))
    .filter(Boolean);

  const whatsappLink = getPageWhatsAppLink(`/${brand.slug}`);
  // Map each brand-specific symptom card to an existing KCROC problem entity.
  // This keeps brand pages as useful hubs without creating thin duplicate pages
  // for every brand/problem combination.
  const issueProblemMap: Record<string, string> = {
    'lenovo-no-power': 'problem-no-power',
    'lenovo-not-charging': 'problem-not-charging',
    'lenovo-overheating': 'problem-overheating',
    'lenovo-black-screen': 'problem-black-screen',
    'lenovo-hinge': 'problem-hinge-break',
    'lenovo-keyboard': 'problem-keyboard-fail',
    'lenovo-wifi': 'problem-wifi-fail',
    'lenovo-slow': 'problem-slow',
    'lenovo-boot': 'problem-windows-wont-boot',
    'lenovo-liquid': 'problem-liquid-spill',
    'dell-hinge': 'problem-hinge-break',
    'dell-thermal': 'problem-overheating',
    'dell-dc-jack': 'problem-not-charging',
    'dell-screen': 'problem-black-screen',
    'dell-battery': 'problem-not-charging',
    'hp-power': 'problem-no-power',
    'hp-hinge': 'problem-hinge-break',
    'hp-fan': 'problem-overheating',
    'asus-liquid-metal': 'problem-overheating',
    'asus-power': 'problem-no-power',
    'asus-wifi': 'problem-wifi-fail',
    'asus-screen': 'problem-black-screen',
    'acer-dc-jack': 'problem-not-charging',
    'acer-thermal': 'problem-overheating',
    'acer-hinge': 'problem-hinge-break',
    'msi-hinge': 'problem-hinge-break',
    'msi-motherboard': 'problem-no-power',
    'msi-battery': 'problem-not-charging',
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-200" data-kcroc-rollout="brand" data-brand-id={brand.id} data-brand-locale="en" data-signature-brand="4">
      <SEOEngine entityId={brand.id} />

      {/* Premium brand hero */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-brand-dark/55 px-6 pb-16 pt-24 backdrop-blur-md">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.10),transparent_38%)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
            <Link to="/" className="hover:text-cyan-300">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/brands" className="hover:text-cyan-300">Brands</Link>
            <span className="mx-2">/</span>
            <span className="text-slate-400">{brand.brandName}</span>
          </nav>

          <div className={`grid items-center gap-10 ${brand.contentImages?.[0] ? "lg:grid-cols-[1.25fr_.75fr]" : "grid-cols-1"}`}>
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-900/70 bg-cyan-950/40 px-4 py-2 text-sm font-semibold text-cyan-300">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Independent {brand.brandName} repair in Kuwait
              </div>
              <h1 className="max-w-4xl text-4xl font-black tracking-tight text-white md:text-6xl">
                {brand.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300 md:text-xl">
                {brand.description}
              </p>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-cyan-100/75">
                KCROC is an independent repair provider, not an official {brand.brandName} service centre. We diagnose out-of-warranty devices in Hawalli and quote before repair. If coverage may still apply, check with the manufacturer first.{' '}
                <WarrantyCheck id={brand.id} locale="en" />
                {brand.id === 'brand-hp' && <span className="mt-2 block">Looking for an HP service center in Kuwait? For warranty service, use HP support above. For an independent quote, look for Product No. or P/N on the underside. Keep the serial number private.</span>}
                {brand.id === 'brand-lenovo' && <span className="mt-2 block">For a warranty claim, check coverage with Lenovo first. For an independent repair quote, send the Lenovo machine type and model. If charging fails through a dock, mention whether the original charger works directly. Keep the serial number private.</span>}
              </p>

              <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
                {['Free diagnosis first', 'Free Kuwait-wide pickup & delivery', 'No Fix, No Fee', '30-day warranty'].map((item) => (
                  <span key={item} className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-slate-200">
                    <CheckCircle className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>

              <ServiceConversionActions locale="en" entityId={brand.id} whatsappHref={whatsappLink} whatsappLabel="WhatsApp a Technician" showPricing className="mt-9 flex flex-wrap gap-3" />
            </div>

            {brand.contentImages?.[0] && (
              <figure className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 shadow-2xl">
                <img
                  src={brand.contentImages[0].src}
                  alt={brand.contentImages[0].alt}
                  className="h-full min-h-72 w-full object-cover"
                  loading="eager"
                  width="1200"
                  height="800"
                />
                <figcaption className="border-t border-slate-800 px-5 py-3 text-sm text-slate-400">
                  {brand.contentImages[0].caption}
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      {symptomTriage.length > 0 && (
        <section aria-labelledby="brand-symptom-triage" className="border-b border-slate-800 bg-slate-950/70 px-6 py-10">
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 max-w-3xl">
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-cyan-400">{brand.brandName} symptom support</p>
              <h2 id="brand-symptom-triage" className="text-2xl font-black text-white md:text-3xl">What is happening with your {brand.brandName} laptop?</h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">Choose the closest symptom to open WhatsApp with a message that includes the model details our Hawalli technician needs. The cause is confirmed only after diagnosis.</p>
            </div>
            <div data-brand-triage-grid={symptomTriage.length} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {symptomTriage.map((item) => (
                <a
                  key={item.id}
                  href={buildWhatsAppLink(item.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-44 flex-col rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition-colors hover:border-cyan-500/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300 transition-colors group-hover:bg-cyan-500/20">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="mt-4 font-bold leading-6 text-white">{item.title}</span>
                  <span className="mt-2 text-xs leading-6 text-slate-400">{item.description}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-4 text-xs font-black text-cyan-300">
                    WhatsApp a technician <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="mx-auto max-w-6xl px-6 py-16" data-brand-content="true" data-kcroc-surface="light">
        {/* Brand families */}
        {familyGroups.length > 0 && (
          <section aria-labelledby="lenovo-families" className="mb-20">
            <div className="mb-9 max-w-3xl">
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-cyan-400">{brand.brandName} portfolio</p>
              <h2 id="lenovo-families" className="text-3xl font-black text-white md:text-4xl">
                {brand.brandName} laptop families we repair
              </h2>
              <p className="mt-4 leading-7 text-slate-400">
                Different {brand.brandName} families use different chassis, thermal, charging and board
                designs. This page covers the major families without creating duplicate pages
                for every model.
              </p>
            </div>

            <div data-brand-grid={familyGroups.length} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {familyGroups.map((family) => (
                <article key={family.name} className="rounded-2xl border border-slate-800 bg-slate-900/55 p-6 backdrop-blur-sm">
                  <h3 className="text-xl font-bold text-white">{family.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{family.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {family.models.map((model) => (
                      <span data-premium-model-chip key={model} className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-300">
                        {model}
                      </span>
                    ))}
                  </div>
                  <div data-premium-repair-focus className="mt-5 border-t border-slate-800 pt-4">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">Repair focus</p>
                    <p className="text-sm leading-6 text-slate-300">{family.repairFocus.join(' · ')}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {repairMatrix.length > 0 && (
          <section aria-labelledby="brand-repair-matrix" className="mb-20">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-cyan-400">{brand.brandName} engineering &amp; fault matrix</p>
              <h2 id="brand-repair-matrix" className="text-3xl font-black text-white md:text-4xl">Common {brand.brandName} faults by laptop family</h2>
              <p className="mt-4 leading-7 text-slate-400">These are diagnostic pathways, not assumptions that every model has the same fault. The exact product number and physical inspection determine which repair is suitable.</p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-800">
              <div className="overflow-x-auto" role="region" aria-labelledby="brand-repair-matrix" tabIndex={0} data-brand-table-scroll>
                <table data-kcroc-readable-table="true" className="w-full min-w-[880px] border-collapse text-left text-sm">
                  <thead className="bg-slate-900 text-slate-200">
                    <tr>
                      <th scope="col" className="px-5 py-4 font-black">{brand.brandName} series</th>
                      <th scope="col" className="px-5 py-4 font-black">Common symptoms to investigate</th>
                      <th scope="col" className="px-5 py-4 font-black">What the lab checks</th>
                      <th scope="col" className="px-5 py-4 font-black">Possible repair path</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 bg-slate-900/45 text-slate-300">
                    {repairMatrix.map((row) => (
                      <tr key={row.series}>
                        <th scope="row" className="px-5 py-4 align-top font-bold text-white">{row.series}</th>
                        <td className="px-5 py-4 align-top leading-7">{row.commonFaults}</td>
                        <td className="px-5 py-4 align-top leading-7">{row.diagnosticPath}</td>
                        <td className="px-5 py-4 align-top leading-7">{row.repairOptions}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* Problems */}
        {commonIssues.length > 0 && (
        <section aria-labelledby="lenovo-problems" className="mb-20">
          <div className="mb-9 max-w-3xl">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-cyan-400">Repair coverage</p>
            <h2 id="lenovo-problems" className="text-3xl font-black text-white md:text-4xl">
              {brand.brandName} laptop problems we repair
            </h2>
            <p className="mt-4 leading-7 text-slate-400">
              <BrandFaultAdvice id={brand.id} locale="en" />
            </p>
          </div>

          <div data-brand-grid={commonIssues.length} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {commonIssues.map((issue) => {
              const relatedId = issueProblemMap[issue.id];
              const related = relatedProblems.find((problem) => problem?.id === relatedId);

              return (
                <article key={issue.id} className="rounded-2xl border border-slate-800 bg-slate-900/55 p-5">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <AlertTriangle className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                    <span className="rounded-full border border-slate-700 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {issue.severity}
                    </span>
                  </div>
                  <h3 className="font-bold text-white">{issue.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{issue.description}</p>
                  {related && (
                    <Link to={`/${related.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-cyan-300 hover:text-cyan-200">
                      View diagnosis guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </section>
        )}

        {diagnosticCodeGuide.length > 0 && (
          <section aria-labelledby="brand-diagnostic-codes" className="mb-20 rounded-3xl border border-slate-800 bg-slate-900/45 p-7 md:p-9">
            <div className="mb-7 max-w-3xl">
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-cyan-400">{brand.brandName} startup alerts &amp; diagnostic guidance</p>
              <h2 id="brand-diagnostic-codes" className="text-3xl font-black text-white md:text-4xl">What {brand.brandName} warnings can—and cannot—tell you</h2>
              <p className="mt-4 leading-7 text-slate-400">Error messages are useful clues, but they do not identify a failed part on their own. Diagnostic code meanings can vary by model and generation; send the exact model or product number and, where applicable, a short video of the full sequence rather than relying on a generic code chart.</p>
            </div>
            <div data-brand-grid={diagnosticCodeGuide.length} className="grid gap-4 md:grid-cols-3">
              {diagnosticCodeGuide.map((item) => (
                <article key={item.code} className="rounded-2xl border border-slate-800 bg-brand-dark/50 p-5">
                  <h3 className="font-black text-white">{item.code}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{item.possibleMeaning}</p>
                  <div className="mt-4 border-t border-slate-800 pt-4">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-cyan-300">KCROC diagnostic approach</p>
                    <p className="text-sm leading-7 text-slate-400">{item.diagnosticAction}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Technical expertise */}
        <section aria-labelledby="component-repair" className="mb-20 rounded-3xl border border-cyan-900/50 bg-cyan-950/20 p-7 md:p-10">
          <div className={`grid gap-10 ${technicalCapabilities.length ? "lg:grid-cols-[1fr_.8fr]" : "grid-cols-1"}`}>
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-cyan-400">Diagnosis before replacement</p>
              <h2 id="component-repair" className="text-3xl font-black text-white md:text-4xl">
                A {brand.brandName} motherboard fault does not automatically mean a new motherboard
              </h2>
              <p className="mt-5 leading-8 text-slate-300">
                A no-power, charging or intermittent fault can originate in a particular
                circuit or component. KCROC tests the hardware first and recommends the repair
                path supported by the diagnosis. Where technically practical, that can mean
                repairing the failed component rather than replacing the entire board.
              </p>
              <p className="mt-4 leading-8 text-slate-400">
                A complete motherboard replacement can still be the right answer when the board
                is not economically or technically repairable. The important step is diagnosing
                the actual fault before deciding.
              </p>
            </div>

            {technicalCapabilities.length > 0 && <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {technicalCapabilities.map((capability) => (
                <div key={capability} className="flex items-start gap-3 rounded-xl border border-slate-800 bg-brand-dark/50 p-4">
                  <CircuitBoard className="mt-0.5 h-5 w-5 flex-shrink-0 text-cyan-400" aria-hidden="true" />
                  <span className="text-sm font-semibold leading-6 text-slate-200">{capability}</span>
                </div>
              ))}
            </div>}
          </div>
        </section>

        {/* Services */}
        {relatedServices.length > 0 && (
        <section aria-labelledby="lenovo-services" className="mb-20">
          <div className="mb-9">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-cyan-400">Related KCROC services</p>
            <h2 id="lenovo-services" className="text-3xl font-black text-white md:text-4xl">
              {brand.brandName} repair services
            </h2>
          </div>
          <div data-brand-grid={relatedServices.length} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((service) => service && (
              <Link
                key={service.id}
                to={`/${service.slug}`}
                className="group rounded-2xl border border-slate-800 bg-slate-900/55 p-6 transition-colors hover:border-cyan-900"
              >
                <Wrench className="h-6 w-6 text-cyan-400" aria-hidden="true" />
                <h3 className="mt-4 font-bold text-white group-hover:text-cyan-300">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{service.shortDescription || service.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-cyan-300">
                  Explore service <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
        )}

        {/* Process */}
        {repairProcess.length > 0 && (
        <section aria-labelledby="lenovo-process" className="mb-20">
          <div className="mb-9 max-w-3xl">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-cyan-400">Repair workflow</p>
            <h2 id="lenovo-process" className="text-3xl font-black text-white md:text-4xl">
              How KCROC handles a {brand.brandName} repair
            </h2>
          </div>
          <div data-brand-grid={repairProcess.length} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {repairProcess.map((step) => (
              <div key={step.step} className="rounded-2xl border border-slate-800 bg-slate-900/55 p-6">
                <span className="text-sm font-black text-cyan-400">0{step.step}</span>
                <h3 className="mt-3 font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{step.description}</p>
              </div>
            ))}
          </div>
        </section>
        )}

        {priceGuide.length > 0 && (
          <section aria-labelledby="brand-price-guide" className="mb-20 rounded-3xl border border-cyan-900/40 bg-cyan-950/10 p-7 md:p-9">
            <div className="mb-7 max-w-3xl">
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-cyan-400">Transparent repair pricing · KWD</p>
              <h2 id="brand-price-guide" className="text-3xl font-black text-white md:text-4xl">{brand.brandName} laptop repair prices in Kuwait</h2>
              <p className="mt-4 leading-7 text-slate-300">KCROC provides a free initial hardware diagnosis and a fixed quotation before paid work begins. These are the published rates for the corresponding service categories—not a guaranteed price for every {brand.brandName} model or fault.</p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-800">
              <div className="overflow-x-auto" role="region" aria-labelledby="brand-price-guide" tabIndex={0} data-brand-table-scroll>
                <table data-kcroc-readable-table="true" data-brand-price-table="true" className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead className="bg-slate-900 text-slate-200">
                    <tr>
                      <th scope="col" className="px-5 py-4 font-black">Repair category</th>
                      <th scope="col" className="px-5 py-4 font-black">Published rate</th>
                      <th scope="col" className="px-5 py-4 font-black">What to know</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 bg-slate-900/50 text-slate-300">
                    {priceGuide.map((item) => (
                      <tr key={item.service}>
                        <th scope="row" className="px-5 py-4 align-top font-bold text-white">{item.service}</th>
                        <td className="px-5 py-4 align-top whitespace-nowrap font-black text-cyan-300">{item.price}</td>
                        <td className="px-5 py-4 align-top leading-7">{item.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-6 text-slate-400">Part costs are additional wherever the rate says labour plus a part or panel. Final availability and total cost are confirmed for the exact product number before approval.</p>
              <Link to="/pricing" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-bold text-cyan-300 hover:text-cyan-200">
                View the full repair price list <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        )}

        {['brand-dell','brand-hp','brand-lenovo','brand-asus','brand-acer'].includes(brand.id) && (
          <aside data-thermal-inbound="brand" className="mb-10 rounded-2xl border border-cyan-500/30 bg-slate-900/60 p-5 text-sm leading-7 text-slate-200">
            For everyday {brand.brandName} Windows laptops with noisy fans or restricted airflow, see the <Link to="/laptop-cleaning-thermal-paste-kuwait" className="font-bold text-cyan-300 underline underline-offset-4">{brand.brandName} laptop cleaning and thermal paste service</Link> (15–20 KWD guide; paste only when diagnosis supports it). Gaming models follow the <Link to="/gaming-laptop-cleaning-kuwait" className="font-bold text-cyan-300 underline underline-offset-4">gaming laptop cleaning</Link> route.
          </aside>
        )}

        {/* Guides + evidence */}
        <section aria-labelledby={relatedResourcePaths.length > 0 ? "lenovo-resources" : "brand-hardware-context"} data-brand-resources={relatedResourcePaths.length > 0 ? "paired" : "solo"} className={`mb-20 grid gap-6 ${relatedResourcePaths.length > 0 ? "lg:grid-cols-2" : "grid-cols-1"}`}>
          {relatedResourcePaths.length > 0 && (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-7">
            <div className="flex items-center gap-3">
              <Thermometer className="h-6 w-6 text-cyan-400" aria-hidden="true" />
              <h2 id="lenovo-resources" className="text-2xl font-black text-white">Useful repair guides</h2>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              These existing KCROC guides support the problems covered on this brand hub.
            </p>
            <div className="mt-5 space-y-3">
              {relatedResourcePaths.map((guide) => (
                <Link key={guide.path} to={guide.path} className="flex items-center justify-between rounded-xl border border-slate-800 bg-brand-dark/50 p-4 font-semibold text-slate-200 hover:border-cyan-900 hover:text-cyan-300">
                  {guide.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
          )}

          <div data-brand-hardware-evidence className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/50">
            {brand.contentImages?.[1] && (
              <img
                src={brand.contentImages[1].src}
                alt={brand.contentImages[1].alt}
                className="aspect-[3/2] w-full object-contain"
                loading="lazy"
                width="1200"
                height="800"
              />
            )}
            <div className="p-7">
              <h2 id="brand-hardware-context" className="text-2xl font-black text-white">Real hardware context matters</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                KCROC's repair content is built around the actual hardware, symptoms and
                diagnostic path rather than generic brand descriptions.
              </p>
              <Link to="/gallery" className="mt-5 inline-flex items-center gap-2 font-bold text-cyan-300 hover:text-cyan-200">
                View repair gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Kuwait service */}
        {relatedLocationIds.length === 0 && <section aria-labelledby="lenovo-kuwait" className="mb-20 rounded-3xl border border-slate-800 bg-slate-900/55 p-7 md:p-10">
          <div className="flex items-start gap-4">
            <MapPin className="mt-1 h-7 w-7 flex-shrink-0 text-cyan-400" aria-hidden="true" />
            <div>
              <h2 id="lenovo-kuwait" className="text-3xl font-black text-white">{brand.brandName} laptop repair across Kuwait</h2>
              <p className="mt-4 max-w-3xl leading-8 text-slate-400">
                KCROC provides pickup and delivery service across Kuwait. If your {brand.brandName} has a
                power, charging, screen, hinge, thermal, battery or motherboard problem, start
                with the symptom and model; the repair path can then be determined from the diagnosis.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/near-me" className="rounded-full border border-slate-700 px-5 py-2.5 font-bold text-slate-200 hover:border-cyan-800 hover:text-cyan-300">
                  Computer repair near me
                </Link>
                <Link to="/laptop-repair-kuwait" className="rounded-full border border-slate-700 px-5 py-2.5 font-bold text-slate-200 hover:border-cyan-800 hover:text-cyan-300">
                  General laptop repair Kuwait
                </Link>
              </div>
            </div>
          </div>
        </section>}

        {/* FAQ */}
        {faqs.length > 0 && (
          <section aria-labelledby="lenovo-faq" className="mb-20">
            <div className="mb-9 max-w-3xl">
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-cyan-400">Questions</p>
              <h2 id="lenovo-faq" className="text-3xl font-black text-white md:text-4xl">
                {brand.brandName} repair FAQs
              </h2>
            </div>
            <div data-kcroc-faq-list="true" className="divide-y divide-slate-800 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/50">
              {faqs.map((faq) => (
                <details key={faq.id} data-kcroc-faq-item="true" className="group p-6">
                  <summary className="cursor-pointer list-none pr-8 font-bold text-white marker:hidden">
                    {faq.title}
                  </summary>
                  <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-400">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {relatedLocationIds.length > 0 && (
          <section aria-labelledby="brand-service-areas" className="mb-20 rounded-3xl border border-slate-800 bg-slate-900/55 p-7 md:p-10">
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-7 w-7 flex-shrink-0 text-cyan-400" aria-hidden="true" />
              <div className="w-full">
                <h2 id="brand-service-areas" className="text-3xl font-black text-white">{brand.brandName} laptop repair across Kuwait</h2>
                <p className="mt-3 max-w-3xl leading-7 text-slate-400">
                  Brand-specific repair is available through KCROC pickup and delivery. Use the local page that matches your area, then send the model and symptoms to a technician.
                </p>
                {<div id="lenovo-kuwait" className="mt-5"><p className="max-w-3xl leading-7">KCROC provides pickup and delivery service across Kuwait. If your {brand.brandName} has a power, charging, screen, hinge, thermal, battery or motherboard problem, start with the symptom and model; the repair path can then be determined from the diagnosis.</p><div className="mt-4 flex flex-wrap gap-3"><Link to="/near-me" className="rounded-full border border-slate-700 px-5 py-2.5 font-bold text-slate-200">Computer repair near me</Link><Link to="/laptop-repair-kuwait" className="rounded-full border border-slate-700 px-5 py-2.5 font-bold text-slate-200">General laptop repair Kuwait</Link></div></div>}
                <div data-brand-location-grid={relatedLocationIds.length} className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {relatedLocationIds.map((id) => {
                    const location = KCROC_GRAPH.locations.find((item) => item.id === id);
                    return location ? (
                      <Link
                        key={id}
                        to={`/location/${location.slug}`}
                        className="rounded-xl border border-slate-800 bg-brand-dark/50 px-4 py-3 text-sm font-bold text-slate-200 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
                      >
                        {location.title}
                      </Link>
                    ) : null;
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

        

        <CoreRepairPillars context={`For ${brand.brandName} faults, use the focused laptop repair hub for the main repair path or the broader computer repair hub for desktop and other PC needs.`} />

        {/* Final conversion */}
        <section data-premium-conversion className="rounded-3xl border border-cyan-900/60 bg-cyan-950/30 p-8 text-center md:p-12">
          <MonitorSmartphone className="mx-auto h-10 w-10 text-cyan-400" aria-hidden="true" />
          <h2 className="mt-4 text-3xl font-black text-white md:text-4xl">Need {brand.brandName} laptop repair in Kuwait?</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
            Tell us the {brand.brandName} model and what it is doing. KCROC can diagnose the fault first,
            explain the repair path and quote before repair work begins.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              data-premium-action="whatsapp" href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-7 py-3.5 font-black text-slate-950 hover:bg-cyan-400"
            >
              WhatsApp a Technician
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <Link data-premium-action="booking" to="/book" className="inline-flex items-center justify-center rounded-full border border-slate-600 px-7 py-3.5 font-bold text-white hover:border-cyan-700 hover:text-cyan-300">
              Book a Repair
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default BrandTemplate;

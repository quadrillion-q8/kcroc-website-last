import { Link, useLocation } from 'react-router-dom';
import SchemaMarkup from '../components/seo/SchemaMarkup';
import { useAnalytics } from '../core/analytics/AnalyticsProvider';
import { SEOEngine } from '../core/components/SEOEngine';
import { KCROC_POLICY } from '../constants/businessPolicy';
import { crackedScreenContent } from '../data/crackedScreenContent';
import { KCROC_GRAPH } from '../data/graph';
import { isArabicPath, localizedSitePath } from '../utils/locale';
import { buildWhatsAppLink } from '../utils/whatsappIntent';

const problem = KCROC_GRAPH.problems.find(entry => entry.id === 'problem-cracked-screen')!;
const screen = KCROC_GRAPH.services.find(entry => entry.id === 'srv-screen')!;
const paths = ['/laptop-screen-repair-kuwait', '/laptop-hinge-repair-kuwait', '/macbook-screen-replacement-kuwait', '/motherboard-repair-kuwait'] as const;
const panel = 'rounded-2xl border border-stone-300 bg-[var(--kcroc-ui-surface-light)] p-4 sm:p-7';
const heading = 'text-2xl font-bold leading-snug sm:text-3xl';
const link = 'inline-flex min-h-11 items-center font-bold text-[#8f4f2c] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';

export default function CrackedScreenPage() {
  const { trackConversion } = useAnalytics();
  const ar = isArabicPath(useLocation().pathname);
  const locale = ar ? 'ar' : 'en';
  const copy = crackedScreenContent[locale];
  const id = ar ? 'page-ar-problem-laptop-screen-cracked-kuwait' : problem.id;
  const canonical = localizedSitePath('/' + problem.slug, locale);
  const min = screen.pricing?.startingFrom?.toString() ?? '30';
  const whatsapp = buildWhatsAppLink(copy.message);
  const actionClass = 'inline-flex min-h-12 items-center rounded-xl px-4 py-2 font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';
  const actions = (position: 'hero' | 'body') => (
    <div data-problem-cta={position} className="mt-4 flex flex-wrap gap-3">
      <a data-problem-action="whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"
        onClick={() => trackConversion('whatsapp_click', { cta_name: ar ? 'arabic_problem_whatsapp' : 'cracked_screen_whatsapp', button_position: position, entity_id: problem.id })}
        className={actionClass + ' bg-[#25d366] text-[#052e16]'}>{copy.action}</a>
      <Link data-problem-action="booking" to={localizedSitePath('/book', locale)}
        onClick={() => trackConversion('cta_click', { cta_name: ar ? 'arabic_problem_booking' : 'cracked_screen_booking', button_position: position, entity_id: problem.id })}
        className={actionClass + ' bg-[#e0a679] text-[#17110c]'}>{ar ? 'احجز استلام مجاني' : 'Book free pickup'}</Link>
    </div>
  );

  return (
    <div lang={ar ? 'ar-KW' : 'en-KW'} dir={ar ? 'rtl' : 'ltr'} data-problem-layout data-arabic-problem={ar ? problem.slug : undefined} className="mx-auto grid max-w-5xl gap-6 px-4 py-8 sm:px-6 sm:py-12">
      <SEOEngine entityId={id} />
      <SchemaMarkup schema={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': KCROC_GRAPH.business!.websiteUrl + canonical + '#faq',
        inLanguage: ar ? 'ar-KW' : 'en-KW',
        mainEntity: copy.faqs.map(([question, answer]) => ({
          '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      }} />

      <header data-kcroc-surface="dark" className="rounded-2xl border border-slate-700 bg-slate-950 p-5 text-white sm:p-8">
        <h1 className="text-3xl font-bold leading-snug sm:text-4xl">{copy.title}</h1>
        <p className="mt-4 max-w-3xl leading-7">{copy.intro}</p>
        <p className="mt-3 text-sm font-bold leading-6">{copy.heroPrice(min)}</p>
        {actions('hero')}
      </header>

      <section data-kcroc-surface="light" className={panel} data-problem-editorial-panel="safe-checks" aria-labelledby="cracked-screen-first">
        <h2 id="cracked-screen-first" className={heading}>{copy.quickHeading}</h2>
        <p className="mt-4 rounded-xl border border-amber-400 bg-[#fff2d6] p-4 font-bold leading-7 text-[#412608]">{copy.caution}</p>
        <ol className="mt-4 list-decimal space-y-2 ps-5 leading-7">
          {copy.quick.map(item => <li key={item}>{item}</li>)}
        </ol>
      </section>

      <section data-kcroc-surface="light" className={panel} data-problem-editorial-panel="quote" aria-labelledby="cracked-screen-quote">
        <h2 id="cracked-screen-quote" className={heading}>{copy.quoteHeading}</h2>
        <ol className="mt-3 list-decimal space-y-2 ps-5 leading-7">
          {copy.quote.map(item => <li key={item}>{item}</li>)}
        </ol>
        {actions('body')}
      </section>

      <section data-kcroc-surface="light" className={panel} data-problem-editorial-panel="causes" aria-labelledby="cracked-screen-symptoms">
        <h2 id="cracked-screen-symptoms" className={heading}>{copy.symptomsHeading}</h2>
        <dl className="mt-4 grid gap-x-6 sm:grid-cols-2">
          {copy.symptoms.map(([name, detail]) => (
            <div key={name} data-diagnostic-row className="border-t border-stone-300 py-3">
              <dt className="font-bold">{name}</dt>
              <dd className="mt-1 leading-7">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section data-kcroc-surface="light" className={panel} data-problem-editorial-panel="lab" aria-labelledby="cracked-screen-lab">
        <h2 id="cracked-screen-lab" className={heading}>{copy.labHeading}</h2>
        <ol className="mt-4 list-decimal space-y-2 ps-5 leading-7">
          {copy.lab.map(step => <li key={step}>{step}</li>)}
        </ol>
        <div className="mt-5 grid items-start gap-4 sm:grid-cols-2">
          {problem.contentImages?.map((image, index) => (
            <figure key={image.src} className="overflow-hidden rounded-xl border border-stone-300 bg-white">
              <img src={image.src} width={image.width} height={image.height} alt={ar ? copy.captions[index] : image.alt} loading="lazy" decoding="async" className="block aspect-[4/3] h-auto w-full object-cover" />
              <figcaption className="p-3 text-sm leading-relaxed">{copy.captions[index]}</figcaption>
            </figure>
          ))}
        </div>
        <Link to={localizedSitePath('/gallery', locale)} className={link}>{ar ? 'صور مختبر حولي' : 'See more Hawalli workshop photos'}</Link>
      </section>

      <section data-kcroc-surface="light" className={panel} data-problem-editorial-panel="pricing" aria-labelledby="cracked-screen-pricing">
        <h2 id="cracked-screen-pricing" className={heading}>{copy.priceHeading}</h2>
        <p className="mt-3 leading-7">{copy.price(min, KCROC_POLICY.warranty.durationDays)}</p>
        <p className="mt-3 leading-7">{copy.pickup}</p>
        <Link to={localizedSitePath(paths[0], locale)} className={link}>{copy.routes[0]}</Link>
      </section>

      <section data-kcroc-surface="light" className={panel} data-problem-editorial-panel="services" aria-labelledby="cracked-screen-routes">
        <h2 id="cracked-screen-routes" className={heading}>{copy.routesHeading}</h2>
        <ul className="mt-3 grid gap-x-5 sm:grid-cols-2">
          {paths.slice(1).map((path, index) => (
            <li key={path}><Link to={localizedSitePath(path, locale)} className={link}>{copy.routes[index + 1]}</Link></li>
          ))}
        </ul>
      </section>

      <section data-kcroc-surface="light" className={panel} data-problem-editorial-panel="faq" aria-labelledby="cracked-screen-faq">
        <h2 id="cracked-screen-faq" className={heading}>{copy.faqsHeading}</h2>
        <div data-kcroc-faq-list="true" className="mt-4 space-y-3">
          {copy.faqs.map(([question, answer]) => (
            <details key={question} data-kcroc-faq-item="true" className="px-4">
              <summary className="min-h-12 cursor-pointer py-3 font-bold focus-visible:outline focus-visible:outline-2">{question}</summary>
              <p className="pb-4 leading-7">{answer}</p>
            </details>
          ))}
        </div>
        <Link to={localizedSitePath('/' + problem.slug, ar ? 'en' : 'ar')} lang={ar ? 'en' : 'ar'} className={link}>{ar ? 'English version' : 'النسخة العربية'}</Link>
      </section>
    </div>
  );
}

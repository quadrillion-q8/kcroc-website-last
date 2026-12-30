import { Link, Navigate } from 'react-router-dom';
import ServiceConversionActions from '../components/content/ServiceConversionActions';
import { SEOEngine } from '../core/components/CommercialSEO';
import { KCROC_POLICY } from '../constants/businessPolicy';

import { useDetail } from '../data/commercialRoute';
import type { ServiceEntity } from '../types/knowledgeGraph';
import { SSD_RAM_BRANDS, SSD_RAM_RELATED_SERVICES } from '../data/ssdRamUpgradeContent';
import { buildWhatsAppLink } from '../utils/whatsappIntent';

const id = 'srv-ssd-ram';

const { min, max, currency } = KCROC_POLICY.ssdRamInstallationLabour;
const whatsapp = buildWhatsAppLink('Hi KCROC, I need an SSD or RAM compatibility check. Device model or desktop motherboard: ____. Desired capacity or performance issue: ____. Kuwait pickup area: ____. Please confirm compatible options and pricing.');

const decisions = [
  ['SSD for slow storage', 'If a mechanical hard drive is holding up Windows and apps, a compatible SSD usually improves loading and response times. We check drive health first.'],
  ['More RAM for heavy multitasking', 'If the laptop stalls when you open more tabs or apps and memory stays full, extra RAM can help if the model has an upgradeable slot.'],
  ['More storage for a full drive', 'If Windows or games run out of room, a larger SSD or a second drive may fit. We check the available slots and supported capacity.'],
  ['Check the cause before buying', 'If performance drops under load or the PC still feels slow with an SSD, we check temperatures, memory pressure and hardware health before recommending an upgrade.'],
];

const panel = 'rounded-2xl border border-stone-300 bg-[var(--kcroc-ui-surface-light)] p-4 sm:p-7';
const heading = 'text-2xl font-bold leading-snug sm:text-3xl';
const link = 'inline-flex min-h-11 items-center font-bold text-[#8f4f2c] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f4f2c]';

type UpgradeImage = NonNullable<ServiceEntity['contentImages']>[number];

function UpgradeFigure({ image, eager = false }: { image: UpgradeImage; eager?: boolean }) {
  return (
    <figure className={'min-w-0 overflow-hidden rounded-xl border ' + (eager ? 'border-slate-600 bg-slate-950 text-slate-200' : 'border-stone-300 bg-white text-slate-800')}>
      <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" className="block aspect-[4/3] h-auto w-full object-cover" />
      <figcaption className="p-3 text-sm leading-relaxed">{image.caption}</figcaption>
    </figure>
  );
}

export default function SsdRamUpgradePage() {
  const entity = useDetail('Service');
  if (!entity) return <Navigate to="/404" replace />;
  const hero = entity.contentImages?.find(image => image.placement === 'hero');
  const storage = entity.contentImages?.find(image => image.placement === 'coreFeatures');
  const memory = entity.contentImages?.find(image => image.placement === 'commonIssues');

  return (
    <div data-service-layout="service" className="mx-auto grid max-w-6xl gap-7 px-4 py-8 sm:px-6 sm:py-12">
      <SEOEngine entityId={id} />
      <header data-service-hero data-kcroc-surface="dark" className="grid items-center gap-6 rounded-2xl border border-slate-700 bg-slate-950 p-5 text-white sm:p-8 lg:grid-cols-[1.45fr_1fr]">
        <div>
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl">SSD &amp; RAM Upgrades in Kuwait</h1>
          <p className="mt-4 leading-7">{entity.description}</p>
          <ServiceConversionActions locale="en" entityId={id} whatsappHref={whatsapp} whatsappLabel="Send your model on WhatsApp" showPricing className="mt-5 flex flex-wrap gap-3" />
          <p className="mt-4 text-sm leading-6">Installation is typically {min}–{max} {currency} for labour. Parts and optional Windows cloning are quoted separately.</p>
        </div>
        {hero && <UpgradeFigure image={hero} eager />}
      </header>

      <section className={panel} data-kcroc-surface="light" aria-labelledby="ssd-ram-decision">
        <h2 id="ssd-ram-decision" className={heading}>Do I need an SSD, more RAM, or neither?</h2>
        <dl className="mt-4 grid gap-x-6 sm:grid-cols-2">
          {decisions.map(([name, detail]) => (
            <div key={name} className="border-t border-stone-300 py-3">
              <dt className="font-bold">{name}</dt>
              <dd className="mt-1 leading-7">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={panel} data-kcroc-surface="light" aria-labelledby="ssd-ram-price">
        <h2 id="ssd-ram-price" className={heading}>What will the upgrade cost?</h2>
        <dl className="mt-4 grid gap-4 md:grid-cols-3">
          <div><dt className="font-bold">Installation labour</dt><dd className="mt-1 leading-7">Typically {min}–{max} {currency}. Initial compatibility checks are free.</dd></div>
          <div><dt className="font-bold">SSD or RAM module</dt><dd className="mt-1 leading-7">Priced by specification and availability. You can bring your own compatible part.</dd></div>
          <div><dt className="font-bold">Optional Windows cloning</dt><dd className="mt-1 leading-7">Quoted separately on request, when the old drive is healthy and readable and the boot configuration supports cloning.</dd></div>
        </dl>
        <p className="mt-4 leading-7">Straightforward installations can often be completed the same day when booked before 11 AM and the part is available. Windows setup or a large clone can take until the next day. We confirm the total and timing before paid work.</p>
      </section>

      <section className={panel} data-kcroc-surface="light" aria-labelledby="ssd-ram-fit">
        <h2 id="ssd-ram-fit" className={heading}>What fits your computer?</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="font-bold">SSD interface and physical size</h3>
            <p className="my-2 leading-7">We match 2.5-inch SATA, M.2 SATA or NVMe to the connector, supported PCIe generation and drive length. M.2 slots can look alike and support different drives.</p>
            {storage && <UpgradeFigure image={storage} />}
          </div>
          <div>
            <h3 className="font-bold">RAM generation, slots and capacity</h3>
            <p className="my-2 leading-7">We match laptop SO-DIMM or desktop DIMM, the DDR generation, speed and supported capacity. We check for soldered memory and whether a matched pair is suitable.</p>
            {memory && <UpgradeFigure image={memory} />}
          </div>
        </div>
        <p className="mt-4 leading-7">We check exact models across {SSD_RAM_BRANDS.map(([brand]) => brand).join(', ')}, including gaming PCs, supported Surface models and select older MacBooks.</p>
      </section>

      <section className={panel} data-kcroc-surface="light" aria-labelledby="ssd-ram-workshop">
        <h2 id="ssd-ram-workshop" className={heading}>Installation and testing in Hawalli</h2>
        <ol className="mt-3 list-decimal space-y-2 ps-5 leading-7">
          <li>Confirm the cause of the slowdown and the exact component that fits.</li>
          <li>Agree on the cost and any Windows work before fitting the part at our ESD-safe bench.</li>
          <li>Check boot, storage health and memory stability before return. Completed installation carries a {KCROC_POLICY.warranty.durationDays}-day warranty under the service terms.</li>
        </ol>
        <p className="mt-4 leading-7">Back up important files before a drive change. Keep access to your BitLocker recovery key if encryption is enabled, and keep the key out of WhatsApp messages.</p>
        <Link to="/locations" className={link}>See free pickup and delivery areas across Kuwait</Link>
      </section>

      <section className={panel} data-kcroc-surface="light" aria-labelledby="ssd-ram-related">
        <h2 id="ssd-ram-related" className={heading}>If the slowdown has another cause</h2>
        <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
          {SSD_RAM_RELATED_SERVICES.map(({ path, en: [name, detail] }) => (
            <li key={path}><Link to={path} className={link}>{name}</Link><p className="pb-3 leading-7">{detail}</p></li>
          ))}
          <li><Link to="/laptop-running-very-slow" className={link}>Slow laptop troubleshooting</Link></li>
          <li><Link to="/computer-freezing-crashing-kuwait" className={link}>Freezing or crashing troubleshooting</Link></li>
        </ul>
      </section>

      <section className={panel} data-kcroc-surface="light" aria-labelledby="ssd-ram-faq">
        <h2 id="ssd-ram-faq" className={heading}>SSD and RAM upgrade questions</h2>
        <div data-kcroc-faq-list="true" className="mt-4 space-y-3">
          {entity.faqs?.map(faq => (
            <details key={faq.id} data-kcroc-faq-item="true" className="px-4">
              <summary className="min-h-12 cursor-pointer py-3 font-bold focus-visible:outline focus-visible:outline-2">{faq.title}</summary>
              <p className="pb-4 leading-7">{faq.answer}</p>
            </details>
          ))}
        </div>
        <Link to="/ar/ssd-ram-upgrade-kuwait" lang="ar" className={link}>الخدمة بالعربي</Link>
      </section>
    </div>
  );
}

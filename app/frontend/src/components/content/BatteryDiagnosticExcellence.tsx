import React from 'react';
import { Link } from 'react-router-dom';
import { BatteryCharging, AlertTriangle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { buildWhatsAppLink } from '../../utils/whatsappIntent';
import { KCROC_POLICY } from '../../constants/businessPolicy';
import './BatteryDiagnosticExcellence.css';

const pricing = KCROC_POLICY.windowsLaptopBattery;
const symptoms = [
  ['Battery drains quickly','Short runtime or unexpected shutdown'],
  ['Plugged in, not charging','Adapter, port, battery or board fault'],
  ['Swollen battery','Stop use and charging; contact us before transport'],
  ['Battery not detected / stuck at 0%','Recognition and power-path checks'],
  ['Battery health warning','Windows report or manufacturer diagnostics'],
  ['Battery percentage jumps','Capacity and gauge reporting checks'],
];
const models = [
  ['HP','Pavilion, ProBook, EliteBook, Envy, OMEN, Victus'],
  ['Dell','Inspiron, Latitude, XPS, Precision, Alienware'],
  ['Lenovo','ThinkPad, IdeaPad, Yoga, Legion, LOQ'],
  ['ASUS','VivoBook, ZenBook, ROG, TUF'],
  ['Acer','Aspire, Swift, Nitro, Predator'],
  ['MSI','Modern, Prestige, Katana, Raider, Stealth'],
  ['Microsoft','Supported Surface Laptop models, subject to inspection'],
];
const quote = (symptom: string) => buildWhatsAppLink('Hi KCROC, I need Windows laptop battery diagnosis. Symptom: '+symptom+'. Brand and exact model / Service Tag: ____. Kuwait area: ____. Please confirm compatibility, availability and installed price. If swollen, please advise on safe handling before transport.');
export default function BatteryDiagnosticExcellence(){
  return <div className="battery-excellence max-w-7xl mx-auto px-6 py-8" data-battery-excellence="true">
    <section className="bex-panel" aria-labelledby="bex-pricing">
      <p className="bex-kicker">Transparent installed pricing · Hawalli lab</p>
      <h2 id="bex-pricing">How much does laptop battery replacement cost in Kuwait?</h2>
      <div className="bex-prices">
        <article><h3>External removable battery</h3><strong>From {pricing.externalRemovableFrom} KD</strong><p>Battery price includes installation.</p></article>
        <article><h3>Internal built-in battery</h3><strong>From {pricing.internalFrom} KD</strong><p>Battery price includes installation.</p></article>
      </div>
      <p className="bex-free"><CheckCircle2 size={20} aria-hidden="true"/> Free installation — no separate battery replacement charge.</p>
      <p>Free initial diagnosis and Kuwait-wide pickup and delivery. We confirm the exact part, availability, final price and timing before work. Additional unrelated repair work requires a separate approved quote.</p>
      <a className="bex-cta" href={quote('Battery replacement quote')}>Get my battery quote on WhatsApp <ArrowRight size={18} aria-hidden="true"/></a>
    </section>
    <section className="bex-panel" aria-labelledby="bex-symptoms">
      <p className="bex-kicker">Symptom-first diagnosis</p><h2 id="bex-symptoms">What is wrong with your laptop battery?</h2>
      <div className="bex-grid">{symptoms.map(([title,detail])=><a key={title} className="bex-card" href={quote(title)}><BatteryCharging size={24} aria-hidden="true"/><h3>{title}</h3><p>{detail}</p><span>Discuss this symptom on WhatsApp</span></a>)}</div>
    </section>
    <section className="bex-panel bex-safety" aria-labelledby="bex-safety">
      <h2 id="bex-safety"><AlertTriangle aria-hidden="true"/> Swollen laptop battery? Stop using and charging it.</h2>
      <p>Switch off and disconnect the charger if safe. Do not press, puncture, bend or attempt removal. Contact KCROC before arranging transport; do not send a swollen battery through an ordinary courier. If there is smoke, hissing or fire, move away and contact emergency services.</p>
      <a className="bex-cta" href={quote('Swollen battery — safety and transport advice')}>Ask for safe handling advice</a>
    </section>
    <section className="bex-panel" aria-labelledby="bex-diagnostic">
      <h2 id="bex-diagnostic">Battery fault or charging circuit fault?</h2>
      <div className="bex-grid">
        <article className="bex-card"><h3>Battery wear</h3><p>Short runtime, failed health test or instability on battery power. Compare reported capacity and behaviour with the model specification.</p></article>
        <article className="bex-card"><h3>Charger or port</h3><p>Check adapter wattage, connector, cable and USB-C Power Delivery where applicable. A new battery may not fix an input fault.</p><Link to="/laptop-charging-port-repair-kuwait">Charging port diagnosis</Link></article>
        <article className="bex-card"><h3>Motherboard charging path</h3><p>Check the power path, battery connector and charging controller where indicated. Confirm the fault before quoting a battery.</p><Link to="/motherboard-repair-kuwait">Motherboard diagnosis</Link></article>
      </div>
    </section>
    <section className="bex-panel" aria-labelledby="bex-compatibility">
      <h2 id="bex-compatibility">Battery compatibility by laptop family</h2><p>Examples, not a stock or compatibility guarantee. Exact model, battery part number, connector, voltage, physical fit and manufacturer guidance determine suitability. Send the external model label or Service Tag if safe; do not open a swollen device.</p>
      <div className="bex-grid">{models.map(([brand,family])=><article className="bex-card" key={brand}><h3>{brand}</h3><p>{family}</p></article>)}</div>
    </section>
  </div>;
}

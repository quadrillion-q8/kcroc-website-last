// KCROC Geographic Service Atlas — shared English / Arabic location discovery.
// Design methodology adapted from Unslop by Damir Sokolovsky, CC BY 4.0.
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X, Building2, MessageCircle } from 'lucide-react';
import { KCROC_GRAPH } from '../data/graph';
import { SEOEngine } from '../core/components/SEOEngine';
import { IMAGES } from '../constants/images';
import { arabicLocationDestination } from '../utils/arabicLocationRoutes';
import './KCROCEditorialRollout.css';
import './GeographicServiceAtlas.css';

const GROUPS = [
  { id: 'capital', en: 'Capital', ar: 'العاصمة', slugs: ['kuwait-city','shuwaikh-residential','abdullah-al-salem','shamiya','nuzha','adailiya','kaifan','qortuba','yarmouk','surra'] },
  { id: 'hawalli', en: 'Hawalli', ar: 'حولي', slugs: ['hawalli','salmiya','jabriya','bayan','rumaithiya','mishref'] },
  { id: 'farwaniya', en: 'Farwaniya', ar: 'الفروانية', slugs: ['farwaniya','khaitan','riggae'] },
  { id: 'jahra', en: 'Jahra', ar: 'الجهراء', slugs: ['jahra'] },
  { id: 'ahmadi', en: 'Ahmadi', ar: 'الأحمدي', slugs: ['ahmadi','fahaheel','mangaf','mahboula','abu-halifa'] },
  { id: 'mubarak', en: 'Mubarak Al-Kabeer', ar: 'مبارك الكبير', slugs: ['mubarak-al-kabeer','sabah-al-salem','messila'] },
] as const;

// Presentation-only geographic grouping and spelling aliases; active route membership
// and localized destinations are always taken from the graph.
const AREA_ALIASES: Record<string,string> = {
  'kuwait-city': 'capital downtown sharq qibla jibla mirqab dasman safat bneid al gar bn eid al gar العاصمة شرق القبلة المرقاب دسمان بنيد القار',
  'shuwaikh-residential': 'shuwaikh الشويخ',
  'abdullah-al-salem': 'abdulla al salem abdullah alsalem عبدالله السالم',
  'farwaniya': 'farwaniyah الفروانية',
  'riggae': 'riggai riqqae الرقعي',
  'hawalli': 'hawally hawali حولي',
  'salmiya': 'salmiyah السالمية',
  'jabriya': 'الجابرية jabriyyah jabriya',
  'bayan': 'بيان bayan',
  'rumaithiya': 'rumaitheya rumaithiyah الرميثية',
  'jahra': 'jahraa الجهراء',
  'ahmadi': 'al ahmadi الاحمدي',
  'abu-halifa': 'abu hulaifa abuhalifa ابوحليفة أبو حليفة',
  'mahboula': 'mahbula المهبولة',
  'mubarak-al-kabeer': 'mubarak al kabir adan qurain qusour مبارك الكبير العدان القرين القصور',
  'sabah-al-salem': 'sabah alsalem sabah al salim صباح السالم',
  'messila': 'masayel المسيلة',
};
const normalize = (value: string) => value.toLowerCase().normalize('NFKD')
  .replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
  .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
  .replace(/[-_]+/g,' ').replace(/\s+/g,' ').trim();

const COPY = {
  en: {
    home:'Home', area:'Service areas', eyebrow:'One repair lab · Kuwait-wide collection',
    title:'Computer repair across Kuwait', intro:'Find your area. We collect your computer or laptop from your home or office, diagnose and repair it at our Hawalli workshop, and return it to you.',
    find:'Find your service area', book:'Book free pickup', whatsapp:'WhatsApp KCROC',
    network:'Our service network', networkNote:'Service coverage diagram, not a geographic map or live dispatch route',
    lab:'Hawalli repair lab', count:'Listed locations', governorates:'Governorates', physical:'Physical workshop',
    workshopTitle:'One workshop. Centralized expertise.', workshopText:'Every device is diagnosed and repaired at our central Hawalli laboratory. Visit the workshop or arrange free collection from your location.',
    address:'Ibn Khaldoun Street, Al Mullah Complex, Basement Shop 19, Hawalli', hours:'Daily, 10 AM–10 PM',
    workshopLink:'Explore the Hawalli workshop', photo:'Technician inspecting an open MacBook Pro on the Hawalli repair bench',
    directory:'Find computer repair in your area', directoryIntro:'Choose your governorate or search in English or Arabic. Every listed area has its own repair-service page.',
    search:'Area name', placeholder:'e.g. Salmiya or Sharq', group:'Governorate', all:'All governorates', clear:'Clear filters',
    noResults:'No matching listed area. We still offer pickup across Kuwait; contact us to confirm collection.',
    pickup:'Free pickup & delivery', walkin:'Physical repair lab · Walk-in or pickup', fallback:'Details in English',
    process:'How pickup and repair works', steps:[['Collect','Arrange a free home or office handover.'],['Diagnose','We check the fault at the Hawalli lab and explain the price.'],['Repair','We proceed only after you approve the quote.'],['Return','Your repaired device is tested and delivered back.']],
    assurances:'Repair without guesswork', policies:['Free initial diagnosis','No Fix, No Fee','30-day warranty on completed repairs'],
    support:'Not sure which area to choose?', supportText:'Send your area and device details on WhatsApp. We will confirm the pickup arrangements.', service:'Explore computer repair services', contact:'Contact KCROC',
  },
  ar: {
    home:'الرئيسية', area:'مناطق الخدمة', eyebrow:'مختبر واحد · استلام من كل الكويت',
    title:'تصليح الكمبيوتر واللابتوب بكل الكويت', intro:'اختار منطقتك. نستلم جهازك من البيت أو المكتب مجانًا، نفحصه ونصلحه بمختبرنا بحولي، ونرجعه لك.',
    find:'دور على منطقتك', book:'احجز استلام مجاني', whatsapp:'راسلنا على واتساب',
    network:'شبكة مناطق الخدمة', networkNote:'مخطط توضيحي للتغطية، مو خريطة جغرافية أو مسار توصيل مباشر',
    lab:'مختبر حولي', count:'منطقة مدرجة', governorates:'محافظات', physical:'مختبر فعلي',
    workshopTitle:'مختبر واحد وخبرة متخصصة', workshopText:'نفحص ونصلح كل الأجهزة بمختبرنا المركزي بحولي. تقدر تزور المختبر أو ترتب استلام مجاني من منطقتك.',
    address:'شارع ابن خلدون، مجمع الملا، السرداب، محل 19، حولي', hours:'يوميًا من 10 صباحًا إلى 10 مساءً',
    workshopLink:'تعرف على مختبر حولي', photo:'فنّي يفحص اللوحة الأم لجهاز ماك بوك برو مفتوح في مختبر حولي',
    directory:'دور على خدمة التصليح بمنطقتك', directoryIntro:'اختار المحافظة أو اكتب اسم منطقتك بالعربي أو الإنجليزي. لكل منطقة مدرجة صفحة خدمة خاصة فيها.',
    search:'اسم المنطقة', placeholder:'مثل السالمية أو شرق', group:'المحافظة', all:'كل المحافظات', clear:'امسح الفلاتر',
    noResults:'ما لقينا منطقة مطابقة بالقائمة. نوفر الاستلام بكل الكويت؛ تواصل معانا لتأكيد الاستلام.',
    pickup:'استلام وتوصيل مجاني', walkin:'مختبر فعلي · زيارة أو استلام', fallback:'التفاصيل بالإنجليزي',
    process:'شلون يتم الاستلام والتصليح؟', steps:[['الاستلام','ننسق استلام مجاني من البيت أو المكتب.'],['الفحص','نفحص العطل بمختبر حولي ونوضح لك السعر.'],['التصليح','نبدأ الشغل بعد موافقتك على السعر.'],['التوصيل','نختبر الجهاز بعد التصليح ونرجعه لك.']],
    assurances:'تصليح واضح بدون تخمين', policies:['فحص أولي مجاني','إذا ما صلحناه، ما تدفع','ضمان 30 يوم على الإصلاح المكتمل'],
    support:'مو متأكد أي منطقة تختار؟', supportText:'دز لنا منطقتك وتفاصيل جهازك على واتساب، ونأكد لك ترتيب الاستلام.', service:'خدمات تصليح الكمبيوتر واللابتوب', contact:'تواصل معانا',
  },
} as const;

export function GeographicServiceAtlas({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const ar = locale === 'ar', t = COPY[locale];
  const [query,setQuery] = useState('');
  const [selected,setSelected] = useState('all');
  const locations = KCROC_GRAPH.locations.filter((location) => location.isActive !== false);
  const page = KCROC_GRAPH.pages.find(p => p.id === (ar ? 'page-ar-locations' : 'page-locations'))!;
  const business = KCROC_GRAPH.business!;
  const waLink = 'https://wa.me/' + business.telephone + '?text=' + encodeURIComponent(ar ? 'السلام عليكم، أبي أرتب استلام جهاز للتصليح بالكويت.' : 'Hi KCROC, I need computer repair pickup in Kuwait.');
  const items = locations.map(location => {
    const localized = arabicLocationDestination(location.slug);
    const group = GROUPS.find(g => (g.slugs as readonly string[]).includes(location.slug));
    const en = location.title.replace(/ Repair Center$/i,'');
    const name = ar ? localized.title : en;
    return { slug:location.slug, name, path:ar ? localized.path : '/location/'+location.slug,
      translated:ar ? localized.hasArabic : true, physical:location.isPhysicalLocation,
      group:group?.id ?? 'other', search:normalize([en,localized.title,location.slug,AREA_ALIASES[location.slug] ?? ''].join(' ')) };
  });
  const groups = [...GROUPS.map(g=>({id:g.id,label:g[locale]})),{id:'other',label:ar?'مناطق أخرى':'Other areas'}]
    .map(g=>({...g,items:items.filter(item=>item.group===g.id).sort((a,b)=>a.name.localeCompare(b.name,locale))}))
    .filter(g=>g.items.length>0);
  const ordered = groups.flatMap(g=>g.items);
  const matches = (item: typeof items[number]) => (selected==='all'||selected===item.group) && normalize(query).split(' ').every(word=>item.search.includes(word));
  const visible = ordered.filter(matches).length;
  const lab = items.find(item=>item.physical);
  const photo = IMAGES.workshop.macbookBench;
  const booking = ar ? '/ar/book' : '/book';
  const home = ar ? '/ar' : '/';
  const repair = ar ? '/ar/computer-repair-kuwait' : '/computer-repair-kuwait';
  const collection = { title:page.seo.title,description:page.seo.description ?? page.description,name:page.title,
    items:ordered.map(item=>({name:item.name,path:item.path})) };

  return <>
    <SEOEngine entityId={page.id} collection={collection}/>
    <div lang={ar?'ar-KW':'en-KW'} dir={ar?'rtl':'ltr'} className="kcroc-atlas" data-kcroc-rollout="locations-index" data-atlas-locale={locale}>
      <div className="atlas-shell">
        <nav aria-label={ar?'مسار التنقل':'Breadcrumb'} className="atlas-breadcrumb">
          <Link to={home}>{t.home}</Link><span aria-hidden="true">/</span><span aria-current="page">{t.area}</span>
        </nav>
        <header className="atlas-hero" data-atlas-hero>
          <div className="atlas-intro">
            <p className="atlas-eyebrow">{t.eyebrow}</p>
            <h1>{t.title}</h1>
            <p className="atlas-lead">{t.intro}</p>
            <div className="atlas-actions">
              <a className="atlas-primary" href="#atlas-directory">{t.find}<ArrowRight className="atlas-arrow" aria-hidden="true"/></a>
              <Link className="atlas-secondary" to={booking}>{t.book}</Link>
            </div>
          </div>
          <figure className="atlas-network" aria-label={t.network}>
            <figcaption>{t.network}</figcaption>
            <div className="atlas-network-grid" aria-hidden="true">
              <div className="atlas-network-side">{GROUPS.slice(0,3).map(g=><span key={g.id}>{g[locale]}</span>)}</div>
              <div className="atlas-network-center"><Building2 size={24} strokeWidth={1.5}/><strong>{t.lab}</strong></div>
              <div className="atlas-network-side">{GROUPS.slice(3).map(g=><span key={g.id}>{g[locale]}</span>)}</div>
            </div>
            <p>{t.networkNote}</p>
          </figure>
        </header>
        <div className="atlas-stats" aria-label={t.network}>
          <div><strong>{locations.length}</strong><span>{t.count}</span></div>
          <div><strong>{GROUPS.length}</strong><span>{t.governorates}</span></div>
          <div><strong>{locations.filter(location=>location.isPhysicalLocation).length}</strong><span>{t.physical}</span></div>
        </div>
        {lab && <section className="atlas-workshop" data-atlas-workshop aria-labelledby="atlas-workshop-title">
          <div>
            <p className="atlas-eyebrow">{t.lab}</p>
            <h2 id="atlas-workshop-title">{t.workshopTitle}</h2>
            <p>{t.workshopText}</p>
            <address>{t.address}<br/>{t.hours}</address>
            <Link className="atlas-workshop-link" to={lab.path}>{t.workshopLink}<ArrowRight className="atlas-arrow" aria-hidden="true"/></Link>
          </div>
          <figure><img src={photo.src} alt={t.photo} width={photo.width} height={photo.height} loading="lazy" decoding="async"/><figcaption>{t.photo}</figcaption></figure>
        </section>}
        <section id="atlas-directory" className="atlas-directory" data-kcroc-editorial-panel="service-area-cards" data-kcroc-surface="dark" aria-labelledby="atlas-directory-title">
          <div className="atlas-section-heading"><h2 id="atlas-directory-title">{t.directory}</h2><p>{t.directoryIntro}</p></div>
          <div className="atlas-controls" data-atlas-controls>
            <label htmlFor="atlas-query">{t.search}<span className="atlas-search"><Search size={18} strokeWidth={1.5} aria-hidden="true"/><input id="atlas-query" type="search" value={query} placeholder={t.placeholder} onChange={e=>setQuery(e.target.value)} autoComplete="off"/></span></label>
            <label htmlFor="atlas-governorate">{t.group}<select id="atlas-governorate" value={selected} onChange={e=>setSelected(e.target.value)}><option value="all">{t.all}</option>{groups.map(g=><option key={g.id} value={g.id}>{g.label}</option>)}</select></label>
            <button type="button" className="atlas-reset" onClick={()=>{setQuery('');setSelected('all');}} disabled={!query&&selected==='all'}><X size={18} strokeWidth={1.5} aria-hidden="true"/>{t.clear}</button>
          </div>
          <p className="atlas-result" role="status" aria-live="polite" data-atlas-result-count={visible}>{ar ? visible+' من '+items.length+' منطقة' : visible+' of '+items.length+' locations'}</p>
          <div className="atlas-groups">
            {groups.map(g=><section key={g.id} className="atlas-group" data-atlas-group={g.id} hidden={!g.items.some(matches)} aria-labelledby={'atlas-group-'+g.id}>
              <h3 id={'atlas-group-'+g.id}>{g.label}<span>{g.items.filter(matches).length}</span></h3>
              <ul>{g.items.map(item=><li key={item.slug} hidden={!matches(item)}>
                <Link to={item.path} data-directory-item={item.slug} data-translated={String(item.translated)} data-atlas-physical={String(!!item.physical)} className="atlas-area-link">
                  <span><strong>{ar?'تصليح كمبيوتر '+item.name:'Computer Repair '+item.name}</strong><small>{item.physical?t.walkin:t.pickup}{!item.translated?' · '+t.fallback:''}</small></span>
                  <ArrowRight className="atlas-arrow" aria-hidden="true"/>
                </Link>
              </li>)}</ul>
            </section>)}
          </div>
          {visible===0 && <div className="atlas-empty" data-atlas-empty><p>{t.noResults}</p><a className="atlas-secondary" href={waLink} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a></div>}
        </section>
        <section className="atlas-process" aria-labelledby="atlas-process-title">
          <h2 id="atlas-process-title">{t.process}</h2>
          <ol>{t.steps.map(([title,description],i)=><li key={title}><span className="atlas-step">{String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{description}</p></li>)}</ol>
        </section>
        <section className="atlas-support" data-kcroc-editorial-panel="locations-support" data-kcroc-surface="dark" aria-labelledby="atlas-support-title">
          <div><h2>{t.assurances}</h2><ul className="atlas-policies">{t.policies.map(p=><li key={p}>{p}</li>)}</ul><Link to={repair} className="atlas-text-link">{t.service}<ArrowRight className="atlas-arrow" aria-hidden="true"/></Link>{ar && <p>تعرف على <Link to="/ar" data-authority-pilot="technician" className="atlas-text-link">مختبر KCROC لتصليح الكمبيوتر واللابتوب في الكويت</Link> وطريقة خدمتنا.</p>}</div>
          <div><h2 id="atlas-support-title">{t.support}</h2><p>{t.supportText}</p><div className="atlas-actions"><Link to={booking} className="atlas-primary">{t.book}</Link><a href={waLink} target="_blank" rel="noopener noreferrer" className="atlas-secondary"><MessageCircle size={18} strokeWidth={1.5} aria-hidden="true"/>{t.whatsapp}</a></div><Link to={ar?'/ar/contact':'/contact'} className="atlas-text-link">{t.contact}</Link></div>
        </section>
      </div>
    </div>
  </>;
}
export default function Locations() {
  return <GeographicServiceAtlas/>;
}

import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, MapPin, Search, X } from 'lucide-react';

export type NearMeArea = { path:string; title:string; physical:boolean; districts?:readonly string[]; description?:string; englishOnly?:boolean };
const normalize = (value:string) => value.normalize('NFKD').toLowerCase().replace(/[\u064b-\u065f\u0670]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[\s_-]+/g,' ').trim();

export default function NearMeAreaFinder({ areas, locale }: {areas:readonly NearMeArea[];locale:'en'|'ar'}) {
 const ar=locale==='ar';
 const [query,setQuery]=useState('');
 const more=useRef<HTMLDetailsElement>(null);
 const normalized=normalize(query);
 const matches=(area:NearMeArea)=>!normalized || normalize([area.title,area.path,...(area.districts??[])].join(' ')).includes(normalized);
 const total=areas.filter(matches).length;
 const featured=areas.slice(0,6),remaining=areas.slice(6);
 function search(value:string){setQuery(value);if(more.current)more.current.open=Boolean(normalize(value));}
 function renderArea(area:NearMeArea){
  return <li key={area.path} data-near-me-area-item="true" hidden={!matches(area)}>
   <Link data-near-me-area-link="true" to={area.path} className="nm-area-link">
    <span className="nm-area-main"><span className="nm-area-type"><MapPin size={15} aria-hidden="true"/>{area.physical?(ar?'المختبر الفعلي':'Physical repair lab'):(ar?'منطقة استلام':'Pickup service area')}</span>
    <span className="nm-area-title">{ar?'تصليح كمبيوتر ':'Computer Repair '}{area.title}</span>
    {area.description && <span className="nm-area-description">{area.description}</span>}
    {area.englishOnly && <span className="nm-area-description">{ar?'تفاصيل الخدمة بالإنجليزي':'Details in English'}</span>}
    {!!area.districts?.length && <span className="nm-area-tags">{area.districts.slice(0,3).map(district=><span key={district} data-near-me-district="true">{district}</span>)}</span>}
    </span><ArrowRight size={18} className={ar?'rotate-180':''} aria-hidden="true"/>
   </Link>
  </li>;
 }
 return <div data-near-me-area-finder={locale} className="nm-finder">
  <label htmlFor={`near-me-area-search-${locale}`} className="nm-search-label">{ar?'ابحث عن منطقتك':'Search your district or area'}</label>
  <div className="nm-search"><Search size={20} aria-hidden="true"/><input id={`near-me-area-search-${locale}`} type="search" autoComplete="off" value={query} onChange={e=>search(e.target.value)} placeholder={ar?'مثال: حولي، السالمية، الجهراء':'e.g. Hawalli, Salmiya, Jahra'}/>{query && <button type="button" onClick={()=>search('')} aria-label={ar?'مسح البحث':'Clear search'}><X size={18} aria-hidden="true"/></button>}</div>
  <p className="nm-search-status" role="status">{ar?`${total} منطقة خدمة`:`${total} service areas`}{normalized?(ar?' تطابق البحث':' match your search'):''}</p>
  {total===0 && <p className="nm-empty">{ar?'ما لقيت منطقتك؟ نغطي كل محافظات الكويت. تواصل معانا لترتيب الاستلام.':'No matching area? We cover all Kuwait governorates. Contact us to arrange pickup.'} <Link to={ar?'/ar/book':'/book'}>{ar?'احجز استلام':'Book pickup'}</Link></p>}
  <ul className="nm-area-grid">{featured.map(renderArea)}</ul>
  {remaining.length>0 && <details ref={more} data-near-me-more-areas="true" className="nm-more" hidden={Boolean(normalized)&&!remaining.some(matches)}><summary><span>{ar?`عرض باقي المناطق (${remaining.length})`:`More service areas (${remaining.length})`}</span><ChevronDown size={19} aria-hidden="true"/></summary><ul className="nm-area-grid">{remaining.map(renderArea)}</ul></details>}
 </div>;
}

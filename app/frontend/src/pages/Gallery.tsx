import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Camera, ChevronLeft, ChevronRight, Maximize2, MessageCircle, Phone, Search, X } from 'lucide-react';
import { galleryCategories } from '../constants/galleryData';
import { galleryArchive, galleryTopics, normalize, updated, type Photo } from '../constants/galleryArchive';
import { SEOEngine } from '../core/components/SEOEngine';
import { buildWhatsAppLink } from '../utils/whatsappIntent';
import { KCROC_GRAPH } from '../data/graph';
import './KCROCEditorialRollout.css';
import './Gallery.css';

const WA_LINK = buildWhatsAppLink('Hi KCROC, I need a professional repair. Please arrange free pickup.');
const CALL_LINK = `tel:+${KCROC_GRAPH.business!.telephone}`;
const PAGE_SIZE = 24;

const Shot = React.memo(function Shot({ photo, ar, priority = false }: { photo: Photo; ar: boolean; priority?: boolean }) {
  const { image, name } = photo;
  const ref = useRef<HTMLImageElement>(null);
  const [state, setState] = useState('loading');
  useEffect(() => {
    const img = ref.current;
    if (img?.complete) setState(img.naturalWidth ? 'ready' : 'error');
  }, []);
  return <span className="kg-shot" data-state={state}>
    {state === 'loading' && <Camera aria-hidden="true" />}
    <img ref={ref} src={image.thumb || image.src} alt={name}
      width={image.thumbWidth || image.width} height={image.thumbHeight || image.height}
      decoding="async" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'}
      onLoad={() => setState('ready')} onError={e => {
        if (image.thumb && e.currentTarget.getAttribute('src') === image.thumb) e.currentTarget.src = image.src;
        else setState('error');
      }} />
    {state === 'error' ? <span className="kg-failure">
      {ar ? 'الصورة ما تحمّلت. اضغط عشان تفتحها.' : 'Preview unavailable. Open the full photo.'}
    </span> : <Maximize2 aria-hidden="true" size={18} />}
  </span>;
});

type Open = (photo: Photo, group: Photo[]) => void;

function Comparison({ pair, title, text, ar, open }: {
  pair: Photo[]; title: string; text: string; ar: boolean; open: Open;
}) {
  const [split, setSplit] = useState(50);
  return <figure className="kg-comparison">
    <div className="kg-stage" style={{ '--cut': split + '%' } as React.CSSProperties}>
      {pair.map((photo, index) => <button key={photo.key} type="button" data-gallery-photo="true"
        onClick={() => open(photo, pair)} onFocus={() => setSplit(s => Math.min(85, Math.max(15, s)))}
        aria-label={(ar ? 'كبّر الصورة ' : 'Open photo ') + photo.name}>
        <Shot ar={ar} photo={photo} />
        <span className="kg-tag">{index ? (ar ? 'نظيف' : 'Clear') : (ar ? 'مسكّر' : 'Blocked')}</span>
      </button>)}
      <input type="range" min="0" max="100" value={split} aria-label={title}
        aria-valuetext={ar ? `الجزء المسكّر ظاهر بنسبة ${split}٪` : `${split}% of blocked view shown`}
        onChange={e => setSplit(Number(e.currentTarget.value))} />
    </div>
    <figcaption><strong>{title}</strong>{text}</figcaption>
  </figure>;
}

function FullPhoto({ photo, ar }: { photo: Photo; ar: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="kg-failure">
    <span role="status">{ar ? 'ما قدرنا نحمّل الصورة.' : 'Unable to load this photo.'}</span>
    <button type="button" onClick={() => setFailed(false)}>{ar ? 'جرّب مرة ثانية' : 'Retry'}</button>
  </div>;
  return <img src={photo.src} alt={photo.name} width={photo.image.width} height={photo.image.height}
    onError={() => setFailed(true)} />;
}

function Viewer({ group, start, ar, close }: { group: Photo[]; start: number; ar: boolean; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const touch = useRef<[number,number] | null>(null);
  const [index, setIndex] = useState(start);
  const [zoom, setZoom] = useState(false);
  const photo = group[index];
  function move(delta: number) {
    setZoom(false);
    setIndex(i => (i + delta + group.length) % group.length);
  }
  useEffect(() => {
    const dialog = ref.current!;
    const original = document.body.style.overflow;
    const opener = document.activeElement;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = original;
      if (opener instanceof HTMLElement) opener.focus({preventScroll:true});
    };
  }, []);
  useEffect(() => {
    if (group.length > 1) new Image().src = group[(index + 1) % group.length].src;
  }, [index, group]);
  return <dialog ref={ref} className="kg-view" aria-labelledby="kg-name" onCancel={close}
    onClick={e => { if (e.target === e.currentTarget) close(); }}
    onKeyDown={e => {
      if (zoom || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      move((e.key === 'ArrowLeft') === ar ? 1 : -1);
    }}>
    <div>
      <div className="kg-toolbar">
        <bdi dir="ltr" role="status">{index+1} / {group.length}</bdi>
        {group.length > 1 && <>
          <button type="button" aria-label={ar?'الصورة السابقة':'Previous photo'} onClick={() => move(-1)}>{ar?<ChevronRight/>:<ChevronLeft/>}</button>
          <button type="button" aria-label={ar?'الصورة التالية':'Next photo'} onClick={() => move(1)}>{ar?<ChevronLeft/>:<ChevronRight/>}</button>
        </>}
        <button type="button" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>{zoom ? (ar?'صغّر':'Fit') : (ar?'كبّر':'Zoom')}</button>
        <button type="button" autoFocus aria-label={ar?'سكّر الصورة':'Close photo'} onClick={close}><X/></button>
      </div>
      <div className="kg-full" key={photo.key} data-zoom={zoom} tabIndex={0}
        onTouchStart={e => { const t=e.touches[0]; touch.current=e.touches.length===1?[t.clientX,t.clientY]:null; }}
        onTouchEnd={e => {
          if (!touch.current || zoom) return;
          const t=e.changedTouches[0], dx=t.clientX-touch.current[0], dy=t.clientY-touch.current[1];
          touch.current=null;
          if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5) move((dx>0)===ar?1:-1);
        }}>
        <FullPhoto photo={photo} ar={ar} />
      </div>
      <div className="kg-details" aria-live="polite">
        <h2 id="kg-name">{photo.name}</h2>
        <p>{photo.caption}</p>
        <a href={photo.href}>{photo.link} {ar?'←':'→'}</a>
      </div>
    </div>
  </dialog>;
}

export default function Gallery() {
  const ar = useLocation().pathname.startsWith('/ar/');
  const { photos, featured, archive } = useMemo(() => galleryArchive(ar), [ar]);
  const metadata = useMemo(() =>
    <SEOEngine entityId={ar?'page-ar-gallery':'page-gallery'} gallery={{photos,updated}}/>, [ar, photos]);
  const [category,setCategory] = useState('All');
  const [query,setQuery] = useState('');
  const [limit,setLimit] = useState(PAGE_SIZE);
  const [viewer,setViewer] = useState<{ group: Photo[]; start: number } | null>(null);
  const open: Open = (photo,group) => setViewer({group,start:group.indexOf(photo)});
  const results = useMemo(() => {
    const words=normalize(query).split(' ');
    return archive.filter(p => words.every(word => p.search.includes(word)));
  }, [query,archive]);
  const matches = category === 'All' ? results : results.filter(p => p.category===category);
  const shown = Math.min(limit,matches.length);
  const grid = useRef<HTMLDivElement>(null);
  const focusNext = useRef<number | null>(null);
  useEffect(() => {
    if (focusNext.current !== null) grid.current?.querySelector<HTMLButtonElement>(`[data-position="${focusNext.current}"]`)?.focus();
    focusNext.current=null;
  }, [limit]);
  function more(count:number) {
    focusNext.current=shown;
    setLimit(count);
  }
  const hero=featured[0];
  const summary=ar ? `نعرض ${shown} من ${matches.length} صورة` : `${shown} of ${matches.length} shown`;
  return (
    <div className="kg" data-kcroc-rollout="gallery" dir={ar?'rtl':'ltr'} lang={ar?'ar-KW':'en-KW'}>
      {metadata}
      {viewer && <Viewer {...viewer} ar={ar} close={() => setViewer(null)}/>}
      <div className="kg-wrap">
        <header className="kg-hero">
          <div>
            <span className="kg-kicker">{ar?'مختبر حولي · الكويت':'Hawalli workshop · Kuwait'}</span>
            <h1>{ar?'معرض صور التصليح':'Repair Gallery'}</h1>
            <p>{ar?'تسمع صوت المروحة عالي بس الهوا اللي يطلع ضعيف؟ بالصور نوريك وين يتجمّع الغبار، وشنو نفحص قبل نقرّر نبدّل أي قطعة.':'Can you hear the fan but barely feel air from the vent? See where dust collects and what we check before recommending a replacement.'}</p>
            <div className="kg-byline">
              <a href={ar?'/ar/author/imran':'/author/imran'}>{ar?'عمران ناطق':'Imran Natiq'}</a>
              <span>{ar?'مؤسس المختبر ورئيس الفنيين':'Founder and lead technician'}</span>
            </div>
            <ul><li>{ar?`${photos.length} صورة من المختبر`:`${photos.length} workshop photos`}</li>
              <li>{ar?'ملاحظات الفحص':'Diagnostic notes'}</li>
              <li>{ar?'آخر تحديث ':'Updated '}<time dateTime={updated}>{ar?'30 ديسمبر 2026':'30 Dec 2026'}</time></li></ul>
          </div>
          <figure>
            <button type="button" data-gallery-photo="true" onClick={() => open(hero,photos)}>
              <Shot ar={ar} photo={hero} priority/>
            </button>
            <figcaption>{ar?'فحص مذربورد ماك بوك برو في مختبرنا بحولي.':'Inspecting a MacBook Pro motherboard at the Hawalli workbench.'}</figcaption>
          </figure>
        </header>
        <section className="kg-compare" aria-labelledby="kg-compare">
          <h2 id="kg-compare">{ar?'وين ينحشر الغبار؟':'Where does dust block airflow?'}</h2>
          <p>{ar?'حرّك الفاصل أو استخدم الأسهم عشان تقارن أمثلة مختلفة. اضغط على أي صورة عشان تكبّرها.':'Drag the divider or use the arrow keys to compare separate examples. Select either photo to inspect it.'}</p>
          <div className="kg-pairs">
            <Comparison ar={ar} pair={featured.slice(1,3)} open={open}
              title={ar?'ريش مروحة Lenovo Legion':'Lenovo Legion fan blades'}
              text={ar?'شوف الفراغ بين الريش. إذا الغبار ملاه، المروحة تدور بس تدفّ هوا أقل.':'Look between the curved blades. Dust fills the gaps and the spinning fan moves less air.'}/>
            <Comparison ar={ar} pair={featured.slice(3,5)} open={open}
              title={ar?'فتحات المشتت الحراري':'Heatsink fins'}
              text={ar?'الوبر يتجمّع من داخل على صف الزعانف. عشان جذي نفحص المخرج حتى لو المروحة نظيفة.':'Lint collects on the inside face of the fins. That is why we check the exhaust even when the fan is clean.'}/>
          </div>
        </section>
        <section className="kg-archive" aria-labelledby="kg-archive">
          <div className="kg-line">
            <h2 id="kg-archive">{ar?'صور أكثر من المختبر':'More from the workbench'}</h2>
            <label><Search size={19} aria-hidden="true"/>
              <input type="search" autoComplete="off" dir={ar?'rtl':'ltr'}
                aria-label={ar?'دوّر بصور المختبر':'Search workshop photos'}
                placeholder={ar?'جرّب «مروحة» أو Dell أو SSD':'Try “fan”, Dell or SSD'} value={query}
                onChange={e=>{setQuery(e.target.value);setLimit(PAGE_SIZE);}}/>
            </label>
          </div>
          <div className="kg-topics" role="group" aria-label={ar?'فلتر الصور':'Filter photos'}>
            {galleryCategories.map(cat => <button type="button" key={cat} aria-pressed={category===cat}
              onClick={()=>{setCategory(cat);setLimit(PAGE_SIZE);}}>
              {ar?galleryTopics[cat]:cat} <bdi>({cat==='All'?results.length:results.filter(p=>p.category===cat).length})</bdi>
            </button>)}
          </div>
          <div className="kg-result">
            <span role="status">{matches.length?summary:(ar?'ما لقينا صور. جرّب كلمة ثانية.':'No matches. Try another part name.')}</span>
            {(query || category!=='All') && <button type="button" onClick={()=>{setCategory('All');setQuery('');setLimit(PAGE_SIZE);}}>{ar?'مسح الفلاتر':'Clear filters'}</button>}
          </div>
          <div ref={grid} className="kg-grid">
            {matches.map((photo,index) => <button type="button" key={photo.key} hidden={index>=shown}
              data-gallery-photo="true" data-position={index} onClick={()=>open(photo,matches)}>
              {index < shown ? <Shot ar={ar} photo={photo}/> :
                <img loading="lazy" alt={photo.name} src={photo.image.thumb || photo.src}
                  width={photo.image.thumbWidth || photo.image.width} height={photo.image.thumbHeight || photo.image.height}/>}
              <span className="kg-copy">
                <span className="kg-kicker">{photo.topic}</span>
                <strong aria-hidden="true">{photo.name}</strong>
                <span className="kg-note">{photo.caption}</span>
              </span>
            </button>)}
          </div>
          {shown < matches.length && <div className="kg-more">
            <button type="button" onClick={()=>more(shown+PAGE_SIZE)}>{ar?`عرض صور أكثر (${shown} من ${matches.length})`:`Load more photos (${summary})`}</button>
            <button type="button" onClick={()=>more(matches.length)}>{ar?'عرض الكل':'Show all photos'}</button>
          </div>}
        </section>

        <p id="photo-permissions" className="kg-byline scroll-mt-32">
          <bdi>© {KCROC_GRAPH.business!.legalName}</bdi>.{' '}
          {ar ? 'قبل ما تنسخ أو تعيد نشر أي صورة من المعرض، ' : 'Before copying or republishing a gallery photo, '}
          <a href={ar ? '/ar/contact' : '/contact'}>{ar ? 'تواصل معانا لطلب الإذن' : 'contact us for permission'}</a>.
          {ar ? ' دزّ لنا رابط الصورة ووضّح وين تبي تستخدمها.' : ' Include the photo link and how you plan to use it.'}
        </p>
        <section className="max-w-4xl mx-auto text-center" data-kcroc-editorial-panel="gallery-conversion">
            <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
              <h2 className="text-xl sm:text-3xl font-black text-white mb-4 sm:mb-6">{ar?"تحتاج تصليح جهازك؟":"See a repair you need?"}</h2>
              <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
                <a href={ar?buildWhatsAppLink("السلام عليكم، أبي أرتب استلام جهازي للفحص والتصليح."):WA_LINK} target="_blank" rel="noopener noreferrer" className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] w-full sm:w-auto text-sm sm:text-base">
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" /> {ar?"اطلب استلام مجاني":"Request Free Pickup"}
                </a>
                <a href={CALL_LINK} className="bg-slate-800 border border-slate-700 hover:border-cyan-500/50 text-white font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl flex items-center justify-center gap-2 transition-colors w-full sm:w-auto text-sm sm:text-base">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" /> {ar?"اتصل بالفني":"Call Technician"}
                </a>
              </div>
            </div>
        </section>
      </div>
    </div>
  );
}

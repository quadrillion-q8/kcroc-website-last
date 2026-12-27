import { useState } from 'react';
import { MapPin } from 'lucide-react';
import MapComponent from '../MapComponent';

const directions = 'https://maps.google.com/?cid=3928987856909945446';
export default function HawalliMapPanel({ locale, onDirections }: { locale: 'en' | 'ar'; onDirections?: () => void }) {
  const ar = locale === 'ar';
  const [showMap, setShowMap] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const address = ar ? 'شارع ابن خلدون، مجمع الملا، البدروم، محل 19، حولي، الكويت' : 'Ibn Khaldoun Street, Al Mullah Complex, Basement Shop 19, Hawalli, Kuwait';
  return <div data-hawalli-map-panel="true" className="rounded-2xl border p-5">
    <div className="flex items-start gap-3">
      <MapPin className="mt-1 h-6 w-6 shrink-0" aria-hidden="true" />
      <div><h3 className="text-lg font-black">{ar ? 'موقع المختبر على Google Maps' : 'Find our Hawalli workshop'}</h3>
      <address className="mt-2 not-italic leading-7">{address}</address></div>
    </div>
    <div data-hawalli-landmark-cues="true" className="mt-4 rounded-xl border border-slate-300/20 bg-slate-900/10 p-4 text-start" dir={ar ? "rtl" : "ltr"}>
      <p className="text-sm font-black">{ar ? "علامات الوصول للمختبر" : "Walk-in orientation"}</p>
      <p className="mt-2 text-sm leading-7">{ar ? "حولي، شارع ابن خلدون · مجمع الملا · انزل السرداب ودوّر محل رقم 19." : "Hawalli · Ibn Khaldoun Street · Al Mullah Complex · Basement level · Shop 19."}</p>
      <p className="mt-1 text-xs leading-6">{ar ? "إذا وصلت المجمع وما لقيت المحل، افتح الاتجاهات أو دق علينا ونوصف لك الطريق." : "Once at Al Mullah Complex, head to the basement and look for Shop 19. Use directions or call if you need help finding the entrance."}</p>
    </div>
    <p className="mt-3 text-sm leading-7">{ar ? 'إذا الخريطة ما فتحت، استخدم رابط الاتجاهات أو اتصل فينا للمساعدة في الوصول إلى محل 19.' : 'If the embedded map is unavailable, open directions directly or contact us for help locating Shop 19.'}</p>
    <div className="mt-4 flex flex-wrap gap-3">
      <a data-hawalli-directions="true" href={directions} target="_blank" rel="noopener noreferrer" onClick={onDirections} className="inline-flex min-h-11 items-center rounded-xl border px-4 py-2 font-bold">{ar ? 'افتح الاتجاهات على Google Maps' : 'Open directions in Google Maps'}</a>
      <button type="button" aria-expanded={showMap} aria-controls="hawalli-map-embed" className="inline-flex min-h-11 items-center rounded-xl border px-4 py-2 font-bold" onClick={() => setShowMap(v => !v)}>{showMap ? (ar ? 'إخفاء الخريطة' : 'Hide map') : (ar ? 'عرض الخريطة هنا' : 'Show map here')}</button>
    </div>
    <button type="button" className="mt-3 inline-flex min-h-11 items-center rounded-xl border px-4 py-2 font-bold" onClick={async () => { try { await navigator.clipboard.writeText(address); setCopyStatus(ar ? "تم نسخ العنوان" : "Address copied"); } catch { setCopyStatus(ar ? "انسخ العنوان الظاهر أعلاه" : "Copy the address shown above"); } }}>{ar ? "نسخ العنوان" : "Copy address"}</button><p role="status" className="text-sm">{copyStatus}</p>
    <div id="hawalli-map-embed" hidden={!showMap} className="mt-4">{showMap && <MapComponent title={ar ? 'موقع مختبر KCROC في حولي' : 'KCROC Hawalli workshop on Google Maps'} />}</div>
  </div>;
}

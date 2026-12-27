import React from 'react';
import { useHomeLocale } from './homeLocale';
import { ArrowRight, Microscope, Search, Wrench, Thermometer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../../constants/images';

const BENCH_STEPS = [
  {
    title: 'Inspect',
    description: 'Visual inspection and microscope-assisted checks identify the physical and electrical clues before repair.',
    icon: Microscope,
    image: IMAGES.laptopHardware.laptopOpenRepairBench,
  },
  {
    title: 'Trace the Fault',
    description: 'Technicians isolate the failed power, charging, signal, or component-level circuit.',
    icon: Search,
    image: IMAGES.services.motherboardRepair,
  },
  {
    title: 'Repair the Board',
    description: 'Component-level work targets the failed component when board repair is technically viable.',
    icon: Wrench,
    image: IMAGES.laptopHardware.hpLaptopMotherboardRepairOpen,
  },
  {
    title: 'Thermal Service & Testing',
    description: 'Thermal service and functional testing help confirm stable operation before the device is returned.',
    icon: Thermometer,
    image: IMAGES.services.thermalService,
  },
];

export default function BehindBench() {
  const { ar, t, path } = useHomeLocale();
  return (
    <section
      className="w-full py-12 sm:py-12 px-4 sm:px-6 border-t border-slate-800/50 bg-brand-dark/20"
      aria-labelledby="behind-bench-title"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-6">
          <div className="inline-flex items-center gap-2 text-[#D4DBDE] text-sm font-medium mb-3">
            {t("Behind the Bench","من داخل المختبر")}
          </div>
          <h2 id="behind-bench-title" className="text-white text-3xl sm:text-4xl font-black tracking-tight">
            {t("See How KCROC Diagnoses and Repairs the Fault","شوف شلون نفحص ونصلح العطل في KCROC")}
          </h2>
          <p className="text-slate-400 mt-4 text-base leading-relaxed">
            {t("A practical look at the workflow behind component-level computer and laptop repair in Kuwait.","خطوات فعلية لفحص وتصليح الكمبيوتر واللابتوب على مستوى المكونات في مختبر حولي.")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {BENCH_STEPS.map(({ title, description, icon: Icon, image }, index) => (
            <article
              key={title}
              className="overflow-hidden rounded-xl border border-white/10 bg-[#141b1e]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                <img
                  src={image.src}
                  alt={ar ? ['لابتوب مفتوح على طاولة الفحص','تتبع عطل المذربورد','لوحة لابتوب HP مفتوحة للفحص والإصلاح','فحص التبريد واختبار الجهاز'][index] : image.alt}
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                  fetchPriority="low"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <span className="absolute start-3 top-3 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-brand-dark text-slate-200">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="absolute end-3 bottom-3 px-2 py-1 rounded-md bg-brand-dark text-slate-200 text-xs font-medium">
                  {t("Step","خطوة")} {index + 1}
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="text-white font-bold text-base sm:text-lg">{ar ? ['نفحص الجهاز','نتتبع سبب العطل','نصلح المذربورد','نفحص التبريد ونختبر الجهاز'][index] : title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mt-2">{ar ? ['نفحص الجهاز بصريًا وبالمجهر لتحديد علامات العطل.','نعزل الخلل في دوائر الطاقة أو الشحن أو الإشارات.','نصلح المكوّن المتضرر متى ما كان إصلاح اللوحة ممكنًا فنيًا.','نفحص التبريد ونختبر وظائف الجهاز قبل التسليم حسب نوع العطل.'][index] : description}</p>
                <details className="group mt-3 border-t border-white/10 pt-3">
                  <summary className="flex min-h-11 cursor-pointer items-center text-sm font-semibold text-[#efc19c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#dfa86f]">{t('View diagnostic workflow', 'شوف خطوات الفحص')}</summary>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{ar ? ['نراجع علامات الضرر الظاهرة قبل أي تدخل، ونوثق حالة الجهاز.','نقيس خطوط الطاقة ونفحص المكونات لتحديد سبب العطل قبل اقتراح التبديل.','نختبر إمكانية إصلاح المكوّن بدل تبديل المذربورد كاملة.','نراجع درجات الحرارة ووظائف الجهاز عقب الصيانة.'][index] : ['Inspection helps distinguish visible damage from faults requiring electrical testing.','Measurements narrow the suspected circuit before any component is replaced.','Board-level repair is considered only when diagnosis supports a viable fix.','Post-repair checks assess cooling and relevant functions before return.'][index]}</p>
                  <Link to={path('/gallery')} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-[#efc19c] underline underline-offset-4">{t('See workshop photos', 'شوف صور المختبر')}</Link>
                </details>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <Link
            to={path("/gallery")}
            className="inline-flex min-h-12 items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-700 text-slate-200 hover:border-white/40 hover:text-white transition-colors font-bold text-sm"
          >
            {t("View Workshop Gallery","شوف صور المختبر")}
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
          <Link
            to={path("/book")}
            className="inline-flex min-h-12 items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#dfa86f] text-[#17110c] hover:bg-[#efc697] transition-colors font-bold text-sm"
          >
            {t("Book Free Pickup","احجز استلام مجاني")}
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

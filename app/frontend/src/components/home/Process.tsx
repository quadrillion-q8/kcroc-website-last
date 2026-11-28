// File: app/frontend/src/components/home/Process.tsx
import React from 'react';
import { useHomeLocale } from './homeLocale';
import { KCROC_GRAPH } from '../../data/graph';
import { ShieldCheck, Cpu } from 'lucide-react';
import { SectionHeader } from '@/components/ui/section-header';

export const Process = () => {
  const { ar, t } = useHomeLocale();
  const processData = KCROC_GRAPH.processes.find((p) => p.id === 'proc-standard');
  if (!processData) return null;

  const steps = processData.steps;

  return (
    <section className="py-12 sm:py-24 px-4 sm:px-6 bg-brand-dark/40 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          eyebrow={t("How It Works","شلون تتم الخدمة؟")}
          title={t("How Our Repair Process Works","من الاستلام إلى التصليح والاختبار")}
          description={t("From free door-to-door collection to precision board-level diagnostics and rigorous stress testing.","من الاستلام المجاني من البيت أو المكتب إلى فحص المذربورد واختبار الجهاز قبل تسليمه.")}
          align="center"
        />

        <div className="mb-7 sm:mb-12 flex flex-wrap items-center justify-center gap-3 sm:gap-5 rounded-2xl border border-slate-700 bg-slate-900/60 p-4 sm:p-6">
          <div className="inline-flex items-center gap-2 text-sm font-bold text-[#D4DBDE]">
            <Cpu className="h-5 w-5 text-[#AAB5B9]" aria-hidden="true" />
            <span>{t("Thermal Imaging & Motherboard Tracing","تصوير حراري وفحص مسارات المذربورد")}</span>
          </div>
          <div className="inline-flex items-center gap-2 text-sm font-bold text-[#D4DBDE]">
            <ShieldCheck className="h-5 w-5 text-[#AAB5B9]" aria-hidden="true" />
            <span>{t("Data Privacy Guaranteed","خصوصية بياناتك")}</span>
          </div>
        </div>

        {/* One semantic DOM tree is used for both breakpoints. The layout
            changes with CSS, but step text is rendered only once so the
            crawler and screen reader see a single process sequence. */}
        <div className="space-y-3 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-10">
          {steps.map((item, idx) => (
            <div key={item.step} className="relative">
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute end-1/2 top-[22px] -translate-y-1/2 w-full h-px bg-slate-800"
                />
              )}
              {idx < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute start-1/2 top-[22px] -translate-y-1/2 w-full h-px bg-slate-800"
                />
              )}

              <div className="flex gap-4 md:block rounded-2xl border border-slate-800/80 bg-slate-900/40 p-5 md:rounded-none md:border-0 md:bg-transparent md:p-4 md:text-center">
                <div className="shrink-0 flex flex-col items-center md:mb-5 md:block">
                  <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-500/40 bg-slate-900 text-sm font-bold text-cyan-400 md:h-11 md:w-11 md:mx-auto md:border-2 md:bg-brand-dark md:font-black">
                    {item.step}
                  </span>
                  {idx < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="w-px flex-1 bg-slate-800 mt-1 md:hidden"
                    />
                  )}
                </div>

                <div className="md:text-center">
                  <h3 className="mb-1 md:mb-2">{ar ? ['استلام مجاني من عندك','فحص دقيق بدون تخمين','تصليح واختبار وتوصيل'][idx] : item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed md:max-w-[240px] md:mx-auto">
                    {ar ? ['احجز عبر واتساب أو الموقع. نستلم جهازك من البيت أو المكتب مجانًا ونسجل الجهاز للاستلام والتسليم.','نفحص الجهاز بمختبر حولي بأدوات القياس والتصوير الحراري حسب العطل. نوضح لك السبب والسعر قبل أي عمل مدفوع.','نصلح المكوّن أو نبدل القطعة حسب التشخيص والموافقة. نختبر الجهاز ونرجعه لك. إذا ما صلحناه، ما تدفع.'][idx] : item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

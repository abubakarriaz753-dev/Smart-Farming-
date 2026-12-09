import { User } from 'lucide-react';
import { useState } from 'react';

const PORTRAIT_IMG = '/src/assets/images/estate_manager_portrait_1796818592712.jpg';

const CASE_STUDIES = [
  {
    estate: 'Jhang Estate · Chak 42-JB',
    acreage: '1,420 Acres · Wheat, Cotton & Sugarcane',
    headline: 'PKR 48,700 net margin per acre on Owner-Operated Wheat',
    outcome:
      'Linking storehouse DAP issues, Canal Mogha #4 Warabandi logs, and Tractor MF-385 diesel norms exposed +67% fuel burn anomalies within 24 hours.',
    metrics: [
      { value: '46.2 Md/Ac', label: 'Block C-4 Akbar-19 wheat yield' },
      { value: '14-Day PHI', label: 'Zero early-harvest residue violations' },
    ],
  },
  {
    estate: 'Sargodha Estate · Chak 88-NB & 91-NB',
    acreage: '1,240 Acres · 18 Multi-Tenure Blocks',
    headline: '76.4% cash realization tracked across Sugar Mill CPRs & Arhtis',
    outcome:
      'Consolidated 50/50 Batai sharecrop settlements with Hari partners and RS-232 weighbridge dispatches to Chashma and Noon Sugar Mills.',
    metrics: [
      { value: 'PKR 39,850', label: 'Blended net margin per acre' },
      { value: '306.25 Md', label: 'Single-ticket automated maund tally' },
    ],
  },
];

export function ResultsSection() {
  const [portraitErr, setPortraitErr] = useState(false);

  return (
    <section id="results" className="py-16 md:py-24 bg-surface border-b border-outline">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col gap-12">
        <div className="max-w-2xl flex flex-col gap-3">
          <p className="font-body text-[13px] font-semibold text-primary">
            Verified Estate Outcomes
          </p>
          <h2 className="font-headline text-[28px] md:text-[34px] leading-[1.15] tracking-[-0.02em] font-bold text-on-surface [text-wrap:balance]">
            Proven across 2,660 irrigated acres in Punjab.
          </h2>
          <p className="font-body text-[16px] leading-[1.6] text-on-surface-variant">
            Indus Basin Holdings standardized block-level cost accounting and offline field
            execution across two regional estates during the 2026 Rabi and Kharif cycles.
          </p>
        </div>

        {/* 2 Estate Case Study Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {CASE_STUDIES.map((cs) => (
            <article
              key={cs.estate}
              className="bg-surface-container border border-outline rounded-xl p-8 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-3">
                <p className="font-body text-[13px] font-medium text-on-surface-variant">
                  {cs.estate} · {cs.acreage}
                </p>
                <h3 className="font-headline text-[22px] leading-[28px] font-bold text-on-surface">
                  {cs.headline}
                </h3>
                <p className="font-body text-[15px] leading-[1.6] text-on-surface-container-low">
                  {cs.outcome}
                </p>
              </div>

              <div className="border-t border-outline-variant pt-5 grid grid-cols-2 gap-6">
                {cs.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col gap-1">
                    <span className="font-headline text-[22px] font-bold text-primary tabular-nums">
                      {m.value}
                    </span>
                    <span className="font-body text-[13px] text-on-surface-variant">{m.label}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Attributable Leadership Testimonial */}
        <figure className="bg-surface-container border border-outline rounded-xl p-8 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-3 flex justify-start">
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-xl border border-outline overflow-hidden bg-surface-container-low shrink-0">
              {!portraitErr ? (
                <img
                  src={PORTRAIT_IMG}
                  alt="Tariq Mahmood, Estate Director at Indus Basin Holdings"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitErr(true)}
                  className="w-full h-full object-cover block"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-primary">
                  <User className="w-10 h-10" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>

          <div className="md:col-span-9 flex flex-col gap-4">
            <blockquote className="font-body text-[17px] md:text-[19px] leading-[1.6] text-on-surface">
              &ldquo;Before AgriOS, our Jhang and Sargodha munshis reconciled diesel slips, Batai
              Hari advances, and sugar mill CPR receipts three weeks after harvest. Moving to
              offline block logs and direct RS-232 weighbridge capture raised our net profit per
              acre by 11.4% in a single cycle.&rdquo;
            </blockquote>
            <figcaption className="flex flex-wrap items-center gap-2 text-[14px] text-on-surface-variant">
              <span className="font-label font-semibold text-on-surface">Tariq Mahmood</span>
              <span aria-hidden="true">·</span>
              <span>Estate Director, Indus Basin Holdings (Jhang &amp; Sargodha)</span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}

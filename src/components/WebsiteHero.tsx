import { ArrowRight, Sprout } from 'lucide-react';
import { useState } from 'react';

const HERO_IMAGE = '/src/assets/images/hero_indus_estate_1796818590642.jpg';

const HERO_METRICS = [
  {
    value: 'PKR 48.62M',
    label: 'Net Estate Revenue Reconciled',
    context: 'Rabi & Kharif 2026 cycle',
  },
  {
    value: '2,660 Acres',
    label: 'Managed Under Block P&L',
    context: 'Jhang & Sargodha estates',
  },
  {
    value: '+11.4%',
    label: 'Net Profit / Acre Improvement',
    context: 'PKR 41,280 average margin',
  },
  {
    value: '76.4%',
    label: 'Realized Cash Reconciliation',
    context: 'Sugar mill CPRs & Arhti lots',
  },
];

export function WebsiteHero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="border-b border-outline bg-surface-container">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 md:py-20">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-6">
            <p className="font-body text-[13px] font-medium text-on-surface-variant">
              Indus Basin Estate Operations · Jhang, Sargodha &amp; Multan
            </p>

            <h1 className="font-headline text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.08] tracking-[-0.025em] font-bold text-on-surface [text-wrap:balance]">
              Block-level P&amp;L and offline field control for South Asian estates.
            </h1>

            <p className="font-body text-[16px] leading-[1.65] text-on-surface-container-low max-w-[58ch]">
              Replace scattered munshi registers with one append-only ledger connecting canal
              Warabandi turns, diesel variance checks, Batai sharecrop splits, and RS-232
              weighbridge intake in kilograms and maunds.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href="#contact"
                className="min-h-[48px] px-6 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-150 font-label text-[15px] font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>Schedule Estate Walkthrough</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#platform"
                className="min-h-[44px] px-2 py-2 font-label text-[15px] font-semibold text-on-surface hover:text-primary hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Explore interactive screens
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="w-full h-full min-h-[280px] lg:min-h-[420px] rounded-xl border border-outline overflow-hidden bg-surface-container-low relative">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Laser-leveled wheat and sugarcane blocks irrigated by a concrete canal watercourse in Punjab at golden hour"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover block"
                />
              ) : (
                <div className="w-full h-full min-h-[320px] bg-gradient-to-br from-primary-container via-surface-container-low to-secondary-container flex flex-col items-center justify-center p-8 text-center gap-3">
                  <Sprout className="w-10 h-10 text-primary" aria-hidden="true" />
                  <p className="font-headline text-[18px] font-semibold text-on-surface">
                    Indus Basin Irrigated Estates
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantified Proof Strip */}
        <div className="mt-14 pt-10 border-t border-outline grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-1.5">
              <span className="font-headline text-[28px] leading-[34px] font-bold text-on-surface tabular-nums">
                {metric.value}
              </span>
              <span className="font-label text-[14px] font-semibold text-on-surface">
                {metric.label}
              </span>
              <span className="font-body text-[13px] text-on-surface-variant">
                {metric.context}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

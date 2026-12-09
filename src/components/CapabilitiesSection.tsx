import { Scale, Tablet } from 'lucide-react';
import { useState } from 'react';

const SUPERVISOR_IMG = '/src/assets/images/field_supervisor_tablet_1796818591416.jpg';
const WEIGHBRIDGE_IMG = '/src/assets/images/weighbridge_harvest_intake_1796818591932.jpg';

export function CapabilitiesSection() {
  const [supImgErr, setSupImgErr] = useState(false);
  const [wbImgErr, setWbImgErr] = useState(false);

  return (
    <section id="capabilities" className="py-16 md:py-24 bg-surface border-b border-outline">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col gap-12">
        <div className="max-w-2xl flex flex-col gap-3">
          <p className="font-body text-[13px] font-semibold text-primary">
            Core Operational Architecture
          </p>
          <h2 className="font-headline text-[28px] md:text-[34px] leading-[1.15] tracking-[-0.02em] font-bold text-on-surface [text-wrap:balance]">
            Built around real estate workflows from storehouse issue to sugar mill CPR.
          </h2>
          <p className="font-body text-[16px] leading-[1.6] text-on-surface-variant">
            Four connected modules eliminate blind spots between estate managers, field supervisors,
            and weighbridge operators across multi-tenure landholdings.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 01. Unit Economics & Tenure Ledger (7 cols) */}
          <article className="lg:col-span-7 bg-surface-container border border-outline rounded-xl p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <h3 className="font-headline text-[20px] leading-[26px] font-bold text-on-surface">
                01. Field-Level Unit Economics &amp; Tenure Ledger
              </h3>
              <p className="font-body text-[15px] leading-[1.6] text-on-surface-container-low max-w-[60ch]">
                Track exact cost per acre across seed, fertilizer, diesel tubewell hours, and
                machinery labor. Automatically split revenues and input recoveries for
                Owner-Operated blocks, 50/50 Batai Haris, and Fixed-Cash leases.
              </p>
            </div>

            <div className="border-t border-outline-variant pt-5 overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="text-on-surface-variant border-b border-outline-variant">
                    <th className="pb-2.5 font-semibold">Block &amp; Crop</th>
                    <th className="pb-2.5 font-semibold">Tenure Model</th>
                    <th className="pb-2.5 font-semibold text-right">Yield</th>
                    <th className="pb-2.5 font-semibold text-right">Net Margin / Ac</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant tabular-nums">
                  <tr>
                    <td className="py-2.5 font-semibold text-on-surface">Block C-4 · Wheat</td>
                    <td className="py-2.5 text-on-surface-variant">100% Owner-Operated</td>
                    <td className="py-2.5 text-right text-on-surface">46.2 Md</td>
                    <td className="py-2.5 text-right font-semibold text-success">PKR 48,700</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-semibold text-on-surface">Block A-2 · Cotton</td>
                    <td className="py-2.5 text-on-surface-variant">50/50 Batai (M. Tariq)</td>
                    <td className="py-2.5 text-right text-on-surface">28.5 Md</td>
                    <td className="py-2.5 text-right font-semibold text-success">PKR 34,900</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-semibold text-on-surface">Block B-1 · Sugarcane</td>
                    <td className="py-2.5 text-on-surface-variant">Fixed-Cash Lease</td>
                    <td className="py-2.5 text-right text-on-surface">840 Md</td>
                    <td className="py-2.5 text-right font-semibold text-success">PKR 44,120</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>

          {/* 02. Morning Exception Triage (5 cols) */}
          <article className="lg:col-span-5 bg-surface-container border border-outline rounded-xl p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <h3 className="font-headline text-[20px] leading-[26px] font-bold text-on-surface">
                02. Morning Digest &amp; Exception Triage
              </h3>
              <p className="font-body text-[15px] leading-[1.6] text-on-surface-container-low">
                Surface breakdowns, abnormal diesel consumption, and soil-salinity chemical
                substitutions before morning labor dispatch.
              </p>
            </div>

            <div className="flex flex-col divide-y divide-outline-variant border-t border-outline-variant pt-2 text-[14px]">
              <div className="py-3 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-error">Critical Breakdown</span>
                  <span className="font-mono text-[12px] text-on-surface-variant tabular-nums">
                    TW-03 · 06:15 AM
                  </span>
                </div>
                <p className="text-on-surface-container-low">
                  Re-route Block C-4 &amp; C-6 wheat irrigations to Canal Turn or Tubewell #1.
                </p>
              </div>
              <div className="py-3 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-warning">Fuel Variance</span>
                  <span className="font-mono text-[12px] text-on-surface-variant tabular-nums">
                    MF-385 · +67% Burn
                  </span>
                </div>
                <p className="text-on-surface-container-low">
                  18.4 L/hr actual vs. 11.0 L/hr norm across 6.5 disc-harrow hours.
                </p>
              </div>
              <div className="py-3 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-secondary">Agronomic Override</span>
                  <span className="font-mono text-[12px] text-on-surface-variant tabular-nums">
                    EC 2.4 dS/m
                  </span>
                </div>
                <p className="text-on-surface-container-low">
                  Approve SOP substitution over MOP with logged reason code.
                </p>
              </div>
            </div>
          </article>

          {/* 03. Offline Supervisor Field Map & PHI Lockouts (5 cols) */}
          <article className="lg:col-span-5 bg-surface-container border border-outline rounded-xl overflow-hidden flex flex-col">
            <div className="aspect-[4/3] w-full bg-surface-container-low border-b border-outline overflow-hidden">
              {!supImgErr ? (
                <img
                  src={SUPERVISOR_IMG}
                  alt="Field supervisor inspecting cotton crop with rugged offline parcel map tablet"
                  referrerPolicy="no-referrer"
                  onError={() => setSupImgErr(true)}
                  className="w-full h-full object-cover block"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 gap-2 text-primary">
                  <Tablet className="w-8 h-8" aria-hidden="true" />
                  <span className="font-label text-[14px] font-semibold">
                    Offline Field Supervisor View
                  </span>
                </div>
              )}
            </div>
            <div className="p-8 flex flex-col gap-3 flex-1 justify-between">
              <div className="flex flex-col gap-3">
                <h3 className="font-headline text-[20px] leading-[26px] font-bold text-on-surface">
                  03. Offline Field Map &amp; PHI Guardrails
                </h3>
                <p className="font-body text-[15px] leading-[1.6] text-on-surface-container-low">
                  Cached parcel polygons for Chak blocks work without cellular signal. Supervisors
                  log Warabandi canal turns, check wind speed before spraying, and enforce
                  Pre-Harvest Interval (PHI) locks automatically.
                </p>
              </div>
              <p className="font-mono text-[13px] text-on-surface-variant tabular-nums pt-2">
                Chak 42-JB · 48px glove-ready touch targets · Zero-signal queue sync
              </p>
            </div>
          </article>

          {/* 04. RS-232 Weighbridge & Sugar Mill CPR Intake (7 cols) */}
          <article className="lg:col-span-7 bg-surface-container border border-outline rounded-xl overflow-hidden flex flex-col">
            <div className="aspect-[16/9] w-full bg-surface-container-low border-b border-outline overflow-hidden">
              {!wbImgErr ? (
                <img
                  src={WEIGHBRIDGE_IMG}
                  alt="Harvested sugarcane tractor trolley weighed on an estate steel weighbridge platform"
                  referrerPolicy="no-referrer"
                  onError={() => setWbImgErr(true)}
                  className="w-full h-full object-cover block"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 gap-2 text-primary">
                  <Scale className="w-8 h-8" aria-hidden="true" />
                  <span className="font-label text-[14px] font-semibold">
                    RS-232 Weighbridge Intake
                  </span>
                </div>
              )}
            </div>
            <div className="p-8 flex flex-col gap-3 flex-1 justify-between">
              <div className="flex flex-col gap-3">
                <h3 className="font-headline text-[20px] leading-[26px] font-bold text-on-surface">
                  04. Weighbridge Intake &amp; Sugar Mill CPR Reconciliation
                </h3>
                <p className="font-body text-[15px] leading-[1.6] text-on-surface-container-low">
                  Pull gross and tare readings straight from RS-232 weighbridges, convert net
                  kilograms to 40 kg maunds instantly, record trash/moisture/CCS estimates, and
                  route dispatches to Chashma Sugar Mills CPRs or estate godowns.
                </p>
              </div>
              <p className="font-mono text-[13px] text-on-surface-variant tabular-nums pt-2">
                Gate-pass verification · 40 kg/Md conversion · Append-only audit entries
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

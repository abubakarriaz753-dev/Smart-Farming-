import { RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { useAgriOS } from '../context/AgriOSContext';
import { AppView } from '../types/agrios';
import { ExceptionTriage } from './ExceptionTriage';
import { SupervisorFieldMap } from './SupervisorFieldMap';
import { UnitEconomicsLedger } from './UnitEconomicsLedger';
import { WeighbridgeIntake } from './WeighbridgeIntake';

const SCREEN_TABS: { id: AppView; label: string; summary: string }[] = [
  {
    id: 'ledger',
    label: 'Unit Economics Ledger',
    summary: 'Filter by estate, crop, or tenure type and click any block row to inspect its append-only audit trail.',
  },
  {
    id: 'triage',
    label: 'Exception Triage',
    summary: 'Resolve tubewell breakdowns, diesel burn variances, and salinity chemical overrides before dispatch.',
  },
  {
    id: 'field-map',
    label: 'Supervisor Field Map',
    summary: 'Select Chak 42-JB polygons, check wind drift and PHI locks, and queue irrigation or spray logs offline.',
  },
  {
    id: 'weighbridge',
    label: 'Weighbridge Intake',
    summary: 'Verify gate passes, convert RS-232 net kilograms to maunds, grade trash/CCS, and queue sugar mill CPRs.',
  },
];

export function PlatformPreviewSection() {
  const { activeView, setActiveView, totalQueuedCount, syncAllQueued } = useAgriOS();
  const [syncNotice, setSyncNotice] = useState(false);

  const currentTab = SCREEN_TABS.find((t) => t.id === activeView) || SCREEN_TABS[0];

  const handleSync = () => {
    syncAllQueued();
    setSyncNotice(true);
    window.setTimeout(() => setSyncNotice(false), 2500);
  };

  return (
    <section id="platform" className="py-16 md:py-24 bg-surface-container border-b border-outline">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-3">
            <p className="font-body text-[13px] font-semibold text-primary">
              Interactive Platform Walkthrough
            </p>
            <h2 className="font-headline text-[28px] md:text-[34px] leading-[1.15] tracking-[-0.02em] font-bold text-on-surface [text-wrap:balance]">
              Inspect every screen your managers, supervisors, and scale operators use.
            </h2>
            <p className="font-body text-[15px] leading-[1.6] text-on-surface-variant">
              {currentTab.summary}
            </p>
          </div>

          {totalQueuedCount > 0 && (
            <button
              type="button"
              onClick={handleSync}
              className="min-h-[40px] px-4 py-2 rounded bg-warning-container text-on-warning-container border border-outline font-label text-[13px] font-semibold inline-flex items-center gap-2 cursor-pointer hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <RefreshCw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Sync {totalQueuedCount} Queued Log{totalQueuedCount === 1 ? '' : 's'} to Ledger</span>
            </button>
          )}
          {syncNotice && totalQueuedCount === 0 && (
            <span className="font-label text-[13px] font-semibold text-success">
              Queued field and weighbridge entries synced to Block Audit Trails.
            </span>
          )}
        </div>

        {/* Segmented Screen Switcher */}
        <div
          role="tablist"
          aria-label="Platform screens"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-surface-container-low border border-outline rounded-lg w-fit"
        >
          {SCREEN_TABS.map((tab) => {
            const isSelected = activeView === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveView(tab.id)}
                className={`px-4 py-2 text-[13px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-surface-container text-on-surface shadow-xs border border-outline-variant'
                    : 'text-on-surface-variant hover:text-on-surface border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Framed Interactive Product Showcase */}
        <div className="border border-outline rounded-xl bg-surface overflow-hidden">
          <div className="bg-surface-container border-b border-outline px-5 py-3 flex items-center justify-between gap-4">
            <span className="font-mono text-[12px] text-on-surface-variant">
              AgriOS Interactive Preview · {currentTab.label}
            </span>
            <span className="font-body text-[12px] text-on-surface-variant hidden sm:inline">
              Live interactive state — edits sync across screens
            </span>
          </div>

          <div className="max-h-[760px] overflow-y-auto">
            {activeView === 'ledger' && <UnitEconomicsLedger />}
            {activeView === 'triage' && <ExceptionTriage />}
            {activeView === 'field-map' && <SupervisorFieldMap />}
            {activeView === 'weighbridge' && <WeighbridgeIntake />}
          </div>
        </div>
      </div>
    </section>
  );
}

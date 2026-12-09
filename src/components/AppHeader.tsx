import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Leaf,
  MapPin,
  RefreshCw,
  Scale,
} from 'lucide-react';
import { useState } from 'react';
import { useAgriOS } from '../context/AgriOSContext';
import { AppView } from '../types/agrios';

interface NavItem {
  id: AppView;
  label: string;
  icon: typeof BarChart3;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'ledger', label: 'Unit Economics', icon: BarChart3 },
  { id: 'triage', label: 'Exception Triage', icon: AlertTriangle },
  { id: 'field-map', label: 'Field Map & Tasks', icon: MapPin },
  { id: 'weighbridge', label: 'Weighbridge', icon: Scale },
];

export function AppHeader() {
  const {
    activeView,
    setActiveView,
    openExceptionsCount,
    totalQueuedCount,
    syncAllQueued,
  } = useAgriOS();

  const [justSynced, setJustSynced] = useState(false);

  const handleSync = () => {
    if (totalQueuedCount > 0) {
      syncAllQueued();
      setJustSynced(true);
      window.setTimeout(() => setJustSynced(false), 2200);
    }
  };

  return (
    <header className="sticky top-0 z-20 bg-surface-container border-b border-outline px-gutter-lg md:px-gutter-xl py-gutter-md">
      <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-md md:gap-gutter-xl">
          {/* Brand Mark */}
          <button
            type="button"
            onClick={() => setActiveView('ledger')}
            className="flex items-center gap-gutter-sm shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
          >
            <span className="w-9 h-9 rounded bg-primary text-on-primary inline-flex items-center justify-center">
              <Leaf className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface whitespace-nowrap">
              AgriOS South Asia
            </span>
          </button>

          {/* Primary Navigation */}
          <nav aria-label="Primary navigation" className="flex items-center gap-gutter-sm overflow-x-auto">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveView(item.id)}
                  className={`px-gutter-md py-gutter-sm rounded inline-flex items-center gap-gutter-xs shrink-0 whitespace-nowrap text-[14px] leading-[18px] font-semibold transition-colors duration-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container border border-outline'
                      : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-low border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                  {item.id === 'triage' && openExceptionsCount > 0 && (
                    <span className="ml-1 font-mono text-[11px] font-semibold text-error tabular-nums">
                      ({openExceptionsCount})
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-gutter-md shrink-0">
          <span className="hidden sm:inline font-label text-[14px] leading-[18px] font-semibold text-on-surface-variant whitespace-nowrap">
            Indus Basin Holdings
          </span>
          {totalQueuedCount > 0 ? (
            <button
              type="button"
              onClick={handleSync}
              title="Push queued offline field and weighbridge logs to the central ledger"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-warning-container text-on-warning-container border border-outline hover:opacity-90 transition-opacity cursor-pointer shrink-0 whitespace-nowrap"
            >
              <RefreshCw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="font-label text-[12px] leading-[16px] font-semibold tabular-nums">
                {totalQueuedCount} Queued · Sync Now
              </span>
            </button>
          ) : (
            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-success-container text-on-success-container border border-outline shrink-0 whitespace-nowrap"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
              <span className="font-label text-[12px] leading-[16px] font-semibold">
                {justSynced ? 'Synced to Ledger' : 'Live · Synced'}
              </span>
            </span>
          )}
        </div>
      </div>
    </header>
  );
}

import {
  Bug,
  Check,
  CheckCircle2,
  CloudOff,
  Droplets,
  Lock,
  MapPin,
  RefreshCw,
  Save,
  ShieldAlert,
  Wifi,
  Wind,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useAgriOS } from '../context/AgriOSContext';
import { MAP_POLYGONS } from '../data/initialData';
import { FieldTaskItem, MapBlockStatus } from '../types/agrios';

const POLYGON_COLORS: Record<
  MapBlockStatus,
  { fill: string; stroke: string; textMain: string; textSub: string; labelFill: string }
> = {
  irrigate: {
    fill: '#E0F2FE',
    stroke: '#0369A1',
    textMain: '#0C4A6E',
    textSub: '#0C4A6E',
    labelFill: '#0369A1',
  },
  scout: {
    fill: '#FEF3C7',
    stroke: '#B45309',
    textMain: '#78350F',
    textSub: '#78350F',
    labelFill: '#B45309',
  },
  'phi-lock': {
    fill: '#FEE2E2',
    stroke: '#B91C1C',
    textMain: '#7F1D1D',
    textSub: '#7F1D1D',
    labelFill: '#B91C1C',
  },
  ok: {
    fill: '#DCFCE7',
    stroke: '#15803D',
    textMain: '#14532D',
    textSub: '#14532D',
    labelFill: '#15803D',
  },
};

export function SupervisorFieldMap() {
  const {
    fieldTasks,
    fieldLogs,
    queuedFieldLogsCount,
    offlineMapCached,
    setOfflineMapCached,
    queueFieldLog,
    syncAllQueued,
  } = useAgriOS();

  const [selectedEstate, setSelectedEstate] = useState<'jhang' | 'sargodha'>('jhang');
  const [selectedBlockCode, setSelectedBlockCode] = useState<string>('C-4');
  const [drawerTask, setDrawerTask] = useState<FieldTaskItem | null>(null);
  const [sourceOrBatch, setSourceOrBatch] = useState<string>('');
  const [quantityValue, setQuantityValue] = useState<string>('');
  const [cacheNotice, setCacheNotice] = useState<string | null>(null);

  const selectedPolygon = useMemo(
    () => MAP_POLYGONS.find((p) => p.blockCode === selectedBlockCode) || MAP_POLYGONS[0],
    [selectedBlockCode]
  );

  const openTaskDrawer = (task: FieldTaskItem) => {
    setDrawerTask(task);
    if (task.drawerType === 'spray') {
      setSourceOrBatch('Imidacloprid 200SL (Batch #IM-402)');
      setQuantityValue('4.50');
    } else {
      setSourceOrBatch('Canal Warabandi Mogha #4 (1.8 Cusec)');
      setQuantityValue('4.5');
    }
  };

  const handleSaveOffline = () => {
    if (!drawerTask || !drawerTask.drawerType) return;
    queueFieldLog({
      taskId: drawerTask.id,
      blockCode: drawerTask.blockCode,
      type: drawerTask.drawerType,
      sourceOrBatch,
      quantityLabel:
        drawerTask.drawerType === 'spray' ? 'Actual Volume Used (Liters)' : 'Runtime Duration (Hours)',
      quantityValue: quantityValue.trim() || (drawerTask.drawerType === 'spray' ? '4.50' : '4.5'),
    });
    setDrawerTask(null);
  };

  const handleToggleOfflineCache = () => {
    const next = !offlineMapCached;
    setOfflineMapCached(next);
    setCacheNotice(
      next
        ? 'Offline vector tiles cached for Chak 42-JB (55.5 Ac)'
        : 'Offline tile cache cleared'
    );
    window.setTimeout(() => setCacheNotice(null), 2500);
  };

  const selectedStatusTone =
    selectedPolygon.status === 'irrigate'
      ? 'text-secondary'
      : selectedPolygon.status === 'scout'
        ? 'text-warning'
        : selectedPolygon.status === 'phi-lock'
          ? 'text-error'
          : 'text-success';

  return (
    <main className="flex-1 w-full max-w-[1440px] mx-auto px-gutter-lg md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg">
      {/* Supervisor Field Sub-Header (48px+ Glove-and-Glare Ready Touch Targets) */}
      <div className="bg-surface-container border border-outline rounded-xl px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm min-w-0">
          <div className="relative inline-flex items-center">
            <MapPin className="w-4 h-4 text-primary absolute left-3 pointer-events-none" aria-hidden="true" />
            <select
              aria-label="Select estate"
              value={selectedEstate}
              onChange={(e) => setSelectedEstate(e.target.value as 'jhang' | 'sargodha')}
              className="min-h-[48px] pl-9 pr-8 py-gutter-xs rounded bg-surface-container text-on-surface border border-outline font-label text-[14px] font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
            >
              <option value="jhang">Jhang Estate · Chak 42-JB</option>
              <option value="sargodha">Sargodha Estate · Chak 88-NB</option>
            </select>
          </div>
          {cacheNotice && (
            <span className="hidden md:inline font-body text-[13px] text-on-surface-variant">
              {cacheNotice}
            </span>
          )}
        </div>

        <div className="flex items-center gap-gutter-sm shrink-0">
          {queuedFieldLogsCount > 0 ? (
            <button
              type="button"
              onClick={() => syncAllQueued()}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-warning-container text-on-warning-container border border-outline tabular-nums cursor-pointer hover:opacity-90 transition-opacity"
            >
              <RefreshCw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-label text-[12px] font-semibold whitespace-nowrap">
                Offline · {queuedFieldLogsCount} queued
              </span>
            </button>
          ) : (
            <span
              role="status"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-success-container text-on-success-container border border-outline tabular-nums"
            >
              <Wifi className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
              <span className="font-label text-[12px] font-semibold whitespace-nowrap">
                Synced · 2m
              </span>
            </span>
          )}

          <button
            type="button"
            onClick={handleToggleOfflineCache}
            aria-label={
              offlineMapCached
                ? 'Offline map cached for Chak 42-JB'
                : 'Download offline map for Chak 42-JB'
            }
            title={
              offlineMapCached
                ? 'Offline map cached for Chak 42-JB (click to toggle)'
                : 'Cache offline map for Chak 42-JB'
            }
            className={`w-12 h-12 rounded border border-outline transition-colors inline-flex items-center justify-center cursor-pointer ${
              offlineMapCached
                ? 'bg-primary-container text-primary'
                : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            {offlineMapCached ? (
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            ) : (
              <CloudOff className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Split: Map on Left (7 cols on lg), Field Plan Task Cards on Right (5 cols on lg) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: Interactive Vector Field Polygon Map */}
        <section
          aria-label="Estate field status map"
          className="lg:col-span-7 bg-surface-container-low border border-outline rounded-xl p-gutter-lg flex flex-col gap-gutter-md"
        >
          {/* Map Legend */}
          <div className="flex items-center justify-between gap-gutter-xs flex-wrap">
            <span className="font-label text-[13px] font-semibold text-on-surface-variant tabular-nums">
              {selectedEstate === 'jhang' ? 'Chak 42-JB · 55.5 Acres' : 'Chak 88-NB · 1,240 Acres'}
            </span>
            <div className="flex flex-wrap items-center gap-gutter-md text-[12px] font-semibold text-on-surface-variant">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-secondary" aria-hidden="true" />
                <span>Irrigate</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-warning" aria-hidden="true" />
                <span>Scout</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-error" aria-hidden="true" />
                <span>PHI Lock</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-success" aria-hidden="true" />
                <span>OK</span>
              </span>
            </div>
          </div>

          {/* Interactive Field Polygon SVG */}
          <div className="bg-surface-container border border-outline rounded-lg p-gutter-md relative">
            <svg
              viewBox="0 0 340 210"
              className="w-full h-auto block"
              role="img"
              aria-label="Interactive field blocks map"
            >
              {/* Canal Mogha #4 Waterway Line */}
              <path
                d="M 8 18 L 332 18"
                stroke="#0369A1"
                strokeWidth="4"
                strokeDasharray="6 4"
                fill="none"
              />
              <text
                x="14"
                y="13"
                fill="#0369A1"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="10"
                fontWeight="700"
              >
                CANAL MOGHA #4 (WARABANDI)
              </text>

              {MAP_POLYGONS.map((poly) => {
                const palette = POLYGON_COLORS[poly.status];
                const isSelected = poly.blockCode === selectedBlockCode;
                return (
                  <g
                    key={poly.blockCode}
                    className="cursor-pointer focus:outline-none"
                    tabIndex={0}
                    role="button"
                    aria-pressed={isSelected}
                    aria-label={`${poly.title}, ${poly.acres} Acres, ${poly.badgeText}`}
                    onClick={() => setSelectedBlockCode(poly.blockCode)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedBlockCode(poly.blockCode);
                      }
                    }}
                  >
                    <polygon
                      points={poly.svgPoints}
                      fill={palette.fill}
                      stroke={palette.stroke}
                      strokeWidth={isSelected ? 3.5 : 2}
                    />
                    <text
                      x={poly.labelPos.x}
                      y={poly.labelPos.y}
                      fill={palette.textMain}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontSize="13"
                      fontWeight="700"
                    >
                      Block {poly.blockCode}
                    </text>
                    <text
                      x={poly.labelPos.x}
                      y={poly.labelPos.y + 18}
                      fill={palette.textSub}
                      fontFamily="Public Sans, sans-serif"
                      fontSize="11"
                      fontWeight="500"
                    >
                      {poly.crop} • {poly.acres.toFixed(1)} Ac
                    </text>
                    <text
                      x={poly.labelPos.x}
                      y={poly.labelPos.y + 42}
                      fill={palette.labelFill}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontSize="10"
                      fontWeight="700"
                    >
                      {poly.mapLabel}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Selected Field Quick Strip */}
            <div className="mt-gutter-md pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
              <div className="flex flex-col">
                <span className="font-label text-[15px] leading-[20px] font-semibold text-on-surface">
                  {selectedPolygon.title}
                </span>
                <span className="font-body text-[14px] leading-[20px] text-on-surface-variant tabular-nums">
                  {selectedPolygon.meta}
                </span>
              </div>
              <span className={`font-label text-[13px] font-semibold shrink-0 ${selectedStatusTone}`}>
                {selectedPolygon.badgeText}
              </span>
            </div>
          </div>

          {/* Supervisor Offline Queue / Activity Log */}
          {fieldLogs.length > 0 && (
            <div className="bg-surface-container border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-label text-[14px] font-semibold text-on-surface">
                  Field Execution Log
                </h2>
                <span className="font-mono text-[12px] text-on-surface-variant tabular-nums">
                  {fieldLogs.length} recorded today
                </span>
              </div>
              <div className="divide-y divide-outline-variant">
                {fieldLogs.slice(0, 4).map((log) => (
                  <div
                    key={log.id}
                    className="py-2 flex items-center justify-between gap-gutter-sm text-[13px]"
                  >
                    <div className="flex flex-col">
                      <span className="font-semibold text-on-surface">
                        Block {log.blockCode} · {log.type === 'irrigation' ? 'Irrigation' : 'Spray'} ({log.quantityValue}{' '}
                        {log.type === 'irrigation' ? 'hrs' : 'L'})
                      </span>
                      <span className="text-on-surface-variant">{log.sourceOrBatch}</span>
                    </div>
                    <span
                      className={`font-label text-[12px] font-semibold shrink-0 ${
                        log.synced ? 'text-success' : 'text-warning'
                      }`}
                    >
                      {log.synced ? 'Synced' : 'Queued Offline'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Right: Today's Field Plan */}
        <section
          aria-label="Today's field plan"
          className="lg:col-span-5 bg-surface-container border border-outline rounded-xl p-gutter-lg flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-sm">
            <div className="lg:hidden w-10 h-1 rounded-full bg-outline mx-auto" aria-hidden="true" />
            <div className="flex items-center justify-between gap-gutter-sm">
              <h1 className="font-headline text-[20px] leading-[26px] font-bold text-on-surface">
                Today&apos;s Field Plan
              </h1>
              <span className="font-label text-[13px] font-semibold text-on-surface-variant tabular-nums">
                {fieldTasks.length} Tasks
              </span>
            </div>
          </div>

          {fieldTasks.map((task) => {
            const isHighlighted = task.blockCode === selectedBlockCode;
            const priorityTone =
              task.priorityVariant === 'error' ? 'text-error' : 'text-warning';

            return (
              <article
                key={task.id}
                onClick={() => setSelectedBlockCode(task.blockCode)}
                className={`bg-surface-container text-on-surface border rounded-xl p-gutter-lg flex flex-col gap-gutter-md transition-colors cursor-pointer ${
                  isHighlighted ? 'border-primary bg-primary-container/15' : 'border-outline'
                }`}
              >
                <header className="flex items-start justify-between gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <h2 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                      Block {task.blockCode} • {task.crop}
                    </h2>
                    <p className="font-body text-[14px] leading-[20px] text-on-surface-variant tabular-nums">
                      {task.stageOrVariety}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 font-label text-[12px] font-semibold shrink-0 ${priorityTone}`}
                  >
                    {task.locked && <Lock className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{task.priorityLabel}</span>
                  </span>
                </header>

                {task.summary && (
                  <p className="font-body text-[15px] leading-[22px] text-on-surface-container-low tabular-nums">
                    {task.summary}
                  </p>
                )}

                {task.guardrailBanner && (
                  <div
                    role="region"
                    aria-label={task.guardrailBanner.title || 'Field guardrail'}
                    className={`border border-outline rounded p-gutter-sm flex items-start gap-gutter-sm ${
                      task.guardrailBanner.variant === 'error'
                        ? 'bg-error-container text-on-error-container p-gutter-md'
                        : 'bg-warning-container text-on-warning-container items-center'
                    }`}
                  >
                    {task.guardrailBanner.variant === 'error' ? (
                      <ShieldAlert className="w-5 h-5 text-error shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <Wind className="w-5 h-5 text-warning shrink-0" aria-hidden="true" />
                    )}
                    <div className="flex flex-col gap-gutter-xs">
                      {task.guardrailBanner.title && (
                        <h3 className="font-label text-[14px] leading-[18px] font-semibold text-on-error-container">
                          {task.guardrailBanner.title}
                        </h3>
                      )}
                      <p className="font-body text-[14px] leading-[20px] tabular-nums">
                        {task.guardrailBanner.message}
                      </p>
                    </div>
                  </div>
                )}

                <footer>
                  {task.locked ? (
                    <button
                      type="button"
                      disabled
                      className="w-full min-h-[48px] px-5 py-3 rounded bg-surface-container-low text-on-surface-variant border border-outline cursor-not-allowed inline-flex items-center justify-center gap-2"
                    >
                      <Lock className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span className="font-label text-[16px] leading-[20px] font-semibold tabular-nums">
                        {task.actionLabel}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openTaskDrawer(task);
                      }}
                      className={`w-full min-h-[48px] px-5 py-3 rounded transition-colors duration-100 inline-flex items-center justify-center gap-2 cursor-pointer ${
                        task.drawerType === 'spray'
                          ? 'bg-primary text-on-primary hover:bg-primary-hover'
                          : 'bg-secondary text-on-secondary hover:opacity-90'
                      }`}
                    >
                      {task.drawerType === 'spray' ? (
                        <Bug className="w-5 h-5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Droplets className="w-5 h-5 shrink-0" aria-hidden="true" />
                      )}
                      <span className="font-label text-[16px] leading-[20px] font-semibold">
                        {task.actionLabel}
                      </span>
                      {task.completedCount > 0 && (
                        <span className="inline-flex items-center gap-1 ml-1 text-[13px] opacity-90 tabular-nums">
                          <Check className="w-4 h-4" aria-hidden="true" />
                          ({task.completedCount})
                        </span>
                      )}
                    </button>
                  )}
                </footer>
              </article>
            );
          })}
        </section>
      </div>

      {/* Offline Task Execution Modal / Sheet */}
      {drawerTask && (
        <div
          className="fixed inset-0 z-30 bg-on-surface/50 flex items-end md:items-center justify-center p-0 md:p-gutter-lg"
          onClick={() => setDrawerTask(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] bg-surface-container border border-outline rounded-t-2xl md:rounded-2xl p-gutter-xl flex flex-col gap-gutter-lg shadow-xl"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2
                id="drawer-title"
                className="font-headline text-[20px] leading-[26px] font-bold text-on-surface"
              >
                {drawerTask.drawerType === 'spray'
                  ? `Log Spray • Block ${drawerTask.blockCode}`
                  : `Log Irrigation • Block ${drawerTask.blockCode}`}
              </h2>
              <button
                type="button"
                onClick={() => setDrawerTask(null)}
                aria-label="Close task form"
                className="w-11 h-11 rounded bg-surface-container-low text-on-surface border border-outline inline-flex items-center justify-center cursor-pointer hover:bg-outline-variant/50 transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[14px] leading-[18px] font-semibold text-on-surface">
                  {drawerTask.drawerType === 'spray' ? 'Chemical Batch' : 'Water Source'}
                </span>
                <select
                  value={sourceOrBatch}
                  onChange={(e) => setSourceOrBatch(e.target.value)}
                  className="min-h-[48px] rounded border border-outline bg-surface text-on-surface font-body text-[16px] px-gutter-md"
                >
                  {drawerTask.drawerType === 'spray' ? (
                    <>
                      <option>Imidacloprid 200SL (Batch #IM-402)</option>
                      <option>Acetamiprid 20SP (Batch #AC-119)</option>
                    </>
                  ) : (
                    <>
                      <option>Canal Warabandi Mogha #4 (1.8 Cusec)</option>
                      <option>Tubewell #2 Diesel (Max 50% Blend)</option>
                    </>
                  )}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[14px] leading-[18px] font-semibold text-on-surface">
                  {drawerTask.drawerType === 'spray'
                    ? 'Actual Volume Used (Liters)'
                    : 'Runtime Duration (Hours)'}
                </span>
                <input
                  type="number"
                  step="0.1"
                  value={quantityValue}
                  onChange={(e) => setQuantityValue(e.target.value)}
                  className="min-h-[48px] rounded border border-outline bg-surface text-on-surface font-body text-[16px] px-gutter-md tabular-nums"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={handleSaveOffline}
              className="w-full min-h-[48px] px-5 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-100 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Save className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="font-label text-[16px] leading-[20px] font-semibold">
                Save Offline
              </span>
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

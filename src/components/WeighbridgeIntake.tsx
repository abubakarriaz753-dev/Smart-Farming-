import { CheckCircle2, CloudUpload, RefreshCw, Save, Scale } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useAgriOS } from '../context/AgriOSContext';
import { GATE_PASSES } from '../data/initialData';

export function WeighbridgeIntake() {
  const { weighbridgeTickets, queuedWeighbridgeCount, saveWeighbridgeTicket, syncAllQueued } =
    useAgriOS();

  const [selectedGatePassCode, setSelectedGatePassCode] = useState<string>(GATE_PASSES[0].code);
  const activeGatePass = useMemo(
    () => GATE_PASSES.find((gp) => gp.code === selectedGatePassCode) || GATE_PASSES[0],
    [selectedGatePassCode]
  );

  const [grossKg, setGrossKg] = useState<string>(String(GATE_PASSES[0].defaultGrossKg));
  const [tareKg, setTareKg] = useState<string>(String(GATE_PASSES[0].defaultTareKg));
  const [trashPct, setTrashPct] = useState<string>(GATE_PASSES[0].defaultTrashPct);
  const [moisturePct, setMoisturePct] = useState<string>(GATE_PASSES[0].defaultMoisturePct);
  const [ccsEst, setCcsEst] = useState<string>(GATE_PASSES[0].defaultCcsEst);
  const [destination, setDestination] = useState<string>(GATE_PASSES[0].defaultDestination);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const handleSelectGatePass = (code: string) => {
    setSelectedGatePassCode(code);
    const gp = GATE_PASSES.find((g) => g.code === code);
    if (gp) {
      setGrossKg(String(gp.defaultGrossKg));
      setTareKg(String(gp.defaultTareKg));
      setTrashPct(gp.defaultTrashPct);
      setMoisturePct(gp.defaultMoisturePct);
      setCcsEst(gp.defaultCcsEst);
      setDestination(gp.defaultDestination);
      setSavedNotice(null);
    }
  };

  const grossNum = parseFloat(grossKg) || 0;
  const tareNum = parseFloat(tareKg) || 0;
  const netKg = Math.max(0, grossNum - tareNum);
  const netMaunds = netKg / 40;

  const handleSaveTicket = () => {
    const created = saveWeighbridgeTicket({
      gatePassCode: activeGatePass.code,
      blockCode: activeGatePass.blockCode,
      crop: activeGatePass.crop,
      grossKg: grossNum,
      tareKg: tareNum,
      netKg,
      netMaunds,
      trashPct,
      moisturePct,
      ccsEst,
      destination,
    });
    setSavedNotice(
      `Ticket Saved Offline (${created.gatePassCode} · ${created.netMaunds.toFixed(2)} Maunds)`
    );
    window.setTimeout(() => setSavedNotice(null), 3500);
  };

  const handleReadScale = () => {
    const jitter = Math.round((Math.random() - 0.5) * 140);
    setGrossKg(String(activeGatePass.defaultGrossKg + jitter));
  };

  return (
    <main className="flex-1 w-full max-w-[1440px] mx-auto px-gutter-lg md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg">
      {/* Weighbridge Sub-Header (48px+ Touch Targets) */}
      <div className="bg-surface-container border border-outline rounded-xl px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <Scale className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          <span className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
            Weighbridge #1
          </span>
        </div>

        {queuedWeighbridgeCount > 0 ? (
          <button
            type="button"
            onClick={() => syncAllQueued()}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-warning-container text-on-warning-container border border-outline tabular-nums cursor-pointer hover:opacity-90 transition-opacity"
          >
            <RefreshCw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-label text-[12px] font-semibold">
              Offline · {queuedWeighbridgeCount} queued
            </span>
          </button>
        ) : (
          <span
            role="status"
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-success-container text-on-success-container border border-outline tabular-nums"
          >
            <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
            <span className="font-label text-[12px] font-semibold">All Tickets Synced</span>
          </span>
        )}
      </div>

      {/* Main Split: Intake Form (Left) + Queued & Synced Tickets Ledger (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          {/* Step 1: Gate-Pass Lookup */}
          <section className="bg-surface-container border border-outline rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <span className="font-label text-[12px] leading-[16px] font-semibold text-on-surface-variant tracking-wide">
                GATE PASS
              </span>
              <select
                aria-label="Select gate pass"
                value={selectedGatePassCode}
                onChange={(e) => handleSelectGatePass(e.target.value)}
                className="min-h-[40px] rounded border border-outline bg-surface px-3 py-1 font-mono text-[13px] font-medium text-primary tabular-nums cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
              >
                {GATE_PASSES.map((gp) => (
                  <option key={gp.code} value={gp.code}>
                    {gp.code} · Block {gp.blockCode}
                  </option>
                ))}
              </select>
            </div>
            <h1 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
              Block {activeGatePass.blockCode} • {activeGatePass.crop}
            </h1>
            <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
              {activeGatePass.varietyLabel}
            </p>
          </section>

          {/* Step 2: Weight Capture */}
          <section className="bg-surface-container border border-outline rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <h2 className="font-label text-[14px] leading-[18px] font-semibold text-on-surface">
                Weight Capture
              </h2>
              <div className="flex items-center gap-gutter-sm">
                <span className="font-label text-[12px] font-semibold text-success">
                  RS-232 Live
                </span>
                <button
                  type="button"
                  onClick={handleReadScale}
                  className="px-2.5 py-1 rounded border border-outline bg-surface-container-low text-on-surface text-[12px] font-semibold hover:bg-outline-variant/50 transition-colors cursor-pointer"
                >
                  Capture Scale
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[12px] leading-[16px] font-semibold text-on-surface-variant">
                  Gross (kg)
                </span>
                <input
                  type="number"
                  value={grossKg}
                  onChange={(e) => setGrossKg(e.target.value)}
                  className="min-h-[48px] rounded border border-outline bg-surface text-on-surface font-headline text-[18px] font-semibold px-gutter-md tabular-nums focus-visible:outline-2 focus-visible:outline-primary"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[12px] leading-[16px] font-semibold text-on-surface-variant">
                  Tare (kg)
                </span>
                <input
                  type="number"
                  value={tareKg}
                  onChange={(e) => setTareKg(e.target.value)}
                  className="min-h-[48px] rounded border border-outline bg-surface text-on-surface font-headline text-[18px] font-semibold px-gutter-md tabular-nums focus-visible:outline-2 focus-visible:outline-primary"
                />
              </label>
            </div>

            <div className="bg-primary-container text-on-primary-container border border-outline rounded p-gutter-md flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label text-[12px] leading-[16px] font-semibold">
                  NET WEIGHT
                </span>
                <span className="font-headline text-[20px] leading-[26px] font-bold tabular-nums">
                  {netKg.toLocaleString('en-US')} kg
                </span>
              </div>
              <span className="font-label text-[16px] leading-[20px] font-semibold tabular-nums">
                {netMaunds.toFixed(2)} Maunds
              </span>
            </div>
          </section>

          {/* Step 3: Quality Grading & Routing */}
          <section className="bg-surface-container border border-outline rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-label text-[14px] leading-[18px] font-semibold text-on-surface">
              Quality Grading &amp; Routing
            </h2>

            <div className="grid grid-cols-3 gap-gutter-sm">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[12px] leading-[16px] font-semibold text-on-surface-variant">
                  Trash %
                </span>
                <input
                  type="text"
                  value={trashPct}
                  onChange={(e) => setTrashPct(e.target.value)}
                  className="min-h-[48px] rounded border border-outline bg-surface text-on-surface font-body text-[15px] px-gutter-sm tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[12px] leading-[16px] font-semibold text-on-surface-variant">
                  Moisture
                </span>
                <input
                  type="text"
                  value={moisturePct}
                  onChange={(e) => setMoisturePct(e.target.value)}
                  className="min-h-[48px] rounded border border-outline bg-surface text-on-surface font-body text-[15px] px-gutter-sm tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[12px] leading-[16px] font-semibold text-on-surface-variant">
                  CCS Est
                </span>
                <input
                  type="text"
                  value={ccsEst}
                  onChange={(e) => setCcsEst(e.target.value)}
                  className="min-h-[48px] rounded border border-outline bg-surface text-on-surface font-body text-[15px] px-gutter-sm tabular-nums"
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-[12px] leading-[16px] font-semibold text-on-surface-variant">
                Destination
              </span>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="min-h-[48px] rounded border border-outline bg-surface text-on-surface font-body text-[15px] px-gutter-md"
              >
                <option>Chashma Sugar Mills (CPR #8841)</option>
                <option>Estate Godown #2 (Bin B)</option>
                <option>Bhalwal Ginning &amp; Arhti Lot #441</option>
              </select>
            </label>
          </section>

          {/* Thumb-Zone Primary Action */}
          <button
            type="button"
            onClick={handleSaveTicket}
            className="w-full min-h-[48px] px-5 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-100 inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Save className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span className="font-label text-[16px] leading-[20px] font-semibold">
              {savedNotice ? 'Ticket Saved Offline' : 'Save Ticket Offline'}
            </span>
          </button>

          {savedNotice && (
            <div
              role="status"
              className="bg-success-container text-on-success-container border border-outline rounded-lg px-gutter-md py-gutter-sm font-body text-[14px] font-medium"
            >
              {savedNotice}
            </div>
          )}
        </div>

        {/* Right: Weighbridge Dispatch Queue & Sync Log */}
        <section
          aria-label="Weighbridge ticket queue"
          className="lg:col-span-5 bg-surface-container border border-outline rounded-xl p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between gap-gutter-sm border-b border-outline pb-gutter-md">
            <div>
              <h2 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                Weighbridge Ticket Queue
              </h2>
              <p className="font-body text-[13px] text-on-surface-variant">
                Offline tickets sync directly into Block Unit Economics audit trails
              </p>
            </div>
            {queuedWeighbridgeCount > 0 && (
              <button
                type="button"
                onClick={() => syncAllQueued()}
                className="min-h-[40px] px-3 py-1.5 rounded bg-secondary text-on-secondary text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-90 transition-opacity shrink-0 whitespace-nowrap"
              >
                <CloudUpload className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Sync ({queuedWeighbridgeCount})</span>
              </button>
            )}
          </div>

          <div className="flex flex-col divide-y divide-outline-variant">
            {weighbridgeTickets.map((ticket) => (
              <div key={ticket.id} className="py-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-[13px] font-medium text-primary tabular-nums">
                    {ticket.gatePassCode}
                  </span>
                  <span
                    className={`font-label text-[12px] font-semibold ${
                      ticket.synced ? 'text-success' : 'text-warning'
                    }`}
                  >
                    {ticket.synced ? 'Synced to Ledger' : 'Queued Offline'}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-gutter-sm">
                  <span className="font-label text-[14px] font-semibold text-on-surface">
                    Block {ticket.blockCode} • {ticket.crop}
                  </span>
                  <span className="font-headline text-[15px] font-bold text-on-surface tabular-nums">
                    {ticket.netMaunds.toFixed(2)} Md
                  </span>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm font-body text-[13px] text-on-surface-variant tabular-nums">
                  <span className="truncate">{ticket.destination}</span>
                  <span className="shrink-0">{ticket.netKg.toLocaleString('en-US')} kg · {ticket.createdAt}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

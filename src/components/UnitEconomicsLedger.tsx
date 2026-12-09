import {
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  Package,
  TrendingUp,
  Wallet,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useAgriOS } from '../context/AgriOSContext';
import { CropType, EstateId, FieldBlock, TenureType } from '../types/agrios';

function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-US')}`;
}

function formatMillions(amount: number): string {
  return `PKR ${(amount / 1_000_000).toFixed(2)}M`;
}

export function UnitEconomicsLedger() {
  const { blocks } = useAgriOS();

  const [estateFilter, setEstateFilter] = useState<'all' | EstateId>('all');
  const [cropFilter, setCropFilter] = useState<'all' | CropType>('all');
  const [tenureFilter, setTenureFilter] = useState<'all' | TenureType>('all');
  const [expandedEstates, setExpandedEstates] = useState<Record<'jhang' | 'sargodha', boolean>>({
    jhang: true,
    sargodha: false,
  });
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);

  const isDefaultPortfolio =
    estateFilter === 'all' && cropFilter === 'all' && tenureFilter === 'all';

  const filteredBlocks = useMemo(() => {
    return blocks.filter((b) => {
      if (estateFilter !== 'all' && b.estateId !== estateFilter) return false;
      if (cropFilter !== 'all' && b.crop !== cropFilter) return false;
      if (tenureFilter !== 'all' && b.tenureType !== tenureFilter) return false;
      return true;
    });
  }, [blocks, estateFilter, cropFilter, tenureFilter]);

  const jhangBlocks = useMemo(
    () => filteredBlocks.filter((b) => b.estateId === 'jhang'),
    [filteredBlocks]
  );

  const sargodhaBlocks = useMemo(
    () => filteredBlocks.filter((b) => b.estateId === 'sargodha'),
    [filteredBlocks]
  );

  const kpis = useMemo(() => {
    if (isDefaultPortfolio) {
      return {
        revenueLabel: 'PKR 48.62M',
        revenueSub: 'Net of mandi & trash deductions',
        costLabel: 'PKR 29.14M',
        costSub: 'Inputs, water, diesel & labor',
        profitPerAcreLabel: 'PKR 41,280',
        profitSub: '+11.4% vs. prior cycle',
        realizedPctLabel: '76.4%',
        realizedSub: 'PKR 11.48M pending CPRs & Arhtis',
      };
    }

    if (filteredBlocks.length === 0) {
      return {
        revenueLabel: 'PKR 0.00M',
        revenueSub: 'No blocks match current filters',
        costLabel: 'PKR 0.00M',
        costSub: 'Inputs, water, diesel & labor',
        profitPerAcreLabel: 'PKR 0',
        profitSub: 'Adjust filters to view margin',
        realizedPctLabel: '0.0%',
        realizedSub: 'PKR 0.00M pending CPRs & Arhtis',
      };
    }

    const totalRevenue = filteredBlocks.reduce((acc, b) => acc + b.revenueNetPkr, 0);
    const totalCost = filteredBlocks.reduce((acc, b) => acc + b.directCostPkr, 0);
    const totalAcres = filteredBlocks.reduce((acc, b) => acc + b.netAcres, 0);
    const weightedProfit = filteredBlocks.reduce(
      (acc, b) => acc + b.netMarginPerAcre * b.netAcres,
      0
    );
    const totalPending = filteredBlocks.reduce((acc, b) => acc + b.pendingCashPkr, 0);
    const avgProfitPerAcre = totalAcres > 0 ? Math.round(weightedProfit / totalAcres) : 0;
    const realizedPct =
      totalRevenue > 0 ? (((totalRevenue - totalPending) / totalRevenue) * 100).toFixed(1) : '0.0';

    return {
      revenueLabel: formatMillions(totalRevenue),
      revenueSub: `${filteredBlocks.length} matching field block${filteredBlocks.length === 1 ? '' : 's'}`,
      costLabel: formatMillions(totalCost),
      costSub: 'Inputs, water, diesel & labor',
      profitPerAcreLabel: formatPkr(avgProfitPerAcre),
      profitSub: `${totalAcres.toFixed(1)} net acres selected`,
      realizedPctLabel: `${realizedPct}%`,
      realizedSub: `${formatMillions(totalPending)} pending CPRs & Arhtis`,
    };
  }, [filteredBlocks, isDefaultPortfolio]);

  const selectedBlock: FieldBlock | null = useMemo(
    () => blocks.find((b) => b.id === selectedBlockId) || null,
    [blocks, selectedBlockId]
  );

  const toggleEstate = (id: 'jhang' | 'sargodha') => {
    setExpandedEstates((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetFilters = () => {
    setEstateFilter('all');
    setCropFilter('all');
    setTenureFilter('all');
  };

  return (
    <main className="flex-1 w-full max-w-[1440px] mx-auto px-gutter-lg md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-xl">
      {/* Page Header & Portfolio Filter Strip */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-[24px] leading-[30px] tracking-[-0.25px] font-bold text-on-surface">
            Field-Level Unit Economics Ledger
          </h1>
          <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
            Consolidated Rabi &amp; Kharif 2026 P&amp;L across estates, blocks, and tenure profiles.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <select
            aria-label="Filter by estate"
            value={estateFilter}
            onChange={(e) => setEstateFilter(e.target.value as 'all' | EstateId)}
            className="min-h-[40px] rounded border border-outline bg-surface-container text-on-surface font-label text-[14px] leading-[18px] font-semibold px-gutter-md py-gutter-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
          >
            <option value="all">All Estates (2)</option>
            <option value="jhang">Jhang Estate (1,420 Ac)</option>
            <option value="sargodha">Sargodha Estate (1,240 Ac)</option>
          </select>

          <select
            aria-label="Filter by crop"
            value={cropFilter}
            onChange={(e) => setCropFilter(e.target.value as 'all' | CropType)}
            className="min-h-[40px] rounded border border-outline bg-surface-container text-on-surface font-label text-[14px] leading-[18px] font-semibold px-gutter-md py-gutter-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
          >
            <option value="all">All Crops</option>
            <option value="Wheat">Wheat</option>
            <option value="Cotton">Cotton</option>
            <option value="Sugarcane">Sugarcane</option>
          </select>

          <select
            aria-label="Filter by tenure type"
            value={tenureFilter}
            onChange={(e) => setTenureFilter(e.target.value as 'all' | TenureType)}
            className="min-h-[40px] rounded border border-outline bg-surface-container text-on-surface font-label text-[14px] leading-[18px] font-semibold px-gutter-md py-gutter-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
          >
            <option value="all">All Tenure Types</option>
            <option value="Owner-Operated">Owner-Operated</option>
            <option value="Batai Sharecrop">Batai Sharecrop</option>
            <option value="Fixed-Cash Lease">Fixed-Cash Lease</option>
          </select>

          {!isDefaultPortfolio && (
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[40px] px-gutter-md py-gutter-sm rounded border border-outline bg-surface-container-low text-on-surface text-[13px] font-semibold hover:bg-outline-variant/50 transition-colors cursor-pointer whitespace-nowrap"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Header KPI Strip (4 Equal-Height Cards) */}
      <section
        aria-label="Portfolio financial summary"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch"
      >
        <article className="h-full bg-surface-container text-on-surface-container border border-outline rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-label text-[14px] leading-[18px] font-semibold text-on-surface-variant">
              Total Revenue (Net)
            </h2>
            <CircleDollarSign className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          </header>
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-headline text-[24px] leading-[30px] font-bold text-on-surface tabular-nums">
              {kpis.revenueLabel}
            </p>
            <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
              {kpis.revenueSub}
            </p>
          </div>
        </article>

        <article className="h-full bg-surface-container text-on-surface-container border border-outline rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-label text-[14px] leading-[18px] font-semibold text-on-surface-variant">
              Direct &amp; Allocated Cost
            </h2>
            <Package className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
          </header>
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-headline text-[24px] leading-[30px] font-bold text-on-surface tabular-nums">
              {kpis.costLabel}
            </p>
            <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
              {kpis.costSub}
            </p>
          </div>
        </article>

        <article className="h-full bg-surface-container text-on-surface-container border border-outline rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-label text-[14px] leading-[18px] font-semibold text-on-surface-variant">
              Net Profit / Acre
            </h2>
            <TrendingUp className="w-5 h-5 text-success shrink-0" aria-hidden="true" />
          </header>
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-headline text-[24px] leading-[30px] font-bold text-success tabular-nums">
              {kpis.profitPerAcreLabel}
            </p>
            <p className="font-body text-[14px] leading-[20px] text-on-surface-variant tabular-nums">
              {kpis.profitSub}
            </p>
          </div>
        </article>

        <article className="h-full bg-surface-container text-on-surface-container border border-outline rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-label text-[14px] leading-[18px] font-semibold text-on-surface-variant">
              Realized Cash %
            </h2>
            <Wallet className="w-5 h-5 text-warning shrink-0" aria-hidden="true" />
          </header>
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-headline text-[24px] leading-[30px] font-bold text-on-surface tabular-nums">
              {kpis.realizedPctLabel}
            </p>
            <p className="font-body text-[14px] leading-[20px] text-on-surface-variant tabular-nums">
              {kpis.realizedSub}
            </p>
          </div>
        </article>
      </section>

      {/* Main Interactive Tree-Table */}
      <section
        aria-label="Estate and field unit economics matrix"
        className="bg-surface-container border border-outline rounded-xl overflow-hidden"
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline flex flex-wrap items-center justify-between gap-gutter-md">
          <h2 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
            Estate → Block P&amp;L Breakdown
          </h2>
          <span className="font-body text-[14px] leading-[20px] text-on-surface-variant">
            Click any block row to inspect its immutable audit ledger
          </span>
        </div>

        {filteredBlocks.length === 0 ? (
          <div className="p-section flex flex-col items-center justify-center gap-gutter-md text-center">
            <p className="font-headline text-[18px] font-semibold text-on-surface">
              No matching field blocks
            </p>
            <p className="font-body text-[14px] text-on-surface-variant max-w-md">
              No blocks match the selected estate, crop, and tenure combination.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[40px] px-4 py-2 rounded bg-primary text-on-primary text-[14px] font-semibold hover:bg-primary-hover transition-colors cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline">
                  <th className="px-gutter-lg py-gutter-md font-label text-[12px] leading-[16px] font-semibold text-on-surface-variant">
                    Estate / Field Block
                  </th>
                  <th className="px-gutter-md py-gutter-md font-label text-[12px] leading-[16px] font-semibold text-on-surface-variant text-right">
                    Net Acres
                  </th>
                  <th className="px-gutter-md py-gutter-md font-label text-[12px] leading-[16px] font-semibold text-on-surface-variant text-right">
                    Yield (Md/Ac)
                  </th>
                  <th className="px-gutter-md py-gutter-md font-label text-[12px] leading-[16px] font-semibold text-on-surface-variant text-right">
                    Seed/Fert/Chem
                  </th>
                  <th className="px-gutter-md py-gutter-md font-label text-[12px] leading-[16px] font-semibold text-on-surface-variant text-right">
                    Water &amp; Fuel
                  </th>
                  <th className="px-gutter-md py-gutter-md font-label text-[12px] leading-[16px] font-semibold text-on-surface-variant text-right">
                    Machinery/Labor
                  </th>
                  <th className="px-gutter-md py-gutter-md font-label text-[12px] leading-[16px] font-semibold text-on-surface-variant">
                    Tenure Split
                  </th>
                  <th className="px-gutter-lg py-gutter-md font-label text-[12px] leading-[16px] font-semibold text-on-surface-variant text-right">
                    Net Margin/Ac
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {/* Jhang Estate Group */}
                {jhangBlocks.length > 0 && (
                  <>
                    <tr
                      onClick={() => toggleEstate('jhang')}
                      className="bg-surface hover:bg-surface-container-low cursor-pointer transition-colors"
                    >
                      <td colSpan={8} className="px-gutter-lg py-gutter-sm">
                        <div className="flex items-center gap-gutter-sm">
                          {expandedEstates.jhang ? (
                            <ChevronDown className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-on-surface-variant shrink-0" aria-hidden="true" />
                          )}
                          <span className="font-label text-[14px] leading-[18px] font-semibold text-on-surface">
                            Jhang Estate • Chak 42-JB (1,420 Acres)
                          </span>
                        </div>
                      </td>
                    </tr>

                    {expandedEstates.jhang &&
                      jhangBlocks.map((block) => (
                        <BlockLedgerRow
                          key={block.id}
                          block={block}
                          isSelected={selectedBlockId === block.id}
                          onSelect={() => setSelectedBlockId(block.id)}
                        />
                      ))}
                  </>
                )}

                {/* Sargodha Estate Group (Collapsed Summary by Default, Expandable) */}
                {sargodhaBlocks.length > 0 && (
                  <>
                    <tr
                      onClick={() => toggleEstate('sargodha')}
                      className="bg-surface hover:bg-surface-container-low cursor-pointer transition-colors"
                    >
                      <td className="px-gutter-lg py-gutter-md">
                        <div className="flex items-center gap-gutter-sm">
                          {expandedEstates.sargodha ? (
                            <ChevronDown className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-on-surface-variant shrink-0" aria-hidden="true" />
                          )}
                          <span className="font-label text-[14px] leading-[18px] font-semibold text-on-surface">
                            Sargodha Estate (18 Blocks)
                          </span>
                        </div>
                      </td>
                      <td className="px-gutter-md py-gutter-md text-right tabular-nums font-body text-[14px] text-on-surface">
                        1,240.0
                      </td>
                      <td className="px-gutter-md py-gutter-md text-right tabular-nums font-body text-[14px] text-on-surface">
                        43.8 Md
                      </td>
                      <td className="px-gutter-md py-gutter-md text-right tabular-nums font-body text-[14px] text-on-surface">
                        PKR 26,400
                      </td>
                      <td className="px-gutter-md py-gutter-md text-right tabular-nums font-body text-[14px] text-on-surface">
                        PKR 12,900
                      </td>
                      <td className="px-gutter-md py-gutter-md text-right tabular-nums font-body text-[14px] text-on-surface">
                        PKR 10,250
                      </td>
                      <td className="px-gutter-md py-gutter-md">
                        <span className="font-label text-[12px] font-semibold text-on-surface-variant">
                          Mixed
                        </span>
                      </td>
                      <td className="px-gutter-lg py-gutter-md text-right tabular-nums font-label text-[14px] font-semibold text-success">
                        PKR 39,850
                      </td>
                    </tr>

                    {(expandedEstates.sargodha || estateFilter === 'sargodha') &&
                      sargodhaBlocks.map((block) => (
                        <BlockLedgerRow
                          key={block.id}
                          block={block}
                          isSelected={selectedBlockId === block.id}
                          onSelect={() => setSelectedBlockId(block.id)}
                        />
                      ))}
                  </>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Right Slide-Over Immutable Audit Drawer */}
      {selectedBlock && (
        <div
          className="fixed inset-0 z-30 bg-on-surface/30 flex justify-end"
          onClick={() => setSelectedBlockId(null)}
        >
          <aside
            aria-label="Immutable ledger audit trail"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[420px] h-full bg-surface-container border-l border-outline p-gutter-xl flex flex-col gap-gutter-lg overflow-y-auto shadow-xl"
          >
            <div className="flex items-center justify-between gap-gutter-md border-b border-outline pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-[20px] leading-[26px] font-bold text-on-surface">
                  Block {selectedBlock.code} • Audit Trail
                </h2>
                <span className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                  {selectedBlock.estateName} · {selectedBlock.crop} ({selectedBlock.variety}) · Append-only ledger
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBlockId(null)}
                aria-label="Close audit drawer"
                className="w-10 h-10 rounded bg-surface-container-low text-on-surface border border-outline inline-flex items-center justify-center cursor-pointer hover:bg-outline-variant/50 transition-colors shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-gutter-md">
              {selectedBlock.auditTrail.map((entry) => {
                const refColor =
                  entry.kind === 'input'
                    ? 'text-primary'
                    : entry.kind === 'irrigation'
                      ? 'text-secondary'
                      : entry.kind === 'spray'
                        ? 'text-warning'
                        : 'text-success';

                return (
                  <div
                    key={entry.id}
                    className="bg-surface border border-outline rounded p-gutter-md flex flex-col gap-gutter-xs"
                  >
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className={`font-mono text-[13px] leading-[18px] font-medium ${refColor}`}>
                        {entry.refCode}
                      </span>
                      <span className="font-label text-[12px] leading-[16px] font-semibold text-on-surface-variant tabular-nums">
                        {entry.timestamp}
                      </span>
                    </div>
                    <p className="font-body text-[15px] leading-[22px] font-medium text-on-surface">
                      {entry.title}
                    </p>
                    <p className="font-body text-[14px] leading-[20px] text-on-surface-variant tabular-nums">
                      {entry.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}

function BlockLedgerRow({
  block,
  isSelected,
  onSelect,
}: {
  block: FieldBlock;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const tenureToneClass =
    block.tenureVariant === 'secondary'
      ? 'text-on-secondary-container'
      : block.tenureVariant === 'warning'
        ? 'text-on-warning-container'
        : 'text-on-surface-variant';

  return (
    <tr
      onClick={onSelect}
      className={`hover:bg-surface-container-low cursor-pointer transition-colors duration-100 ${
        isSelected ? 'bg-primary-container/40' : ''
      }`}
    >
      <td className="px-gutter-lg py-gutter-md">
        <div className="flex flex-col">
          <span className="font-label text-[14px] leading-[18px] font-semibold text-on-surface">
            Block {block.code} • {block.crop} ({block.variety})
          </span>
          <span className="font-body text-[13px] leading-[18px] text-on-surface-variant">
            {block.tenureSubtitle}
          </span>
        </div>
      </td>
      <td className="px-gutter-md py-gutter-md text-right tabular-nums font-body text-[14px] text-on-surface">
        {block.netAcres.toFixed(1)}
      </td>
      <td className="px-gutter-md py-gutter-md text-right tabular-nums font-body text-[14px] text-on-surface">
        {block.yieldMaundsPerAcre % 1 === 0
          ? `${block.yieldMaundsPerAcre} Md`
          : `${block.yieldMaundsPerAcre.toFixed(1)} Md`}
      </td>
      <td className="px-gutter-md py-gutter-md text-right tabular-nums font-body text-[14px] text-on-surface">
        {formatPkr(block.seedFertChemPerAcre)}
      </td>
      <td className="px-gutter-md py-gutter-md text-right tabular-nums font-body text-[14px] text-on-surface">
        {formatPkr(block.waterFuelPerAcre)}
      </td>
      <td className="px-gutter-md py-gutter-md text-right tabular-nums font-body text-[14px] text-on-surface">
        {formatPkr(block.machineryLaborPerAcre)}
      </td>
      <td className="px-gutter-md py-gutter-md">
        <span className={`font-label text-[12px] font-semibold whitespace-nowrap ${tenureToneClass}`}>
          {block.tenureBadge}
        </span>
      </td>
      <td className="px-gutter-lg py-gutter-md text-right tabular-nums font-label text-[14px] font-semibold text-success">
        {formatPkr(block.netMarginPerAcre)}
      </td>
    </tr>
  );
}

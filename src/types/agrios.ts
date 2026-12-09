export type AppView = 'ledger' | 'triage' | 'field-map' | 'weighbridge';

export type EstateId = 'jhang' | 'sargodha' | 'multan';

export type CropType = 'Wheat' | 'Cotton' | 'Sugarcane' | 'Maize';

export type TenureType = 'Owner-Operated' | 'Batai Sharecrop' | 'Fixed-Cash Lease';

export type AuditEntryKind = 'input' | 'irrigation' | 'weighbridge' | 'spray';

export interface AuditEntry {
  id: string;
  refCode: string;
  timestamp: string;
  title: string;
  subtitle: string;
  kind: AuditEntryKind;
  amountPkr?: number;
}

export interface FieldBlock {
  id: string;
  code: string;
  estateId: EstateId;
  estateName: string;
  crop: CropType;
  variety: string;
  tenureType: TenureType;
  tenureSubtitle: string;
  tenureBadge: string;
  tenureVariant: 'neutral' | 'secondary' | 'warning';
  netAcres: number;
  yieldMaundsPerAcre: number;
  seedFertChemPerAcre: number;
  waterFuelPerAcre: number;
  machineryLaborPerAcre: number;
  netMarginPerAcre: number;
  revenueNetPkr: number;
  directCostPkr: number;
  realizedCashPct: number;
  pendingCashPkr: number;
  auditTrail: AuditEntry[];
}

export type ExceptionSeverity = 'critical' | 'warning' | 'override';

export interface OperationalException {
  id: string;
  severity: ExceptionSeverity;
  categoryLabel: string;
  metaCode: string;
  title: string;
  description: string;
  actionLabel: string;
  resolvedLabel: string;
  resolved: boolean;
  resolvedAt?: string;
  affectedBlockIds?: string[];
  actionVariant: 'secondary' | 'tertiary' | 'primary';
}

export type MapBlockStatus = 'irrigate' | 'scout' | 'phi-lock' | 'ok';

export interface MapFieldPolygon {
  blockCode: string;
  estateId: EstateId;
  crop: CropType;
  stageLabel: string;
  title: string;
  meta: string;
  badgeText: string;
  status: MapBlockStatus;
  acres: number;
  kanals: number;
  mapLabel: string;
  svgPoints: string;
  labelPos: { x: number; y: number };
}

export interface FieldTaskItem {
  id: string;
  blockCode: string;
  crop: CropType;
  acres: number;
  kanals?: number;
  stageOrVariety: string;
  priorityLabel: string;
  priorityVariant: 'error' | 'warning';
  summary: string;
  guardrailBanner?: {
    variant: 'warning' | 'error';
    title?: string;
    message: string;
  };
  drawerType?: 'irrigation' | 'spray';
  actionLabel: string;
  locked: boolean;
  completedCount: number;
}

export interface QueuedFieldLog {
  id: string;
  taskId: string;
  blockCode: string;
  type: 'irrigation' | 'spray';
  sourceOrBatch: string;
  quantityLabel: string;
  quantityValue: string;
  createdAt: string;
  synced: boolean;
}

export interface GatePass {
  code: string;
  blockCode: string;
  crop: CropType;
  estateName: string;
  varietyLabel: string;
  defaultGrossKg: number;
  defaultTareKg: number;
  defaultTrashPct: string;
  defaultMoisturePct: string;
  defaultCcsEst: string;
  defaultDestination: string;
}

export interface WeighbridgeTicket {
  id: string;
  gatePassCode: string;
  blockCode: string;
  crop: CropType;
  grossKg: number;
  tareKg: number;
  netKg: number;
  netMaunds: number;
  trashPct: string;
  moisturePct: string;
  ccsEst: string;
  destination: string;
  createdAt: string;
  synced: boolean;
}

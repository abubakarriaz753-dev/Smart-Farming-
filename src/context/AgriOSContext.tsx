import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_BLOCKS,
  INITIAL_EXCEPTIONS,
  INITIAL_FIELD_TASKS,
  INITIAL_WEIGHBRIDGE_TICKETS,
} from '../data/initialData';
import {
  AppView,
  AuditEntry,
  FieldBlock,
  FieldTaskItem,
  OperationalException,
  QueuedFieldLog,
  WeighbridgeTicket,
} from '../types/agrios';

interface PersistedState {
  blocks: FieldBlock[];
  exceptions: OperationalException[];
  fieldTasks: FieldTaskItem[];
  fieldLogs: QueuedFieldLog[];
  weighbridgeTickets: WeighbridgeTicket[];
  scheduledTasksTotal: number;
  offlineMapCached: boolean;
}

const STORAGE_KEY = 'agrios_south_asia_v1';

function getInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedState;
      if (parsed && Array.isArray(parsed.blocks) && Array.isArray(parsed.exceptions)) {
        return parsed;
      }
    }
  } catch {
    // Fallback to initial data when localStorage is unavailable or malformed
  }
  return {
    blocks: INITIAL_BLOCKS,
    exceptions: INITIAL_EXCEPTIONS,
    fieldTasks: INITIAL_FIELD_TASKS,
    fieldLogs: [],
    weighbridgeTickets: INITIAL_WEIGHBRIDGE_TICKETS,
    scheduledTasksTotal: 14,
    offlineMapCached: true,
  };
}

interface AgriOSContextValue {
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  blocks: FieldBlock[];
  exceptions: OperationalException[];
  fieldTasks: FieldTaskItem[];
  fieldLogs: QueuedFieldLog[];
  weighbridgeTickets: WeighbridgeTicket[];
  scheduledTasksTotal: number;
  offlineMapCached: boolean;
  setOfflineMapCached: (cached: boolean) => void;
  openExceptionsCount: number;
  pendingOverridesCount: number;
  queuedFieldLogsCount: number;
  queuedWeighbridgeCount: number;
  totalQueuedCount: number;
  resolveException: (id: string) => void;
  queueFieldLog: (log: Omit<QueuedFieldLog, 'id' | 'createdAt' | 'synced'>) => void;
  saveWeighbridgeTicket: (ticket: Omit<WeighbridgeTicket, 'id' | 'createdAt' | 'synced'>) => WeighbridgeTicket;
  syncAllQueued: () => number;
  resetDemoState: () => void;
}

const AgriOSContext = createContext<AgriOSContextValue | null>(null);

function formatNowShort(): string {
  const now = new Date();
  return now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
}

export function AgriOSProvider({ children }: { children: React.ReactNode }) {
  const [activeView, setActiveView] = useState<AppView>('ledger');
  const [state, setState] = useState<PersistedState>(getInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const openExceptionsCount = useMemo(
    () => state.exceptions.filter((exc) => !exc.resolved).length,
    [state.exceptions]
  );

  const pendingOverridesCount = useMemo(
    () => state.exceptions.filter((exc) => exc.severity === 'override' && !exc.resolved).length,
    [state.exceptions]
  );

  const queuedFieldLogsCount = useMemo(
    () => state.fieldLogs.filter((l) => !l.synced).length,
    [state.fieldLogs]
  );

  const queuedWeighbridgeCount = useMemo(
    () => state.weighbridgeTickets.filter((t) => !t.synced).length,
    [state.weighbridgeTickets]
  );

  const totalQueuedCount = queuedFieldLogsCount + queuedWeighbridgeCount;

  const resolveException = (id: string) => {
    setState((prev) => {
      const target = prev.exceptions.find((e) => e.id === id);
      if (!target || target.resolved) return prev;

      const resolvedAt = formatNowShort();
      const nextExceptions = prev.exceptions.map((e) =>
        e.id === id ? { ...e, resolved: true, resolvedAt } : e
      );

      let nextBlocks = prev.blocks;
      if (target.affectedBlockIds && target.affectedBlockIds.length > 0) {
        const refPrefix = target.severity === 'override' ? 'OVR' : 'TW-REROUTE';
        const auditEntry: AuditEntry = {
          id: `aud-${id}-${Date.now()}`,
          refCode: `${refPrefix}-${Math.floor(1000 + Math.random() * 9000)}`,
          timestamp: `Today • ${resolvedAt}`,
          title: target.resolvedLabel,
          subtitle: `${target.title} • Approved by Estate Manager`,
          kind: target.severity === 'override' ? 'spray' : 'irrigation',
        };
        nextBlocks = prev.blocks.map((b) =>
          target.affectedBlockIds!.includes(b.id)
            ? { ...b, auditTrail: [auditEntry, ...b.auditTrail] }
            : b
        );
      }

      return {
        ...prev,
        exceptions: nextExceptions,
        blocks: nextBlocks,
      };
    });
  };

  const queueFieldLog = (log: Omit<QueuedFieldLog, 'id' | 'createdAt' | 'synced'>) => {
    const newLog: QueuedFieldLog = {
      ...log,
      id: `flog-${Date.now()}`,
      createdAt: formatNowShort(),
      synced: false,
    };

    setState((prev) => ({
      ...prev,
      fieldLogs: [newLog, ...prev.fieldLogs],
      fieldTasks: prev.fieldTasks.map((t) =>
        t.id === log.taskId ? { ...t, completedCount: t.completedCount + 1 } : t
      ),
      scheduledTasksTotal: prev.scheduledTasksTotal + 1,
    }));
  };

  const saveWeighbridgeTicket = (
    ticket: Omit<WeighbridgeTicket, 'id' | 'createdAt' | 'synced'>
  ): WeighbridgeTicket => {
    const created: WeighbridgeTicket = {
      ...ticket,
      id: `wb-${Date.now()}`,
      createdAt: formatNowShort(),
      synced: false,
    };

    setState((prev) => ({
      ...prev,
      weighbridgeTickets: [created, ...prev.weighbridgeTickets],
    }));

    return created;
  };

  const syncAllQueued = (): number => {
    let syncedCount = 0;
    setState((prev) => {
      const pendingLogs = prev.fieldLogs.filter((l) => !l.synced);
      const pendingTickets = prev.weighbridgeTickets.filter((t) => !t.synced);
      syncedCount = pendingLogs.length + pendingTickets.length;
      if (syncedCount === 0) return prev;

      const auditAdditionsByBlock = new Map<string, AuditEntry[]>();

      for (const log of pendingLogs) {
        const entry: AuditEntry = {
          id: `aud-sync-${log.id}`,
          refCode: log.type === 'irrigation' ? `TW-LOG-${log.id.slice(-4)}` : `SPR-LOG-${log.id.slice(-4)}`,
          timestamp: `Today • ${log.createdAt}`,
          title:
            log.type === 'irrigation'
              ? `Irrigation Logged (${log.quantityValue} hrs)`
              : `Spray Logged (${log.quantityValue} L)`,
          subtitle: `${log.sourceOrBatch} • Synced from Supervisor Mobile`,
          kind: log.type === 'irrigation' ? 'irrigation' : 'spray',
        };
        const existing = auditAdditionsByBlock.get(log.blockCode) || [];
        auditAdditionsByBlock.set(log.blockCode, [entry, ...existing]);
      }

      for (const tkt of pendingTickets) {
        const entry: AuditEntry = {
          id: `aud-wb-${tkt.id}`,
          refCode: `WB-TKT-${tkt.gatePassCode.slice(-4)}`,
          timestamp: `Today • ${tkt.createdAt}`,
          title: `Weighbridge Ticket • ${tkt.netMaunds.toFixed(2)} Maunds Net`,
          subtitle: `${tkt.destination} • Trash ${tkt.trashPct}`,
          kind: 'weighbridge',
        };
        const existing = auditAdditionsByBlock.get(tkt.blockCode) || [];
        auditAdditionsByBlock.set(tkt.blockCode, [entry, ...existing]);
      }

      const nextBlocks = prev.blocks.map((block) => {
        const additions = auditAdditionsByBlock.get(block.code);
        if (!additions || additions.length === 0) return block;
        return {
          ...block,
          auditTrail: [...additions, ...block.auditTrail],
        };
      });

      return {
        ...prev,
        blocks: nextBlocks,
        fieldLogs: prev.fieldLogs.map((l) => ({ ...l, synced: true })),
        weighbridgeTickets: prev.weighbridgeTickets.map((t) => ({ ...t, synced: true })),
      };
    });
    return syncedCount;
  };

  const setOfflineMapCached = (cached: boolean) => {
    setState((prev) => ({ ...prev, offlineMapCached: cached }));
  };

  const resetDemoState = () => {
    const fresh: PersistedState = {
      blocks: INITIAL_BLOCKS,
      exceptions: INITIAL_EXCEPTIONS,
      fieldTasks: INITIAL_FIELD_TASKS,
      fieldLogs: [],
      weighbridgeTickets: INITIAL_WEIGHBRIDGE_TICKETS,
      scheduledTasksTotal: 14,
      offlineMapCached: true,
    };
    setState(fresh);
  };

  const value: AgriOSContextValue = {
    activeView,
    setActiveView,
    blocks: state.blocks,
    exceptions: state.exceptions,
    fieldTasks: state.fieldTasks,
    fieldLogs: state.fieldLogs,
    weighbridgeTickets: state.weighbridgeTickets,
    scheduledTasksTotal: state.scheduledTasksTotal,
    offlineMapCached: state.offlineMapCached,
    setOfflineMapCached,
    openExceptionsCount,
    pendingOverridesCount,
    queuedFieldLogsCount,
    queuedWeighbridgeCount,
    totalQueuedCount,
    resolveException,
    queueFieldLog,
    saveWeighbridgeTicket,
    syncAllQueued,
    resetDemoState,
  };

  return <AgriOSContext.Provider value={value}>{children}</AgriOSContext.Provider>;
}

export function useAgriOS() {
  const ctx = useContext(AgriOSContext);
  if (!ctx) {
    throw new Error('useAgriOS must be used inside AgriOSProvider');
  }
  return ctx;
}

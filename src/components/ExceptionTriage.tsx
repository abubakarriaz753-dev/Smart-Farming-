import {
  AlertCircle,
  Check,
  CheckCircle2,
  FlaskConical,
  GitBranch,
  ListChecks,
  RotateCcw,
  Wrench,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useAgriOS } from '../context/AgriOSContext';
import { OperationalException } from '../types/agrios';

export function ExceptionTriage() {
  const {
    exceptions,
    openExceptionsCount,
    pendingOverridesCount,
    scheduledTasksTotal,
    resolveException,
    resetDemoState,
  } = useAgriOS();

  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'resolved'>('all');

  const visibleExceptions = useMemo(() => {
    return exceptions.filter((exc) => {
      if (statusFilter === 'open') return !exc.resolved;
      if (statusFilter === 'resolved') return exc.resolved;
      return true;
    });
  }, [exceptions, statusFilter]);

  return (
    <main className="flex-1 w-full max-w-[1440px] mx-auto px-gutter-lg md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-xl">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-[24px] leading-[30px] tracking-[-0.25px] font-bold text-on-surface">
            Morning Digest &amp; Exception Triage
          </h1>
          <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
            Jhang Estate • Operational alerts, fuel variances, and agronomic override approvals.
          </p>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <div className="inline-flex items-center gap-1 p-1 bg-surface-container-low border border-outline rounded-lg">
            {(['all', 'open', 'resolved'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1.5 text-[13px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap capitalize ${
                  statusFilter === tab
                    ? 'bg-surface-container text-on-surface shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {openExceptionsCount < exceptions.length && (
            <button
              type="button"
              onClick={resetDemoState}
              className="min-h-[38px] px-3 py-1.5 rounded border border-outline bg-surface-container text-on-surface-variant hover:text-on-surface text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Queue</span>
            </button>
          )}
        </div>
      </div>

      {/* Summary Strip (3 Cards) */}
      <section
        aria-label="Exception summary"
        className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"
      >
        <article className="h-full bg-surface-container text-on-surface-container border border-outline rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-label text-[14px] leading-[18px] font-semibold text-on-surface-variant">
              Open Exceptions
            </h2>
            <AlertCircle
              className={`w-5 h-5 ${openExceptionsCount > 0 ? 'text-error' : 'text-success'}`}
              aria-hidden="true"
            />
          </header>
          <p
            className={`font-headline text-[24px] leading-[30px] font-bold tabular-nums ${
              openExceptionsCount > 0 ? 'text-error' : 'text-success'
            }`}
          >
            {openExceptionsCount} Active
          </p>
        </article>

        <article className="h-full bg-surface-container text-on-surface-container border border-outline rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-label text-[14px] leading-[18px] font-semibold text-on-surface-variant">
              Agronomic Overrides
            </h2>
            <FlaskConical className="w-5 h-5 text-warning" aria-hidden="true" />
          </header>
          <p className="font-headline text-[24px] leading-[30px] font-bold text-on-surface tabular-nums">
            {pendingOverridesCount} Pending
          </p>
        </article>

        <article className="h-full bg-surface-container text-on-surface-container border border-outline rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-label text-[14px] leading-[18px] font-semibold text-on-surface-variant">
              Scheduled Field Tasks
            </h2>
            <ListChecks className="w-5 h-5 text-primary" aria-hidden="true" />
          </header>
          <p className="font-headline text-[24px] leading-[30px] font-bold text-on-surface tabular-nums">
            {scheduledTasksTotal} Today
          </p>
        </article>
      </section>

      {/* Exception Queue */}
      <section aria-label="Exception approval queue" className="flex flex-col gap-gutter-lg">
        {visibleExceptions.length === 0 ? (
          <div className="bg-surface-container border border-outline rounded-xl p-section text-center flex flex-col items-center gap-gutter-sm">
            <CheckCircle2 className="w-8 h-8 text-success" aria-hidden="true" />
            <p className="font-headline text-[18px] font-semibold text-on-surface">
              No {statusFilter === 'open' ? 'open' : 'matching'} exceptions
            </p>
            <p className="font-body text-[14px] text-on-surface-variant">
              All morning digest alerts for Jhang Estate have been triaged and logged.
            </p>
          </div>
        ) : (
          visibleExceptions.map((exc) => (
            <ExceptionCard key={exc.id} exception={exc} onResolve={() => resolveException(exc.id)} />
          ))
        )}
      </section>
    </main>
  );
}

function ExceptionCard({
  exception,
  onResolve,
}: {
  exception: OperationalException;
  onResolve: () => void;
}) {
  const categoryTone =
    exception.severity === 'critical'
      ? 'text-error'
      : exception.severity === 'warning'
        ? 'text-warning'
        : 'text-secondary';

  const buttonClasses =
    exception.actionVariant === 'secondary'
      ? 'bg-secondary text-on-secondary hover:opacity-90'
      : exception.actionVariant === 'primary'
        ? 'bg-primary text-on-primary hover:bg-primary-hover'
        : 'bg-surface-container text-on-surface border border-outline hover:bg-surface-container-low';

  const ActionIcon =
    exception.actionVariant === 'secondary'
      ? GitBranch
      : exception.actionVariant === 'primary'
        ? CheckCircle2
        : Wrench;

  return (
    <article className="bg-surface-container text-on-surface-container border border-outline rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
      <header className="flex flex-wrap items-start justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex flex-wrap items-center gap-gutter-sm text-[13px] leading-[18px]">
            <span className={`font-label font-semibold ${categoryTone}`}>
              {exception.categoryLabel}
            </span>
            <span className="text-on-surface-variant" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-on-surface-variant tabular-nums">
              {exception.metaCode}
            </span>
          </div>
          <h2 className="font-headline text-[20px] leading-[26px] font-bold text-on-surface">
            {exception.title}
          </h2>
        </div>

        {exception.resolved ? (
          <div
            role="status"
            className="min-h-[48px] px-5 py-3 rounded bg-success-container text-on-success-container border border-outline inline-flex items-center justify-center gap-2"
          >
            <Check className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span className="font-label text-[15px] leading-[20px] font-semibold">
              {exception.resolvedLabel}
            </span>
          </div>
        ) : (
          <button
            type="button"
            onClick={onResolve}
            className={`min-h-[48px] px-5 py-3 rounded transition-colors duration-100 inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${buttonClasses}`}
          >
            <ActionIcon className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span className="font-label text-[15px] leading-[20px] font-semibold">
              {exception.actionLabel}
            </span>
          </button>
        )}
      </header>

      <p className="font-body text-[15px] leading-[22px] text-on-surface-container-low tabular-nums">
        {exception.description}
      </p>
    </article>
  );
}

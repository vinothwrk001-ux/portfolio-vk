import { useState, useRef, useEffect } from 'react';
import { Play, RotateCcw, CheckCircle2, Loader2 } from 'lucide-react';

const STAGES = [
  {
    id: 'collect',
    title: 'Data Collection',
    detail: 'Extracting daily sales & stock rows from MySQL export',
    log: '[01/04] Fetched 148 sample daily transaction rows.',
  },
  {
    id: 'validate',
    title: 'Validation',
    detail: 'Python ETL checks null SKUs, negative stock & date formats',
    log: '[02/04] Schema & integrity validation passed (0 anomalies).',
  },
  {
    id: 'generate',
    title: 'Report Generation',
    detail: 'Power BI KPI summary & formatted PDF/Excel pack compiled',
    log: '[03/04] Compiled 10+ KPI metrics into summary report.',
  },
  {
    id: 'deliver',
    title: 'Email Delivery',
    detail: 'UiPath RPA bot dispatches scheduled report to stakeholders',
    log: '[04/04] Simulated email dispatch completed.',
  },
];

export function AutomationLab() {
  const [stageIndex, setStageIndex] = useState(-1);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const timers = useRef([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const runWorkflow = () => {
    clearTimers();
    setRunning(true);
    setDone(false);
    setStageIndex(0);

    STAGES.forEach((_, idx) => {
      if (idx === 0) return;
      const t = setTimeout(() => {
        setStageIndex(idx);
        if (idx === STAGES.length - 1) {
          setTimeout(() => {
            setRunning(false);
            setDone(true);
          }, 350);
        }
      }, idx * 450);
      timers.current.push(t);
    });
  };

  const reset = () => {
    clearTimers();
    setStageIndex(-1);
    setRunning(false);
    setDone(false);
  };

  const progressPct =
    done ? 100 : stageIndex < 0 ? 0 : Math.round(((stageIndex + 1) / STAGES.length) * 85);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
            Lab 04 · Educational Automation Simulation
          </span>
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">
            Reporting Automation Workflow
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={runWorkflow}
            disabled={running}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-xs font-medium hover:bg-[var(--accent-hover)] disabled:opacity-60 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{running ? 'Running Pipeline...' : 'Run Automation Simulation'}</span>
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-secondary)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-[11px] font-medium text-[var(--text-secondary)]">
          <span>Simulated Execution Progress</span>
          <span>{progressPct}%</span>
        </div>
        <div className="h-2 rounded-full bg-[var(--bg-surface)] overflow-hidden border border-[var(--border-subtle)]">
          <div
            className="h-full bg-[var(--accent)] rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* 4 Stage Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {STAGES.map((stage, idx) => {
          const isComplete = done || stageIndex > idx;
          const isActive = !done && stageIndex === idx;
          return (
            <div
              key={stage.id}
              className={`rounded-2xl border p-4 transition-colors ${
                isComplete
                  ? 'border-[var(--accent)]/40 bg-[var(--accent-soft)]'
                  : isActive
                    ? 'border-[var(--accent)] bg-[var(--bg-surface)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                  STAGE 0{idx + 1}
                </span>
                {isComplete && <CheckCircle2 className="h-4 w-4 text-[var(--ios-green)]" />}
                {isActive && <Loader2 className="h-4 w-4 text-[var(--accent)] animate-spin" />}
              </div>
              <div className="text-sm font-semibold text-[var(--text-primary)]">{stage.title}</div>
              <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                {stage.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Execution Log */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--code-bg)] p-4 font-mono-tech text-xs text-[#F5F5F7] space-y-1">
        {stageIndex < 0 ? (
          <div className="text-zinc-400">// Click &quot;Run Automation Simulation&quot; to preview execution logs.</div>
        ) : (
          STAGES.slice(0, done ? STAGES.length : stageIndex + 1).map((s) => (
            <div key={s.id} className="text-[#30D158]">
              {s.log}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

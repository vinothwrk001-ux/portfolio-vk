import { useState, useRef, useEffect } from 'react';
import { Play, RotateCcw } from 'lucide-react';

const STEPS = [
  { id: 'client', label: 'Client', sub: 'React UI' },
  { id: 'http', label: 'HTTP Request', sub: 'GET /api/products' },
  { id: 'express', label: 'Express Server', sub: 'Route + Auth' },
  { id: 'db', label: 'Database', sub: 'MongoDB / MySQL' },
  { id: 'json', label: 'JSON Response', sub: '200 OK' },
];

const DEMO_ENDPOINTS = [
  {
    id: 'products',
    method: 'GET',
    path: '/api/products?category=featured',
    status: '200 OK',
    latency: '42ms',
    payload: {
      status: 'success',
      count: 2,
      data: [
        { id: 'SKU-101', name: 'Artisan Gift Box', priceINR: 899, inStock: true },
        { id: 'SKU-104', name: 'Solar Inverter 3kW', priceINR: 28500, inStock: true },
      ],
    },
  },
  {
    id: 'order',
    method: 'POST',
    path: '/api/orders/verify-payment',
    status: '201 Created',
    latency: '68ms',
    payload: {
      status: 'verified',
      paymentGateway: 'Razorpay',
      orderId: 'ORD-2026-0419',
      whatsappAlert: 'queued',
    },
  },
];

export function ApiLifecycleLab() {
  const [selectedEndpoint, setSelectedEndpoint] = useState(DEMO_ENDPOINTS[0]);
  const [activeStep, setActiveStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef([]);

  const clearTimers = () => {
    timerRef.current.forEach(clearTimeout);
    timerRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const runSimulation = () => {
    clearTimers();
    setRunning(true);
    setCompleted(false);
    setActiveStep(0);

    STEPS.forEach((_, idx) => {
      if (idx === 0) return;
      const t = setTimeout(() => {
        setActiveStep(idx);
        if (idx === STEPS.length - 1) {
          setRunning(false);
          setCompleted(true);
        }
      }, idx * 320);
      timerRef.current.push(t);
    });
  };

  const reset = () => {
    clearTimers();
    setActiveStep(-1);
    setRunning(false);
    setCompleted(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
            Lab 01 · Educational Simulation
          </span>
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">
            API Request Lifecycle
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {DEMO_ENDPOINTS.map((ep) => (
            <button
              key={ep.id}
              type="button"
              onClick={() => {
                setSelectedEndpoint(ep);
                reset();
              }}
              className={`px-3.5 py-1.5 rounded-full border text-xs font-mono-tech transition-colors cursor-pointer ${
                selectedEndpoint.id === ep.id
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
              }`}
            >
              {ep.method} {ep.path.split('?')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Pipeline Nodes */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {STEPS.map((step, idx) => {
          const isCurrent = activeStep === idx;
          const isPassed = activeStep > idx || completed;
          return (
            <div
              key={step.id}
              className={`rounded-2xl border p-3.5 transition-all duration-200 ${
                isCurrent
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : isPassed
                    ? 'border-[var(--accent)]/40 bg-[var(--bg-surface)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/80'
              }`}
            >
              <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                0{idx + 1}
              </div>
              <div className="text-xs font-semibold text-[var(--text-primary)] mt-0.5">
                {step.label}
              </div>
              <div className="font-mono-tech text-[10px] text-[var(--accent)] mt-0.5 truncate">
                {idx === 1 ? `${selectedEndpoint.method} ${selectedEndpoint.path.split('?')[0]}` : step.sub}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pill Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={runSimulation}
          disabled={running}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-xs font-medium hover:bg-[var(--accent-hover)] disabled:opacity-60 transition-colors cursor-pointer"
        >
          <Play className="h-3.5 w-3.5" />
          <span>{running ? 'Simulating Request...' : 'Send Demo Request'}</span>
        </button>

        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>

        <span className="font-mono-tech text-xs text-[var(--text-muted)]">
          Simulated endpoint: {selectedEndpoint.method} {selectedEndpoint.path}
        </span>
      </div>

      {/* Simulated Response Output */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--code-bg)] p-4 text-xs font-mono-tech overflow-x-auto">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 text-zinc-400">
          <span>Simulated JSON Response</span>
          <span className={completed ? 'text-[#30D158]' : 'text-zinc-400'}>
            {completed
              ? `Status: ${selectedEndpoint.status} · ${selectedEndpoint.latency} (Simulated)`
              : 'Click "Send Demo Request" to trace response'}
          </span>
        </div>
        <pre className="text-[#F5F5F7] leading-relaxed">
          {completed
            ? JSON.stringify(selectedEndpoint.payload, null, 2)
            : '// Waiting for simulated request execution...'}
        </pre>
      </div>
    </div>
  );
}

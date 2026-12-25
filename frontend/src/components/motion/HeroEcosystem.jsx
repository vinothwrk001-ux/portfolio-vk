import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Layers, Server, Database, Cloud } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const LAYERS = [
  {
    id: 'frontend',
    title: 'Frontend Layer',
    icon: Layers,
    stack: 'React.js · Tailwind CSS · SEO',
    detail: 'Responsive UI, client routing, cart & form validation, semantic HTML.',
    y: 52,
  },
  {
    id: 'backend',
    title: 'Backend API Layer',
    icon: Server,
    stack: 'Node.js · Express.js · REST',
    detail: 'Authentication, business logic, Razorpay verification, WhatsApp hooks.',
    y: 142,
  },
  {
    id: 'database',
    title: 'Database & BI Layer',
    icon: Database,
    stack: 'MongoDB · MySQL · Python ETL',
    detail: 'Transactional persistence, SQL KPI queries, Power BI & UiPath reporting.',
    y: 232,
  },
  {
    id: 'infrastructure',
    title: 'IT Systems & Networking',
    icon: Cloud,
    stack: 'Linux CLI · Windows · TCP/IP · DNS · VLANs',
    detail: 'Ubuntu/Windows setup, Active Directory basics, subnetting, and systematic IT troubleshooting.',
    y: 322,
  },
];

export function HeroEcosystem() {
  const [selectedId, setSelectedId] = useState('frontend');
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { amount: 0.2 });
  const prefersReduced = useReducedMotion();
  const shouldAnimate = inView && !prefersReduced;

  const activeLayer = LAYERS.find((l) => l.id === selectedId) || LAYERS[0];

  return (
    <div
      ref={containerRef}
      className="relative rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6 shadow-[var(--shadow-card)] overflow-hidden"
    >
      {/* Top iOS Widget Header */}
      <div className="relative flex items-center justify-between pb-3.5 mb-4 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span className="text-xs font-semibold text-[var(--text-primary)]">
            Skills &amp; Systems Overview
          </span>
        </div>
        <span className="rounded-full bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] border border-[var(--border-subtle)]">
          4-Tier Stack
        </span>
      </div>

      {/* Interactive Layers + Animated Packet Bus */}
      <div className="relative grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        <div className="sm:col-span-8 space-y-2">
          {LAYERS.map((layer, idx) => {
            const Icon = layer.icon;
            const isSelected = layer.id === selectedId;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setSelectedId(layer.id)}
                onMouseEnter={() => setSelectedId(layer.id)}
                className={`w-full text-left rounded-2xl border px-3.5 py-2.5 transition-all cursor-pointer flex items-start gap-3 ${
                  isSelected
                    ? 'border-[var(--accent)]/40 bg-[var(--bg-surface)] shadow-xs'
                    : 'border-transparent bg-[var(--bg-surface)]/65 hover:bg-[var(--bg-surface)]'
                }`}
              >
                <div
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                    isSelected
                      ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                      : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-[13px] font-semibold text-[var(--text-primary)] truncate">
                      {layer.title}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--accent)] font-medium mt-0.5 truncate">
                    {layer.stack}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Same Animated Packet Bus SVG */}
        <div className="hidden sm:flex sm:col-span-4 flex-col items-center justify-center">
          <svg
            viewBox="0 0 120 360"
            className="w-full max-w-[120px] h-[270px]"
            aria-label="Animated data flow connecting Frontend, Backend, Database, and IT Systems layers"
          >
            <line
              x1="44"
              y1="44"
              x2="44"
              y2="316"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <line
              x1="76"
              y1="44"
              x2="76"
              y2="316"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />

            {LAYERS.map((layer) => {
              const isSelected = layer.id === selectedId;
              return (
                <g key={layer.id}>
                  <line
                    x1="12"
                    y1={layer.y - 8}
                    x2="76"
                    y2={layer.y - 8}
                    stroke={isSelected ? 'var(--accent)' : 'var(--border-subtle)'}
                    strokeWidth={isSelected ? '2' : '1'}
                  />
                  <circle
                    cx="44"
                    cy={layer.y - 8}
                    r={isSelected ? 5 : 3.5}
                    fill={isSelected ? 'var(--accent)' : 'var(--bg-surface)'}
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="76"
                    cy={layer.y - 8}
                    r={isSelected ? 5 : 3.5}
                    fill={isSelected ? 'var(--accent)' : 'var(--bg-surface)'}
                    stroke="var(--border-strong)"
                    strokeWidth="1.5"
                  />
                </g>
              );
            })}

            {shouldAnimate && (
              <motion.circle
                cx="44"
                r="4"
                fill="var(--accent)"
                initial={{ cy: 44, opacity: 0 }}
                animate={{ cy: [44, 134, 224, 314], opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            )}

            {shouldAnimate && (
              <motion.circle
                cx="76"
                r="3.5"
                fill="var(--text-primary)"
                initial={{ cy: 314, opacity: 0 }}
                animate={{ cy: [314, 224, 134, 44], opacity: [0, 0.9, 0.9, 0] }}
                transition={{
                  duration: 2.8,
                  delay: 1.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            )}
          </svg>
        </div>
      </div>

      {/* Selected Layer Detail Footer */}
      <div className="relative mt-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[11px] font-semibold text-[var(--accent)]">
            {activeLayer.title}
          </span>
          <span className="text-[10px] text-[var(--text-muted)]">
            Tap or hover layer
          </span>
        </div>
        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
          {activeLayer.detail}
        </p>
      </div>
    </div>
  );
}

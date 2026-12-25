import { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { CheckCircle2, Clock, Package, TrendingUp } from 'lucide-react';

const SAMPLE_TRENDS = [
  { month: 'Oct', salesUnits: 420, stockRestocked: 480 },
  { month: 'Nov', salesUnits: 510, stockRestocked: 550 },
  { month: 'Dec', salesUnits: 640, stockRestocked: 680 },
  { month: 'Jan', salesUnits: 495, stockRestocked: 520 },
  { month: 'Feb', salesUnits: 560, stockRestocked: 590 },
  { month: 'Mar', salesUnits: 615, stockRestocked: 650 },
];

const SAMPLE_PRODUCTS = [
  { category: 'Almonds', share: 34, stockStatus: 'Optimal' },
  { category: 'Cashews', share: 28, stockStatus: 'Optimal' },
  { category: 'Dates', share: 21, stockStatus: 'Reorder Soon' },
  { category: 'Pistachios', share: 17, stockStatus: 'Optimal' },
];

export function DryFruitBIDashboard() {
  const [view, setView] = useState('trends');

  return (
    <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-[var(--border-subtle)]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-base font-semibold text-[var(--text-primary)]">
              Interactive BI &amp; Inventory Preview
            </h4>
            <span className="rounded-full bg-[var(--ios-amber)]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--ios-amber)]">
              Sample Demonstration Data
            </span>
          </div>
          <p className="text-xs text-[var(--text-secondary)] mt-1">
            Illustrative dataset simulating the Power BI KPI views and UiPath reporting pipeline.
          </p>
        </div>

        {/* iOS Segmented Control */}
        <div className="flex items-center gap-1 rounded-full bg-[var(--bg-segmented)] p-1 self-start">
          <button
            type="button"
            onClick={() => setView('trends')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
              view === 'trends'
                ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Sales Trends
          </button>
          <button
            type="button"
            onClick={() => setView('products')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
              view === 'products'
                ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Product Mix
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>KPIs Tracked</span>
            <TrendingUp className="h-3.5 w-3.5 text-[var(--accent)]" />
          </div>
          <div className="mt-1.5 text-lg font-bold text-[var(--text-primary)]">
            10+ Metrics
          </div>
          <div className="text-[11px] text-[var(--text-secondary)]">Power BI Model</div>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Manual Effort</span>
            <Clock className="h-3.5 w-3.5 text-[var(--ios-green)]" />
          </div>
          <div className="mt-1.5 text-lg font-bold text-[var(--ios-green)]">
            ~40% Reduced
          </div>
          <div className="text-[11px] text-[var(--text-secondary)]">Resume-Reported</div>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Inventory Status</span>
            <Package className="h-3.5 w-3.5 text-[var(--accent)]" />
          </div>
          <div className="mt-1.5 text-lg font-bold text-[var(--text-primary)]">
            MySQL Synced
          </div>
          <div className="text-[11px] text-[var(--text-secondary)]">React.js Stock App</div>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Automation Run</span>
            <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)]" />
          </div>
          <div className="mt-1.5 text-lg font-bold text-[var(--text-primary)]">
            UiPath RPA
          </div>
          <div className="text-[11px] text-[var(--text-secondary)]">Automated Delivery</div>
        </div>
      </div>

      {/* Chart Area */}
      <div className="h-64 w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
        <ResponsiveContainer width="100%" height="100%">
          {view === 'trends' ? (
            <AreaChart data={SAMPLE_TRENDS} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0071E3" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#0071E3" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} />
              <YAxis stroke="var(--text-muted)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  borderRadius: '14px',
                  fontSize: '12px',
                  color: 'var(--text-primary)',
                }}
              />
              <Area
                type="monotone"
                dataKey="salesUnits"
                name="Sample Sales Units"
                stroke="#0071E3"
                strokeWidth={2.2}
                fillOpacity={1}
                fill="url(#salesGrad)"
              />
              <Area
                type="monotone"
                dataKey="stockRestocked"
                name="Sample Restocked Units"
                stroke="#5856D6"
                strokeWidth={1.8}
                fillOpacity={0}
              />
            </AreaChart>
          ) : (
            <BarChart data={SAMPLE_PRODUCTS} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis dataKey="category" stroke="var(--text-muted)" fontSize={12} />
              <YAxis stroke="var(--text-muted)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  borderRadius: '14px',
                  fontSize: '12px',
                  color: 'var(--text-primary)',
                }}
              />
              <Bar dataKey="share" name="Sample Mix (%)" fill="#0071E3" radius={[8, 8, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Inventory Table Sample */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {SAMPLE_PRODUCTS.map((item) => (
          <div
            key={item.category}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs flex items-center justify-between"
          >
            <span className="font-medium text-[var(--text-primary)]">{item.category}</span>
            <span
              className={`text-[11px] font-semibold ${
                item.stockStatus === 'Optimal' ? 'text-[var(--ios-green)]' : 'text-[var(--ios-amber)]'
              }`}
            >
              {item.stockStatus}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

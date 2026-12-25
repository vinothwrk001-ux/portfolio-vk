import { useState } from 'react';
import { Play } from 'lucide-react';

const SAMPLE_INVENTORY = [
  { id: 1, sku: 'DFH-ALM-500', item: 'California Almonds 500g', category: 'Nuts', stock_qty: 84, unit_price: 490 },
  { id: 2, sku: 'DFH-CAS-250', item: 'Whole Cashews W240 250g', category: 'Nuts', stock_qty: 42, unit_price: 340 },
  { id: 3, sku: 'DFH-DAT-500', item: 'Medjool Dates 500g', category: 'Dried Fruit', stock_qty: 14, unit_price: 580 },
  { id: 4, sku: 'DFH-PIS-250', item: 'Roasted Pistachios 250g', category: 'Nuts', stock_qty: 19, unit_price: 410 },
  { id: 5, sku: 'DFH-FIG-250', item: 'Dried Anjeer Figs 250g', category: 'Dried Fruit', stock_qty: 56, unit_price: 360 },
];

const SUPPORTED_QUERIES = [
  {
    id: 'all',
    label: 'List All Inventory',
    sql: 'SELECT sku, item, category, stock_qty, unit_price FROM sample_inventory ORDER BY id ASC;',
    run: (rows) => rows,
  },
  {
    id: 'low-stock',
    label: 'Low Stock (< 25)',
    sql: 'SELECT sku, item, stock_qty FROM sample_inventory WHERE stock_qty < 25 ORDER BY stock_qty ASC;',
    run: (rows) =>
      rows
        .filter((r) => r.stock_qty < 25)
        .sort((a, b) => a.stock_qty - b.stock_qty)
        .map(({ sku, item, stock_qty }) => ({ sku, item, stock_qty })),
  },
  {
    id: 'category-summary',
    label: 'Aggregate by Category',
    sql: 'SELECT category, COUNT(*) AS sku_count, SUM(stock_qty) AS total_units FROM sample_inventory GROUP BY category;',
    run: (rows) => {
      const grouped = rows.reduce((acc, row) => {
        if (!acc[row.category]) {
          acc[row.category] = { category: row.category, sku_count: 0, total_units: 0 };
        }
        acc[row.category].sku_count += 1;
        acc[row.category].total_units += row.stock_qty;
        return acc;
      }, {});
      return Object.values(grouped);
    },
  },
  {
    id: 'top-value',
    label: 'Stock Valuation',
    sql: 'SELECT sku, item, (stock_qty * unit_price) AS stock_value_inr FROM sample_inventory ORDER BY stock_value_inr DESC;',
    run: (rows) =>
      rows
        .map(({ sku, item, stock_qty, unit_price }) => ({
          sku,
          item,
          stock_value_inr: stock_qty * unit_price,
        }))
        .sort((a, b) => b.stock_value_inr - a.stock_value_inr),
  },
];

export function SqlPlaygroundLab() {
  const [selectedQueryId, setSelectedQueryId] = useState(SUPPORTED_QUERIES[0].id);
  const [executedQueryId, setExecutedQueryId] = useState(SUPPORTED_QUERIES[0].id);

  const selectedQuery =
    SUPPORTED_QUERIES.find((q) => q.id === selectedQueryId) || SUPPORTED_QUERIES[0];
  const executedQuery =
    SUPPORTED_QUERIES.find((q) => q.id === executedQueryId) || SUPPORTED_QUERIES[0];

  const resultRows = executedQuery.run(SAMPLE_INVENTORY);
  const columns = resultRows.length > 0 ? Object.keys(resultRows[0]) : [];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
            Lab 03 · Safe Read-Only Client-Side SQL Sandbox
          </span>
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">
            SQL Query Playground (Sample Dataset)
          </h3>
        </div>
        <span className="text-[11px] font-medium text-[var(--text-muted)]">
          Read-only · Local in-memory table
        </span>
      </div>

      {/* Supported Query Presets */}
      <div className="flex flex-wrap gap-2">
        {SUPPORTED_QUERIES.map((q) => (
          <button
            key={q.id}
            type="button"
            onClick={() => setSelectedQueryId(q.id)}
            className={`px-3.5 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
              selectedQueryId === q.id
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {q.label}
          </button>
        ))}
      </div>

      {/* Query Preview + Execute Button */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--code-bg)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <code className="font-mono-tech text-xs text-[#F5F5F7] break-all">
          {selectedQuery.sql}
        </code>
        <button
          type="button"
          onClick={() => setExecutedQueryId(selectedQuery.id)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-xs font-medium shrink-0 hover:bg-[var(--accent-hover)] cursor-pointer"
        >
          <Play className="h-3.5 w-3.5" />
          <span>Run Query</span>
        </button>
      </div>

      {/* Result Table */}
      <div className="rounded-2xl border border-[var(--border-subtle)] overflow-x-auto bg-[var(--bg-surface)]">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]">
              {columns.map((col) => (
                <th
                  key={col}
                  className="px-4 py-2.5 font-mono-tech font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {resultRows.map((row, idx) => (
              <tr key={idx} className="hover:bg-[var(--bg-secondary)]/50">
                {columns.map((col) => (
                  <td key={col} className="px-4 py-2.5 font-mono-tech text-[var(--text-primary)] whitespace-nowrap">
                    {String(row[col])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

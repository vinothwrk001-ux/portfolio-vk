import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const WORKFLOWS = {
  ecommerce: {
    label: 'Animated E-Commerce Request & Payment Pipeline',
    nodes: [
      'Customer',
      'Product Selection',
      'Cart',
      'Checkout',
      'Payment Gateway',
      'Backend',
      'Database',
      'Order Confirmation',
    ],
  },
  'business-web': {
    label: 'Animated Corporate Website, SEO & Lead Pipeline',
    nodes: [
      'Search / Visitor',
      'Semantic UI & SEO',
      'Product Catalog',
      'Enquiry Form',
      'Express API',
      'MongoDB',
      'Admin Panel',
      'WhatsApp Alert',
    ],
  },
  'bi-pipeline': {
    label: 'Animated Data Engineering & RPA Reporting Pipeline',
    nodes: [
      'Raw Data',
      'Python ETL',
      'MySQL',
      'Power BI Dashboard',
      'UiPath Automation',
      'Report Delivery',
    ],
  },
};

export function ProjectWorkflowDiagram({ type = 'ecommerce' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.25 });
  const prefersReduced = useReducedMotion();
  const shouldAnimate = inView && !prefersReduced;

  const config = WORKFLOWS[type] || WORKFLOWS.ecommerce;

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-5 overflow-hidden"
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <span className="text-xs font-semibold text-[var(--accent)]">
          {config.label}
        </span>
        <span className="text-[11px] font-medium text-[var(--text-muted)]">
          System Flow
        </span>
      </div>

      <div className="relative flex flex-wrap items-center gap-2 sm:gap-2.5">
        {config.nodes.map((node, index) => (
          <div key={node} className="flex items-center gap-2 sm:gap-2.5">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0.7, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.05 }}
              className="relative rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] shadow-xs"
            >
              <span className="font-mono-tech text-[10px] text-[var(--accent)] mr-1.5">
                0{index + 1}
              </span>
              <span>{node}</span>
            </motion.div>

            {index < config.nodes.length - 1 && (
              <svg
                width="28"
                height="12"
                viewBox="0 0 28 12"
                className="shrink-0 hidden sm:block"
                aria-hidden="true"
              >
                <line
                  x1="0"
                  y1="6"
                  x2="24"
                  y2="6"
                  stroke="var(--border-strong)"
                  strokeWidth="1.5"
                />
                <path
                  d="M20 2L25 6L20 10"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {shouldAnimate && (
                  <motion.circle
                    cy="6"
                    r="2.5"
                    fill="var(--accent)"
                    initial={{ cx: 2, opacity: 0 }}
                    animate={{ cx: [2, 24], opacity: [0, 1, 0] }}
                    transition={{
                      duration: 1.5,
                      delay: index * 0.22,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                )}
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

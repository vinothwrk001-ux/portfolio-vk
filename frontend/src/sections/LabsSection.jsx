import { useState } from 'react';
import { ServerCog, Network, Database, Workflow } from 'lucide-react';
import { SectionHeader } from '../components/common/SectionHeader';
import { ApiLifecycleLab } from '../components/labs/ApiLifecycleLab';
import { NetworkingLab } from '../components/labs/NetworkingLab';
import { SqlPlaygroundLab } from '../components/labs/SqlPlaygroundLab';
import { AutomationLab } from '../components/labs/AutomationLab';

const LAB_TABS = [
  { id: 'api', label: '01 · API Lifecycle', icon: ServerCog },
  { id: 'network', label: '02 · OSI & IT Support', icon: Network },
  { id: 'sql', label: '03 · SQL Playground', icon: Database },
  { id: 'automation', label: '04 · RPA Workflow', icon: Workflow },
];

export function LabsSection() {
  const [activeTab, setActiveTab] = useState('api');

  return (
    <section
      id="labs"
      aria-labelledby="labs-heading"
      className="py-20 sm:py-28 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="labs-heading"
          eyebrow="Interactive Technical Lab"
          title="Beyond the Resume — See How I Think."
          description="Four interactive educational simulations demonstrating how I reason about REST APIs, network layers and IT troubleshooting, SQL queries, and reporting automation."
        />

        {/* iOS Segmented Control */}
        <div
          role="tablist"
          aria-label="Interactive Technical Labs"
          className="grid grid-cols-2 lg:grid-cols-4 gap-1.5 rounded-[20px] bg-[var(--bg-segmented)] p-1.5 mb-6 border border-[var(--border-subtle)]"
        >
          {LAB_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center sm:justify-start gap-2 rounded-[14px] px-4 py-2.5 text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[var(--accent)]' : ''}`} />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Lab Card */}
        <div
          role="tabpanel"
          className="rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-8 shadow-[var(--shadow-card)]"
        >
          {activeTab === 'api' && <ApiLifecycleLab />}
          {activeTab === 'network' && <NetworkingLab />}
          {activeTab === 'sql' && <SqlPlaygroundLab />}
          {activeTab === 'automation' && <AutomationLab />}
        </div>
      </div>
    </section>
  );
}

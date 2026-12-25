import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Network, BarChart3, Download, ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { recruiterRoles } from '../data/roles';
import { projects } from '../data/projects';
import { resumes } from '../data/resumes';
import { SectionHeader } from '../components/common/SectionHeader';

const ROLE_ICONS = {
  fullstack: Code2,
  'it-support': Network,
  analytics: BarChart3,
};

export function RoleSelectorSection() {
  const [selectedRoleId, setSelectedRoleId] = useState('fullstack');
  const activeRole = recruiterRoles.find((r) => r.id === selectedRoleId) || recruiterRoles[0];
  const matchedResume = resumes.find((r) => r.id === activeRole.resumeId) || resumes[0];
  const recommendedProjects = projects.filter((p) =>
    activeRole.recommendedProjects.includes(p.id)
  );

  return (
    <section
      id="role-selector"
      aria-labelledby="role-selector-heading"
      className="py-20 sm:py-28 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="role-selector-heading"
          eyebrow="Recruiter Role Selector"
          title="Explore My Profile by Role"
          description="Select a career track to view the most relevant summary, skills, project highlights, and matched resume—while keeping my complete portfolio accessible below."
        />

        {/* iOS Segmented Control */}
        <div
          role="tablist"
          aria-label="Career track options"
          className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 rounded-[20px] bg-[var(--bg-segmented)] p-1.5 mb-8 border border-[var(--border-subtle)]"
        >
          {recruiterRoles.map((role) => {
            const Icon = ROLE_ICONS[role.id] || Code2;
            const isSelected = role.id === selectedRoleId;
            return (
              <button
                key={role.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedRoleId(role.id)}
                className={`relative flex items-center gap-3 rounded-[15px] px-4 py-3 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--bg-surface)] shadow-sm text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    isSelected
                      ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                      : 'bg-[var(--bg-surface)]/70 text-[var(--text-secondary)]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold">{role.label}</div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    {isSelected ? 'Selected track' : 'View tailored fit'}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Role Panel (Preserving AnimatePresence transition) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRole.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            role="tabpanel"
            className="rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 shadow-[var(--shadow-card)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left: Summary & Highlights */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                    Tailored Summary — {activeRole.label}
                  </span>
                  <p className="mt-2.5 text-base sm:text-lg text-[var(--text-primary)] leading-relaxed font-body">
                    {activeRole.summary}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                    Relevant Experience &amp; Delivery Highlights
                  </h3>
                  <ul className="space-y-2.5">
                    {activeRole.experienceHighlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                    Core Capabilities for This Track
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {activeRole.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Recommended Projects + Resume CTA */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6 lg:border-l lg:border-[var(--border-subtle)] lg:pl-8">
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Recommended Projects
                  </h3>
                  <div className="space-y-3">
                    {recommendedProjects.map((project) => (
                      <Link
                        key={project.id}
                        to={`/projects/${project.slug}`}
                        className="group block rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 hover:border-[var(--accent)]/50 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold text-[var(--accent)]">
                            {project.category}
                          </span>
                          <ArrowRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 transition-all" />
                        </div>
                        <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                          {project.shortTitle}
                        </div>
                        <p className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-2">
                          {project.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[var(--accent-soft)] p-5 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <FileText className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {matchedResume.title}
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                        {activeRole.resumeNote}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={matchedResume.fileUrl}
                      download={matchedResume.fileName}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-xs font-medium hover:bg-[var(--accent-hover)] transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download PDF</span>
                    </a>
                    <a
                      href={matchedResume.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)]/50 transition-colors"
                    >
                      <span>Open in New Tab</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

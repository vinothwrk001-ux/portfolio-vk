import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layout,
  Server,
  Database,
  BarChart3,
  Network,
  Terminal,
  Wrench,
  GitBranch,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';
import { skillCategories } from '../data/skills';
import { projects } from '../data/projects';
import { SectionHeader } from '../components/common/SectionHeader';

const ICON_MAP = {
  Layout,
  Server,
  Database,
  BarChart3,
  Network,
  Terminal,
  Wrench,
  GitBranch,
};

export function SkillsSection() {
  const [expandedCategory, setExpandedCategory] = useState('frontend');

  const toggleCategory = (id) => {
    setExpandedCategory((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-28 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="skills-heading"
          eyebrow="Technical Capabilities"
          title="Structured Engineering & IT Skillset"
          description="Organized across full-stack development, networking, IT support, databases, and automation—with clear distinction between hands-on project usage and foundational knowledge."
        />

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-5 mb-8 text-xs font-medium text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
            <span>Practical Project / Internship Experience</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-muted)]" />
            <span>Foundational / Academic Knowledge</span>
          </span>
        </div>

        {/* Apple Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {skillCategories.map((category) => {
            const Icon = ICON_MAP[category.iconName] || Layout;
            const isExpanded = expandedCategory === category.id;
            const related = projects.filter((p) =>
              category.relatedProjects.includes(p.id)
            );

            return (
              <motion.div
                key={category.id}
                layout
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="xl:col-span-2 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between shadow-[var(--shadow-card)] hover:border-[var(--border-strong)] transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-[var(--text-primary)]">
                          {category.title}
                        </h3>
                        <p className="text-xs text-[var(--text-muted)] mt-0.5">
                          {category.experienceLevel}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleCategory(category.id)}
                      aria-expanded={isExpanded}
                      aria-label={`Toggle details for ${category.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <p className="mt-3 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {category.summary}
                  </p>

                  {/* Skill Pills */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            skill.kind === 'practical'
                              ? 'bg-[var(--accent)]'
                              : 'bg-[var(--text-muted)]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                      </span>
                    ))}
                  </div>

                  {/* Expandable Practical Context */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] space-y-2.5">
                          {category.skills.map((skill) => (
                            <div key={skill.name} className="text-xs leading-relaxed">
                              <span className="font-semibold text-[var(--text-primary)]">
                                {skill.name}:{' '}
                              </span>
                              <span className="text-[var(--text-secondary)]">
                                {skill.context}
                              </span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Related Projects */}
                {related.length > 0 && (
                  <div className="mt-5 pt-3.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-medium text-[var(--text-muted)]">
                      Applied in:
                    </span>
                    {related.map((proj) => (
                      <Link
                        key={proj.id}
                        to={`/projects/${proj.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
                      >
                        <span>{proj.shortTitle}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

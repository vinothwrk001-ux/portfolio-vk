import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Calendar, Layers } from 'lucide-react';
import { projects } from '../data/projects';
import { SectionHeader } from '../components/common/SectionHeader';
import { ProjectWorkflowDiagram } from '../components/projects/ProjectWorkflowDiagram';
import { DryFruitBIDashboard } from '../components/projects/DryFruitBIDashboard';

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 sm:py-28 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="projects-heading"
          eyebrow="Featured Work"
          title="Production Platforms &amp; BI Systems"
          description="Real-world applications spanning full-stack e-commerce, corporate web platforms with SEO, and business intelligence automation—complete with verified live links and detailed case studies."
        />

        <div className="space-y-10">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 shadow-[var(--shadow-card)] space-y-6"
            >
              {/* Top Meta + Actions */}
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                <div className="space-y-2.5 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-semibold text-[var(--accent)]">
                      0{index + 1} · {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{project.duration}</span>
                    </span>
                    <span className="text-[var(--text-muted)]">·</span>
                    <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                      <Layers className="h-3.5 w-3.5" />
                      <span>{project.role}</span>
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)] tracking-tight">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-body">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-xs sm:text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs sm:text-sm font-medium text-[var(--accent)] hover:bg-[var(--bg-secondary)] transition-colors"
                    >
                      <span>Live Website</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors"
                    >
                      <span>Source Code</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Metrics + Tech Stack */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div className="lg:col-span-5 grid grid-cols-3 gap-2.5">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5"
                    >
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        {metric.label}
                      </div>
                      <div className="mt-1 text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                        {metric.value}
                      </div>
                      <div className="text-[11px] font-medium text-[var(--accent)]">{metric.note}</div>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-7 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Problem & Contributions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[var(--border-subtle)]">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                    Problem &amp; Context
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                    Individual Contributions
                  </h4>
                  <ul className="space-y-1.5">
                    {project.contributions.map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Animated Pipeline Visualization (motion preserved) */}
              <ProjectWorkflowDiagram type={project.diagramType} />

              {/* Interactive Sample BI Dashboard for Dry Fruit House */}
              {project.id === 'dry-fruit-house' && <DryFruitBIDashboard />}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

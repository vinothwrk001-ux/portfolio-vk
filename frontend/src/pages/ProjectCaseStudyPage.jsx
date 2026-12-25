import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, CheckCircle2, AlertTriangle, Server } from 'lucide-react';
import { getProjectBySlug } from '../data/projects';
import { SEOHead } from '../components/common/SEOHead';
import { ProjectWorkflowDiagram } from '../components/projects/ProjectWorkflowDiagram';
import { ProjectArchitecturePreview } from '../components/projects/ProjectArchitecturePreview';
import { DryFruitBIDashboard } from '../components/projects/DryFruitBIDashboard';

export default function ProjectCaseStudyPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return (
      <main className="pt-28 pb-24 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
        <SEOHead
          title="Project Not Found | Vinoth Kumar S"
          description="The requested project case study could not be found."
          canonicalPath={`/projects/${slug || ''}`}
        />
        <h1 className="text-3xl font-display font-bold text-[var(--text-primary)]">
          Project Case Study Not Found
        </h1>
        <p className="text-[var(--text-secondary)]">
          The project URL you requested does not match an available case study.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Portfolio</span>
        </Link>
      </main>
    );
  }

  return (
    <main className="pt-24 pb-20 bg-[var(--bg-primary)]">
      <SEOHead
        title={`${project.shortTitle} Case Study | Vinoth Kumar S`}
        description={project.description}
        canonicalPath={`/projects/${project.slug}`}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <Link
            to="/#projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Projects</span>
          </Link>
        </div>

        {/* Hero Header */}
        <header className="rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-10 space-y-5">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-semibold text-[var(--accent)]">
              {project.category}
            </span>
            <span className="text-[var(--text-secondary)] font-medium">{project.role}</span>
            <span className="text-[var(--text-muted)]">·</span>
            <span className="text-[var(--text-secondary)]">{project.duration}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-display font-bold text-[var(--text-primary)] tracking-tight">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed font-body">
            {project.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors"
              >
                <span>Open Live Website</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)]"
              >
                <span>Source Repository</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>

          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1 text-xs font-medium text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        <ProjectWorkflowDiagram type={project.diagramType} />

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)] mb-3">
              Business Problem
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-body">
              {project.problem}
            </p>
          </div>

          <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)] mb-3">
              Technical Solution
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-body">
              {project.solution}
            </p>
          </div>
        </section>

        <ProjectArchitecturePreview project={project} />

        {project.id === 'dry-fruit-house' && <DryFruitBIDashboard />}

        <section className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-4 shadow-[var(--shadow-card)]">
          <div className="flex items-center gap-2">
            <Server className="h-4 w-4 text-[var(--accent)]" />
            <h2 className="text-xl font-display font-bold text-[var(--text-primary)]">
              System Architecture &amp; Deployment
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.architecture.map((layer) => (
              <div
                key={layer.layer}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4"
              >
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">{layer.layer}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {layer.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)] mb-3">
              Individual Contributions
            </h2>
            <ul className="space-y-2.5">
              {project.contributions.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--ios-amber)] mb-3">
              Engineering Challenges
            </h2>
            <ul className="space-y-2.5">
              {project.challenges.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                  <AlertTriangle className="h-4 w-4 text-[var(--ios-amber)] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--ios-green)] mb-3">
              Verified Outcomes
            </h2>
            <ul className="space-y-2.5">
              {project.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                  <CheckCircle2 className="h-4 w-4 text-[var(--ios-green)] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}

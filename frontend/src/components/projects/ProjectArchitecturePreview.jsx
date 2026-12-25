import { useState } from 'react';
import { Monitor, Smartphone, ShieldCheck, ExternalLink } from 'lucide-react';

const MODES = [
  { id: 'desktop', label: 'Desktop Storefront', icon: Monitor },
  { id: 'mobile', label: 'Mobile Experience', icon: Smartphone },
  { id: 'admin', label: 'Admin Dashboard', icon: ShieldCheck },
];

export function ProjectArchitecturePreview({ project }) {
  const [mode, setMode] = useState('desktop');

  if (project.screenshots && project.screenshots.length > 0) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {project.screenshots.map((shot) => (
          <figure
            key={shot.src}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden"
          >
            <img
              src={shot.src}
              alt={shot.alt || project.title}
              loading="lazy"
              className="w-full h-auto object-cover"
            />
            {shot.caption && (
              <figcaption className="px-4 py-2 text-xs text-[var(--text-secondary)]">
                {shot.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-[var(--shadow-card)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-[var(--border-subtle)]">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
            Interactive Architecture Blueprint
          </span>
          <h4 className="text-sm font-semibold text-[var(--text-primary)] mt-0.5">
            {project.shortTitle} — Interface &amp; Module Structure
          </h4>
        </div>

        {/* iOS Segmented Control */}
        <div className="flex flex-wrap gap-1 rounded-full bg-[var(--bg-segmented)] p-1">
          {MODES.map((m) => {
            const Icon = m.icon;
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {mode === 'desktop' && (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-3">
          {/* macOS / Safari style window header */}
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
            </div>
            <span className="rounded-full bg-[var(--bg-surface)] px-3 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] border border-[var(--border-subtle)]">
              {project.liveUrl ? project.liveUrl.replace('https://', '') : project.slug}
            </span>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--accent)] hover:underline"
              >
                <span>Visit Live</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : (
              <span className="text-[11px] text-[var(--text-muted)]">Internal App</span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {project.architecture.slice(0, 3).map((item) => (
              <div
                key={item.layer}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <div className="text-xs font-semibold text-[var(--accent)] mb-1">
                  {item.layer}
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === 'mobile' && (
        <div className="flex justify-center">
          <div className="w-full max-w-xs rounded-[36px] border-4 border-[var(--border-strong)] bg-[var(--bg-secondary)] p-4 space-y-3 shadow-sm">
            <div className="mx-auto h-1.5 w-16 rounded-full bg-[var(--text-muted)]/40" />
            <div className="text-center text-xs font-semibold text-[var(--accent)]">
              iOS Responsive Mobile Viewport
            </div>
            <div className="space-y-2">
              {project.contributions.map((c) => (
                <div
                  key={c}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs text-[var(--text-secondary)]"
                >
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {mode === 'admin' && (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-3">
          <div className="text-xs font-semibold text-[var(--accent)]">
            Authenticated Admin &amp; Operations Layer
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.architecture.map((item) => (
              <div
                key={item.layer}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <div className="text-xs font-semibold text-[var(--text-primary)]">{item.layer}</div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

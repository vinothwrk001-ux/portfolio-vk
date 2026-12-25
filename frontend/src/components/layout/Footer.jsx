import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { profile } from '../../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
            {profile.wordmark}
          </div>
          <p className="mt-1.5 text-xs text-[var(--text-secondary)] flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>{profile.location}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-[var(--text-secondary)]">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{profile.email}</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <p className="text-xs text-[var(--text-muted)]">
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

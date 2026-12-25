import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Linkedin, Mail, MapPin, Github } from 'lucide-react';
import { profile } from '../data/profile';
import { HeroEcosystem } from '../components/motion/HeroEcosystem';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const containerProps = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: 'easeOut' },
      };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]"
    >
      {/* Subtle Apple studio radial gradient */}
      <div className="absolute inset-0 bg-arch-grid pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div {...containerProps} className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{profile.location}</span>
              </span>

              {profile.availability && (
                <span className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                  <span>{profile.availability}</span>
                </span>
              )}
            </div>

            <div className="space-y-3">
              <p className="text-sm sm:text-base font-semibold text-[var(--accent)] tracking-tight">
                {profile.heroGreeting}
              </p>
              <h1 className="text-hero-title font-display font-bold text-[var(--text-primary)]">
                {profile.heroTagline}
              </h1>
            </div>

            <p className="max-w-2xl text-base sm:text-[18px] text-[var(--text-secondary)] leading-relaxed font-body">
              {profile.heroSummary}
            </p>

            {/* iOS Pill Tags covering Software, IT Support, Networking & BI */}
            <div className="flex flex-wrap gap-2">
              {profile.heroFocusTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Apple-style Pill CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] font-medium text-sm hover:bg-[var(--accent-hover)] transition-colors cursor-pointer shadow-sm"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('resumes')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--accent)] font-medium text-sm hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Secondary Links */}
            <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-[var(--text-secondary)]">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>

              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </button>
            </div>
          </motion.div>

          {/* Right: iOS Portrait Widget + Interactive Technical Ecosystem */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5 space-y-4"
          >
            {profile.portrait?.src && (
              <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 shadow-[var(--shadow-card)] flex flex-col sm:flex-row items-center sm:items-stretch gap-4 sm:gap-5">
                <div className="relative w-36 h-40 sm:w-36 sm:h-40 shrink-0 rounded-[18px] overflow-hidden border border-[var(--border-subtle)] bg-[#1C1C1E]">
                  <img
                    src={profile.portrait.src}
                    alt={profile.portrait.alt}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between text-center sm:text-left py-0.5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent)] mb-2">
                      Candidate Profile
                    </span>
                    <h2 className="text-lg font-display font-semibold text-[var(--text-primary)] truncate">
                      {profile.name}
                    </h2>
                    <p className="text-xs font-medium text-[var(--text-secondary)] mt-0.5">
                      Full Stack · IT Support · Networking
                    </p>
                  </div>

                  <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] grid grid-cols-2 gap-2 text-left">
                    <div>
                      <div className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                        Degree
                      </div>
                      <div className="text-xs font-semibold text-[var(--text-primary)] mt-0.5">
                        B.Sc. CS (7.2)
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                        Delivered
                      </div>
                      <div className="text-xs font-semibold text-[var(--text-primary)] mt-0.5">
                        3 Live / BI Systems
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <HeroEcosystem />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { Check } from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeader } from '../components/common/SectionHeader';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-28 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="about-heading"
          eyebrow="About Me"
          title={profile.about.heading}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial Copy */}
          <div className="lg:col-span-6 space-y-5">
            {profile.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base sm:text-[17px] text-[var(--text-secondary)] leading-relaxed font-body"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-5 border-t border-[var(--border-subtle)]">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                Areas of Professional Interest
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.careerInterests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Apple Bento Highlight Tiles */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profile.about.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 hover:border-[var(--border-strong)] transition-colors"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-fg)]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {item.label}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

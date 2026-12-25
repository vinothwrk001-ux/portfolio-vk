import { GraduationCap, BookOpen, Languages, Calendar, Award } from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeader } from '../components/common/SectionHeader';

export function EducationSection() {
  const { education, languages } = profile;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-20 sm:py-28 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="education-heading"
          eyebrow="Academic Foundation"
          title="Education &amp; Languages"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-[var(--text-primary)]">
                    {education.degree}
                  </h3>
                  <p className="text-sm font-medium text-[var(--text-secondary)] mt-0.5">
                    {education.institution} · {education.location}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
                  <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{education.duration}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--accent)]">
                  <Award className="h-3.5 w-3.5" />
                  <span>CGPA: {education.cgpa}</span>
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                <BookOpen className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Relevant Coursework</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {education.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-[var(--shadow-card)] flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Languages className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-display font-bold text-[var(--text-primary)]">
                  Languages
                </h3>
              </div>

              <div className="space-y-3">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4"
                  >
                    <div className="text-sm font-semibold text-[var(--text-primary)]">
                      {lang.name}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                      {lang.proficiency}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

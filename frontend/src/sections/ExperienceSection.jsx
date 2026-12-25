import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, FolderGit2, MapPin, Calendar } from 'lucide-react';
import { experiences } from '../data/experience';
import { SectionHeader } from '../components/common/SectionHeader';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const lineRef = useRef(null);
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !lineRef.current || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'bottom 75%',
            scrub: 0.4,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="py-20 sm:py-28 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="experience-heading"
          eyebrow="Experience & Delivery"
          title="Practical Industry & Project Timeline"
          description="Clear separation between formal internship experience and applied client/business software delivery."
        />

        <div className="relative pl-6 sm:pl-10 space-y-8">
          <div
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-px bg-[var(--border-subtle)]"
            aria-hidden="true"
          />
          <div
            ref={lineRef}
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2px] bg-[var(--accent)]"
            aria-hidden="true"
          />

          {experiences.map((exp) => {
            const isInternship = exp.type === 'Internship';
            return (
              <article
                key={exp.id}
                className="relative rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8"
              >
                <span
                  className="absolute -left-[22px] sm:-left-[30px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg-primary)]"
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold ${
                        isInternship
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                      }`}
                    >
                      {isInternship ? (
                        <Briefcase className="h-3.5 w-3.5" />
                      ) : (
                        <FolderGit2 className="h-3.5 w-3.5" />
                      )}
                      <span>{exp.type}</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{exp.duration}</span>
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                    <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>{exp.location}</span>
                  </span>
                </div>

                <h3 className="text-xl font-display font-bold text-[var(--text-primary)]">
                  {exp.role}
                </h3>
                <p className="text-sm font-semibold text-[var(--accent)] mt-0.5">
                  {exp.organization}
                </p>

                <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-body">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

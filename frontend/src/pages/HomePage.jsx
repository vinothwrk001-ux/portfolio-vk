import { Suspense, lazy, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SEOHead } from '../components/common/SEOHead';
import { HeroSection } from '../sections/HeroSection';
import { RoleSelectorSection } from '../sections/RoleSelectorSection';
import { AboutSection } from '../sections/AboutSection';
import { SkillsSection } from '../sections/SkillsSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { EducationSection } from '../sections/EducationSection';
import { ResumeCenterSection } from '../sections/ResumeCenterSection';
import { ContactSection } from '../sections/ContactSection';

// Lazy-load heavier chart & interactive lab bundles below the fold
const ProjectsSection = lazy(() =>
  import('../sections/ProjectsSection').then((m) => ({ default: m.ProjectsSection }))
);
const LabsSection = lazy(() =>
  import('../sections/LabsSection').then((m) => ({ default: m.LabsSection }))
);

function SectionFallback({ label }) {
  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-sm font-mono-tech text-[var(--text-muted)]">
        Loading {label}...
      </div>
    </div>
  );
}

export default function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <main id="main-content">
      <SEOHead
        title="Vinoth Kumar S | Portfolio"
        description="Explore the professional portfolio of Vinoth Kumar S, a Computer Science graduate with practical skills in software development, IT support, TCP/IP networking, Linux systems, business intelligence, and automation."
        canonicalPath="/"
      />
      <HeroSection />
      <RoleSelectorSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <Suspense fallback={<SectionFallback label="Featured Projects" />}>
        <ProjectsSection />
      </Suspense>
      <Suspense fallback={<SectionFallback label="Interactive Technical Lab" />}>
        <LabsSection />
      </Suspense>
      <EducationSection />
      <ResumeCenterSection />
      <ContactSection />
    </main>
  );
}

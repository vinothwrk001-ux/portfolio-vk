import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Sun, Moon, FileText, Mail, Menu, X } from 'lucide-react';
import { profile } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
];

const SECTION_IDS = [
  'home',
  'role-selector',
  'about',
  'skills',
  'experience',
  'projects',
  'labs',
  'education',
  'resumes',
  'contact',
];

export function Navbar({ theme, toggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const activeSection = useActiveSection(SECTION_IDS);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (sectionId) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate(`/#${sectionId}`);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const resolvedActive = isHome
    ? NAV_ITEMS.some((item) => item.id === activeSection)
      ? activeSection
      : activeSection === 'role-selector'
        ? 'home'
        : activeSection === 'labs'
          ? 'projects'
          : ''
    : 'projects';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'ios-glass border-b border-[var(--border-subtle)]'
          : 'ios-glass border-b border-transparent'
      }`}
    >
      {/* Subtle Apple scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[var(--accent)]"
        aria-hidden="true"
      />

      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4"
      >
        {/* Left: Personal Wordmark */}
        <Link
          to="/"
          onClick={() => isHome && window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center font-display text-sm sm:text-[15px] font-semibold tracking-tight text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
        >
          <span>{profile.wordmark}</span>
        </Link>

        {/* Center: iOS Pill Segmented Nav */}
        <ul className="hidden md:flex items-center gap-0.5 rounded-full bg-[var(--bg-segmented)]/75 p-1 border border-[var(--border-subtle)]">
          {NAV_ITEMS.map((item) => {
            const isActive = resolvedActive === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-4 py-1.5 text-[13px] font-medium rounded-full transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-surface)] shadow-xs -z-10"
                    />
                  )}
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right: Apple Pill Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('resumes')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[13px] font-medium text-[var(--text-primary)] hover:border-[var(--accent)]/60 transition-colors cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-[13px] font-medium hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Contact</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile iOS Sheet-style Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden ios-glass border-t border-[var(--border-subtle)] px-4 py-4 space-y-3"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                  resolvedActive === item.id
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => handleNavClick('resumes')}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)]"
            >
              <FileText className="h-4 w-4 text-[var(--accent)]" />
              <span>Resumes</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-sm font-medium"
            >
              <Mail className="h-4 w-4" />
              <span>Contact</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

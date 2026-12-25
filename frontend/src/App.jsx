import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { WelcomeIntro } from './components/motion/WelcomeIntro';
import HomePage from './pages/HomePage';

const ProjectCaseStudyPage = lazy(() => import('./pages/ProjectCaseStudyPage'));

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <WelcomeIntro />
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <div className="flex-1">
          <Suspense
            fallback={
              <div className="pt-28 pb-20 max-w-5xl mx-auto px-4 font-mono-tech text-sm text-[var(--text-muted)]">
                Loading view...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </Suspense>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;

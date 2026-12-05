import { useState, useEffect } from 'react';
import certsRaw from './data/certifications.json';
import { CertificationsDataset } from './types/portfolio';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { CertificationsGallery } from './components/CertificationsGallery';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { NotFound } from './components/NotFound';

const dataset = certsRaw as CertificationsDataset;

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem('om-portfolio-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [resumeOpen, setResumeOpen] = useState(false);
  const [isNotFound, setIsNotFound] = useState(() => {
    const path = window.location.pathname;
    return path !== '/' && path !== '/index.html';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('om-portfolio-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname;
      setIsNotFound(path !== '/' && path !== '/index.html');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleGoHome = () => {
    window.history.pushState({}, '', '/');
    setIsNotFound(false);
  };

  if (isNotFound) {
    return <NotFound onGoHome={handleGoHome} />;
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#07080B] dark:text-zinc-100 transition-colors duration-200">
      <ScrollProgress />
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        certCount={dataset.totalCount}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <Hero certCount={dataset.totalCount} onOpenResume={() => setResumeOpen(true)} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <CertificationsGallery />
        <Education />
        <Contact onOpenResume={() => setResumeOpen(true)} />
      </main>

      <Footer certCount={dataset.totalCount} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;

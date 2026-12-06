/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AboutPage } from './components/AboutAndTestimonials';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { Navbar, PageId } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectModal } from './components/ProjectModal';
import { SpatialBackground3D } from './components/SpatialBackground3D';
import { DEFAULT_PORTFOLIO_STATE } from './data/defaultPortfolio';
import { PortfolioProject } from './types/portfolio';

const VALID_PAGES: PageId[] = ['home', 'about', 'portfolio', 'contact'];

function getPageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (VALID_PAGES.includes(raw as PageId)) {
    return raw as PageId;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getPageFromHash);
  const [isDark, setIsDark] = useState(true);
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const { profile, projects } = DEFAULT_PORTFOLIO_STATE;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.location.hash = page === 'home' ? '#/' : `#/${page}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#0B0A09] dark:text-white flex flex-col">
        <SpatialBackground3D isDark={isDark} activePage={activePage} />

        <div className="relative z-10 min-h-screen flex flex-col">
          <Navbar
            brandName={profile.brandName}
            activePage={activePage}
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
            onNavigate={handleNavigate}
          />

          <main className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                {activePage === 'home' && (
                  <HeroSection profile={profile} onNavigate={handleNavigate} />
                )}

                {activePage === 'about' && <AboutPage profile={profile} />}

                {activePage === 'portfolio' && (
                  <PortfolioSection
                    projects={projects}
                    onSelectProject={(project) => setSelectedProject(project)}
                  />
                )}

                {activePage === 'contact' && <ContactSection profile={profile} />}
              </motion.div>
            </AnimatePresence>
          </main>

          <footer className="border-t border-black/15 dark:border-white/15 bg-[#ECEBE6]/80 dark:bg-[#050609]/75 py-6">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-neutral-800 dark:text-neutral-200">
              <p>
                &copy; {new Date().getFullYear()} {profile.fullName}
              </p>

              <a
                href={`mailto:${profile.email}`}
                className="hover:text-[#050505] dark:hover:text-white transition-colors"
              >
                {profile.email}
              </a>
            </div>
          </footer>
        </div>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}

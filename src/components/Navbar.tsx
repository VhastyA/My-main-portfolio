import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

export type PageId = 'home' | 'about' | 'portfolio' | 'contact';

interface NavbarProps {
  brandName: string;
  activePage: PageId;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: { label: string; page: PageId }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Portfolio', page: 'portfolio' },
  { label: 'Contact', page: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  brandName,
  activePage,
  isDark,
  onToggleTheme,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#ECEBE6]/80 dark:bg-[#050609]/75 border-b border-black/10 dark:border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="text-base sm:text-lg font-black tracking-tight uppercase text-[#0B0A09] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 rounded-sm"
        >
          {brandName}
        </button>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.page;
            return (
              <button
                key={link.page}
                type="button"
                onClick={() => handleSelect(link.page)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 rounded-sm after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:bg-[#0B0A09] dark:after:bg-white after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-[#0B0A09] dark:text-white font-semibold after:w-full'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-[#0B0A09] dark:hover:text-white after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={onToggleTheme}
            className="relative inline-flex items-center w-12 h-6 rounded-full p-0.5 bg-[#0B0A09] dark:bg-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
          >
            <span
              className={`inline-flex items-center justify-center w-5 h-5 rounded-full bg-white dark:bg-[#050505] text-[#0B0A09] dark:text-white transition-transform duration-150 ${
                isDark ? 'translate-x-6' : 'translate-x-0'
              }`}
            >
              {isDark ? (
                <Moon className="w-3 h-3" />
              ) : (
                <Sun className="w-3 h-3" />
              )}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-black/10 dark:border-white/15 bg-white dark:bg-[#111111] text-[#0B0A09] dark:text-white transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0B0B] px-4 py-3 space-y-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.page;
            return (
              <button
                key={link.page}
                type="button"
                onClick={() => handleSelect(link.page)}
                className={`w-full text-left block px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'text-[#0B0A09] dark:text-white bg-black/5 dark:bg-white/10 font-semibold'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-[#0B0A09] dark:hover:text-white'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};

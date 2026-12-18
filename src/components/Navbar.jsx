import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS } from '../data/foodbridgeData';

export function Navbar({
  activeSection,
  isDark,
  onToggleTheme,
  onNavigate,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#17231D]/12 bg-[#FAF8F3]/95 backdrop-blur-md dark:border-white/12 dark:bg-[#0B1410]/95">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:focus-visible:outline-[#E07A38]"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="8" className="fill-[#1B4332] dark:fill-[#2D6A4F]" />
            <path
              d="M7 20.5C10 15.5 13.5 13 16 13C18.5 13 22 15.5 25 20.5"
              stroke="#FAF8F3"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <path
              d="M16 13V7.5M16 7.5C18.8 7.5 20.6 9 20.6 11.4C18 11.4 16 10.2 16 7.5Z"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display text-xl font-bold tracking-tight text-[#17231D] dark:text-[#FAF8F3]">
            FoodBridge
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332] dark:focus-visible:outline-[#E07A38] ${
                  isActive
                    ? 'text-[#1B4332] dark:text-[#A3E635]'
                    : 'text-[#394940] hover:text-[#17231D] dark:text-[#C5D4CA] dark:hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#D96B27] dark:bg-[#A3E635]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + primary action & mobile menu button */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#17231D]/15 bg-white text-[#17231D] transition-colors hover:bg-[#F3EFE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:border-white/15 dark:bg-[#14221B] dark:text-[#EDF3EE] dark:hover:bg-[#1C2F26]"
          >
            {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          <a
            href="#donate"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('donate');
            }}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#1B4332] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#143627] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] sm:inline-flex dark:bg-[#D96B27] dark:text-white dark:hover:bg-[#C25A1B]"
          >
            Donate Food
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#17231D]/15 bg-white text-[#17231D] transition-colors hover:bg-[#F3EFE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] lg:hidden dark:border-white/15 dark:bg-[#14221B] dark:text-[#EDF3EE] dark:hover:bg-[#1C2F26]"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-[#17231D]/10 bg-[#FAF8F3] px-4 pb-5 pt-3 lg:hidden dark:border-white/10 dark:bg-[#0B1410]"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#1B4332] text-white dark:bg-[#2D6A4F]'
                        : 'text-[#17231D] hover:bg-[#EFECE3] dark:text-[#EDF3EE] dark:hover:bg-[#14221B]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="text-xs opacity-90">Current</span>}
                  </a>
                );
              })}
              <a
                href="#donate"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('donate');
                }}
                className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#1B4332] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#143627] sm:hidden dark:bg-[#D96B27] dark:hover:bg-[#C25A1B]"
              >
                Donate Food
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

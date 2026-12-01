import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../data/navigation';
import type { PageRoute } from '../types';

interface NavbarProps {
  currentPath: PageRoute;
  onNavigate: (path: PageRoute) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (e: React.MouseEvent, path: PageRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#202124]/95 backdrop-blur-md border-white/10 shadow-sm'
          : 'bg-[#202124] border-white/10'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="flex items-center text-white whitespace-nowrap shrink-0 group"
          aria-label="Dream Signage Home"
        >
          <span className="font-display text-xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#F5F3EF]">
            Dream Signage<span className="text-[#F47735]">.</span>
          </span>
        </a>

        {/* Zone 2: Desktop Navigation in exact 7-page sequence */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5 xl:gap-7">
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = currentPath === item.path;
            if (item.isPrimaryCta) {
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#df6322] text-white ring-2 ring-[#F47735]/40'
                      : 'bg-[#F47735] text-white hover:bg-[#df6322]'
                  }`}
                >
                  {item.label}
                </a>
              );
            }

            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap shrink-0 py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-[#C8CACD] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#F47735]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-[#292B2E] text-white transition-colors hover:border-[#F47735] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer — preserves exact 7-page sequence */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-white/10 bg-[#202124] px-4 pb-6 pt-3 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAVIGATION_ITEMS.map((item) => {
              const isActive = currentPath === item.path;
              if (item.isPrimaryCta) {
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => handleNavClick(e, item.path)}
                    aria-current={isActive ? 'page' : undefined}
                    className="my-1 flex min-h-[44px] items-center justify-center rounded-md bg-[#F47735] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#df6322]"
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#292B2E] text-white'
                      : 'text-[#C8CACD] hover:bg-[#292B2E]/60 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-medium text-[#F47735]">Current</span>
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}

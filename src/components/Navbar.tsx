import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { scrollToSection } from '../utils/content';
import { ThemeToggle } from './ThemeToggle';

export interface NavItem {
  id: string;
  label: string;
}

interface NavbarProps {
  brandName: string;
  items: NavItem[];
  activeId: string;
}

/**
 * Sticky monochrome navigation bar.
 * Uses clean smooth-scrolling without appending `#section` hashes to the URL,
 * so refreshing the page always keeps the URL clean and lands at the top.
 */
export function Navbar({ brandName, items, activeId }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (event: React.MouseEvent<HTMLButtonElement>, id: string) => {
    event.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <button
        type="button"
        onClick={(e) => handleNavClick(e, 'main-content')}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-neutral-950 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white dark:focus:bg-white dark:focus:text-neutral-950"
      >
        Skip to content
      </button>

      <header className="sticky top-0 z-40 border-b border-neutral-200/90 bg-white/85 backdrop-blur-md dark:border-neutral-800/90 dark:bg-neutral-950/85">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <button
            type="button"
            onClick={(e) => handleNavClick(e, 'top')}
            className="cursor-pointer text-base font-semibold tracking-tight text-neutral-950 transition-opacity hover:opacity-70 dark:text-neutral-50"
          >
            {brandName}
          </button>

          {/* Desktop navigation with active-section indicator */}
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-neutral-950 dark:text-white'
                      : 'text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute right-3 bottom-0.5 left-3 h-[1.5px] bg-neutral-950 transition-transform duration-300 ease-out dark:bg-white ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
            <div className="ml-3">
              <ThemeToggle />
            </div>
          </nav>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            {items.length > 0 ? (
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-neutral-300 bg-white text-neutral-900 transition-colors hover:bg-neutral-950 hover:text-white dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-white dark:hover:text-neutral-950"
              >
                {menuOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            ) : null}
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {menuOpen && items.length > 0 ? (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="border-t border-neutral-200 bg-white px-6 py-3 md:hidden dark:border-neutral-800 dark:bg-neutral-950"
          >
            <ul className="flex flex-col gap-1">
              {items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`w-full cursor-pointer rounded-md px-2 py-2 text-left text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-neutral-100 text-neutral-950 dark:bg-neutral-900 dark:text-white'
                          : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        ) : null}
      </header>
    </>
  );
}

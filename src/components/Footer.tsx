import { ArrowUp } from 'lucide-react';
import { scrollToSection } from '../utils/content';

interface FooterProps {
  name: string;
}

/**
 * Minimal monochrome footer with a clean Back-to-top button (keeps URL spotless).
 */
export function Footer({ name }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 py-8 dark:border-neutral-800">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-center text-sm text-neutral-500 sm:flex-row sm:text-left dark:text-neutral-400">
        <p>&copy; {year} {name}. All rights reserved.</p>

        <button
          type="button"
          onClick={() => scrollToSection('top')}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-300 px-3 py-1 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-950 hover:text-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-white dark:hover:text-white"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}

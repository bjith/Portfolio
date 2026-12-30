import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/**
 * Shared layout wrapper with clean left-aligned headings and subtitles,
 * compact vertical spacing, and hairline monochrome dividers.
 */
export function Section({ id, title, subtitle, children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-16 border-t border-neutral-200 py-11 sm:py-14 dark:border-neutral-800/90"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="mb-7 max-w-2xl sm:mb-8">
            <h2
              id={headingId}
              className="text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl dark:text-neutral-50"
            >
              {title}
            </h2>
            <div className="mt-2.5 h-[2px] w-9 bg-neutral-950 dark:bg-neutral-50" />
            {subtitle ? (
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-400">
                {subtitle}
              </p>
            ) : null}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

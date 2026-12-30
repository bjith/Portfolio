import { GraduationCap } from 'lucide-react';
import type { EducationItem } from '../data/portfolio';
import { hasContent } from '../utils/content';
import { Reveal } from './Reveal';
import { Section } from './Section';

interface EducationProps {
  items: EducationItem[];
}

/**
 * Displays academic education history as crisp monochrome cards.
 */
export function Education({ items }: EducationProps) {
  const validItems = items.filter(
    (item) => hasContent(item.degree) && hasContent(item.institution)
  );

  if (validItems.length === 0) return null;

  return (
    <Section id="education" title="Education">
      <div className="space-y-4">
        {validItems.map((item, index) => (
          <Reveal key={item.id} delayMs={index * 60}>
            <div className="flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5 transition-colors hover:border-neutral-950 hover:bg-white sm:flex-row sm:items-start sm:justify-between sm:p-6 dark:border-neutral-800 dark:bg-neutral-900/50 dark:hover:border-neutral-300 dark:hover:bg-neutral-900">
              <div className="flex items-start gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-300 bg-white text-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100"
                >
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-950 dark:text-neutral-50">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    {item.institution}
                    {hasContent(item.location) ? `, ${item.location}` : ''}
                  </p>
                  {hasContent(item.university) ? (
                    <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                      {item.university}
                    </p>
                  ) : null}
                </div>
              </div>

              {hasContent(item.period) || hasContent(item.score) ? (
                <div className="flex flex-wrap items-center gap-3 pl-14 sm:flex-col sm:items-end sm:gap-1.5 sm:pl-0">
                  {hasContent(item.period) ? (
                    <span className="font-mono text-xs font-medium text-neutral-600 dark:text-neutral-400">
                      {item.period}
                    </span>
                  ) : null}
                  {hasContent(item.score) ? (
                    <span className="rounded-md border border-neutral-300 bg-white px-2.5 py-0.5 text-xs font-medium text-neutral-800 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200">
                      {item.score}
                    </span>
                  ) : null}
                </div>
              ) : null}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

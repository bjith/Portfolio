import { Briefcase, GraduationCap } from 'lucide-react';
import type { TimelineItem } from '../data/portfolio';
import { hasContent } from '../utils/content';
import { Reveal } from './Reveal';
import { Section } from './Section';

interface TimelineProps {
  items: TimelineItem[];
}

/**
 * Vertical monochrome timeline for experience and training entries.
 */
export function Timeline({ items }: TimelineProps) {
  const validItems = items.filter(
    (item) => hasContent(item.title) && hasContent(item.organization)
  );

  if (validItems.length === 0) return null;

  return (
    <Section id="experience" title="Experience & Training">
      <ol className="relative space-y-5 border-l border-neutral-300 pl-7 dark:border-neutral-700">
        {validItems.map((item, index) => {
          const validHighlights = item.highlights.filter(hasContent);

          return (
            <li key={item.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[37px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-neutral-950 bg-white dark:border-neutral-50 dark:bg-neutral-950"
              >
                <span className="h-2 w-2 rounded-full bg-neutral-950 dark:bg-neutral-50" />
              </span>

              <Reveal delayMs={index * 60}>
                <div className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-6 transition-colors hover:border-neutral-950 hover:bg-white sm:p-7 dark:border-neutral-800 dark:bg-neutral-900/50 dark:hover:border-neutral-300 dark:hover:bg-neutral-900">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 px-2.5 py-0.5 text-xs font-medium text-white dark:bg-neutral-100 dark:text-neutral-950">
                      {item.kind === 'Experience' ? (
                        <Briefcase className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <GraduationCap className="h-3 w-3" aria-hidden="true" />
                      )}
                      {item.kind}
                    </span>
                    {hasContent(item.period) ? (
                      <span className="font-mono text-xs font-medium text-neutral-500 dark:text-neutral-400">
                        {item.period}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-neutral-950 dark:text-neutral-50">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-neutral-600 dark:text-neutral-400">
                    {item.organization}
                    {hasContent(item.location) ? ` · ${item.location}` : ''}
                  </p>

                  {hasContent(item.summary) ? (
                    <p className="mt-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                      {item.summary}
                    </p>
                  ) : null}

                  {validHighlights.length > 0 ? (
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {validHighlights.map((point, pointIndex) => (
                        <li key={pointIndex}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

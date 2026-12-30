import { useState } from 'react';
import type { SkillCategory } from '../data/portfolio';
import { hasContent } from '../utils/content';
import { Reveal } from './Reveal';
import { Section } from './Section';
import { TechIcon } from './TechIcon';

interface SkillsProps {
  categories: SkillCategory[];
}

/**
 * Interactive Skills grid with category filter pills and monochrome icons
 * for every tool and technology.
 */
export function Skills({ categories }: SkillsProps) {
  const [selected, setSelected] = useState<string>('All');

  const validCategories = categories
    .map((group) => ({
      category: group.category,
      note: group.note,
      items: group.items.filter(hasContent),
    }))
    .filter((group) => hasContent(group.category) && group.items.length > 0);

  if (validCategories.length === 0) return null;

  const visibleCategories =
    selected === 'All'
      ? validCategories
      : validCategories.filter((group) => group.category === selected);

  return (
    <Section
      id="skills"
      title="Skills"
      subtitle="Technologies, tools, and design fundamentals I currently work with."
    >
      <Reveal>
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-6 flex flex-wrap gap-2"
        >
          {['All', ...validCategories.map((c) => c.category)].map((tab) => {
            const active = selected === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(tab)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? 'border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-neutral-950'
                    : 'border-neutral-300 bg-white text-neutral-600 hover:border-neutral-950 hover:text-neutral-950 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:border-white dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </Reveal>

      <div
        className={`grid gap-5 ${
          visibleCategories.length === 1 ? 'grid-cols-1' : 'sm:grid-cols-2'
        }`}
      >
        {visibleCategories.map((group, index) => (
          <Reveal key={group.category} delayMs={index * 50}>
            <div className="group h-full rounded-2xl border border-neutral-200 bg-neutral-50/70 p-6 transition-all duration-300 hover:border-neutral-950 hover:bg-white dark:border-neutral-800 dark:bg-neutral-900/50 dark:hover:border-neutral-300 dark:hover:bg-neutral-900">
              <h3 className="text-sm font-semibold tracking-wider text-neutral-950 uppercase dark:text-neutral-50">
                {group.category}
              </h3>

              {hasContent(group.note) ? (
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {group.note}
                </p>
              ) : null}

              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-sm font-medium text-neutral-800 transition-colors group-hover:border-neutral-400 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200 dark:group-hover:border-neutral-500"
                  >
                    <TechIcon name={skill} />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

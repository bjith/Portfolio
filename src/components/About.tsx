import { Languages } from 'lucide-react';
import type { LanguageItem } from '../data/portfolio';
import { hasContent } from '../utils/content';
import { Reveal } from './Reveal';
import { Section } from './Section';

interface AboutProps {
  paragraphs: string[];
  languages: LanguageItem[];
}

/**
 * Clean, honest About section with optional spoken languages strip beneath.
 */
export function About({ paragraphs, languages }: AboutProps) {
  const validParagraphs = paragraphs.filter(hasContent);
  const validLanguages = languages.filter(
    (lang) => hasContent(lang.name) && hasContent(lang.level)
  );

  if (validParagraphs.length === 0) return null;

  return (
    <Section id="about" title="About">
      <Reveal>
        <div className="space-y-4 text-base leading-7 text-neutral-700 sm:text-[17px] dark:text-neutral-300">
          {validParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {validLanguages.length > 0 ? (
          <div className="mt-7 border-t border-neutral-200 pt-5 dark:border-neutral-800">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
                <Languages className="h-4 w-4" aria-hidden="true" />
                Languages
              </span>
              <ul className="flex flex-wrap gap-2">
                {validLanguages.map((lang) => (
                  <li
                    key={lang.name}
                    className="rounded-full border border-neutral-300 bg-neutral-50 px-3 py-1 text-xs text-neutral-800 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
                  >
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-neutral-500 dark:text-neutral-400">
                      {' '}
                      · {lang.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </Reveal>
    </Section>
  );
}

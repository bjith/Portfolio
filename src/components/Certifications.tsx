import { ArrowUpRight, Award } from 'lucide-react';
import type { CertificationItem } from '../data/portfolio';
import { hasContent } from '../utils/content';
import { Reveal } from './Reveal';
import { Section } from './Section';

interface CertificationsProps {
  items: CertificationItem[];
}

/**
 * Standalone Certifications section linked directly from the navbar.
 */
export function Certifications({ items }: CertificationsProps) {
  const validCerts = items.filter(
    (cert) => hasContent(cert.title) && hasContent(cert.issuer)
  );

  if (validCerts.length === 0) return null;

  return (
    <Section id="certifications" title="Certifications">
      <Reveal>
        <ul className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {validCerts.map((cert) => {
            const hasUrl = hasContent(cert.url);
            const content = (
              <>
                <div className="flex min-w-0 items-start gap-3">
                  <div
                    aria-hidden="true"
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neutral-300 bg-white text-neutral-800 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200"
                  >
                    <Award className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-neutral-950 dark:text-neutral-100">
                      {cert.title}
                    </p>
                    <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                      {cert.issuer}
                      {hasContent(cert.year) ? ` · ${cert.year}` : ''}
                    </p>
                  </div>
                </div>
                {hasUrl ? (
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-950 dark:group-hover:text-white"
                    aria-hidden="true"
                  />
                ) : null}
              </>
            );

            return (
              <li key={cert.id}>
                {hasUrl ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full items-start justify-between gap-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 transition-all hover:border-neutral-950 hover:bg-white dark:border-neutral-800 dark:bg-neutral-900/50 dark:hover:border-neutral-300 dark:hover:bg-neutral-900"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="flex h-full items-start justify-between gap-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 transition-all hover:border-neutral-950 hover:bg-white dark:border-neutral-800 dark:bg-neutral-900/50 dark:hover:border-neutral-300 dark:hover:bg-neutral-900">
                    {content}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Section>
  );
}

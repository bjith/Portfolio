import { ArrowUpRight, Check, Copy, Github, Link2, Linkedin, Mail } from 'lucide-react';
import { useState } from 'react';
import type { ContactLink } from '../data/portfolio';
import { hasContent, isExternalUrl } from '../utils/content';
import { Reveal } from './Reveal';
import { Section } from './Section';

interface ContactProps {
  heading: string;
  intro: string;
  links: ContactLink[];
}

function renderIcon(icon: ContactLink['icon']) {
  const iconClass = 'h-5 w-5 text-neutral-900 dark:text-neutral-100';
  switch (icon) {
    case 'email':
      return <Mail className={iconClass} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={iconClass} aria-hidden="true" />;
    case 'github':
      return <Github className={iconClass} aria-hidden="true" />;
    default:
      return <Link2 className={iconClass} aria-hidden="true" />;
  }
}

/**
 * Editorial closing Contact section featuring a high-contrast CTA banner with
 * one-click email copying alongside Email, LinkedIn, and GitHub cards.
 */
export function Contact({ heading, intro, links }: ContactProps) {
  const [copied, setCopied] = useState(false);

  const validLinks = links.filter((link) => hasContent(link.label) && hasContent(link.href));
  if (validLinks.length === 0) return null;

  const emailLink = validLinks.find((link) => link.icon === 'email');
  const emailAddress = emailLink ? emailLink.value : '';

  const handleCopyEmail = async () => {
    if (!hasContent(emailAddress)) return;
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard API isn't permitted
    }
  };

  return (
    <Section id="contact" title="Contact">
      {/* Bold monochrome CTA banner */}
      <Reveal>
        <div className="mb-6 flex flex-col gap-5 rounded-2xl bg-neutral-950 p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-9 dark:bg-white dark:text-neutral-950">
          <div className="max-w-lg">
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
              {hasContent(heading) ? heading : "Let's connect."}
            </h3>
            {hasContent(intro) ? (
              <p className="mt-2 text-sm leading-relaxed text-neutral-300 dark:text-neutral-600">
                {intro}
              </p>
            ) : null}
          </div>

          {hasContent(emailAddress) ? (
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-neutral-950 transition-all hover:bg-neutral-200 active:scale-[0.98] dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Email copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy email
                </>
              )}
            </button>
          ) : null}
        </div>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-3">
        {validLinks.map((link, index) => {
          const external = isExternalUrl(link.href);

          return (
            <Reveal key={`${link.label}-${link.href}`} delayMs={index * 60}>
              <a
                href={link.href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5 transition-all hover:border-neutral-950 hover:bg-white dark:border-neutral-800 dark:bg-neutral-900/50 dark:hover:border-white dark:hover:bg-neutral-900"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-300 bg-white dark:border-neutral-700 dark:bg-neutral-950">
                    {renderIcon(link.icon)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      {link.label}
                    </p>
                    <p className="truncate text-sm font-medium text-neutral-950 dark:text-neutral-100">
                      {hasContent(link.value) ? link.value : link.label}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-950 dark:group-hover:text-white"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

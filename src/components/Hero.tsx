import { ArrowDown, Download, MapPin } from 'lucide-react';
import type { Profile } from '../data/portfolio';
import { hasContent, isExternalUrl, scrollToSection } from '../utils/content';

export interface HeroStat {
  label: string;
  value: string;
}

interface HeroProps {
  profile: Profile;
  showProjectsButton: boolean;
  stats: HeroStat[];
}

/**
 * Hero section with the exact same portrait, size, framing, and hover effects
 * across both themes:
 * - Dark mode: original studio photo (`profile.jpg`) blended seamlessly into #0a0a0a.
 * - Light mode: transparent PNG cutout (`profile-light.png`) with zero black background.
 */
export function Hero({ profile, showProjectsButton, stats }: HeroProps) {
  const showResume = hasContent(profile.resumeUrl);
  const showAvatar = hasContent(profile.avatarUrl);
  const showLightAvatar = hasContent(profile.avatarLightUrl);
  const showLocation = hasContent(profile.location);
  const showAvailability = hasContent(profile.availability);
  const resumeIsExternal = showResume && isExternalUrl(profile.resumeUrl);
  const altText = hasContent(profile.avatarAlt) ? profile.avatarAlt : profile.name;

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative overflow-hidden bg-white dark:bg-neutral-950"
    >
      {/* Subtle architectural dot grid fading smoothly outward */}
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black_20%,transparent_72%)]"
      />

      <div className="relative mx-auto flex max-w-5xl flex-col justify-between gap-6 px-6 md:min-h-[450px] md:flex-row md:items-center">
        {/* Left: Typography, availability badge, CTAs, and factual quick stats */}
        <div className="relative z-10 max-w-xl py-10 md:py-14">
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            {showAvailability ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white/90 px-3 py-1 text-xs font-medium text-neutral-800 backdrop-blur-sm dark:border-neutral-700 dark:bg-neutral-950/90 dark:text-neutral-200">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-neutral-950 opacity-75 dark:bg-white" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-neutral-950 dark:bg-white" />
                </span>
                {profile.availability}
              </span>
            ) : null}

            {showLocation ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50/90 px-3 py-1 text-xs font-medium text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900/80 dark:text-neutral-400">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {profile.location}
              </span>
            ) : null}
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl lg:text-[58px] lg:leading-[1.06] dark:text-white">
            {profile.name}
          </h1>

          {hasContent(profile.targetRole) ? (
            <p className="mt-3 font-mono text-sm font-medium tracking-wide text-neutral-600 uppercase sm:text-base dark:text-neutral-300">
              {profile.targetRole}
            </p>
          ) : null}

          {hasContent(profile.tagline) ? (
            <p className="mt-4 max-w-lg text-base leading-relaxed text-neutral-600 sm:text-[17px] dark:text-neutral-400">
              {profile.tagline}
            </p>
          ) : null}

          {showProjectsButton || showResume ? (
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              {showProjectsButton ? (
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-neutral-800 active:scale-[0.98] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
                >
                  View Projects
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}

              {showResume ? (
                <a
                  href={profile.resumeUrl}
                  {...(resumeIsExternal
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : { download: profile.resumeFileName || true })}
                  className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-950 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:border-white dark:hover:bg-neutral-900"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              ) : null}
            </div>
          ) : null}

          {/* Dynamic quick facts derived strictly from portfolio.ts */}
          {stats.length > 0 ? (
            <dl className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-neutral-200 pt-6 dark:border-neutral-800">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-mono text-[10px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
                    {stat.label}
                  </dt>
                  <dd className="mt-0.5 text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        {/* Right: Exact same portrait, size, framing, and hover effects in BOTH themes */}
        {showAvatar ? (
          <div className="group relative mx-auto mb-2 aspect-[4/5] w-full max-w-[330px] shrink-0 overflow-hidden select-none md:absolute md:inset-y-0 md:right-0 md:mx-0 md:mb-0 md:aspect-auto md:w-[46%] md:max-w-[460px]">
            {/* Light mode: spotless transparent PNG with silky edge feathering into #ffffff */}
            <img
              src={showLightAvatar ? profile.avatarLightUrl : profile.avatarUrl}
              alt={altText}
              className="relative z-10 block h-full w-full origin-center object-cover object-[center_18%] grayscale-0 saturate-[0.92] contrast-[1.06] brightness-[0.94] transition-all duration-500 ease-out [mask-image:radial-gradient(ellipse_88%_92%_at_50%_46%,black_60%,rgba(0,0,0,0.65)_80%,transparent_99%)] group-hover:scale-[1.018] group-hover:grayscale-[65%] group-hover:contrast-[1.08] group-hover:brightness-[0.9] dark:hidden"
            />

            {/* Light mode delicate soft edge blend into #ffffff */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 block bg-[linear-gradient(to_right,#ffffff_0%,rgba(255,255,255,0.45)_8%,transparent_22%,transparent_80%,rgba(255,255,255,0.55)_94%,#ffffff_100%)] dark:hidden"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 block bg-[linear-gradient(to_bottom,#ffffff_0%,transparent_12%,transparent_68%,rgba(255,255,255,0.75)_88%,#ffffff_100%)] dark:hidden"
            />

            {/* Dark mode: original studio photo blended invisibly into #0a0a0a */}
            <img
              src={profile.avatarUrl}
              alt={altText}
              className="hidden h-full w-full origin-center object-cover object-[center_18%] grayscale-0 saturate-[0.92] contrast-[1.08] brightness-[0.92] mix-blend-lighten transition-all duration-500 ease-out [mask-image:radial-gradient(ellipse_92%_94%_at_52%_46%,black_62%,rgba(0,0,0,0.65)_84%,transparent_100%)] group-hover:scale-[1.018] group-hover:grayscale-[65%] group-hover:contrast-[1.08] group-hover:brightness-[0.9] dark:block"
            />

            {/* Dark mode smooth directional shadow & edge feathers */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 hidden bg-[linear-gradient(to_right,#0a0a0a_0%,rgba(10,10,10,0.75)_14%,rgba(10,10,10,0.32)_36%,transparent_66%,rgba(10,10,10,0.62)_93%,#0a0a0a_100%)] dark:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 hidden bg-[linear-gradient(to_bottom,#0a0a0a_0%,transparent_14%,transparent_68%,rgba(10,10,10,0.75)_88%,#0a0a0a_100%)] dark:block"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

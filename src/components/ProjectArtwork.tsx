import type { Project } from '../data/portfolio';

interface ProjectArtworkProps {
  title: string;
  artwork?: Project['artwork'];
}

/**
 * Bespoke monochrome geometric SVG previews rendered for projects that don't
 * have a screenshot image yet. Replaced automatically once `project.image` is set.
 */
export function ProjectArtwork({ title, artwork = 'default' }: ProjectArtworkProps) {
  return (
    <div
      role="img"
      aria-label={`Minimal graphic preview for ${title}`}
      className="relative flex h-full min-h-[220px] w-full flex-col items-center justify-center overflow-hidden bg-neutral-100 p-8 text-neutral-900 dark:bg-neutral-900/90 dark:text-neutral-100"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-0 opacity-70"
      />

      {artwork === 'episodic' ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 220 120"
          className="relative z-10 w-48 transition-transform duration-500 ease-out group-hover:scale-105"
          fill="none"
        >
          <rect x="12" y="18" width="56" height="84" rx="6" className="stroke-neutral-400 dark:stroke-neutral-600" strokeWidth="1.5" />
          <rect x="82" y="12" width="56" height="96" rx="6" className="fill-neutral-950/5 stroke-neutral-950 dark:fill-white/5 dark:stroke-white" strokeWidth="1.5" />
          <rect x="152" y="18" width="56" height="84" rx="6" className="stroke-neutral-400 dark:stroke-neutral-600" strokeWidth="1.5" />
          <polygon points="104,50 104,70 122,60" className="fill-neutral-950 dark:fill-white" />
          <line x1="22" y1="86" x2="54" y2="86" className="stroke-neutral-400 dark:stroke-neutral-600" strokeWidth="1.5" />
          <line x1="162" y1="86" x2="194" y2="86" className="stroke-neutral-400 dark:stroke-neutral-600" strokeWidth="1.5" />
        </svg>
      ) : artwork === 'smartdustbin' ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 220 120"
          className="relative z-10 w-48 transition-transform duration-500 ease-out group-hover:scale-105"
          fill="none"
        >
          <circle cx="110" cy="60" r="46" className="stroke-neutral-300 dark:stroke-neutral-700" strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="110" cy="60" r="32" className="stroke-neutral-500 dark:stroke-neutral-500" strokeWidth="1.3" />
          <circle cx="110" cy="60" r="18" className="fill-neutral-950/5 stroke-neutral-950 dark:fill-white/10 dark:stroke-white" strokeWidth="1.5" />
          <circle cx="110" cy="60" r="4" className="fill-neutral-950 dark:fill-white" />
          <path d="M164 42 H194 M164 58 H186 M164 74 H198" className="stroke-neutral-400 dark:stroke-neutral-500" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M24 74 H56 M34 58 H56 M22 42 H56" className="stroke-neutral-400 dark:stroke-neutral-500" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ) : artwork === 'books' ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 220 120"
          className="relative z-10 w-48 transition-transform duration-500 ease-out group-hover:scale-105"
          fill="none"
        >
          <rect x="38" y="34" width="22" height="68" rx="3" className="stroke-neutral-500 dark:stroke-neutral-500" strokeWidth="1.5" />
          <rect x="66" y="20" width="26" height="82" rx="3" className="fill-neutral-950/5 stroke-neutral-950 dark:fill-white/10 dark:stroke-white" strokeWidth="1.5" />
          <rect x="98" y="30" width="20" height="72" rx="3" className="stroke-neutral-400 dark:stroke-neutral-600" strokeWidth="1.5" />
          <rect x="124" y="24" width="26" height="78" rx="3" className="stroke-neutral-950 dark:stroke-white" strokeWidth="1.5" />
          <rect x="156" y="38" width="22" height="64" rx="3" transform="rotate(-10 156 38)" className="stroke-neutral-500 dark:stroke-neutral-500" strokeWidth="1.5" />
          <line x1="26" y1="103" x2="196" y2="103" className="stroke-neutral-400 dark:stroke-neutral-600" strokeWidth="1.5" />
        </svg>
      ) : (
        <div className="relative z-10 h-16 w-16 rounded-2xl border border-neutral-400 dark:border-neutral-600" />
      )}

      <span className="relative z-10 mt-4 font-mono text-[11px] font-medium tracking-[0.2em] text-neutral-500 uppercase dark:text-neutral-400">
        {title}
      </span>
    </div>
  );
}

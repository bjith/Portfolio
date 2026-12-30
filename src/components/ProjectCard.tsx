import { ChevronLeft, ChevronRight, ExternalLink, Github, Maximize2 } from 'lucide-react';
import { useState } from 'react';
import type { Project, ProjectMedia } from '../data/portfolio';
import { hasContent } from '../utils/content';
import { MediaLightbox } from './MediaLightbox';
import { ProjectArtwork } from './ProjectArtwork';
import { TechIcon } from './TechIcon';

interface ProjectCardProps {
  project: Project;
}

/**
 * Editorial horizontal project card supporting:
 * - Multi-item media galleries (`project.media`: PNG/JPG/WebP/GIF + MP4/WebM video)
 * - Fullscreen lightbox preview on click
 * - Single fallback screenshot (`project.image`)
 * - Bespoke minimal SVG artwork when no media is added yet
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const mediaList: ProjectMedia[] = (project.media ?? []).filter((m) => hasContent(m.src));
  const items: ProjectMedia[] =
    mediaList.length > 0
      ? mediaList
      : hasContent(project.image)
        ? [
            {
              type: 'image',
              src: project.image,
              alt: hasContent(project.imageAlt) ? project.imageAlt : `${project.title} preview`,
            },
          ]
        : [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeIndex = items.length > 0 ? activeIndex % items.length : 0;
  const activeMedia = items[safeIndex];
  const hasMultiple = items.length > 1;

  const showLive = hasContent(project.liveUrl);
  const showGithub = hasContent(project.githubUrl);
  const validTech = project.tech.filter(hasContent);
  const validHighlights = project.highlights.filter(hasContent);

  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-300 hover:border-neutral-950 md:flex-row dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-neutral-300">
        {/* Left: Interactive image/video media viewer or bespoke SVG artwork */}
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-neutral-200 bg-neutral-100 md:aspect-auto md:w-[37%] md:border-r md:border-b-0 dark:border-neutral-800 dark:bg-neutral-900">
          {activeMedia ? (
            <>
              {activeMedia.type === 'video' ? (
                <video
                  src={activeMedia.src}
                  poster={activeMedia.poster || undefined}
                  controls
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={activeMedia.alt}
                  className="h-full w-full bg-black object-cover"
                />
              ) : (
                <img
                  src={activeMedia.src}
                  alt={activeMedia.alt}
                  loading="lazy"
                  onClick={() => setLightboxOpen(true)}
                  className="h-full w-full cursor-zoom-in object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              )}

              {/* Fullscreen expand button */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Open ${project.title} media fullscreen`}
                className="absolute top-3 right-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/25 bg-black/55 text-white opacity-90 backdrop-blur-sm transition-all hover:bg-black hover:opacity-100"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              {/* Carousel controls when project has multiple media files */}
              {hasMultiple ? (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev - 1 + items.length) % items.length)}
                    aria-label="Previous project media"
                    className="absolute top-1/2 left-2.5 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
                    aria-label="Next project media"
                    className="absolute top-1/2 right-2.5 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <div className="pointer-events-none absolute right-0 bottom-3 left-0 flex justify-center gap-1.5">
                    {items.map((item, idx) => (
                      <span
                        key={`${item.src}-${idx}`}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === safeIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </>
              ) : null}
            </>
          ) : (
            <ProjectArtwork title={project.title} artwork={project.artwork} />
          )}
        </div>

        {/* Right: Case study content */}
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
                {project.title}
              </h3>
              {hasContent(project.subtitle) ? (
                <p className="mt-1 text-sm font-medium text-neutral-500 dark:text-neutral-400">
                  {project.subtitle}
                </p>
              ) : null}
            </div>

            {hasContent(project.meta) ? (
              <span className="rounded-full border border-neutral-300 px-2.5 py-0.5 font-mono text-[11px] font-medium text-neutral-600 dark:border-neutral-700 dark:text-neutral-300">
                {project.meta}
              </span>
            ) : null}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-[15px] dark:text-neutral-300">
            {project.description}
          </p>

          {validHighlights.length > 0 ? (
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {validHighlights.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          ) : null}

          {hasContent(project.focus) ? (
            <p className="mt-4 border-l-2 border-neutral-300 pl-3 text-xs leading-relaxed text-neutral-600 italic dark:border-neutral-700 dark:text-neutral-400">
              {project.focus}
            </p>
          ) : null}

          {validTech.length > 0 ? (
            <ul aria-label={`${project.title} technologies`} className="mt-5 flex flex-wrap gap-2">
              {validTech.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-md bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
                >
                  <TechIcon name={item} className="h-3.5 w-3.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}

          {showLive || showGithub ? (
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
              {showLive ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-950 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
                >
                  Live Demo
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}

              {showGithub ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-xs font-medium text-neutral-800 transition-colors hover:border-neutral-950 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200 dark:hover:border-white dark:hover:bg-neutral-900"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </article>

      {lightboxOpen && items.length > 0 ? (
        <MediaLightbox
          items={items}
          activeIndex={safeIndex}
          title={project.title}
          onClose={() => setLightboxOpen(false)}
          onSelect={setActiveIndex}
        />
      ) : null}
    </>
  );
}

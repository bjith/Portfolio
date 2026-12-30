import type { Project } from '../data/portfolio';
import { hasContent } from '../utils/content';
import { ProjectCard } from './ProjectCard';
import { Reveal } from './Reveal';
import { Section } from './Section';

interface ProjectsProps {
  projects: Project[];
}

/**
 * Stacked editorial list of project cards.
 */
export function Projects({ projects }: ProjectsProps) {
  const validProjects = projects.filter(
    (project) => hasContent(project.title) && hasContent(project.description)
  );

  if (validProjects.length === 0) return null;

  return (
    <Section
      id="projects"
      title="Projects"
      subtitle="Selected web and academic projects covering frontend architecture, API integration, and UI/UX design."
    >
      <div className="space-y-5">
        {validProjects.map((project, index) => (
          <Reveal key={project.id} delayMs={index * 60}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

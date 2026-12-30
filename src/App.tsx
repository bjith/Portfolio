import { useEffect, useState } from 'react';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero, type HeroStat } from './components/Hero';
import { Navbar, type NavItem } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Timeline } from './components/Timeline';
import { portfolioData } from './data/portfolio';
import { hasContent } from './utils/content';

/**
 * Root application component.
 * - Cleans any stray `#section` hash from the URL on load/refresh so refreshes
 *   always land cleanly at the top with a spotless URL.
 * - Tracks the active section in the viewport to highlight the matching nav item.
 */
export function App() {
  const {
    profile,
    about,
    skills,
    projects,
    experienceAndTraining,
    education,
    certifications,
    contact,
  } = portfolioData;

  const hasAbout = about.paragraphs.some(hasContent);
  const validSkills = skills.filter(
    (group) => hasContent(group.category) && group.items.some(hasContent)
  );
  const validProjects = projects.filter(
    (project) => hasContent(project.title) && hasContent(project.description)
  );
  const validTimeline = experienceAndTraining.filter(
    (item) => hasContent(item.title) && hasContent(item.organization)
  );
  const validEducation = education.filter(
    (item) => hasContent(item.degree) && hasContent(item.institution)
  );
  const validCerts = certifications.filter(
    (cert) => hasContent(cert.title) && hasContent(cert.issuer)
  );
  const hasContact = contact.links.some(
    (link) => hasContent(link.label) && hasContent(link.href)
  );

  // Build navigation links strictly for sections that currently have content
  const navItems: NavItem[] = [
    ...(hasAbout ? [{ id: 'about', label: 'About' }] : []),
    ...(validSkills.length > 0 ? [{ id: 'skills', label: 'Skills' }] : []),
    ...(validProjects.length > 0 ? [{ id: 'projects', label: 'Projects' }] : []),
    ...(validTimeline.length > 0 ? [{ id: 'experience', label: 'Experience' }] : []),
    ...(validEducation.length > 0 ? [{ id: 'education', label: 'Education' }] : []),
    ...(validCerts.length > 0 ? [{ id: 'certifications', label: 'Certificates' }] : []),
    ...(hasContact ? [{ id: 'contact', label: 'Contact' }] : []),
  ];

  // Factual quick stats computed strictly from portfolio.ts (no Certificates count)
  const heroStats: HeroStat[] = [
    ...(validProjects.length > 0
      ? [{ label: 'Projects', value: String(validProjects.length).padStart(2, '0') }]
      : []),
    ...(validEducation.length > 0 ? [{ label: 'Degree', value: 'B.Tech CSE · 2026' }] : []),
  ];

  const [activeId, setActiveId] = useState<string>('');

  // Clear any URL hash on initial load / refresh and start cleanly at top
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Scroll-spy observer to highlight whichever section is currently in view
  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);
    if (sectionIds.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const handleTopScroll = () => {
      if (window.scrollY < 180) {
        setActiveId('');
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && window.scrollY >= 120) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', handleTopScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopScroll);
    };
    // navItems is derived strictly from static portfolioData
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-white text-neutral-950 transition-colors duration-200 dark:bg-neutral-950 dark:text-neutral-50">
      <Navbar
        brandName={profile.brandName || profile.name}
        items={navItems}
        activeId={activeId}
      />

      <main id="main-content">
        <Hero
          profile={profile}
          showProjectsButton={validProjects.length > 0}
          stats={heroStats}
        />
        <About paragraphs={about.paragraphs} languages={about.languages} />
        <Skills categories={skills} />
        <Projects projects={projects} />
        <Timeline items={experienceAndTraining} />
        <Education items={education} />
        <Certifications items={certifications} />
        <Contact
          heading={contact.heading}
          intro={contact.intro}
          links={contact.links}
        />
      </main>

      <Footer name={profile.name} />
    </div>
  );
}

export default App;

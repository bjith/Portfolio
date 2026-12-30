import {
  Atom,
  Braces,
  Code2,
  Cpu,
  Database,
  Figma,
  FileCode2,
  GitBranch,
  Github,
  GitMerge,
  Globe,
  KeyRound,
  LayoutTemplate,
  Palette,
  Radar,
  Smartphone,
  Table2,
  Terminal,
  Tv,
  Wind,
  Workflow,
} from 'lucide-react';

interface TechIconProps {
  name: string;
  className?: string;
}

/**
 * Renders a brand-colored icon matched to each skill, tool, or technology.
 * Uses balanced contrast shades so every icon stays crisp in both light and dark modes.
 */
export function TechIcon({ name, className = 'h-3.5 w-3.5 shrink-0' }: TechIconProps) {
  const key = name.trim().toLowerCase();

  switch (key) {
    case 'javascript':
      return <Braces className={`${className} text-amber-500 dark:text-yellow-400`} aria-hidden="true" />;
    case 'typescript':
      return <FileCode2 className={`${className} text-blue-600 dark:text-blue-400`} aria-hidden="true" />;
    case 'python':
      return <Terminal className={`${className} text-sky-600 dark:text-sky-400`} aria-hidden="true" />;
    case 'react.js':
    case 'react':
      return <Atom className={`${className} text-cyan-500 dark:text-cyan-400`} aria-hidden="true" />;
    case 'html5':
    case 'html':
      return <Code2 className={`${className} text-orange-600 dark:text-orange-400`} aria-hidden="true" />;
    case 'css3':
    case 'css':
      return <Palette className={`${className} text-blue-500 dark:text-sky-400`} aria-hidden="true" />;
    case 'tailwind css':
      return <Wind className={`${className} text-teal-500 dark:text-cyan-300`} aria-hidden="true" />;
    case 'rest apis':
    case 'api integration':
      return <Globe className={`${className} text-emerald-600 dark:text-emerald-400`} aria-hidden="true" />;
    case 'user authentication':
      return <KeyRound className={`${className} text-violet-600 dark:text-violet-400`} aria-hidden="true" />;
    case 'figma':
      return <Figma className={`${className} text-rose-500 dark:text-rose-400`} aria-hidden="true" />;
    case 'user flows':
      return <GitMerge className={`${className} text-fuchsia-600 dark:text-fuchsia-400`} aria-hidden="true" />;
    case 'workflow design':
      return <Workflow className={`${className} text-indigo-600 dark:text-indigo-400`} aria-hidden="true" />;
    case 'ui design':
      return <LayoutTemplate className={`${className} text-pink-600 dark:text-pink-400`} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={`${className} text-orange-600 dark:text-orange-400`} aria-hidden="true" />;
    case 'github':
      return <Github className={`${className} text-neutral-900 dark:text-neutral-100`} aria-hidden="true" />;
    case 'vs code':
      return <FileCode2 className={`${className} text-sky-600 dark:text-sky-400`} aria-hidden="true" />;
    case 'tvmaze api':
      return <Tv className={`${className} text-emerald-600 dark:text-emerald-400`} aria-hidden="true" />;
    case 'flutter':
      return <Smartphone className={`${className} text-sky-500 dark:text-sky-400`} aria-hidden="true" />;
    case 'esp32':
      return <Cpu className={`${className} text-red-600 dark:text-red-400`} aria-hidden="true" />;
    case 'embedded c':
      return <Code2 className={`${className} text-indigo-600 dark:text-indigo-400`} aria-hidden="true" />;
    case 'ultrasonic sensors':
      return <Radar className={`${className} text-teal-600 dark:text-teal-400`} aria-hidden="true" />;
    case 'sql':
      return <Table2 className={`${className} text-amber-600 dark:text-amber-400`} aria-hidden="true" />;
    case 'postgresql':
      return (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          <Database className={`${className} text-[#336791] dark:text-[#60a5fa]`} />
        </span>
      );
    default:
      return <Code2 className={`${className} text-neutral-500 dark:text-neutral-400`} aria-hidden="true" />;
  }
}

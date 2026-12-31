/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO DATA
 * ============================================================================
 * All personal content on the website lives in this single file.
 *
 * Rules built into the UI:
 * - Any empty string (""), empty list ([]), or value containing "[ADD HERE]"
 *   is automatically hidden so unfinished buttons or sections never break.
 * - Save local images in `public/images/` and reference them as
 *   "/images/your-file.png".
 * - Save your resume PDF in `public/resume/` and reference it as
 *   "/resume/your-resume.pdf".
 * ============================================================================
 */

export interface Profile {
  name: string;
  brandName: string;
  targetRole: string;
  availability: string;
  tagline: string;
  location: string;
  resumeUrl: string;
  resumeFileName: string;
  avatarUrl: string;
  avatarLightUrl?: string;
  avatarAlt: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface About {
  paragraphs: string[];
  languages: LanguageItem[];
}

export interface SkillCategory {
  category: string;
  note?: string;
  items: string[];
}

export interface ProjectMedia {
  /** Use "image" for PNG/JPG/WebP/GIF or "video" for MP4/WebM */
  type: 'image' | 'video';
  /** Path inside `public/projects/` (e.g., "/projects/episodic-home.png" or "/projects/demo.mp4") */
  src: string;
  /** Accessible alt text or short description */
  alt: string;
  /** Optional caption shown inside the fullscreen preview lightbox */
  caption?: string;
  /** Optional thumbnail poster image for videos */
  poster?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  meta?: string;
  description: string;
  highlights: string[];
  focus?: string;
  tech: string[];
  /** Custom monochrome artwork style used when no media/screenshot is set yet */
  artwork?: 'episodic' | 'smartdustbin' | 'books' | 'default';
  /** Single fallback screenshot path (e.g., "/projects/episodic.png") */
  image: string;
  imageAlt: string;
  /**
   * Optional gallery of images, GIFs, and/or MP4/WebM demo videos.
   * Drop files inside `public/projects/` and reference them as "/projects/filename.ext".
   *
   * Example:
   * media: [
   *   { type: 'image', src: '/projects/episodic-1.png', alt: 'Home screen', caption: 'Discovery feed' },
   *   { type: 'video', src: '/projects/episodic-demo.mp4', alt: 'Watchlist demo', poster: '/projects/episodic-1.png' },
   * ],
   */
  media?: ProjectMedia[];
  liveUrl: string;
  githubUrl: string;
}

export interface TimelineItem {
  id: string;
  kind: 'Experience' | 'Training';
  title: string;
  organization: string;
  location: string;
  period: string;
  summary?: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  university?: string;
  location?: string;
  period: string;
  score?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year?: string;
  url?: string;
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon: 'email' | 'linkedin' | 'github' | 'link';
}

export interface PortfolioData {
  profile: Profile;
  about: About;
  skills: SkillCategory[];
  projects: Project[];
  experienceAndTraining: TimelineItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  contact: {
    heading: string;
    intro: string;
    links: ContactLink[];
  };
}

export const portfolioData: PortfolioData = {
  /**
   * --------------------------------------------------------------------------
   * 1. PROFILE, TARGET ROLE, PHOTO & RESUME
   * --------------------------------------------------------------------------
   * How to edit:
   * - Update `targetRole` anytime (e.g., "Full Stack Developer", "Frontend Developer").
   * - Drop your exported PDF in `public/resume/Bijith_Resume.pdf` and set
   *   `resumeUrl: "/resume/Bijith_Resume.pdf"` to show the Download Resume button.
   * - Leave `availability: ""` to hide the status label.
   */
  profile: {
    name: 'Bijith K M',
    brandName: 'Bijith KM',
    targetRole: 'Full Stack Developer',
    availability: 'Open to opportunities',
    tagline:
      'B.Tech Computer Science graduate building responsive, API-driven web applications while training in AI Web Development with Python.',
    location: 'Malappuram, Kerala, India',
    resumeUrl: '', // [ADD HERE] e.g., "/resume/Bijith_Resume.pdf"
    resumeFileName: 'Bijith_KM_Resume.pdf',
    avatarUrl: '/images/profile.jpg',
    avatarLightUrl: '/images/profile-light.png',
    avatarAlt: 'Portrait of Bijith K M',
  },

  /**
   * --------------------------------------------------------------------------
   * 2. ABOUT & LANGUAGES
   * --------------------------------------------------------------------------
   * Example language entry:
   * { name: 'Tamil', level: 'Basic' },
   */
  about: {
    paragraphs: [
      'I am a 2026 B.Tech graduate in Computer Science and Engineering from Eranad Knowledge City Technical Campus, Manjeri (APJ Abdul Kalam Technological University). I am currently transitioning into the software industry through AI Web Development with Python training at Techolas Technologies in Calicut.',
      'My work focuses on building clean, responsive, data-driven web applications using HTML, CSS, Tailwind CSS, JavaScript, React.js, and TypeScript, paired with REST API integration and user authentication flows. I also have foundational Python knowledge and enjoy structured UI/UX design — moving thoughtfully from user flows and wireframes in Figma to finished, accessible interfaces.',
      'I am actively seeking an entry-level Full Stack Developer or Frontend Developer opportunity where I can contribute to real products, keep learning from experienced engineers, and write clear, maintainable code.',
    ],
    languages: [
      { name: 'English', level: 'Professional' },
      { name: 'Malayalam', level: 'Native' },
      { name: 'Hindi', level: 'Intermediate' },
    ],
  },

  /**
   * --------------------------------------------------------------------------
   * 3. SKILLS
   * --------------------------------------------------------------------------
   * Example entry:
   * {
   *   category: 'Backend & Databases',
   *   note: 'Short description of how you use these tools.',
   *   items: ['Node.js', 'Express', 'MongoDB'],
   * },
   */
  skills: [
    {
      category: 'Languages',
      note: 'Core programming languages used across web apps and foundational scripting.',
      items: ['JavaScript', 'TypeScript', 'Python'],
    },
    {
      category: 'Frontend',
      note: 'Responsive layouts, component-based UI, and modern styling.',
      items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    {
      category: 'APIs & Auth',
      note: 'Integrating external data sources and managing user sessions.',
      items: ['REST APIs', 'API Integration', 'User Authentication'],
    },
    {
      category: 'Databases',
      note: 'Currently learning relational database design and SQL querying.',
      items: ['SQL', 'PostgreSQL'],
    },
    {
      category: 'Design & Tools',
      note: 'UI planning, version control, and daily development workflow.',
      items: ['Figma', 'User Flows', 'Workflow Design', 'UI Design', 'Git', 'GitHub', 'VS Code'],
    },
  ],

  /**
   * --------------------------------------------------------------------------
   * 4. PROJECTS
   * --------------------------------------------------------------------------
   * Example entry:
   * {
   *   id: 'my-project',
   *   title: 'Project Name',
   *   subtitle: 'Short tagline describing the app',
   *   meta: '2026',
   *   description: 'Short, honest summary of what the project does.',
   *   highlights: ['Key feature you implemented.'],
   *   focus: 'What this project strengthened.',
   *   tech: ['React', 'TypeScript'],
   *   artwork: 'default',
   *   image: '/images/my-project.png',
   *   imageAlt: 'Screenshot of Project Name',
   *   liveUrl: 'https://my-project.vercel.app',
   *   githubUrl: 'https://github.com/bjith/my-project',
   * },
   */
  projects: [
    {
      id: 'episodic',
      title: 'Episodic',
      subtitle: 'TV Series Discovery Web App',
      meta: '2026',
      description:
        'A responsive web application for discovering, searching, and tracking TV series. Connects to the TVmaze API to render live ratings, genres, posters, and detailed show information in a clean browsing interface.',
      highlights: [
        'Built responsive discovery, search, and filtering views using TypeScript, Tailwind CSS, HTML, CSS, and JavaScript.',
        'Integrated the TVmaze REST API to dynamically display ratings, genres, posters, and show detail pages.',
        'Implemented user authentication, favourites, and personalised watchlists for saving shows.',
      ],
      focus: 'Focus: REST API integration, type-safe frontend code, and interactive data-driven UI.',
      tech: ['TypeScript', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript', 'TVmaze API'],
      artwork: 'episodic',
      image: '/public/projects/episodic-thumbnail@3x.png', // [ADD HERE] e.g., "/images/episodic.png"
      imageAlt: 'Screenshot of the Episodic TV series discovery web app',
      liveUrl: '', // [ADD HERE] Live demo URL
      githubUrl: 'https://github.com/bjith/Episodic-Ts_Project', // [ADD HERE] GitHub repository URL
    },
    {
      id: 'smartdustbin',
      title: 'SmartDustbin',
      subtitle: 'IoT Waste Management System & App Design',
      meta: 'Academic · 2026',
      description:
        'An academic project pairing UI/UX app screens designed in Figma with an IoT smart dustbin prototype connected to a Flutter mobile app for real-time monitoring and alerts.',
      highlights: [
        'Designed mobile interface flows and screens in Figma to communicate bin status clearly.',
        'Connected an ESP32 and ultrasonic sensor hardware prototype to a Flutter mobile app.',
        'Supported automatic lid operation, real-time waste-level monitoring, alert notifications, LED indicators, and waste compression.',
      ],
      focus: 'Focus: Designing intuitive user flows in Figma and bridging hardware status with mobile UI.',
      tech: ['Figma', 'Flutter', 'ESP32', 'Embedded C', 'Ultrasonic Sensors'],
      artwork: 'smartdustbin',
      image: '/public/projects/smart-dustbin-thumbnail@3x.png', // [ADD HERE] e.g., "/images/smartdustbin.png"
      imageAlt: 'Figma UI screens for the SmartDustbin academic app project',
      liveUrl: '', // [ADD HERE] Figma prototype or demo URL
      githubUrl: '', // [ADD HERE] GitHub repository URL
    },
    {
      id: 'trade-my-tales',
      title: 'Trade My Tales',
      subtitle: 'Used Book Marketplace',
      meta: '2025',
      description:
        'A web platform built with React that lets users buy, sell, and exchange used books through searchable listings and direct user-to-user messaging.',
      highlights: [
        'Developed the marketplace interface in React with user authentication and book listing flows.',
        'Implemented search and filtering so readers can quickly browse available used books.',
        'Added real-time chat between users to coordinate buying, selling, or exchanging books.',
      ],
      focus: 'Focus: Component-based React architecture, marketplace workflows, and interactive messaging.',
      tech: ['React'],
      artwork: 'books',
      image: '/public/projects/trademytales-sharp@3x.png', // [ADD HERE] e.g., "/images/trade-my-tales.png"
      imageAlt: 'Screenshot of the Trade My Tales used book marketplace',
      liveUrl: '', // [ADD HERE] Live demo URL
      githubUrl: '', // [ADD HERE] GitHub repository URL
    },
  ],

  /**
   * --------------------------------------------------------------------------
   * 5. EXPERIENCE & TRAINING
   * --------------------------------------------------------------------------
   * Example entry:
   * {
   *   id: 'role-id',
   *   kind: 'Experience',
   *   title: 'Full Stack Developer',
   *   organization: 'Company Name',
   *   location: 'City, State',
   *   period: 'Jan 2027 – Present',
   *   summary: 'Brief context about the team or product.',
   *   highlights: ['Describe a real responsibility you handled.'],
   * },
   */
  experienceAndTraining: [
    {
      id: 'techolas-ai-web',
      kind: 'Training',
      title: 'AI Web Development with Python – Trainee',
      organization: 'Techolas Technologies',
      location: 'Calicut, Kerala',
      period: 'Jul 2026 – Present',
      summary:
        'Hands-on training program transitioning my Computer Science foundation into modern full-stack and AI-assisted web development.',
      highlights: [
        'Practising frontend development fundamentals with HTML, CSS, JavaScript, and Tailwind CSS alongside foundational Python.',
        'Built a Watchlist web application where users search TV series, inspect details, and save favourites to a personal watchlist.',
        'Applying REST API integration, responsive layout patterns, and clean UI structure across coursework projects.',
      ],
    },
  ],

  /**
   * --------------------------------------------------------------------------
   * 6. EDUCATION
   * --------------------------------------------------------------------------
   * Example entry:
   * {
   *   id: 'sslc',
   *   degree: 'SSLC',
   *   institution: 'School Name',
   *   location: 'Malappuram, Kerala',
   *   period: '2020',
   *   score: '[ADD HERE]',
   * },
   */
  education: [
    {
      id: 'btech-cse',
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'Eranad Knowledge City Technical Campus',
      university: 'APJ Abdul Kalam Technological University',
      location: 'Manjeri, Kerala',
      period: 'Graduated 2026',
      score: 'CGPA: 7.2',
    },
    {
      id: 'higher-secondary',
      degree: 'Higher Secondary Education',
      institution: 'Govt. Rajas Higher Secondary School',
      location: 'Kottakkal, Kerala',
      period: '2020-2022', // [ADD HERE] e.g., "2020 – 2022"
      score: '', // [ADD HERE] e.g., "Percentage / Stream"
    },
  ],

  /**
   * --------------------------------------------------------------------------
   * 7. CERTIFICATIONS
   * --------------------------------------------------------------------------
   * Example entry:
   * {
   *   id: 'cert-id',
   *   title: 'Certificate Name',
   *   issuer: 'Issuing Organization',
   *   year: '2026',
   *   url: 'https://verify.example.com/123',
   * },
   */
  certifications: [
    {
      id: 'techolas-ai-web-cert',
      title: 'AI Web Developer',
      issuer: 'Techolas Technologies',
    },
    {
      id: 'edunet-mern',
      title: 'MERN Stack Development',
      issuer: 'Edunet Foundation',
    },
    {
      id: 'linkedin-aiml',
      title: 'AI/ML Internship',
      issuer: 'LinkedIn Learning',
    },
    {
      id: 'fossee-python',
      title: 'Basic Programming in Python',
      issuer: 'FOSSEE, IIT Bombay',
    },
    {
      id: 'genzee-flutter',
      title: 'App Development using Flutter',
      issuer: 'GENZEE Technologies',
    },
  ],

  /**
   * --------------------------------------------------------------------------
   * 8. CONTACT & LINKS
   * --------------------------------------------------------------------------
   * Example entry:
   * {
   *   label: 'Phone',
   *   value: '+91 [ADD HERE]',
   *   href: 'tel:+91[ADD HERE]',
   *   icon: 'link',
   * },
   */
  contact: {
    heading: "Let's build something thoughtful.",
    intro:
      'I am open to entry-level Full Stack Developer and Frontend Developer roles, internships, and collaborative projects. Feel free to reach out.',
    links: [
      {
        label: 'Email',
        value: 'bijithkm8129@gmail.com',
        href: 'mailto:bijithkm8129@gmail.com',
        icon: 'email',
      },
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/bijith-km-9245a0355',
        href: 'https://www.linkedin.com/in/bijith-km-9245a0355',
        icon: 'linkedin',
      },
      {
        label: 'GitHub',
        value: 'github.com/bjith',
        href: 'https://github.com/bjith',
        icon: 'github',
      },
    ],
  },
};

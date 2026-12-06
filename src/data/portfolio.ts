import type {
  EducationItem,
  ExperienceItem,
  ProfileConfig,
  ProjectItem,
  SectionVisibility,
  SkillGroup,
} from '../types/portfolio';

/**
 * ============================================================================
 *  PORTFOLIO TEMPLATE CONFIGURATION
 *  Edit this single file to customize your entire portfolio.
 *  All sections automatically adapt when items are added, edited, or left empty.
 * ============================================================================
 */

export const PROFILE: ProfileConfig = {
  // 1. Identity & Header
  name: 'Alex Rivera',
  initials: 'AR',
  role: 'Software Engineer & Product Builder',
  headline: 'Designing fast interfaces and reliable systems for the modern web.',
  statusBadge: 'Open to New Opportunities',
  location: 'Your City, Country',
  // Optional: set an IANA timezone like 'Asia/Yangon' or 'America/New_York' for tenure calculation.
  timezone: '',

  // 2. Theme Accent Color: 'indigo' | 'emerald' | 'amber' | 'rose' | 'sky'
  accentColor: 'indigo',

  // 3. Optional Local Assets (placed inside `public/`)
  // Drop `public/avatar.jpg` and set 'avatar.jpg' to display a profile photo instead of initials.
  avatarFileName: '',
  // Drop `public/resume.pdf` and set 'resume.pdf' to enable Resume download buttons.
  resumeFileName: '',

  // 4. Bio & Quick Highlights (About Section)
  aboutParagraphs: [
    'Replace this intro with 2-3 sentences about what you build, the stack you enjoy working with, and the kinds of problems you like solving.',
    'Whether you focus on frontend engineering, backend APIs, mobile apps, or product design, keep this concise so visitors immediately understand your strengths.',
  ],
  highlights: [
    {
      label: 'Experience',
      value: '2+ Years',
      detail: 'Web apps, APIs & tooling',
    },
    {
      label: 'Core Focus',
      value: 'Full-Stack',
      detail: 'TypeScript, React & Node.js',
    },
    {
      label: 'Approach',
      value: 'Craft & Speed',
      detail: 'Clean code & accessible UI',
    },
  ],

  // 5. Contact & Social Links
  // Replace placeholders below with your real details. Leave optional links as '' to hide them.
  email: 'alex.rivera@example.com',
  githubUrl: 'https://github.com/your-username',
  linkedinUrl: 'https://www.linkedin.com/in/your-profile',
  websiteUrl: '',
  twitterUrl: '',
};

/**
 * Toggle major sections on or off.
 * Tip: If an array (like EXPERIENCES) is empty [], that section hides automatically.
 */
export const SECTION_VISIBILITY: SectionVisibility = {
  projects: true,
  experience: true,
  skills: true,
  education: true,
  contact: true,
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'taskflow-workspace',
    title: 'TaskFlow — Collaborative Sprint Board',
    category: 'Full-Stack',
    badge: 'Featured · Open Source',
    featured: true,
    isConfidential: false,
    // Optional screenshot: put an image at `public/projects/taskflow.png` and set 'projects/taskflow.png'
    imageFileName: '',
    summary:
      'A lightweight issue tracker with keyboard shortcuts, drag-free priority queues, and instant offline-first state persistence.',
    problem:
      'Small engineering teams often find enterprise project tools slow and overloaded when they only need quick sprint visibility.',
    solution: [
      'Built a responsive React and TypeScript interface with keyboard-first navigation and optimistic UI updates.',
      'Designed a clean REST API layer with schema validation and role-based workspace permissions.',
      'Added dark mode support, accessible focus management, and automated unit tests for core state reducers.',
    ],
    outcomes: [
      'Reduced task triage flow to under 3 keystrokes with zero full-page reloads.',
      'Packaged with clean documentation and container scripts for 1-command local setup.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    repoUrl: 'https://github.com/your-username/taskflow',
    liveUrl: 'https://your-username.github.io/taskflow',
  },
  {
    id: 'pulse-metrics-ui',
    title: 'Pulse — API Latency & Uptime Monitor',
    category: 'Backend',
    badge: 'Live Tool',
    isConfidential: false,
    summary:
      'Automated endpoint health checker that aggregates response timings and dispatches webhook alerts on degradation.',
    problem:
      'Side projects and student services frequently go down silently without lightweight monitoring.',
    solution: [
      'Implemented scheduled health-check workers with configurable retry thresholds and rolling latency percentiles.',
      'Built a compact status dashboard displaying 24-hour uptime bars and incident timelines.',
    ],
    outcomes: [
      'Tracks 20+ endpoints on minimal server memory with clear Slack/Discord webhook alerts.',
    ],
    stack: ['Go', 'SQLite', 'Docker', 'REST API'],
    repoUrl: 'https://github.com/your-username/pulse-monitor',
  },
  {
    id: 'canvas-notes',
    title: 'SlateNotes — Markdown Knowledge Vault',
    category: 'Frontend',
    badge: 'UI & Design',
    isConfidential: false,
    summary:
      'Distraction-free Markdown editor with live split preview, instant full-text search, and local browser export.',
    problem:
      'Wanted a fast, zero-account scratchpad for organizing study notes and code snippets cleanly.',
    solution: [
      'Created a custom keyboard command palette and tag-based filtering powered by IndexedDB.',
      'Focused on crisp typography, print-friendly CSS stylesheets, and mobile readability.',
    ],
    outcomes: [
      'Loads instantaneously as a static PWA with 100% client-side privacy.',
    ],
    stack: ['TypeScript', 'Vite', 'Tailwind CSS', 'IndexedDB'],
    repoUrl: 'https://github.com/your-username/slatenotes',
  },
  {
    id: 'client-portal-nda',
    title: 'Enterprise Order & Inventory Portal',
    category: 'Full-Stack',
    badge: 'Client Work · NDA',
    isConfidential: true,
    summary:
      'Modernized an internal order fulfillment dashboard and reporting pipeline for a regional retail operations team.',
    problem:
      'Manual spreadsheet reconciliation caused delays across warehouse updates and weekly inventory audits.',
    solution: [
      'Developed structured web workflows for order verification, role-scoped approvals, and CSV/PDF exports.',
      'Optimized database queries and pagination to keep high-volume tables responsive.',
    ],
    outcomes: [
      'Streamlined daily operations while keeping proprietary business logic and schemas private.',
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'current-role',
    role: 'Software Engineer',
    company: 'Northstar Digital Studio',
    // companyUrl: 'https://company-website.com',
    employmentType: 'Full-Time',
    startYear: 2025,
    startMonth: 6,
    // Omit endYear/endMonth for your current position — duration updates automatically!
    location: 'Remote',
    summary:
      'Building customer-facing web applications, internal dashboards, and dependable backend integrations.',
    highlights: [
      'Shipped modular TypeScript frontend features and reusable UI components across core product pages.',
      'Designed REST endpoints, input validation schemas, and automated integration checks.',
      'Partnered with designers and product leads to simplify onboarding flows and improve page speed.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    id: 'previous-role',
    role: 'Junior Web Developer',
    company: 'Harbor Tech Labs',
    employmentType: 'Full-Time',
    startYear: 2024,
    startMonth: 1,
    endYear: 2025,
    endMonth: 5,
    location: 'Hybrid',
    summary:
      'Maintained legacy business tools, fixed production bugs, and migrated key screens to modern responsive layouts.',
    highlights: [
      'Refactored legacy forms into clean, accessible components with client- and server-side validation.',
      'Automated repetitive deployment steps using GitHub Actions workflows.',
    ],
    stack: ['JavaScript', 'HTML/CSS', 'SQL', 'GitHub Actions'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend & UI',
    description: 'Interfaces, design systems, and state management',
    items: [
      { name: 'React & Next.js', note: 'Primary' },
      { name: 'TypeScript', note: 'Primary' },
      { name: 'Tailwind CSS' },
      { name: 'HTML5 & Modern CSS' },
      { name: 'Accessibility (a11y)' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    description: 'APIs, data modeling, and application logic',
    items: [
      { name: 'Node.js / Express' },
      { name: 'Java / Spring Boot' },
      { name: 'PostgreSQL & SQL' },
      { name: 'REST API Design' },
      { name: 'Authentication & Security' },
    ],
  },
  {
    id: 'tooling',
    title: 'Tooling & Delivery',
    description: 'Testing, automation, and engineering workflows',
    items: [
      { name: 'Git & GitHub Actions' },
      { name: 'Vite & Modern Bundlers' },
      { name: 'Docker Basics' },
      { name: 'Automated Testing' },
    ],
  },
  {
    id: 'mobile-other',
    title: 'Additional Skills',
    description: 'Cross-platform and collaborative strengths',
    items: [
      { name: 'Figma & UI Prototyping' },
      { name: 'Flutter / React Native' },
      { name: 'Technical Documentation' },
      { name: 'AI-Assisted Workflows' },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'cs-degree',
    title: 'B.Sc. in Computer Science',
    institution: 'State University of Technology',
    location: 'City, Country',
    period: 'Graduated 2024',
    isInProgress: false,
    details:
      'Focused on software architecture, databases, algorithms, and human-computer interaction.',
  },
  {
    id: 'cloud-cert',
    title: 'Full-Stack Web Engineering Certificate',
    institution: 'Open Engineering Academy',
    period: 'Completed 2023',
    isInProgress: false,
    details:
      'Hands-on capstone covering TypeScript, REST services, relational modeling, and CI/CD deployment.',
  },
];

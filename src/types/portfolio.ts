export type Theme = 'light' | 'dark';

export type AccentColor = 'indigo' | 'emerald' | 'amber' | 'rose' | 'sky';

export interface ProfileHighlight {
  label: string;
  value: string;
  detail: string;
}

export interface ProfileConfig {
  name: string;
  initials: string;
  role: string;
  headline: string;
  statusBadge: string;
  location: string;
  /**
   * Optional IANA timezone (e.g. 'Asia/Yangon', 'America/Los_Angeles', 'UTC').
   * Leave empty to use the visitor's local browser clock for current-role duration.
   */
  timezone?: string;
  /**
   * Pick one of: 'indigo' | 'emerald' | 'amber' | 'rose' | 'sky'
   */
  accentColor: AccentColor;
  /**
   * Optional profile photo in `public/` (e.g. 'avatar.jpg'). Leave empty to show your initials badge.
   */
  avatarFileName?: string;
  /**
   * Optional resume PDF in `public/` (e.g. 'resume.pdf'). Leave empty to hide download buttons.
   */
  resumeFileName?: string;
  aboutParagraphs: string[];
  highlights: ProfileHighlight[];
  email: string;
  githubUrl?: string;
  linkedinUrl?: string;
  websiteUrl?: string;
  twitterUrl?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  badge: string;
  featured?: boolean;
  isConfidential?: boolean;
  /**
   * Optional preview screenshot in `public/projects/` (e.g. 'projects/taskflow.png').
   */
  imageFileName?: string;
  summary: string;
  problem: string;
  solution: string[];
  outcomes: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  employmentType?: string;
  startYear: number;
  startMonth: number;
  /**
   * Omit `endYear` and `endMonth` for a current role ("Present · auto-calculated duration").
   */
  endYear?: number;
  endMonth?: number;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  confidentialNote?: string;
}

export interface SkillItem {
  name: string;
  note?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  location?: string;
  period: string;
  isInProgress?: boolean;
  details: string;
}

export interface SectionVisibility {
  projects?: boolean;
  experience?: boolean;
  skills?: boolean;
  education?: boolean;
  contact?: boolean;
}

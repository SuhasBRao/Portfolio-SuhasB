export type ProjectCategory = 'All' | 'AI & Automation' | 'Sterling OMS' | 'Tooling' | 'Angular';

export interface StatItem {
  value: string;
  label: string;
}

export interface CaseStudy {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  tags: Exclude<ProjectCategory, 'All'>[];
  tech: string[];
  recognition?: string;
}

export interface ExperienceRole {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  focus: string[];
}

export interface CapabilityGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface RecognitionItem {
  id: string;
  place: string;
  event: string;
  date: string;
  project: string;
  tier: 'first' | 'award' | 'third';
}

export interface EducationInfo {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface ProfileInfo {
  name: string;
  title: string;
  company: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  avatarUrl: string;
  rotatingFocus: string[];
}

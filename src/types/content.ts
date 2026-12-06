import type { SectionId } from "../constants/sectionIds";

export interface ILink {
  label: string;
  href: string;
  isExternal: boolean;
}

export interface IDocumentLink {
  label: string;
  href: string;
}

export interface INavItem {
  label: string;
  targetId: SectionId;
}

export interface IProfile {
  name: string;
  role: string;
  headline: string;
  intro: string;
  skills: string[];
  links: ILink[];
  documents: IDocumentLink[];
}

export interface IExperience {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface IProject {
  id: string;
  name: string;
  period: string;
  problem: string;
  built: string;
  learned: string;
  stack: string[];
  imageSrc: string | null;
  imageAlt: string;
  demoUrl: string;
  githubUrl: string;
}

export interface IProjectCardLabels {
  problem: string;
  built: string;
  learned: string;
  demo: string;
  github: string;
  imagePlaceholder: string;
}

export interface IGrowthItem {
  title: string;
  description: string;
  link: ILink | null;
}

export interface ISiteContent {
  navItems: INavItem[];
  profile: IProfile;
  experiences: IExperience[];
  projects: IProject[];
  projectCardLabels: IProjectCardLabels;
  growth: IGrowthItem[];
  contactLinks: ILink[];
  copyright: string;
}

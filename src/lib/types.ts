export type ProjectCategory = "web" | "ai" | "robotics";

export interface Project {
  id: string;
  title: string;
  org?: string;
  description: string;
  stack: string[];
  category: ProjectCategory;
  /** Live site or repository. Omit when the project is private. */
  href?: string;
  /** Path under /public, omit to render the gradient fallback. */
  image?: string;
  featured?: boolean;
  badge?: string;
}

export interface Experience {
  id: string;
  role: string;
  org: string;
  location: string;
  period: string;
  points: string[];
  kind: "work" | "leadership" | "education";
}

export interface Award {
  id: string;
  title: string;
  issuer: string;
  year: string;
  highlight?: boolean;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface SocialLink {
  label: string;
  href: string;
}

export type ResearchKind = "paper" | "teaching" | "tooling" | "study";

export interface ResearchItem {
  id: string;
  title: string;
  kind: ResearchKind;
  org: string;
  description: string;
  tags: string[];
  href?: string;
  highlight?: boolean;
}

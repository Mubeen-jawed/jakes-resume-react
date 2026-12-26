export type Contact = {
  phone?: string;
  email?: string;
  linkedin?: string;
  github?: string;
  website?: string;
};

export type Education = {
  institution: string;
  degree: string;
  /** Field of study, if it isn't already part of `degree`. */
  major?: string;
  /** Display string such as "2018 – 2022". Used when start/end aren't set. */
  dates?: string;
  startDate?: string;
  endDate?: string;
  location?: string;
  gpa?: string;
};

export type Experience = {
  company: string;
  /** Optional link on the company name. */
  url?: string;
  role: string;
  dates?: string;
  startDate?: string;
  endDate?: string;
  location?: string;
  bullets: string[];
};

export type Project = {
  name: string;
  tech?: string;
  /** Single link. `github` and `liveDemo` take priority over it. */
  link?: string;
  github?: string;
  liveDemo?: string;
  bullets: string[];
};

export type Achievement = { title: string; description?: string; url?: string };

export type SkillGroup = { label: string; items: string[] };

export type SectionKey =
  | "education"
  | "experience"
  | "projects"
  | "achievements"
  | "skills";

export const DEFAULT_SECTION_ORDER: SectionKey[] = [
  "education",
  "experience",
  "projects",
  "achievements",
  "skills",
];

export type Resume = {
  name: string;
  contact?: Contact;
  education?: Education[];
  experience?: Experience[];
  projects?: Project[];
  achievements?: Achievement[];
  skills?: SkillGroup[];
  /** Reorder or hide sections. Defaults to DEFAULT_SECTION_ORDER. */
  sectionOrder?: SectionKey[];
};

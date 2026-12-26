export interface NavItem {
  id: string;
  label: string;
}

export interface SocialLink {
  id: "whatsapp" | "phone" | "email" | "instagram" | "linkedin";
  label: string;
  /** Leave null until the real profile URL is known; it is then shown as pending, not as a link. */
  href: string | null;
}

export interface ImageAsset {
  src: string;
  alt: string;
}

/** An area of a project screenshot, in the pixels of the original file. */
export interface CloseUp {
  x: number;
  y: number;
  width: number;
  height: number;
  /** Says what can be seen there, nothing more. */
  caption: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  /** Shown only when there is a named client. */
  client: string | null;
  summary: string;
  /** Parts of the work, shown as badges. */
  highlights: string[];
  /** What was personally done. */
  contribution: string;
  /** Confirmed technologies only. The row is left out while this is empty. */
  tech: string[];
  /** A 16:9 screenshot. */
  image: ImageAsset;
  /** Shown enlarged in the details view. */
  closeUps: CloseUp[];
  /** The colour this project gives to the light around it, as "r g b". */
  glow: string;
  /** Public URL, or null while there is nothing to link to. */
  url: string | null;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  includes: string[];
}

export interface ExperienceEntry {
  id: string;
  organisation: string;
  role: string;
  /** Employment and freelance work are presented differently. */
  kind: "employment" | "independent";
  /** Neutral wording. Add dates here only once they are confirmed. */
  status: string;
  description: string;
  focus: string[];
}

export type TechCategory = "Frontend" | "Backend" | "Database" | "Tools & DevOps";

export interface Technology {
  id: string;
  name: string;
  category: TechCategory;
  usage: string;
}

export interface TechnologyWithIcon extends Technology {
  path: string;
  color: string;
}

export interface LearningTrack {
  id: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  outcomes: string[];
}

export interface Testimonial {
  /** Null when the wording is withheld because it has not been approved. */
  quote: string | null;
  name: string;
  role: string;
  context: string;
  approved: boolean;
}

export interface Degree {
  institution: string;
  shortName: string;
  location: string;
  title: string;
  abbreviation: string;
  status: string;
}

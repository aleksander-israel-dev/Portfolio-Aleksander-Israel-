// Shapes of the data in portfolio.ts.
// You normally don't need to touch this file. If you add a NEW field here,
// you also need to show it somewhere in the components.

export type LinkType = "email" | "phone" | "linkedin" | "github" | "gitea" | "website" | "cv";

export type ContactLink = {
  type: LinkType;
  label: string; // text shown on the button, e.g. "LinkedIn"
  url: string; // full link. Leave "" to hide this button.
};

export type SpokenLanguage = {
  name: string; // e.g. "English"
  level: string; // e.g. "Native", "Fluent", "B2", "Learning"
};

export type SkillGroup = {
  title: string; // e.g. "Backend"
  note?: string; // small line under the title, e.g. "Comfortable with some guidance"
  skills: string[];
};

export type Experience = {
  role: string;
  place: string;
  period: string; // e.g. "2023 – 2024"
  points: string[];
};

export type ProjectStatus = "Completed" | "In progress" | "Graded" | "Personal";

export type Project = {
  slug: string; // used in the URL: /projects/<slug>. Lowercase, no spaces.
  title: string;
  tagline: string; // one short line for the card
  status: ProjectStatus;
  year: string;
  team?: string; // e.g. "Team of 3" or "Solo"
  stack: string[];
  overview: string; // a short paragraph for the detail page
  myPart: string[]; // what YOU built
  challenges?: string[]; // hard problems and how you solved them
  learned?: string[];
  repoUrl?: string; // leave "" or remove to hide
  demoUrl?: string; // leave "" or remove to hide
  featured?: boolean; // true = shown first, with a highlight
};

export type Portfolio = {
  name: string;
  nickname?: string;
  role: string;
  location: string;
  availability: string;
  photo?: string; // put a photo in /public and write "/me.jpg". Leave "" to show initials.
  heroLine: string; // the handwritten line in the about_me.txt window
  motto?: string;
  story: string[]; // About section, one string = one paragraph
  outsideCode: string[]; // small "Outside code" box in About
  highlights: { value: string; label: string }[];
  languages: SpokenLanguage[];
  skillGroups: SkillGroup[];
  experience: Experience[];
  education: Experience[];
  projects: Project[];
  links: ContactLink[];
  contactEmail: string; // used by the new_message.eml contact window
  contactSubject: string; // default subject in the contact window
  contactText: string;
};

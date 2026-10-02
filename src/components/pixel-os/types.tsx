export type AppType =
  | "about"
  | "skills"
  | "projects"
  | "timeline"
  | "contact"
  | "lock";

export interface AppDef {
  id: string;
  label: string;
  type: AppType;
  color: string;
  icon: string[];
}

export interface Portfolio {
  profile: {
    name: string;
    role: string;
    tagline: string;
    bio: string;
    facts: string[];
    lockNotice: { title: string; text: string };
  };
  apps: AppDef[];
  skills: { name: string; group: string; level: number }[];
  projects: {
    title: string;
    description: string;
    tags: string[];
    links: { label: string; url: string }[];
  }[];
  timeline: { period: string; title: string; place: string; text: string }[];
  contact: {
    label: string;
    value: string;
    url: string;
    color: string;
    icon: "mail" | "github" | "linkedin" | "upwork";
  }[];
}

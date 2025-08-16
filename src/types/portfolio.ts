export type Config = {
  fullName: string;
  intro: string;
  technologies: string[];
  githubUrl: string;
  aboutMe: AboutMe;
  experiences?: Experience[];
  skills: Skills;
  certifications?: Certification[];
  contactInfo: ContactInfo[];
  projects: Project[];
  socialLinks?: SocialLinks[];
};

export type AboutMe = {
  mainDescription: string;
  descriptions: string[];
  skillExpertise: { skill: string; percentage: number }[];
};

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string;
  technologies: string[];
};

export type Skills = {
  skillCategories: {
    title: string;
    skills: { name: string; level: number }[];
  }[];
  technologies: string[];
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  skills: string[];
  credentialUrl?: string;
  status: 'active' | 'expired';
};

export type ContactInfo = {
  title: string;
  value: string;
  action: string;
  href: string;
};

export type Project = {
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  date: string;
  status: 'completed' | 'in-progress' | 'maintenance';
  category: string;
};

export type SocialLinks = {
  name: string;
  href: string;
};

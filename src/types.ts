import { ReactNode } from "react";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  icon: ReactNode;
  color: string;
  image: string;
  detailImage: string;
  overview: string;
  highlights: string[];
  additionalFeatures: string[];
  technicalApproach: string;
  applications: string[];
  gallery?: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  description: string[];
  overview?: string;
  tech?: string[];
  contributions?: string[];
  responsibilities?: string[];
  achievements?: string[];
  skillsGained?: string[];
  detailedDescription?: string;
}

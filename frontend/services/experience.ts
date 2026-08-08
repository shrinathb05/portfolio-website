import experienceData from '@content/profile/experience.json';
import educationData from '@content/profile/education.json';

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  startDate: string;
  endDate: string;
  current: boolean;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  score: string;
  location: string;
}

export async function getExperience(): Promise<ExperienceItem[]> {
  return experienceData as ExperienceItem[];
}

export async function getEducation(): Promise<EducationItem[]> {
  return educationData as EducationItem[];
}

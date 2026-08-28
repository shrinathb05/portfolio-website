import profileData from '@content/profile/profile.json';
import summaryData from '@content/profile/summary.json';
import socialsData from '@content/profile/socials.json';
import seoData from '@content/profile/seo.json';

export interface Profile {
  name: string;
  headline: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  website: string;
  yearsOfExperience: number;
  currentCompany: string;
  currentRole: string;
  availableForHire: boolean;
}

export interface Summary {
  shortSummary: string;
  fullSummary: string;
  highlights: string[];
}

export interface Socials {
  linkedin: string;
  github: string;
  twitter: string;
  website: string;
}

export async function getProfile(): Promise<Profile> {
  return profileData as Profile;
}

export async function getSummary(): Promise<Summary> {
  return summaryData as Summary;
}

export async function getSocials(): Promise<Socials> {
  return socialsData as Socials;
}

export async function getSEO() {
  return seoData;
}

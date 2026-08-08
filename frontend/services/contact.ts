import contactData from '@content/profile/contact.json';
import socialsData from '@content/profile/socials.json';

export interface ContactData {
  email: string;
  location: string;
  availableForWork: boolean;
  preferredContactMethod: string;
  languages: string[];
  socials: {
    linkedin: string;
    github: string;
    twitter: string;
    website: string;
  };
}

export async function getContactData(): Promise<ContactData> {
  return {
    ...contactData,
    socials: socialsData,
  };
}

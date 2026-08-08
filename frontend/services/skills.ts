import skillsData from '@content/profile/skills.json';

export interface SkillCategory {
  id: string;
  category: string;
  skills: string[];
}

export interface SkillsData {
  operatingSystems: string[];
  cloudAndInfrastructure: string[];
  releaseManagement: string[];
  containersAndOrchestration: string[];
  versionControl: string[];
  cicdAutomation: string[];
  scripting: string[];
  databases: string[];
  securityAndQuality: string[];
  toolsAndAccess: string[];
  categories: SkillCategory[];
}

export async function getSkills(): Promise<SkillsData> {
  return skillsData as SkillsData;
}

import { getProfile, getSummary, Profile, Summary } from './profile';
import { getExperience, ExperienceItem } from './experience';
import { getSkills, SkillCategory } from './skills';

export interface StatItem {
  id: string;
  label: string;
  value: string;
  description: string;
}

export interface BlogPostPreview {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  slug: string;
}

export const MOCK_BLOG_POSTS: BlogPostPreview[] = [
  {
    id: 'blog-1',
    title: 'Zero-Failure Enterprise Release Engineering Across UAT, Prod & DR',
    excerpt: 'Key strategies for coordinating cross-functional teams, executing controlled ITIL RFC releases, and maintaining 100% SLA uptime.',
    date: 'Aug 04, 2026',
    readTime: '6 min read',
    category: 'Release Engineering',
    slug: 'zero-failure-enterprise-releases',
  },
  {
    id: 'blog-2',
    title: 'Automating Database Deployments Across Oracle, PostgreSQL, MySQL & MSSQL',
    excerpt: 'Best practices for schema migrations, datafix validation, rollback strategies, and post-release database verification.',
    date: 'Jul 28, 2026',
    readTime: '8 min read',
    category: 'Database Ops',
    slug: 'automating-database-deployments',
  },
  {
    id: 'blog-3',
    title: 'L2 Production Support: RCA Analysis & Bash Scripting Automation',
    excerpt: 'How shell scripting, FTP/SFTP report transfers, and cron job monitoring eliminate repetitive manual support tasks.',
    date: 'Jul 15, 2026',
    readTime: '5 min read',
    category: 'Production Operations',
    slug: 'production-support-bash-automation',
  },
];

export async function getHomePageData() {
  const [profile, summary, experienceData, skillsData] = await Promise.all([
    getProfile(),
    getSummary(),
    getExperience(),
    getSkills(),
  ]);

  const stats: StatItem[] = [
    {
      id: '1',
      label: 'Years Total Experience',
      value: `${profile.yearsOfExperience} Yrs`,
      description: 'Release Engineering, DevOps Automation, and L2 Production Support',
    },
    {
      id: '2',
      label: 'Release Experience',
      value: '2 Yrs',
      description: 'Enterprise BFSI UAT, Pre-Prod, Production, and DR deployments',
    },
    {
      id: '3',
      label: 'Production Support',
      value: '3 Yrs',
      description: 'L2 Support, 100% Uptime Management, SLA Incident Resolution',
    },
    {
      id: '4',
      label: 'Supported Databases',
      value: '4 DBs',
      description: 'Oracle, PostgreSQL, MySQL, MSSQL release management & SQL scripting',
    },
  ];

  return {
    profile,
    summary,
    stats,
    skills: skillsData.categories,
    experience: experienceData,
    posts: MOCK_BLOG_POSTS,
  };
}
export type { Profile, Summary, ExperienceItem, SkillCategory };

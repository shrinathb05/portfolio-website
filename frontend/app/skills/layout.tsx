import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DevOps & Technical Skills Matrix - Shrinath Bhosale',
  description:
    'Technical skill matrix of Shrinath Bhosale covering Release Engineering, CI/CD (Jenkins, HCL DevOps), Version Control (Git/GitHub), Scripting (Bash), Databases (PostgreSQL, Oracle), Cloud (AWS, Docker), and ITIL Incident Management.',
  alternates: {
    canonical: '/skills',
  },
  openGraph: {
    title: 'DevOps & Technical Skills Matrix - Shrinath Bhosale',
    description:
      'Release Engineering, CI/CD Pipelines, Linux Administration, SQL Databases, AWS Cloud, and ITIL Practices.',
    url: '/skills',
  },
};

export default function SkillsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

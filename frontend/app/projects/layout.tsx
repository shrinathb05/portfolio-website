import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DevOps & Technical Projects Showcase - Shrinath Bhosale',
  description:
    'Explore production projects built by Shrinath Bhosale — Enterprise CI/CD pipelines, automated database migration tools, L2 support scripts, and portfolio infrastructure.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: 'DevOps & Technical Projects Showcase - Shrinath Bhosale',
    description:
      'Explore enterprise CI/CD pipelines, automated database migration scripts, and production automation projects.',
    url: '/projects',
  },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

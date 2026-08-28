import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Shrinath Bhosale - Release Engineer & Production Support Specialist',
  description:
    'Learn about Shrinath Bhosale — 5 years IT experience (2 years Release Engineering & DevOps, 3 years L2 Production Support). Specializing in automated deployments, CI/CD, database migrations, and ITIL change management.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Shrinath Bhosale - Release Engineer & DevOps Specialist',
    description:
      '5 Years IT experience across enterprise BFSI release management, Jenkins pipelines, database scripts, and 24/7 production operations.',
    url: '/about',
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

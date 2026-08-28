import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Technical Blog & DevOps Articles - Shrinath Bhosale',
  description:
    'Technical articles, release engineering strategies, database deployment automation guides, and production support insights authored by Shrinath Bhosale.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Technical Blog & DevOps Articles - Shrinath Bhosale',
    description:
      'Release engineering strategies, database deployment automation, and production support insights.',
    url: '/blog',
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

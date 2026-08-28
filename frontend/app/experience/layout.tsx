import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Professional Experience & Career History - Shrinath Bhosale',
  description:
    'Detailed career history of Shrinath Bhosale — 5 years of IT experience including 2 years as Release Engineer (Jenkins, HCL DevOps, ITIL RFC/CAB) and 3 years in L2 Production Support.',
  alternates: {
    canonical: '/experience',
  },
  openGraph: {
    title: 'Professional Experience & Career History - Shrinath Bhosale',
    description:
      '5 Years IT Experience: 2 Years Release Engineering & DevOps, 3 Years L2 Production Support.',
    url: '/experience',
  },
};

export default function ExperienceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

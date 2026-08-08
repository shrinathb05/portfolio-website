import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Engineering Case Studies & RCA Investigations - Shrinath Bhosale',
  description:
    'Real-world DevOps engineering case studies and Root Cause Analysis (RCA) investigations by Shrinath Bhosale — Zero-failure BFSI releases, L2 support automation, and core banking uptime.',
  alternates: {
    canonical: '/problems',
  },
  openGraph: {
    title: 'Engineering Case Studies & RCA Investigations - Shrinath Bhosale',
    description:
      'Real-world DevOps engineering case studies and Root Cause Analysis (RCA) investigations.',
    url: '/problems',
  },
};

export default function ProblemsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

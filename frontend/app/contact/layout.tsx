import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact & Hire Shrinath Bhosale - Release Engineer',
  description:
    'Get in touch with Shrinath Bhosale for Release Engineering, DevOps automation, CI/CD pipeline optimization, or L2 production support opportunities.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact & Hire Shrinath Bhosale - Release Engineer',
    description:
      'Connect with Shrinath Bhosale for Release Engineering and DevOps automation consulting or full-time roles.',
    url: '/contact',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Certifications & Verified Credentials - Shrinath Bhosale',
  description:
    'Professional certifications and verified technical credentials of Shrinath Bhosale in DevOps, Cloud Infrastructure, Linux Systems, and Database Administration.',
  alternates: {
    canonical: '/certifications',
  },
  openGraph: {
    title: 'Certifications & Verified Credentials - Shrinath Bhosale',
    description:
      'Professional certifications and verified technical credentials in DevOps, Cloud, and Linux.',
    url: '/certifications',
  },
};

export default function CertificationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

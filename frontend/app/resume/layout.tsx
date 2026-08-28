import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Resume & Curriculum Vitae - Shrinath Bhosale',
  description:
    'Interactive & downloadable resume of Shrinath Bhosale — Release Engineer & DevOps Specialist with 5 years IT experience. Download official PDF resume.',
  alternates: {
    canonical: '/resume',
  },
  openGraph: {
    title: 'Resume & Curriculum Vitae - Shrinath Bhosale',
    description:
      'Interactive & downloadable resume of Shrinath Bhosale — Release Engineer & DevOps Specialist.',
    url: '/resume',
  },
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

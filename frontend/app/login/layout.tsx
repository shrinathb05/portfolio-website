import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Gateway Authentication - Shrinath Bhosale',
  description: 'Administrative portal sign-in page.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

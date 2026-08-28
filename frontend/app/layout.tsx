import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/providers/theme-provider';
import { ToastProvider } from '@/providers/toast-provider';
import { AuthProvider } from '@/contexts/auth-context';
import { ScrollToTop } from '@/components/ui/scroll-to-top';

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://shribhosale025.online';

export const viewport: Viewport = {
  themeColor: '#050816',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: 'Shrinath Bhosale - Release Engineer | DevOps & Production Support Specialist',
    template: '%s | Shrinath Bhosale',
  },
  description:
    'Portfolio of Shrinath Bhosale — Release Engineer with 5 years of IT experience across enterprise BFSI application releases, CI/CD automation pipelines, database deployments, and 24/7 production operations.',
  keywords: [
    'Release Engineer',
    'DevOps Engineer',
    'Production Support Specialist',
    'CI/CD Automation',
    'Jenkins',
    'HCL DevOps',
    'Git',
    'GitHub',
    'Linux',
    'Bash Scripting',
    'AWS',
    'Docker',
    'PostgreSQL',
    'Oracle DB',
    'ITIL RFC CAB',
  ],
  authors: [{ name: 'Shrinath Bhosale', url: appUrl }],
  creator: 'Shrinath Bhosale',
  publisher: 'Shrinath Bhosale',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Shrinath Bhosale - Release Engineer & DevOps Specialist',
    description:
      '5 Years IT Experience in Enterprise Release Engineering, CI/CD Pipelines, and 24/7 Production Support.',
    url: appUrl,
    siteName: 'Shrinath Bhosale Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Shrinath Bhosale - Release Engineer & DevOps Specialist',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shrinath Bhosale - Release Engineer & DevOps Specialist',
    description:
      '5 Years IT Experience in Enterprise Release Engineering, CI/CD Pipelines, and Production Operations.',
    images: ['/og-image.jpg'],
    creator: '@shrinathbhosale',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Shrinath Bhosale',
    jobTitle: 'Release Engineer & DevOps Specialist',
    url: appUrl,
    image: `${appUrl}/og-image.jpg`,
    sameAs: [
      'https://github.com/shrinathb05',
      'https://linkedin.com/in/shrinathbhosale',
    ],
    knowsAbout: [
      'Release Engineering',
      'DevOps Automation',
      'CI/CD Pipelines',
      'Jenkins',
      'HCL DevOps',
      'Linux Administration',
      'PostgreSQL',
      'Oracle DB',
      'ITIL Change Management',
    ],
    description:
      'Release Engineer with 5 years IT experience (2 years in Release Engineering & DevOps, 3 years in L2 Production Support).',
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Shrinath Bhosale Portfolio',
    url: appUrl,
    author: {
      '@type': 'Person',
      name: 'Shrinath Bhosale',
    },
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`dark ${plusJakartaSans.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          id="json-ld-person"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          id="json-ld-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200"
      >
        <ThemeProvider>
          <ToastProvider>
            <AuthProvider>
              {children}
              <ScrollToTop />
            </AuthProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/providers/theme-provider';
import { ToastProvider } from '@/providers/toast-provider';
import { AuthProvider } from '@/contexts/auth-context';

const geistSans = Geist({
  variable: '--font-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Shrinath Bhosale - Release Engineer | DevOps & Production Support Specialist',
  description: 'Portfolio of Shrinath Bhosale - Release Engineer with 5 years of IT experience across enterprise BFSI application releases, CI/CD automation pipelines, database deployments, and production operations.',
  keywords: ['Release Engineer', 'DevOps', 'Production Support', 'Jenkins', 'HCL DevOps', 'Linux', 'AWS', 'PostgreSQL', 'Oracle', 'ITIL', 'CAB'],
  authors: [{ name: 'Shrinath Bhosale' }],
  openGraph: {
    title: 'Shrinath Bhosale - Release Engineer | DevOps & Production Support Specialist',
    description: '5 Years IT Experience in Release Engineering, CI/CD Automation, and Production Operations.',
    type: 'website',
    url: 'https://github.com/shrinathb05',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200">
        <ThemeProvider>
          <ToastProvider>
            <AuthProvider>{children}</AuthProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

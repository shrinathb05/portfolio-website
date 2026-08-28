'use client';

import React from 'react';
import Link from 'next/link';
import {
  FileText,
  Download,
  Printer,
  Mail,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { ResponsiveHeader } from '@/components/layout/responsive-header';
import { ResponsiveFooter } from '@/components/layout/responsive-footer';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FadeUp, MagneticButton } from '@/components/animations/motion';
import { ParticleBackground } from '@/components/ui/particle-background';

export default function ResumePage() {
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200 print:bg-white print:text-black relative overflow-x-hidden">
      <div className="print:hidden">
        <ParticleBackground density="sparse" />
      </div>
      {/* Header - Hidden during print */}
      <div className="print:hidden">
        <ResponsiveHeader />
      </div>

      {/* Page Banner - Hidden during print */}
      <Section spacing="md" className="border-b border-slate-200/80 dark:border-white/[0.06] bg-radial-hero print:hidden">
        <Container size="xl">
          <div className="flex flex-col gap-3">
            <FadeUp delay={0.1}>
              <div className="flex items-center gap-2 font-mono text-xs">
                <Badge variant="primary" icon={<FileText className="h-3.5 w-3.5" />}>
                  CURRICULUM VITAE
                </Badge>
                <Badge variant="success" icon={<ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />}>
                  VERIFIED RELEASE ENGINEER
                </Badge>
              </div>
            </FadeUp>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <FadeUp delay={0.2}>
                  <Heading level={1} size="display" gradient>
                    Shrinath Bhosale
                  </Heading>
                </FadeUp>
                <FadeUp delay={0.3}>
                  <p className="mt-2 text-base md:text-lg text-[var(--muted)] max-w-2xl leading-relaxed">
                    Release Engineer | DevOps & Production Support Specialist (5 Years IT Experience)
                  </p>
                </FadeUp>
              </div>

              {/* Action Triggers */}
              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton>
                  <Button
                    href="/DevOpsEngineer.pdf"
                    download="Shrinath_Bhosale_Release_Engineer.pdf"
                    size="md"
                    leftIcon={<Download className="h-4 w-4" />}
                    className="shadow-xl shadow-indigo-500/25 font-bold"
                  >
                    Download PDF
                  </Button>
                </MagneticButton>

                <Button variant="outline" size="md" onClick={handlePrint} leftIcon={<Printer className="h-4 w-4" />} className="font-semibold">
                  Print Resume
                </Button>

                <Button href="/contact" variant="secondary" size="md" leftIcon={<Mail className="h-4 w-4" />} className="font-semibold">
                  Contact Me
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Main Resume Content Container */}
      <main className="flex-1 py-8 print:py-0">
        <Container size="xl">
          {/* Printable Document Paper Card */}
          <Card
            variant="default"
            className="p-6 md:p-12 space-y-8 print:bg-white print:border-none print:shadow-none print:p-0 print:m-0"
          >
            {/* Printable Header - Visible during print */}
            <div className="hidden print:block border-b pb-4 mb-6">
              <h1 className="text-2xl font-bold text-black">Shrinath Bhosale</h1>
              <p className="text-sm font-semibold text-gray-700">
                Release Engineer | DevOps & Production Support Specialist
              </p>
              <p className="text-xs text-gray-600 mt-1">
                Email: bhosaleshri05@gmail.com | Location: Dombivli, Thane, India | GitHub: github.com/shrinathb05
              </p>
            </div>

            {/* 1. Professional Summary */}
            <section className="space-y-3">
              <Heading level={2} size="h3" className="border-b border-slate-200/80 dark:border-white/[0.08] pb-2 print:text-black print:border-gray-300 font-mono text-sm uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Professional Summary
              </Heading>
              <p className="text-sm md:text-base text-[var(--muted)] leading-relaxed print:text-black">
                Release Engineer & DevOps Specialist with 5 years of IT experience (2 years in Release Engineering & DevOps, 3 years in L2 Production Support). Specializing in end-to-end automated deployment pipelines using Jenkins and HCL DevOps, ITIL Request for Change (RFC) & CAB governance, and multi-database execution across Oracle, PostgreSQL, MySQL, and MSSQL environments. Demonstrated record of zero critical release failures across UAT, Pre-Prod, Production, and Disaster Recovery (DR) clusters.
              </p>
            </section>

            {/* 2. Core Experience Summary */}
            <section className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/[0.08] pb-2 print:border-gray-300">
                <Heading level={2} size="h3" className="print:text-black font-mono text-sm uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Work Experience
                </Heading>
                <Link href="/experience" className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 hover:underline print:hidden flex items-center gap-1">
                  View Full Timeline <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              {/* Role 1 */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-bold text-base text-[var(--text)] print:text-black">
                    Release Engineer — Micropoint Computers Ltd (Client: L&T Finance)
                  </h3>
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-mono print:text-gray-600">
                    May 2024 – Present | Dombivli, Thane
                  </span>
                </div>
                <ul className="list-disc list-inside text-xs md:text-sm text-[var(--muted)] space-y-1 print:text-black">
                  <li>Managed end-to-end software releases for enterprise BFSI applications across UAT, Pre-Prod, Prod, and DR environments.</li>
                  <li>Executed automated CI/CD release pipelines using Jenkins, HCL DevOps, and version control in Git/GitHub.</li>
                  <li>Enforced ITIL Request for Change (RFC) and Change Advisory Board (CAB) compliance controls.</li>
                  <li>Validated database deployments and schema scripts across Oracle, PostgreSQL, MySQL, and MSSQL database engines.</li>
                </ul>
              </div>

              {/* Role 2 */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-bold text-base text-[var(--text)] print:text-black">
                    Technical Support Engineer (L2) — Clover InfoTech (Client: YES Bank)
                  </h3>
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-mono print:text-gray-600">
                    March 2023 – May 2024 | Dombivli, Thane
                  </span>
                </div>
                <ul className="list-disc list-inside text-xs md:text-sm text-[var(--muted)] space-y-1 print:text-black">
                  <li>Provided L2 production support for core banking applications under strict SLA guidelines.</li>
                  <li>Automated report transfers using Bash shell scripting and secure FTP/SFTP commands.</li>
                  <li>Executed SQL database verification queries and monitored cron jobs for continuous background processing.</li>
                </ul>
              </div>

              {/* Role 3 */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-bold text-base text-[var(--text)] print:text-black">
                    Assistant System Analyst — C-edge Technologies
                  </h3>
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-mono print:text-gray-600">
                    March 2021 – February 2023 | Dombivli, Thane
                  </span>
                </div>
                <ul className="list-disc list-inside text-xs md:text-sm text-[var(--muted)] space-y-1 print:text-black">
                  <li>Maintained 100% server uptime for BANCS24 core software applications.</li>
                  <li>Scheduled and monitored CA Autosys EOD/BOD batch jobs and performed log monitoring and space management.</li>
                  <li>Conducted Disaster Recovery (DR) drills and Root Cause Analysis (RCA) for operational stability.</li>
                </ul>
              </div>
            </section>

            {/* 3. Technical Skills Summary */}
            <section className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/[0.08] pb-2 print:border-gray-300">
                <Heading level={2} size="h3" className="print:text-black font-mono text-sm uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Technical Matrix
                </Heading>
                <Link href="/skills" className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 hover:underline print:hidden flex items-center gap-1">
                  View All Skills <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs md:text-sm">
                <div>
                  <span className="font-bold text-[var(--text)] block print:text-black">CI/CD & Release Tools:</span>
                  <span className="text-slate-600 dark:text-slate-400 font-mono text-xs print:text-gray-700">Jenkins, HCL DevOps, Git, GitHub, ITIL, CAB</span>
                </div>
                <div>
                  <span className="font-bold text-[var(--text)] block print:text-black">Databases & Querying:</span>
                  <span className="text-slate-600 dark:text-slate-400 font-mono text-xs print:text-gray-700">Oracle, PostgreSQL, MySQL, MSSQL, SQL</span>
                </div>
                <div>
                  <span className="font-bold text-[var(--text)] block print:text-black">Operating Systems & Scripting:</span>
                  <span className="text-slate-600 dark:text-slate-400 font-mono text-xs print:text-gray-700">Linux (Ubuntu), Unix, Bash Shell Scripting</span>
                </div>
                <div>
                  <span className="font-bold text-[var(--text)] block print:text-black">Operations & Access:</span>
                  <span className="text-slate-600 dark:text-slate-400 font-mono text-xs print:text-gray-700">CA Autosys, FTP/SFTP, ServiceDesk, WinSCP, Putty</span>
                </div>
              </div>
            </section>

            {/* 4. Education Summary */}
            <section className="space-y-3">
              <Heading level={2} size="h3" className="border-b border-slate-200/80 dark:border-white/[0.08] pb-2 print:text-black print:border-gray-300 font-mono text-sm uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Education
              </Heading>
              <div className="space-y-2 text-xs md:text-sm font-mono">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[var(--text)] print:text-black">Bachelor&apos;s of Computer Science</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold print:text-black">80.04%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-400 print:text-gray-700">12th HSC (Maharashtra State Board)</span>
                  <span className="text-slate-600 dark:text-slate-400 font-semibold print:text-gray-700">65.00%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-400 print:text-gray-700">10th SSC (Maharashtra State Board)</span>
                  <span className="text-slate-600 dark:text-slate-400 font-semibold print:text-gray-700">79.00%</span>
                </div>
              </div>
            </section>

            {/* Print Footer Action Bar - Hidden during print */}
            <div className="pt-6 border-t border-slate-200/80 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4 print:hidden font-mono">
              <Button
                href="/DevOpsEngineer.pdf"
                download="Shrinath_Bhosale_Release_Engineer.pdf"
                size="md"
                leftIcon={<Download className="h-4 w-4" />}
                className="font-bold shadow-lg shadow-indigo-500/25"
              >
                Download Official PDF
              </Button>

              <div className="flex items-center gap-3">
                <Button variant="outline" size="md" onClick={handlePrint} leftIcon={<Printer className="h-4 w-4" />}>
                  Print Layout
                </Button>
                <Button href="/" variant="ghost" size="md">
                  Back to Portfolio Home
                </Button>
              </div>
            </div>
          </Card>
        </Container>
      </main>

      {/* Footer - Hidden during print */}
      <div className="print:hidden">
        <ResponsiveFooter />
      </div>
    </div>
  );
}

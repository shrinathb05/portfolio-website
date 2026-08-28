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
              <Heading level={2} size="h3" className="border-b border-white/[0.08] pb-2 print:text-black print:border-gray-300 font-mono text-sm uppercase tracking-wider text-blue-400">
                Professional Summary
              </Heading>
              <p className="text-sm md:text-base text-[var(--muted)] leading-relaxed print:text-black">
                Release Engineer / DevOps Engineer with 5 years of IT experience, including 2+ years in enterprise CI/CD and Release Engineering within BFSI environments. Experienced in designing, building and maintaining CI/CD pipelines using Jenkins and HCL DevOps for multiple enterprise applications across DEV, UAT, Pre-Production, Production and DR environments. Hands-on experience with Docker, Kubernetes, Git/GitHub, Linux, Shell, SQL, database deployments and DevSecOps tools including SonarQube and Snyk. Strong experience in deployment automation, troubleshooting, release standardization and cross-functional collaboration.
              </p>
            </section>

            {/* 2. Core Experience Summary */}
            <section className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-2 print:border-gray-300">
                <Heading level={2} size="h3" className="print:text-black font-mono text-sm uppercase tracking-wider text-blue-400">
                  Work Experience
                </Heading>
                <Link href="/experience" className="text-xs font-mono font-semibold text-blue-400 hover:underline print:hidden flex items-center gap-1">
                  View Full Timeline <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              {/* Role 1 */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-bold text-base text-white print:text-black">
                    Release Engineer — Micropoint Computers Ltd (Client: L&T Finance)
                  </h3>
                  <span className="text-xs text-blue-400 font-mono print:text-gray-600">
                    May 2024 – Present | Navi Mumbai
                  </span>
                </div>
                <ul className="list-disc list-inside text-xs md:text-sm text-[var(--muted)] space-y-1.5 print:text-black">
                  <li>Manage end-to-end CI/CD and release lifecycle for enterprise BFSI applications including CYCLOPS, BMS, BrakeApp, Micro Loan and Personal Loan across DEV, UAT, Pre-Production, Production and DR environments.</li>
                  <li>Design, build, maintain and execute Jenkins and HCL DevOps CI/CD pipelines for application build, packaging, deployment and environment promotion.</li>
                  <li>Build and maintain deployment pipelines supporting Java WAR files, properties/configuration files, ZIP packages, Python applications and YAML-based deployments.</li>
                  <li>Designed and maintained CI/CD deployment pipelines for microservices-based applications using Docker and Kubernetes.</li>
                  <li>Support SonarQube and Snyk security/quality checks as part of application delivery workflows.</li>
                  <li>Performed database deployment activities across Oracle, PostgreSQL, MySQL and MSSQL, including validation and rollback planning.</li>
                  <li>Managed planned, emergency, hotfix and DR releases in BFSI environment while following ITIL, RFC and CAB processes.</li>
                </ul>
              </div>

              {/* Role 2 */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-bold text-base text-white print:text-black">
                    Technical Support Engineer — Clover InfoTech (Client: YES Bank)
                  </h3>
                  <span className="text-xs text-blue-400 font-mono print:text-gray-600">
                    March 2023 – May 2024 | Navi Mumbai
                  </span>
                </div>
                <ul className="list-disc list-inside text-xs md:text-sm text-[var(--muted)] space-y-1.5 print:text-black">
                  <li>Supported application release and deployment activities for banking applications across production environments.</li>
                  <li>Performed deployment validation, application startup checks and post-deployment monitoring to ensure successful releases.</li>
                  <li>Troubleshoot application and deployment issues, analyze logs and coordinate with application/infrastructure teams.</li>
                  <li>Developed Shell scripts to automate operational and deployment-related activities, reducing repetitive manual tasks.</li>
                  <li>Executed SQL queries and monitored cron jobs to validate application functionality and scheduled processes after deployments.</li>
                </ul>
              </div>

              {/* Role 3 */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-bold text-base text-white print:text-black">
                    Assistant System Analyst — C-edge Technologies
                  </h3>
                  <span className="text-xs text-blue-400 font-mono print:text-gray-600">
                    March 2021 – February 2023 | Thane
                  </span>
                </div>
                <ul className="list-disc list-inside text-xs md:text-sm text-[var(--muted)] space-y-1.5 print:text-black">
                  <li>Supported BANCS24 banking application operations, monitoring application health, services, logs, queues and transactions.</li>
                  <li>Managed and monitored EOD/BOD batch operations using CA Autosys.</li>
                  <li>Monitored and used Unix Shell scripts to restart application and system services.</li>
                  <li>Participated in DR drills and mock activities to validate disaster recovery readiness.</li>
                  <li>Performed production troubleshooting, RCA and preventive actions for recurring issues.</li>
                </ul>
              </div>
            </section>

            {/* 3. Technical Skills Summary */}
            <section className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-2 print:border-gray-300">
                <Heading level={2} size="h3" className="print:text-black font-mono text-sm uppercase tracking-wider text-blue-400">
                  Technical Matrix
                </Heading>
                <Link href="/skills" className="text-xs font-mono font-semibold text-blue-400 hover:underline print:hidden flex items-center gap-1">
                  View All Skills <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs md:text-sm">
                <div>
                  <span className="font-bold text-white block print:text-black">CI/CD & DevOps:</span>
                  <span className="text-[var(--muted)] font-mono text-xs print:text-gray-700">Jenkins, HCL DevOps, CI/CD Pipeline Design, Deployment Automation, Release Management</span>
                </div>
                <div>
                  <span className="font-bold text-white block print:text-black">Cloud & Containers:</span>
                  <span className="text-[var(--muted)] font-mono text-xs print:text-gray-700">AWS (EC2, S3, IAM, VPC, ELB), Docker, Kubernetes (Basic)</span>
                </div>
                <div>
                  <span className="font-bold text-white block print:text-black">DevSecOps & Quality:</span>
                  <span className="text-[var(--muted)] font-mono text-xs print:text-gray-700">SonarQube, Snyk, ITIL, RFC, CAB Governance</span>
                </div>
                <div>
                  <span className="font-bold text-white block print:text-black">Databases & Querying:</span>
                  <span className="text-[var(--muted)] font-mono text-xs print:text-gray-700">Oracle, PostgreSQL, MySQL, MSSQL, Database Deployments</span>
                </div>
                <div>
                  <span className="font-bold text-white block print:text-black">OS, Web & Scripting:</span>
                  <span className="text-[var(--muted)] font-mono text-xs print:text-gray-700">Linux/Unix (Ubuntu), Bash Scripting, YAML, Apache Tomcat, Nginx</span>
                </div>
                <div>
                  <span className="font-bold text-white block print:text-black">Tools & Operations:</span>
                  <span className="text-[var(--muted)] font-mono text-xs print:text-gray-700">CA Autosys, Git, GitHub, PAM, PuTTY, Jira, ServiceDesk</span>
                </div>
              </div>
            </section>

            {/* 4. Education Summary */}
            <section className="space-y-3">
              <Heading level={2} size="h3" className="border-b border-white/[0.08] pb-2 print:text-black print:border-gray-300 font-mono text-sm uppercase tracking-wider text-blue-400">
                Education
              </Heading>
              <div className="space-y-2 text-xs md:text-sm font-mono">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white print:text-black">Bachelor&apos;s of Computer Science (Maharashtra State Board)</span>
                  <span className="text-emerald-400 font-bold print:text-black">80.04%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[var(--muted)] print:text-gray-700">Higher Secondary (12th) – Maharashtra State Board</span>
                  <span className="text-[var(--muted)] font-semibold print:text-gray-700">65.00%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[var(--muted)] print:text-gray-700">Secondary School Certificate (10th) – Maharashtra State Board</span>
                  <span className="text-[var(--muted)] font-semibold print:text-gray-700">79.00%</span>
                </div>
              </div>
            </section>

            {/* Print Footer Action Bar - Hidden during print */}
            <div className="pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4 print:hidden font-mono">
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

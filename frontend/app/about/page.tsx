'use client';

import React, { useEffect, useState } from 'react';
import {
  User,
  GitBranch,
  ShieldCheck,
  Database,
  Terminal,
  Download,
  ArrowRight,
  Mail,
  BookOpen,
  Globe,
  Sparkles,
} from 'lucide-react';
import { ResponsiveHeader } from '@/components/layout/responsive-header';
import { ResponsiveFooter } from '@/components/layout/responsive-footer';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  FadeUp,
  StaggerContainer,
  StaggerItem,
  ScrollReveal,
  MagneticButton,
} from '@/components/animations/motion';
import { getProfile, getSummary, Profile, Summary } from '@/services/profile';
import { getEducation, EducationItem } from '@/services/experience';

import { ParticleBackground } from '@/components/ui/particle-background';
import { FloatingTerminal } from '@/components/ui/floating-terminal';

export default function AboutPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [education, setEducation] = useState<EducationItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [profileData, summaryData, eduData] = await Promise.all([
          getProfile(),
          getSummary(),
          getEducation(),
        ]);
        setProfile(profileData);
        setSummary(summaryData);
        setEducation(eduData);
      } catch (err) {
        console.error('Error loading about page data:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const focusAreas = [
    {
      id: 'focus-1',
      title: 'Release Lifecycle & Deployment Engine',
      description: 'End-to-end management of planned, emergency, and Disaster Recovery (DR) releases across UAT, Pre-Prod, and Production environments under strict ITIL, RFC, and CAB compliance.',
      icon: <GitBranch className="h-6 w-6 text-[var(--primary)]" />,
      badge: 'Release Engineering',
    },
    {
      id: 'focus-2',
      title: 'CI/CD Automation & Metadata Controls',
      description: 'Designing and executing automated release pipelines using Jenkins and HCL DevOps, version controlled via Git/GitHub, and managing Salesforce inbound change sets and metadata.',
      icon: <Terminal className="h-6 w-6 text-[var(--primary)]" />,
      badge: 'CI/CD & DevOps',
    },
    {
      id: 'focus-3',
      title: 'Multi-Database Release Operations',
      description: 'Database deployment validation, schema changes, datafix scripts, rollback planning, and post-release verification across MSSQL, MySQL, Oracle, and PostgreSQL.',
      icon: <Database className="h-6 w-6 text-[var(--secondary)]" />,
      badge: 'Database Ops',
    },
    {
      id: 'focus-4',
      title: 'L2 Production Support & Shell Scripting',
      description: 'Analyzing real-time production issues under strict SLAs, developing Linux Bash shell scripts for file transfers (FTP/SFTP), monitoring cron jobs, and RCA ticket resolution.',
      icon: <ShieldCheck className="h-6 w-6 text-amber-500" />,
      badge: 'Production Support',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200 relative overflow-x-hidden">
      <ParticleBackground density="standard" />
      {/* Header */}
      <ResponsiveHeader />

      {/* SECTION 1: HERO */}
      <Section spacing="lg" className="border-b border-slate-200/80 dark:border-white/[0.06] bg-radial-hero py-16 md:py-24">
        <Container size="xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column (7 Cols): About Content */}
            <div className="lg:col-span-7 flex flex-col items-start gap-5">
              <FadeUp delay={0.1}>
                <div className="flex items-center gap-2 font-mono text-xs">
                  <Badge variant="primary" icon={<User className="h-3.5 w-3.5" />}>
                    ABOUT SHRINATH BHOSALE
                  </Badge>
                  <Badge variant="success" icon={<span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(52,211,153,0.8)]" />}>
                    AVAILABLE FOR ROLES
                  </Badge>
                </div>
              </FadeUp>

              <FadeUp delay={0.2}>
                <Heading level={1} size="display" gradient className="tracking-tight leading-tight">
                  Release Engineer | DevOps & Production Support Specialist
                </Heading>
              </FadeUp>

              <FadeUp delay={0.3}>
                <p className="text-lg text-[var(--muted)] leading-relaxed font-normal">
                  {profile?.tagline || '5 Years of IT Experience in Enterprise Release Engineering, DevOps Automation, and Production Support.'}
                </p>
              </FadeUp>

              <FadeUp delay={0.4} className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
                <MagneticButton>
                  <Button
                    href="/DevOpsEngineer.pdf"
                    download="Shrinath_Bhosale_Release_Engineer.pdf"
                    size="md"
                    leftIcon={<Download className="h-4 w-4" />}
                    className="font-bold shadow-lg shadow-indigo-500/25"
                  >
                    Download Resume
                  </Button>
                </MagneticButton>
                <Button href="/experience" variant="secondary" size="md" rightIcon={<ArrowRight className="h-4 w-4" />} className="font-bold">
                  View Career Timeline
                </Button>
                <Button href="mailto:bhosaleshri05@gmail.com" variant="outline" size="md" leftIcon={<Mail className="h-4 w-4 text-blue-500 dark:text-blue-400" />} className="font-semibold">
                  Contact Email
                </Button>
              </FadeUp>
            </div>

            {/* Right Column (5 Cols): Floating Developer Terminal Window */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <FloatingTerminal />
            </div>
          </div>
        </Container>
      </Section>

      {/* SECTION 2: PROFESSIONAL STORY */}
      <Section id="story" spacing="md" className="border-b border-slate-200/80 dark:border-white/[0.06]">
        <Container size="xl">
          <ScrollReveal>
            <div className="flex flex-col gap-3 mb-10">
              <Badge variant="secondary" className="w-fit font-mono">PROFESSIONAL BACKGROUND</Badge>
              <Heading level={2} size="h2" gradient>
                Proven Track Record in Enterprise Systems
              </Heading>
            </div>
          </ScrollReveal>

          {isLoading ? (
            <div className="space-y-4 max-w-3xl">
              <Skeleton shape="text" className="w-full h-5" />
              <Skeleton shape="text" className="w-5/6 h-5" />
              <Skeleton shape="text" className="w-4/5 h-5" />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left 2 Cols: Story Paragraphs */}
              <div className="lg:col-span-2 space-y-6 text-base text-[var(--muted)] leading-relaxed">
                <p className="p-5 rounded-2xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] text-[var(--text)] font-medium backdrop-blur-md">
                  {summary?.fullSummary}
                </p>
                <p>
                  Specializing in mission-critical deployments for enterprise Banking, Financial Services, and Insurance (BFSI) applications, I manage zero-failure releases across UAT, Pre-Production, Production, and Disaster Recovery (DR) environments. My operational foundation enforces strict compliance with ITIL, RFC (Request for Change), and CAB (Change Advisory Board) standards.
                </p>
                <p>
                  In addition to release coordination, I possess extensive experience in database release operations across Oracle, PostgreSQL, MySQL, and MSSQL. By leveraging Bash shell scripting, automated cron job monitoring, and CI/CD pipelines in Jenkins and HCL DevOps, I streamline release promotions while minimizing downtime and operational risk.
                </p>
              </div>

              {/* Right Col: Key Highlights List */}
              <div className="space-y-4">
                <h3 className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono">
                  Core Highlights
                </h3>
                <div className="flex flex-col gap-3">
                  {summary?.highlights.map((highlight, index) => (
                    <Card key={index} variant="default" className="p-4 flex items-start gap-3">
                      <div className="h-6 w-6 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold font-mono border border-emerald-500/30">
                        ✓
                      </div>
                      <p className="text-xs md:text-sm text-[var(--text)] font-medium leading-normal">
                        {highlight}
                      </p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Container>
      </Section>

      {/* SECTION 3: PROFESSIONAL FOCUS AREAS */}
      <Section id="focus" spacing="md" className="border-b border-slate-200/80 dark:border-white/[0.06] bg-slate-50/50 dark:bg-white/[0.01]">
        <Container size="xl">
          <ScrollReveal>
            <div className="flex flex-col gap-3 mb-12">
              <Badge variant="primary" className="w-fit font-mono">CORE DOMAINS</Badge>
              <Heading level={2} size="h2" gradient>
                Areas of Professional Focus
              </Heading>
              <p className="text-sm md:text-base text-[var(--muted)] max-w-2xl">
                Technical domain expertise demonstrated across client deployments at L&T Finance and YES Bank.
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {focusAreas.map((area) => (
              <StaggerItem key={area.id}>
                <Card variant="default" isHoverable className="p-6 flex flex-col justify-between h-full transition-all duration-200">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="p-3 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08]">
                        {area.icon}
                      </div>
                      <Badge variant="outline" className="font-mono text-xs">{area.badge}</Badge>
                    </div>
                    <h3 className="font-bold text-lg text-[var(--text)]">{area.title}</h3>
                    <p className="text-sm text-[var(--muted)] leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </Section>

      {/* SECTION 4: EDUCATION & LANGUAGES */}
      <Section id="education" spacing="md" className="border-b border-slate-200/80 dark:border-white/[0.06]">
        <Container size="xl">
          <ScrollReveal>
            <div className="flex flex-col gap-3 mb-10">
              <Badge variant="secondary" className="w-fit font-mono">ACADEMIC & SKILLS</Badge>
              <Heading level={2} size="h2" gradient>
                Education & Languages
              </Heading>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Education Items */}
            {education.map((edu) => (
              <Card key={edu.id} variant="default" className="p-6 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/[0.04] text-blue-600 dark:text-blue-400 border border-slate-200 dark:border-white/[0.08]">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-[var(--text)]">{edu.degree}</h3>
                    <p className="text-xs text-[var(--muted)]">{edu.institution}</p>
                  </div>
                </div>
                <div className="mt-2 pt-3 border-t border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between text-xs font-mono">
                  <span className="text-[var(--muted)]">{edu.location}</span>
                  <Badge variant="success">{edu.score}</Badge>
                </div>
              </Card>
            ))}

            {/* Languages Card */}
            <Card variant="default" className="p-6 flex flex-col justify-between">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/[0.04] text-cyan-600 dark:text-cyan-400 border border-slate-200 dark:border-white/[0.08]">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-[var(--text)]">Languages Spoken</h3>
                    <p className="text-xs text-[var(--muted)]">Multilingual Communication</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-3 font-mono text-xs">
                  <Badge variant="primary">English</Badge>
                  <Badge variant="secondary">Hindi</Badge>
                  <Badge variant="outline">Marathi</Badge>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      {/* SECTION 5: CAREER NAVIGATION CTA */}
      <Section spacing="lg" className="bg-gradient-to-b from-transparent to-[var(--background)]">
        <Container size="lg">
          <Card variant="glass" className="p-8 md:p-12 text-center flex flex-col items-center gap-6 relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-radial-hero" />
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-violet-600 text-white flex items-center justify-center font-bold shadow-xl shadow-indigo-500/30 border border-white/20 relative z-10">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <Heading level={2} size="h1" gradient className="relative z-10">
              Explore Full Engineering Profile
            </Heading>
            <p className="text-base text-[var(--muted)] max-w-xl leading-relaxed relative z-10">
              Inspect career timelines, complete technical skill categories, or review enterprise release projects.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mt-2 font-mono text-xs relative z-10">
              <Button href="/experience" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />} className="font-bold shadow-xl shadow-indigo-500/25">
                View Experience
              </Button>
              <Button href="/skills" variant="secondary" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />} className="font-bold">
                View Skills
              </Button>
              <Button href="/projects" variant="outline" size="lg" rightIcon={<ArrowRight className="h-4 w-4 text-blue-500 dark:text-blue-400" />} className="font-semibold">
                View Projects
              </Button>
            </div>
          </Card>
        </Container>
      </Section>

      {/* Footer */}
      <ResponsiveFooter />
    </div>
  );
}

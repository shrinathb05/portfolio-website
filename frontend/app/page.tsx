'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Download,
  ArrowRight,
  ChevronDown,
  Cloud,
  GitBranch,
  Activity,
  Database,
  Terminal,
  ExternalLink,
  Code2,
  Share2,
  Clock,
  Sparkles,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Server,
  Zap,
  Layers,
  Cpu,
} from 'lucide-react';
import { ResponsiveHeader } from '@/components/layout/responsive-header';
import { ResponsiveFooter } from '@/components/layout/responsive-footer';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  FadeUp,
  ScrollReveal,
  StaggerScrollContainer,
  StaggerScrollItem,
  MagneticButton,
} from '@/components/animations/motion';
import { getHomePageData, StatItem, SkillCategory, ExperienceItem, BlogPostPreview } from '@/services/home';
import { getFeaturedProjects, Project } from '@/services/projects';

import { ParticleBackground } from '@/components/ui/particle-background';

export default function HomePage() {
  const [stats, setStats] = useState<StatItem[]>([]);
  const [skills, setSkills] = useState<SkillCategory[]>([]);
  const [experience, setExperience] = useState<ExperienceItem[]>([]);
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPostPreview[]>([]);

  useEffect(() => {
    async function loadData() {
      try {
        const [homeData, projectsData] = await Promise.all([
          getHomePageData(),
          getFeaturedProjects(),
        ]);
        setStats(homeData.stats);
        setSkills(homeData.skills);
        setExperience(homeData.experience);
        setBlogPosts(homeData.posts);
        setFeaturedProjects(projectsData);
      } catch (err) {
        console.error('Error fetching home page data:', err);
      }
    }
    loadData();
  }, []);

  const getSkillIcon = (id: string) => {
    switch (id) {
      case 'release-devops': return <GitBranch className="h-5 w-5 text-[var(--accent)]" />;
      case 'cloud-containers': return <Cloud className="h-5 w-5 text-[var(--primary)]" />;
      case 'databases-scripting': return <Database className="h-5 w-5 text-indigo-400" />;
      case 'security-tools': return <Activity className="h-5 w-5 text-[var(--success)]" />;
      default: return <Terminal className="h-5 w-5 text-[var(--primary)]" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200 selection:bg-[var(--primary)] selection:text-[#080B12] relative overflow-x-hidden">
      <ParticleBackground density="hero" />
      {/* Header */}
      {/* Header */}
      <ResponsiveHeader />

      {/* SECTION 1: HERO */}
      <Section spacing="lg" className="relative overflow-hidden border-b border-white/[0.06] py-20 lg:py-28 bg-radial-hero">
        {/* Ambient Glows */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-32 -right-32 h-[550px] w-[550px] rounded-full bg-blue-600/[0.08] blur-[140px]" />
          <div className="absolute top-1/3 -left-32 h-[450px] w-[450px] rounded-full bg-purple-600/[0.07] blur-[130px]" />
        </div>

        <Container size="xl" className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col items-start gap-6">
              {/* Status Pill */}
              <FadeUp delay={0.1}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] backdrop-blur-md text-xs font-mono text-blue-300 shadow-[0_4px_20px_0_rgba(0,0,0,0.3)]">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
                  <span>Available for DevOps Engineer & SRE role</span>
                </div>
              </FadeUp>

              {/* Main Headline */}
              <FadeUp delay={0.2}>
                <Heading level={1} size="display" gradient className="tracking-tight leading-[1.08]">
                  Release Engineer & DevOps Production Specialist
                </Heading>
              </FadeUp>

              {/* Description */}
              <FadeUp delay={0.3}>
                <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-2xl font-normal">
                  5+ years of IT experience specializing in enterprise UAT, Pre-Production, Production, and DR deployments. Experienced in planned and emergency releases, CI/CD automation pipelines, database release management, and ITIL compliance.
                </p>
              </FadeUp>

              {/* Hero CTA Buttons */}
              <FadeUp delay={0.4} className="mt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto">
                <MagneticButton className="w-full sm:w-auto">
                  <Button
                    href="/DevOpsEngineer.pdf"
                    download="Shrinath_Bhosale_Release_Engineer.pdf"
                    size="lg"
                    leftIcon={<Download className="h-4 w-4" />}
                    className="w-full sm:w-auto shadow-xl shadow-indigo-500/25 font-bold justify-center"
                  >
                    Download Resume
                  </Button>
                </MagneticButton>

                <MagneticButton className="w-full sm:w-auto">
                  <Button
                    href="/projects"
                    variant="secondary"
                    size="lg"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                    className="w-full sm:w-auto font-bold justify-center"
                  >
                    View Projects
                  </Button>
                </MagneticButton>

                <Button
                  href="mailto:bhosaleshri05@gmail.com"
                  variant="outline"
                  size="lg"
                  leftIcon={<Mail className="h-4 w-4 text-blue-400" />}
                  className="w-full sm:w-auto font-semibold justify-center"
                >
                  Contact Me
                </Button>
              </FadeUp>
            </div>

            {/* Right Column: PRODUCTION ENVIRONMENT Visual Panel */}
            <div className="lg:col-span-5">
              <FadeUp delay={0.3}>
                <div className="rounded-2xl border border-slate-200/90 dark:border-white/[0.12] bg-white/90 dark:bg-[#070b18]/80 p-6 backdrop-blur-2xl shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)] ring-1 ring-inset ring-slate-900/[0.04] dark:ring-white/[0.08] relative overflow-hidden">
                  
                  {/* Decorative Scanline Header */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200/80 dark:border-white/[0.08]">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <span className="h-3 w-3 rounded-full bg-rose-500/90 shadow-[0_0_6px_rgba(244,63,94,0.6)]" />
                        <span className="h-3 w-3 rounded-full bg-amber-400/90 shadow-[0_0_6px_rgba(251,191,36,0.6)]" />
                        <span className="h-3 w-3 rounded-full bg-emerald-400/90 shadow-[0_0_6px_rgba(52,211,153,0.6)]" />
                      </div>
                      <span className="font-mono text-xs text-slate-600 dark:text-slate-400 ml-2">PROD-ENV-CONTROL</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-700 dark:text-emerald-400 font-bold shadow-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse shadow-[0_0_4px_rgba(52,211,153,0.8)]" />
                      <span>● SYSTEM HEALTHY</span>
                    </div>
                  </div>

                  {/* Environment Metrics Grid */}
                  <div className="space-y-2.5 font-mono text-xs">
                    <div className="p-3 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between hover:border-blue-500/30 transition-colors backdrop-blur-sm">
                      <div className="flex items-center gap-2.5">
                        <Zap className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                        <span className="text-slate-800 dark:text-slate-200 font-semibold">Deployment</span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-bold text-[11px]">SUCCESS</span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between hover:border-blue-500/30 transition-colors backdrop-blur-sm">
                      <div className="flex items-center gap-2.5">
                        <Server className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                        <span className="text-slate-800 dark:text-slate-200 font-semibold">API Gateways</span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-bold text-[11px]">HEALTHY</span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between hover:border-blue-500/30 transition-colors backdrop-blur-sm">
                      <div className="flex items-center gap-2.5">
                        <Database className="h-4 w-4 text-purple-500 dark:text-purple-400" />
                        <span className="text-slate-800 dark:text-slate-200 font-semibold">Databases</span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-bold text-[11px]">CONNECTED</span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between hover:border-blue-500/30 transition-colors backdrop-blur-sm">
                      <div className="flex items-center gap-2.5">
                        <GitBranch className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                        <span className="text-slate-800 dark:text-slate-200 font-semibold">CI/CD (Jenkins / HCL)</span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-bold text-[11px]">ACTIVE</span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between hover:border-blue-500/30 transition-colors backdrop-blur-sm">
                      <div className="flex items-center gap-2.5">
                        <Activity className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                        <span className="text-slate-800 dark:text-slate-200 font-semibold">ITIL RFC / CAB</span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-bold text-[11px]">VERIFIED</span>
                    </div>
                  </div>

                  {/* Panel Footer */}
                  <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> 100% Release Success Rate
                    </span>
                    <span>BFSI Compliant</span>
                  </div>

                </div>
              </FadeUp>
            </div>

          </div>

          {/* Scroll Indicator */}
          <div className="mt-16 flex justify-center">
            <Link href="#about" aria-label="Scroll to About Section">
              <div className="flex flex-col items-center gap-2 text-xs text-[var(--muted)] hover:text-[var(--primary)] transition-colors cursor-pointer group font-mono">
                <span className="tracking-widest uppercase">EXPLORE EXPERTISE</span>
                <ChevronDown className="h-4 w-4 animate-bounce text-[var(--primary)]" />
              </div>
            </Link>
          </div>
        </Container>
      </Section>

      {/* SECTION 2: ABOUT PREVIEW */}
      <Section id="about" spacing="md" className="border-b border-slate-200/80 dark:border-white/[0.06] relative">
        <ScrollReveal>
          <div className="flex flex-col gap-3 mb-12">
            <Badge variant="accent" className="w-fit font-mono">ABOUT EXPERTISE</Badge>
            <Heading level={2} size="h2" gradient>
              Release Engineering & Production Operations
            </Heading>
            <p className="text-sm md:text-base text-[var(--muted)] max-w-2xl leading-relaxed">
              5 years of IT experience (2 years in Release Engineering DevOps and 3 years in Production Support), specializing in UAT, Pre-Production, Production, and DR zero-failure deployments.
            </p>
          </div>
        </ScrollReveal>

        {/* Statistics Grid */}
        <StaggerScrollContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <StaggerScrollItem key={stat.id}>
              <Card variant="default" isHoverable className="p-6 flex flex-col gap-2 group transition-all duration-200">
                <span className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-600 dark:from-blue-400 dark:via-indigo-300 dark:to-violet-400 tracking-tight font-mono">
                  {stat.value}
                </span>
                <h4 className="font-bold text-base text-[var(--text)] mt-1 group-hover:text-blue-500 transition-colors">{stat.label}</h4>
                <p className="text-xs text-[var(--muted)] leading-relaxed">{stat.description}</p>
              </Card>
            </StaggerScrollItem>
          ))}
        </StaggerScrollContainer>
      </Section>

      {/* SECTION 3: SKILLS & CI/CD PIPELINE FLOW */}
      <Section id="skills" spacing="md" className="border-b border-slate-200/80 dark:border-white/[0.06] bg-slate-50/50 dark:bg-white/[0.01]">
        <ScrollReveal>
          <div className="flex flex-col gap-3 mb-10">
            <Badge variant="primary" className="w-fit font-mono">AUTOMATION PIPELINE</Badge>
            <Heading level={2} size="h2" gradient>
              CI/CD Pipeline & Technical Domains
            </Heading>
            <p className="text-sm md:text-base text-[var(--muted)] max-w-2xl leading-relaxed">
              Visual automated deployment pipeline and core technical competency matrix across release engineering and infrastructure.
            </p>
          </div>
        </ScrollReveal>

        {/* VISUAL CI/CD PIPELINE FLOW UI PANEL */}
        <ScrollReveal className="mb-12">
          <div className="p-6 md:p-8 rounded-2xl border border-slate-200/90 dark:border-white/[0.1] bg-white/90 dark:bg-[#070b18]/80 backdrop-blur-2xl shadow-lg dark:shadow-[0_16px_40px_0_rgba(0,0,0,0.4)] ring-1 ring-inset ring-slate-900/[0.04] dark:ring-white/[0.06]">
            <h4 className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
              <Cpu className="h-4 w-4 text-blue-500 dark:text-blue-400" /> Visual Release Flow
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center font-mono">
              <div className="p-3.5 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] hover:border-blue-500/30 flex flex-col items-center gap-1.5 transition-colors">
                <GitBranch className="h-5 w-5 text-blue-500 dark:text-blue-400" />
                <span className="text-xs font-bold text-[var(--text)]">Git Push</span>
                <span className="text-[10px] text-[var(--muted)]">Feature Commit</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] hover:border-amber-500/30 flex flex-col items-center gap-1.5 transition-colors">
                <Zap className="h-5 w-5 text-amber-500 dark:text-amber-400" />
                <span className="text-xs font-bold text-[var(--text)]">Build</span>
                <span className="text-[10px] text-[var(--muted)]">Artifact Comp.</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] hover:border-emerald-500/30 flex flex-col items-center gap-1.5 transition-colors">
                <CheckCircle2 className="h-5 w-5 text-emerald-500 dark:text-emerald-400" />
                <span className="text-xs font-bold text-[var(--text)]">Test ✓</span>
                <span className="text-[10px] text-[var(--muted)]">Automated Suite</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] hover:border-indigo-500/30 flex flex-col items-center gap-1.5 transition-colors">
                <Layers className="h-5 w-5 text-indigo-500 dark:text-indigo-400" />
                <span className="text-xs font-bold text-[var(--text)]">Artifact</span>
                <span className="text-[10px] text-[var(--muted)]">Nexus Repo</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] hover:border-purple-500/30 flex flex-col items-center gap-1.5 transition-colors">
                <Server className="h-5 w-5 text-purple-500 dark:text-purple-400" />
                <span className="text-xs font-bold text-[var(--text)]">Deploy</span>
                <span className="text-[10px] text-[var(--muted)]">ITIL RFC Pass</span>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex flex-col items-center gap-1.5 text-emerald-700 dark:text-emerald-400 shadow-sm">
                <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-xs font-bold">Production ✓</span>
                <span className="text-[10px] font-semibold">Live & Monitored</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Skill Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((category) => (
            <Card key={category.id} variant="default" isHoverable className="p-6 transition-all duration-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08]">
                  {getSkillIcon(category.id)}
                </div>
                <div>
                  <h3 className="font-bold text-base text-[var(--text)]">{category.category}</h3>
                  <span className="text-[10px] text-blue-600 dark:text-blue-400 font-mono font-semibold uppercase tracking-wider">{category.skills.length} Skills</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {category.skills.map((skill, idx) => (
                  <Badge key={idx} variant="outline" size="sm" className="font-mono text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* SECTION 4: PROBLEMS / RCA VISUAL CARD */}
      <Section id="problems" spacing="md" className="border-b border-slate-200/80 dark:border-white/[0.06]">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <Badge variant="accent" className="w-fit font-mono mb-3">INCIDENT ANALYSIS</Badge>
              <Heading level={2} size="h2" gradient>
                Production RCA & Emergency Resolutions
              </Heading>
              <p className="text-sm text-[var(--muted)] mt-1">
                Real-world incident management, root cause analysis, and production resolution case studies.
              </p>
            </div>
            <Button href="/problems" variant="outline" rightIcon={<ArrowRight className="h-4 w-4 text-blue-500 dark:text-blue-400" />}>
              Explore RCA Case Studies
            </Button>
          </div>
        </ScrollReveal>

        {/* RCA Incident Visual Demo Card */}
        <ScrollReveal>
          <div className="p-6 md:p-8 rounded-2xl border border-rose-500/30 bg-white/90 dark:bg-[#080c1a]/85 backdrop-blur-2xl shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)] ring-1 ring-inset ring-rose-500/10 terminal-scanline">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-white/[0.08]">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded bg-rose-500/15 dark:bg-rose-500/20 text-rose-700 dark:text-rose-400 font-mono font-bold text-xs border border-rose-500/30">INCIDENT #014</span>
                <h3 className="font-mono font-bold text-base text-[var(--text)]">Production Deployment Configuration Mismatch</h3>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="text-rose-600 dark:text-rose-400 font-bold">SEVERITY: HIGH</span>
                <span className="px-2.5 py-1 rounded bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-bold border border-emerald-500/30">RESOLVED</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 font-mono text-xs">
              <div className="p-4 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08]">
                <span className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider block mb-1">Root Cause</span>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">Schema migration version mismatch during off-peak database patch deployment.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08]">
                <span className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider block mb-1">Resolution Strategy</span>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">Automated rollback to previous stable tag + schema sync correction via CLI.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08]">
                <span className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider block mb-1">Post-Mortem & Impact</span>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">0% Data Loss. Pre-flight verification checklist updated in Jenkins pipeline.</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Section>

      {/* SECTION 5: EXPERIENCE TIMELINE PREVIEW */}
      <Section id="experience" spacing="md" className="border-b border-slate-200/80 dark:border-white/[0.06] bg-slate-50/50 dark:bg-white/[0.01]">
        <ScrollReveal>
          <div className="flex flex-col gap-3 mb-12">
            <Badge variant="accent" className="w-fit font-mono">CAREER HISTORY</Badge>
            <Heading level={2} size="h2" gradient>
              Professional Experience Timeline
            </Heading>
            <p className="text-sm text-[var(--muted)]">
              5 years of IT experience — 2 years in Release Engineering DevOps & 3 years in L2 Production Support.
            </p>
          </div>
        </ScrollReveal>

        <StaggerScrollContainer className="space-y-6">
          {experience.map((exp) => (
            <StaggerScrollItem key={exp.id}>
              <Card variant="default" isHoverable className="p-6 md:p-8 transition-all duration-200">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-white/[0.08] pb-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-extrabold text-lg text-[var(--text)]">{exp.role}</h3>
                      <Badge variant="primary" size="sm">{exp.location}</Badge>
                    </div>
                    <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-0.5">{exp.company}</p>
                  </div>
                  <Badge variant="outline" className="w-fit font-mono text-blue-600 dark:text-blue-400">
                    {exp.period}
                  </Badge>
                </div>

                <ul className="space-y-2 text-xs md:text-sm text-[var(--muted)] leading-relaxed list-disc list-inside">
                  {exp.highlights.map((pt, idx) => (
                    <li key={idx} className="marker:text-blue-500">{pt}</li>
                  ))}
                </ul>
              </Card>
            </StaggerScrollItem>
          ))}
        </StaggerScrollContainer>
      </Section>

      {/* SECTION 6: FEATURED PROJECTS PREVIEW */}
      <Section id="projects" spacing="md" className="border-b border-slate-200/80 dark:border-white/[0.06]">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <Badge variant="accent" className="w-fit font-mono mb-3">CASE STUDIES</Badge>
              <Heading level={2} size="h2">
                Featured Engineering Projects
              </Heading>
              <p className="text-sm text-[var(--muted)] mt-1">
                Production-tested cloud infrastructure, design systems, and automated pipelines.
              </p>
            </div>
            <Button href="/projects" variant="outline" rightIcon={<ArrowRight className="h-4 w-4 text-blue-500 dark:text-blue-400" />}>
              Explore All Projects ({featuredProjects.length}+)
            </Button>
          </div>
        </ScrollReveal>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((project) => (
            <Card key={project.id} variant="default" isHoverable className="p-6 md:p-8 flex flex-col justify-between transition-all duration-200">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <Badge variant="primary" size="sm">{project.category}</Badge>
                </div>
                <h3 className="font-extrabold text-xl text-[var(--text)] mb-2 group-hover:text-blue-500 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs md:text-sm text-[var(--muted)] leading-relaxed mb-6">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((tech, idx) => (
                    <Badge key={idx} variant="outline" size="sm" className="font-mono text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between">
                <Button href="/projects" variant="ghost" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5 text-blue-500 dark:text-blue-400" />}>
                  View Details
                </Button>
                <Button href={project.githubUrl} target="_blank" rel="noreferrer" variant="outline" size="icon" aria-label="GitHub Source">
                  <Code2 className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* SECTION 7: LATEST BLOG PREVIEW */}
      <Section id="blog" spacing="md" className="border-b border-slate-200/80 dark:border-white/[0.06] bg-slate-50/50 dark:bg-white/[0.01]">
        <ScrollReveal>
          <div className="flex flex-col gap-3 mb-12">
            <Badge variant="primary" className="w-fit font-mono">TECHNICAL PUBLICATIONS</Badge>
            <Heading level={2} size="h2" gradient>
              Latest Articles & Insights
            </Heading>
            <p className="text-sm text-[var(--muted)]">
              In-depth articles covering Kubernetes internals, Terraform IaC patterns, and telemetry architecture.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Card key={post.id} variant="default" isHoverable className="p-6 flex flex-col justify-between transition-all duration-200">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant="outline" size="sm" className="font-mono text-[10px]">{post.category}</Badge>
                  <span className="text-xs text-[var(--muted)] flex items-center gap-1 font-mono">
                    <Clock className="h-3 w-3 text-blue-500 dark:text-blue-400" /> {post.readTime}
                  </span>
                </div>
                <h3 className="font-extrabold text-base text-[var(--text)] leading-snug hover:text-blue-500 transition-colors">
                  {post.title}
                </h3>
                <p className="text-xs text-[var(--muted)] mt-2 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between text-xs text-[var(--muted)] font-mono">
                <span>{post.date}</span>
                <Link href={`/blog/${post.slug}`}>
                  <span className="text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1 hover:underline cursor-pointer">
                    Read Post <ExternalLink className="h-3 w-3" />
                  </span>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* SECTION 8: CALL TO ACTION */}
      <Section id="contact" spacing="lg" className="bg-gradient-to-b from-transparent to-[var(--background)]">
        <Container size="lg">
          <Card variant="glass" className="p-8 md:p-14 text-center flex flex-col items-center gap-6 relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-radial-hero" />

            <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 text-white flex items-center justify-center font-bold shadow-xl shadow-indigo-500/30 border border-white/20 relative z-10">
              <Sparkles className="h-7 w-7 text-white" />
            </div>
            <Heading level={2} size="h1" gradient className="relative z-10">
              Let&apos;s Build Something Great Together
            </Heading>
            <p className="text-base md:text-lg text-[var(--muted)] max-w-2xl leading-relaxed relative z-10">
              Available for Release Engineering, DevOps, and Production Support roles. Let&apos;s discuss how I can contribute to your team.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mt-2 relative z-10">
              <a href="mailto:bhosaleshri05@gmail.com">
                <MagneticButton>
                  <Button
                    size="lg"
                    leftIcon={<Mail className="h-5 w-5" />}
                    className="shadow-xl shadow-indigo-500/25 font-bold"
                  >
                    Get In Touch
                  </Button>
                </MagneticButton>
              </a>

              <a href="https://www.linkedin.com/in/shrinathbhosale05" target="_blank" rel="noreferrer">
                <Button variant="secondary" size="lg" leftIcon={<Share2 className="h-5 w-5" />} className="font-bold">
                  LinkedIn Profile
                </Button>
              </a>

              <a href="https://github.com/shrinathb05" target="_blank" rel="noreferrer">
                <Button variant="outline" size="lg" leftIcon={<Code2 className="h-5 w-5 text-blue-500 dark:text-blue-400" />} className="font-semibold">
                  GitHub Portfolio
                </Button>
              </a>
            </div>
          </Card>
        </Container>
      </Section>

      {/* FOOTER */}
      <ResponsiveFooter />
    </div>
  );
}

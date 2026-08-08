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
  StaggerContainer,
  StaggerItem,
  ScrollReveal,
  MagneticButton,
  FloatingCard,
} from '@/components/animations/motion';
import { getHomePageData, StatItem, SkillCategory, ExperienceItem, BlogPostPreview } from '@/services/home';
import { getFeaturedProjects, Project } from '@/services/projects';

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
      case 'databases-scripting': return <Database className="h-5 w-5 text-purple-400" />;
      case 'security-tools': return <Activity className="h-5 w-5 text-emerald-400" />;
      default: return <Terminal className="h-5 w-5 text-cyan-400" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200 selection:bg-[var(--primary)] selection:text-white">
      {/* Header */}
      <ResponsiveHeader />

      {/* SECTION 1: HERO */}
      <Section spacing="lg" className="relative overflow-hidden border-b border-[var(--border)]/60 py-24 md:py-36">
        {/* Glowing Background Orbs */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-32 -right-32 h-[550px] w-[550px] rounded-full bg-[var(--primary)]/15 blur-[140px] animate-pulse" />
          <div className="absolute top-1/3 -left-32 h-[450px] w-[450px] rounded-full bg-[var(--accent)]/15 blur-[120px]" />
          <div className="absolute bottom-10 right-1/4 h-[300px] w-[300px] rounded-full bg-purple-600/10 blur-[100px]" />
        </div>

        <Container size="xl" className="relative">
          <div className="flex flex-col items-start gap-6 max-w-4xl">
            {/* Status Pill */}
            <FadeUp delay={0.1}>
              <Badge
                variant="accent"
                icon={<span className="h-2 w-2 rounded-full bg-[var(--accent)] animate-ping" />}
                className="py-1.5 px-3.5 text-xs shadow-md shadow-[var(--accent)]/10 backdrop-blur-md"
              >
                Available for Release Engineering & DevOps Roles
              </Badge>
            </FadeUp>

            {/* Main Headline */}
            <FadeUp delay={0.2}>
              <Heading level={1} size="display" gradient className="tracking-tight leading-[1.06]">
                Release Engineer & DevOps Production Specialist
              </Heading>
            </FadeUp>

            {/* Tagline & Short Intro */}
            <FadeUp delay={0.3}>
              <p className="text-lg md:text-xl text-[var(--muted)] leading-relaxed max-w-3xl font-normal">
                5+ years of IT experience specializing in enterprise UAT, Pre-Production, Production, and DR deployments. Experienced in planned and emergency releases, CI/CD automation pipelines, database release management, and ITIL compliance.
              </p>
            </FadeUp>

            {/* Hero CTA Buttons */}
            <FadeUp delay={0.4} className="mt-4 flex flex-wrap items-center gap-4">
              <a href="/DevOpsEngineer.pdf" download="Shrinath_Bhosale_Release_Engineer.pdf">
                <MagneticButton>
                  <Button
                    size="lg"
                    leftIcon={<Download className="h-4 w-4" />}
                    className="shadow-xl shadow-[var(--primary)]/30"
                  >
                    Download Resume
                  </Button>
                </MagneticButton>
              </a>

              <Link href="/projects">
                <MagneticButton>
                  <Button
                    variant="secondary"
                    size="lg"
                    rightIcon={<ArrowRight className="h-4 w-4 text-[var(--accent)]" />}
                  >
                    View Projects
                  </Button>
                </MagneticButton>
              </Link>

              <a href="mailto:bhosaleshri05@gmail.com">
                <Button
                  variant="outline"
                  size="lg"
                  leftIcon={<Mail className="h-4 w-4 text-[var(--primary)]" />}
                >
                  Contact Me
                </Button>
              </a>
            </FadeUp>
          </div>

          {/* Floating Showcase Card */}
          <div className="mt-16 hidden lg:block">
            <FloatingCard className="w-full">
              <div className="rounded-2xl border border-[var(--primary)]/30 bg-[var(--card)]/90 p-6 backdrop-blur-xl shadow-2xl shadow-[var(--primary)]/10 flex items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-[var(--primary)] to-[var(--accent)] text-white flex items-center justify-center font-bold shadow-lg shadow-[var(--primary)]/30">
                    <ShieldCheck className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-base text-[var(--text)]">Enterprise BFSI Release Engine</h4>
                    <p className="text-xs text-[var(--muted)]">Zero Critical Failures Across Production & DR Deployments</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Badge variant="outline" className="border-[var(--primary)]/30 text-[var(--primary)]">ITIL & CAB Compliant</Badge>
                  <Badge variant="outline" className="border-[var(--accent)]/30 text-[var(--accent)]">Jenkins & HCL DevOps</Badge>
                  <Badge variant="success">100% Release Success</Badge>
                </div>
              </div>
            </FloatingCard>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-16 flex justify-center">
            <Link href="#about" aria-label="Scroll to About Section">
              <div className="flex flex-col items-center gap-2 text-xs text-[var(--muted)] hover:text-[var(--accent)] transition-colors cursor-pointer group">
                <span className="font-semibold tracking-wide">Explore Expertise</span>
                <ChevronDown className="h-4 w-4 animate-bounce text-[var(--accent)]" />
              </div>
            </Link>
          </div>
        </Container>
      </Section>

      {/* SECTION 2: ABOUT PREVIEW */}
      <Section id="about" spacing="md" className="border-b border-[var(--border)]/60">
        <ScrollReveal>
          <div className="flex flex-col gap-3 mb-12">
            <Badge variant="accent" className="w-fit">About Expertise</Badge>
            <Heading level={2} size="h2" gradient>
              Release Engineering & Production Operations
            </Heading>
            <p className="text-sm md:text-base text-[var(--muted)] max-w-2xl leading-relaxed">
              5 years of IT experience (2 years in Release Engineering DevOps and 3 years in Production Support), specializing in UAT, Pre-Production, Production, and DR zero-failure deployments.
            </p>
          </div>
        </ScrollReveal>

        {/* Statistics Grid */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <StaggerItem key={stat.id}>
              <Card variant="default" isHoverable className="p-6 flex flex-col gap-2 group border-[var(--border)] hover:border-[var(--primary)]/40 transition-all duration-300">
                <span className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] tracking-tight">
                  {stat.value}
                </span>
                <h4 className="font-bold text-base text-[var(--text)] mt-1 group-hover:text-[var(--primary)] transition-colors">{stat.label}</h4>
                <p className="text-xs text-[var(--muted)] leading-relaxed">{stat.description}</p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-10 flex justify-start">
          <Link href="/projects">
            <Button variant="outline" rightIcon={<ArrowRight className="h-4 w-4 text-[var(--accent)]" />}>
              Learn More About Architecture Projects
            </Button>
          </Link>
        </div>
      </Section>

      {/* SECTION 3: SKILLS PREVIEW */}
      <Section id="skills" spacing="md" className="border-b border-[var(--border)]/60 bg-[var(--surface)]">
        <ScrollReveal>
          <div className="flex flex-col gap-3 mb-12">
            <Badge variant="primary" className="w-fit">Core Competencies</Badge>
            <Heading level={2} size="h2">
              Technical Domain Matrix
            </Heading>
            <p className="text-sm md:text-base text-[var(--muted)] max-w-2xl">
              Comprehensive technical capabilities across Cloud Native Ecosystems, Infrastructure as Code, CI/CD Pipelines, and High-Throughput Databases.
            </p>
          </div>
        </ScrollReveal>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((category) => (
            <Card key={category.id} variant="default" isHoverable className="p-6 flex flex-col gap-4 border-[var(--border)] hover:border-[var(--accent)]/40 transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-[var(--primary)]/10 border border-[var(--primary)]/20 shrink-0">
                  {getSkillIcon(category.id)}
                </div>
                <h3 className="font-extrabold text-base text-[var(--text)]">{category.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {category.skills.map((skill, idx) => (
                  <Badge key={idx} variant="outline" size="sm" className="hover:border-[var(--accent)]/40 hover:text-[var(--accent)] transition-colors">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* SECTION 4: EXPERIENCE TIMELINE PREVIEW */}
      <Section id="experience" spacing="md" className="border-b border-[var(--border)]/60">
        <ScrollReveal>
          <div className="flex flex-col gap-3 mb-12">
            <Badge variant="accent" className="w-fit">Career Journey</Badge>
            <Heading level={2} size="h2" gradient>
              Engineering Experience Timeline
            </Heading>
            <p className="text-sm md:text-base text-[var(--muted)] max-w-2xl">
              Proven track record of driving DevOps transformations and building cloud platforms at top engineering organizations.
            </p>
          </div>
        </ScrollReveal>

        {/* Vertical Timeline */}
        <div className="relative pl-6 md:pl-8 border-l-2 border-[var(--primary)]/30 flex flex-col gap-10">
          {experience.map((item) => (
            <div key={item.id} className="relative flex flex-col gap-3 group">
              {/* Timeline Dot */}
              <div className="absolute -left-[31px] md:-left-[39px] top-1.5 h-4 w-4 rounded-full border-2 border-[var(--primary)] bg-[var(--background)] group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] transition-all duration-300 shadow-md shadow-[var(--primary)]/40" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <h3 className="font-bold text-lg text-[var(--text)] group-hover:text-[var(--primary)] transition-colors">{item.role}</h3>
                  <span className="text-sm font-semibold text-[var(--accent)]">{item.company}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" size="sm">{item.period}</Badge>
                  <span className="text-xs text-[var(--muted)]">{item.location}</span>
                </div>
              </div>

              <div className="text-sm text-[var(--muted)] leading-relaxed max-w-3xl flex flex-col gap-1.5">
                {item.highlights.map((highlight, hIdx) => (
                  <p key={hIdx}>• {highlight}</p>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {item.technologies.map((tech, i) => (
                  <Badge key={i} variant="outline" size="sm">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* SECTION 5: FEATURED PROJECTS PREVIEW */}
      <Section id="projects-preview" spacing="md" className="border-b border-[var(--border)]/60 bg-[var(--surface)]">
        <ScrollReveal>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
            <div>
              <Badge variant="success" className="w-fit mb-2">Selected Works</Badge>
              <Heading level={2} size="h2">
                Featured Engineering Projects
              </Heading>
              <p className="text-sm text-[var(--muted)] mt-1">
                Production-tested cloud infrastructure, design systems, and automated pipelines.
              </p>
            </div>
            <Link href="/projects">
              <Button variant="outline" rightIcon={<ArrowRight className="h-4 w-4 text-[var(--accent)]" />}>
                Explore All Projects ({featuredProjects.length}+)
              </Button>
            </Link>
          </div>
        </ScrollReveal>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <Card key={project.id} variant="default" isHoverable className="p-6 flex flex-col justify-between border-[var(--border)] hover:border-[var(--primary)]/50 transition-all duration-300">
              <div>
                {/* Image Illustration Placeholder */}
                <div className="h-48 w-full rounded-2xl bg-gradient-to-br from-[var(--surface)] via-[var(--background)] to-[var(--surface)] border border-[var(--border)] flex items-center justify-center relative overflow-hidden mb-5 group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[var(--primary)]/10 to-[var(--accent)]/10 opacity-50 group-hover:opacity-100 transition-opacity" />
                  <div className="flex flex-col items-center gap-2 text-[var(--muted)] z-10">
                    <Code2 className="h-10 w-10 text-[var(--accent)] group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-mono font-bold text-[var(--text)]">{project.category}</span>
                  </div>
                  {project.isFeatured && (
                    <Badge variant="primary" size="sm" className="absolute top-3 right-3 shadow-md shadow-[var(--primary)]/30">
                      Featured
                    </Badge>
                  )}
                </div>

                <h3 className="font-extrabold text-lg text-[var(--text)] tracking-tight hover:text-[var(--primary)] transition-colors">{project.title}</h3>
                <p className="text-sm text-[var(--muted)] mt-2 line-clamp-3 leading-relaxed">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {project.technologies.slice(0, 4).map((tech, idx) => (
                    <Badge key={idx} variant="outline" size="sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between">
                <Link href="/projects">
                  <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5 text-[var(--accent)]" />}>
                    View Details
                  </Button>
                </Link>
                <a href={project.githubUrl} target="_blank" rel="noreferrer">
                  <Button variant="outline" size="icon" aria-label="GitHub Source">
                    <Code2 className="h-4 w-4" />
                  </Button>
                </a>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* SECTION 6: LATEST BLOG PREVIEW */}
      <Section id="blog" spacing="md" className="border-b border-[var(--border)]/60">
        <ScrollReveal>
          <div className="flex flex-col gap-3 mb-12">
            <Badge variant="secondary" className="w-fit">Technical Publications</Badge>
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
            <Card key={post.id} variant="default" isHoverable className="p-6 flex flex-col justify-between border-[var(--border)] hover:border-[var(--accent)]/40 transition-all duration-300">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant="outline" size="sm">{post.category}</Badge>
                  <span className="text-xs text-[var(--muted)] flex items-center gap-1">
                    <Clock className="h-3 w-3 text-[var(--accent)]" /> {post.readTime}
                  </span>
                </div>
                <h3 className="font-extrabold text-base text-[var(--text)] leading-snug hover:text-[var(--primary)] transition-colors">
                  {post.title}
                </h3>
                <p className="text-xs text-[var(--muted)] mt-2 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--muted)]">
                <span>{post.date}</span>
                <Link href={`/blog/${post.slug}`}>
                  <span className="text-[var(--accent)] font-bold flex items-center gap-1 hover:underline cursor-pointer">
                    Read Post <ExternalLink className="h-3 w-3" />
                  </span>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* SECTION 7: CALL TO ACTION */}
      <Section id="contact" spacing="lg" className="bg-gradient-to-b from-[var(--surface)] to-[var(--background)]">
        <Container size="lg">
          <Card variant="glass" className="p-8 md:p-14 text-center flex flex-col items-center gap-6 border-[var(--primary)]/30 relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[var(--primary)]/10 via-transparent to-[var(--accent)]/10" />

            <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-[var(--primary)] to-[var(--accent)] text-white flex items-center justify-center font-bold shadow-xl shadow-[var(--primary)]/30 relative z-10">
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
                    className="shadow-xl shadow-[var(--primary)]/30"
                  >
                    Get In Touch
                  </Button>
                </MagneticButton>
              </a>

              <a href="https://www.linkedin.com/in/shrinathbhosale05" target="_blank" rel="noreferrer">
                <Button variant="secondary" size="lg" leftIcon={<Share2 className="h-5 w-5 text-[var(--accent)]" />}>
                  LinkedIn Profile
                </Button>
              </a>

              <a href="https://github.com/shrinathb05" target="_blank" rel="noreferrer">
                <Button variant="outline" size="lg" leftIcon={<Code2 className="h-5 w-5 text-[var(--primary)]" />}>
                  GitHub Portfolio
                </Button>
              </a>
            </div>
          </Card>
        </Container>
      </Section>

      {/* SECTION 8: PREMIUM FOOTER */}
      <ResponsiveFooter />
    </div>
  );
}

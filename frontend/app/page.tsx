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
      case 'release-devops': return <GitBranch className="h-5 w-5 text-emerald-500" />;
      case 'cloud-containers': return <Cloud className="h-5 w-5 text-blue-500" />;
      case 'databases-scripting': return <Database className="h-5 w-5 text-rose-500" />;
      case 'security-tools': return <Activity className="h-5 w-5 text-amber-500" />;
      default: return <Terminal className="h-5 w-5 text-indigo-500" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200">
      {/* Header */}
      <ResponsiveHeader />

      {/* SECTION 1: HERO */}
      <Section spacing="lg" className="relative overflow-hidden border-b border-[var(--border)] bg-gradient-to-b from-[var(--surface)] via-[var(--background)] to-[var(--background)] py-20 md:py-32">
        {/* Subtle Animated Background Elements */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-[var(--primary)]/10 blur-[120px]" />
          <div className="absolute top-1/2 -left-40 h-[400px] w-[400px] rounded-full bg-[var(--accent)]/10 blur-[100px]" />
        </div>

        <Container size="xl" className="relative">
          <div className="flex flex-col items-start gap-6 max-w-4xl">
            {/* Status Pill */}
            <FadeUp delay={0.1}>
              <Badge
                variant="success"
                icon={<span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />}
                className="py-1 px-3 text-xs shadow-sm"
              >
                Available for Release Engineering & DevOps Roles
              </Badge>
            </FadeUp>

            {/* Main Headline */}
            <FadeUp delay={0.2}>
              <Heading level={1} size="display" gradient className="tracking-tight leading-[1.08]">
                Release Engineer | DevOps & Production Support Specialist
              </Heading>
            </FadeUp>

            {/* Tagline & Short Intro */}
            <FadeUp delay={0.3}>
              <p className="text-lg md:text-xl text-[var(--muted)] leading-relaxed max-w-3xl">
                Release Engineer with 5 years of IT experience, specializing in UAT, Pre-Production, Production, and DR deployments. Experienced in planned and emergency releases, CI/CD automation pipelines, database release management, and ITIL compliance.
              </p>
            </FadeUp>

            {/* Hero CTA Buttons */}
            <FadeUp delay={0.4} className="mt-4 flex flex-wrap items-center gap-4">
              <a href="/DevOpsEngineer.pdf" download="Shrinath_Bhosale_Release_Engineer.pdf">
                <MagneticButton>
                  <Button
                    size="lg"
                    leftIcon={<Download className="h-4 w-4" />}
                  >
                    Download Resume
                  </Button>
                </MagneticButton>
              </a>

              <Link href="/projects">
                <Button
                  variant="secondary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  View Projects
                </Button>
              </Link>

              <a href="mailto:bhosaleshri05@gmail.com">
                <Button
                  variant="outline"
                  size="lg"
                  leftIcon={<Mail className="h-4 w-4" />}
                >
                  Contact Me
                </Button>
              </a>
            </FadeUp>
          </div>

          {/* Floating Card Showcase Element */}
          <div className="mt-16 hidden lg:block">
            <FloatingCard className="w-full">
              <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)]/80 p-6 backdrop-blur-xl shadow-2xl flex items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center font-bold">
                    <GitBranch className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[var(--text)]">Enterprise BFSI Release Engine</h4>
                    <p className="text-xs text-[var(--muted)]">Zero Critical Failures Across Prod & DR Deployments</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline">ITIL & CAB Compliant</Badge>
                  <Badge variant="outline">Jenkins & HCL DevOps</Badge>
                  <Badge variant="success">100% Release Success</Badge>
                </div>
              </div>
            </FloatingCard>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-16 flex justify-center">
            <Link href="#about" aria-label="Scroll to About Section">
              <div className="flex flex-col items-center gap-2 text-xs text-[var(--muted)] hover:text-[var(--text)] transition-colors cursor-pointer">
                <span>Explore Experience</span>
                <ChevronDown className="h-4 w-4 animate-bounce text-[var(--primary)]" />
              </div>
            </Link>
          </div>
        </Container>
      </Section>

      {/* SECTION 2: ABOUT PREVIEW */}
      <Section id="about" spacing="md" className="border-b border-[var(--border)]">
        <ScrollReveal>
          <div className="flex flex-col gap-3 mb-12">
            <Badge variant="primary" className="w-fit">About Expertise</Badge>
            <Heading level={2} size="h2">
              Release Engineering & Production Operations
            </Heading>
            <p className="text-sm md:text-base text-[var(--muted)] max-w-2xl">
              Release Engineer with 5 years of IT experience (2 years in Release Engineering DevOps and 3 years in Production Support), specializing in UAT, Pre-Production, Production, and DR zero-failure deployments.
            </p>
          </div>
        </ScrollReveal>

        {/* Statistics Grid */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <StaggerItem key={stat.id}>
              <Card variant="default" isHoverable className="p-6 flex flex-col gap-2">
                <span className="text-4xl md:text-5xl font-black text-[var(--primary)] tracking-tight">
                  {stat.value}
                </span>
                <h4 className="font-bold text-base text-[var(--text)] mt-1">{stat.label}</h4>
                <p className="text-xs text-[var(--muted)] leading-relaxed">{stat.description}</p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-10 flex justify-start">
          <Link href="/projects">
            <Button variant="outline" rightIcon={<ArrowRight className="h-4 w-4" />}>
              Learn More About Architecture Projects
            </Button>
          </Link>
        </div>
      </Section>

      {/* SECTION 3: SKILLS PREVIEW */}
      <Section id="skills" spacing="md" className="border-b border-[var(--border)] bg-[var(--surface)]">
        <ScrollReveal>
          <div className="flex flex-col gap-3 mb-12">
            <Badge variant="secondary" className="w-fit">Core Competencies</Badge>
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
            <Card key={category.id} variant="default" isHoverable className="p-6 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[var(--muted-background)] border border-[var(--border)] shrink-0">
                  {getSkillIcon(category.id)}
                </div>
                <h3 className="font-bold text-base text-[var(--text)]">{category.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {category.skills.map((skill, idx) => (
                  <Badge key={idx} variant="outline" size="sm">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* SECTION 4: EXPERIENCE TIMELINE PREVIEW */}
      <Section id="experience" spacing="md" className="border-b border-[var(--border)]">
        <ScrollReveal>
          <div className="flex flex-col gap-3 mb-12">
            <Badge variant="primary" className="w-fit">Career Journey</Badge>
            <Heading level={2} size="h2">
              Engineering Experience Timeline
            </Heading>
            <p className="text-sm md:text-base text-[var(--muted)] max-w-2xl">
              Proven track record of driving DevOps transformations and building cloud platforms at top engineering organizations.
            </p>
          </div>
        </ScrollReveal>

        {/* Vertical Timeline */}
        <div className="relative pl-6 md:pl-8 border-l-2 border-[var(--border)] flex flex-col gap-10">
          {experience.map((item) => (
            <div key={item.id} className="relative flex flex-col gap-3 group">
              {/* Timeline Dot */}
              <div className="absolute -left-[31px] md:-left-[39px] top-1.5 h-4 w-4 rounded-full border-2 border-[var(--primary)] bg-[var(--background)] transition-transform group-hover:scale-125" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <h3 className="font-bold text-lg text-[var(--text)]">{item.role}</h3>
                  <span className="text-sm font-semibold text-[var(--primary)]">{item.company}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" size="sm">{item.period}</Badge>
                  <span className="text-xs text-[var(--muted)]">{item.location}</span>
                </div>
              </div>

              <div className="text-sm text-[var(--muted)] leading-relaxed max-w-3xl flex flex-col gap-1">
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
      <Section id="projects-preview" spacing="md" className="border-b border-[var(--border)] bg-[var(--surface)]">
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
              <Button variant="outline" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Explore All Projects ({featuredProjects.length}+)
              </Button>
            </Link>
          </div>
        </ScrollReveal>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <Card key={project.id} variant="default" isHoverable className="p-6 flex flex-col justify-between">
              <div>
                {/* Image Illustration Placeholder */}
                <div className="h-48 w-full rounded-xl bg-gradient-to-br from-[var(--muted-background)] to-[var(--border)] border border-[var(--border)] flex items-center justify-center relative overflow-hidden mb-5">
                  <div className="flex flex-col items-center gap-2 text-[var(--muted)]">
                    <Code2 className="h-10 w-10 text-[var(--primary)]" />
                    <span className="text-xs font-mono">{project.category}</span>
                  </div>
                  {project.isFeatured && (
                    <Badge variant="primary" size="sm" className="absolute top-3 right-3">
                      Featured
                    </Badge>
                  )}
                </div>

                <h3 className="font-bold text-lg text-[var(--text)] tracking-tight">{project.title}</h3>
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
                  <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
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
      <Section id="blog" spacing="md" className="border-b border-[var(--border)]">
        <ScrollReveal>
          <div className="flex flex-col gap-3 mb-12">
            <Badge variant="secondary" className="w-fit">Technical Publications</Badge>
            <Heading level={2} size="h2">
              Latest Articles & Insights
            </Heading>
            <p className="text-sm text-[var(--muted)]">
              In-depth articles covering Kubernetes internals, Terraform IaC patterns, and telemetry architecture.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Card key={post.id} variant="default" isHoverable className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant="outline" size="sm">{post.category}</Badge>
                  <span className="text-xs text-[var(--muted)] flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {post.readTime}
                  </span>
                </div>
                <h3 className="font-bold text-base text-[var(--text)] leading-snug hover:text-[var(--primary)] transition-colors">
                  {post.title}
                </h3>
                <p className="text-xs text-[var(--muted)] mt-2 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--muted)]">
                <span>{post.date}</span>
                <Link href={`/blog/${post.slug}`}>
                  <span className="text-[var(--primary)] font-semibold flex items-center gap-1 hover:underline cursor-pointer">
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
          <Card variant="glass" className="p-8 md:p-14 text-center flex flex-col items-center gap-6 border-[var(--primary)]/30">
            <div className="h-14 w-14 rounded-2xl bg-[var(--primary)] text-white flex items-center justify-center font-bold shadow-xl shadow-[var(--primary)]/30">
              <Sparkles className="h-7 w-7" />
            </div>
            <Heading level={2} size="h1" gradient>
              Let&apos;s Build Something Great Together
            </Heading>
            <p className="text-base md:text-lg text-[var(--muted)] max-w-2xl leading-relaxed">
              Available for Release Engineering, DevOps, and Production Support roles. Let&apos;s discuss how I can contribute to your team.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
              <a href="mailto:bhosaleshri05@gmail.com">
                <MagneticButton>
                  <Button
                    size="lg"
                    leftIcon={<Mail className="h-5 w-5" />}
                  >
                    Get In Touch
                  </Button>
                </MagneticButton>
              </a>

              <a href="https://www.linkedin.com/in/shrinathbhosale05" target="_blank" rel="noreferrer">
                <Button variant="secondary" size="lg" leftIcon={<Share2 className="h-5 w-5" />}>
                  LinkedIn Profile
                </Button>
              </a>

              <a href="https://github.com/shrinathb05" target="_blank" rel="noreferrer">
                <Button variant="outline" size="lg" leftIcon={<Code2 className="h-5 w-5" />}>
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

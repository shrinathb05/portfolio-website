'use client';

import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Download,
  ArrowRight,
  BookOpen,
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
  ScrollReveal,
  StaggerScrollContainer,
  StaggerScrollItem,
  MagneticButton,
} from '@/components/animations/motion';
import {
  getExperience,
  getEducation,
  ExperienceItem,
  EducationItem,
} from '@/services/experience';

import { ParticleBackground } from '@/components/ui/particle-background';

export default function ExperiencePage() {
  const [experience, setExperience] = useState<ExperienceItem[]>([]);
  const [education, setEducation] = useState<EducationItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [expData, eduData] = await Promise.all([
          getExperience(),
          getEducation(),
        ]);
        setExperience(expData);
        setEducation(eduData);
      } catch (err) {
        console.error('Error loading experience page data:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200 relative overflow-x-hidden">
      <ParticleBackground density="standard" />
      {/* Header */}
      <ResponsiveHeader />

      {/* Page Banner */}
      <Section spacing="md" className="border-b border-white/[0.06] bg-radial-hero">
        <Container size="xl">
          <div className="flex flex-col gap-3 w-full">
            <FadeUp delay={0.1}>
              <div className="flex items-center gap-2 font-mono text-xs">
                <Badge variant="primary" icon={<Briefcase className="h-3.5 w-3.5" />}>
                  CAREER HISTORY
                </Badge>
                <Badge variant="success">5 YEARS TOTAL EXPERIENCE</Badge>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <Heading level={1} size="display" gradient>
                Professional Experience Timeline
              </Heading>
            </FadeUp>

            <FadeUp delay={0.3}>
              <p className="text-base md:text-lg text-[var(--muted)] max-w-3xl leading-relaxed">
                Detailed career breakdown spanning Enterprise Release Engineering, DevOps CI/CD Automation, and L2 Production Operations across BFSI clients.
              </p>
            </FadeUp>

            {/* Statistics Bar */}
            <FadeUp delay={0.4}>
              <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6 pt-6 border-t border-white/[0.08] text-xs sm:text-sm font-mono">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-blue-400">5 Yrs</span>
                  <span className="text-[var(--muted)]">IT Experience</span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-white/[0.1]" />
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-emerald-400">2 Yrs</span>
                  <span className="text-[var(--muted)]">Release & DevOps</span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-white/[0.1]" />
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-purple-400">3 Yrs</span>
                  <span className="text-[var(--muted)]">Production Support</span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-white/[0.1]" />
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-amber-400">0 Failure</span>
                  <span className="text-[var(--muted)]">Critical Release Failures</span>
                </div>
              </div>
            </FadeUp>
          </div>
        </Container>
      </Section>

      {/* Main Experience Timeline */}
      <main className="flex-1">
        <Section spacing="lg">
          <Container size="xl">
            {isLoading ? (
              /* Loading Skeletons */
              <div className="space-y-8 w-full">
                {[1, 2, 3].map((idx) => (
                  <Card key={idx} variant="default" className="p-6 md:p-8 flex flex-col gap-4">
                    <Skeleton shape="text" className="w-1/3 h-6" />
                    <Skeleton shape="text" className="w-1/4 h-4" />
                    <Skeleton shape="text" className="w-full h-4" />
                    <Skeleton shape="text" className="w-full h-4" />
                  </Card>
                ))}
              </div>
            ) : (
              <div className="w-full">
                <div className="relative pl-6 md:pl-10 border-l-2 border-white/[0.12] flex flex-col gap-12 w-full">
                  {experience.map((item) => (
                    <ScrollReveal key={item.id}>
                      <div className="relative flex flex-col gap-4 group w-full">
                        {/* Timeline Dot */}
                        <div className="absolute -left-[31px] md:-left-[47px] top-6 h-4 w-4 rounded-full border-2 border-blue-400 bg-[#050816] shadow-[0_0_12px_rgba(96,165,250,0.9)] transition-transform group-hover:scale-125 group-hover:bg-blue-400" />

                        <Card variant="default" isHoverable className="p-6 md:p-8 lg:p-10 flex flex-col gap-6 transition-all duration-200 w-full">
                          {/* Header Row */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-white/[0.08]">
                            <div>
                              <div className="flex items-center gap-2.5 flex-wrap">
                                <h2 className="font-extrabold text-xl md:text-2xl text-white tracking-tight">
                                  {item.role}
                                </h2>
                                {item.current && (
                                  <Badge variant="success" size="sm" className="font-mono text-xs">Current Role</Badge>
                                )}
                              </div>
                              <h3 className="text-base md:text-lg font-bold text-blue-400 mt-1 font-mono">
                                {item.company}
                              </h3>
                            </div>

                            <div className="flex flex-col sm:items-end gap-1.5 shrink-0 text-xs md:text-sm font-mono">
                              <div className="flex items-center gap-1.5 text-blue-400 font-bold">
                                <Calendar className="h-4 w-4" />
                                <span>{item.period}</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-[var(--muted)] font-medium">
                                <MapPin className="h-4 w-4" />
                                <span>{item.location}</span>
                              </div>
                            </div>
                          </div>

                          {/* Bullet Highlights */}
                          <div className="space-y-3.5">
                            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#A78BFA]">
                              Key Responsibilities & Achievements:
                            </h4>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-sm md:text-[15px] leading-relaxed">
                              {item.highlights.map((highlight, hIdx) => (
                                <li key={hIdx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
                                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-1" />
                                  <span className="text-slate-200 leading-relaxed font-normal">{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Technology Badges */}
                          <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-2">
                            <span className="text-xs text-slate-300 font-mono font-bold mr-1">
                              Technologies & Standards:
                            </span>
                            {item.technologies.map((tech, tIdx) => (
                              <Badge key={tIdx} variant="outline" size="sm" className="font-mono text-xs">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </Card>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            )}
          </Container>
        </Section>

        {/* Education & Academic Background */}
        <Section spacing="lg" className="border-t border-white/[0.08]">
          <Container size="xl">
            <div className="w-full">
              <ScrollReveal>
                <div className="flex flex-col gap-3 mb-10">
                  <Badge variant="secondary" className="w-fit font-mono">ACADEMIC FOUNDATION</Badge>
                  <Heading level={2} size="h2" gradient>
                    Education & Qualifications
                  </Heading>
                </div>
              </ScrollReveal>

              <StaggerScrollContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                {education.map((edu) => (
                  <StaggerScrollItem key={edu.id}>
                    <Card variant="default" className="p-6 md:p-8 flex flex-col justify-between h-full w-full">
                      <div className="space-y-3">
                        <div className="p-3 rounded-2xl bg-white/[0.04] text-blue-400 w-fit border border-white/[0.08]">
                          <BookOpen className="h-5 w-5" />
                        </div>
                        <h3 className="font-bold text-lg text-white">{edu.degree}</h3>
                        <p className="text-sm text-[var(--muted)] font-medium">{edu.institution}</p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono">
                        <span className="text-[var(--muted)] font-medium">{edu.location}</span>
                        <Badge variant="success">{edu.score}</Badge>
                      </div>
                    </Card>
                  </StaggerScrollItem>
                ))}
              </StaggerScrollContainer>
            </div>
          </Container>
        </Section>

        {/* Career Navigation CTA */}
        <Section spacing="lg" className="bg-gradient-to-b from-transparent to-[var(--background)]">
          <Container size="xl">
            <Card variant="glass" className="p-8 md:p-14 text-center flex flex-col items-center gap-6 relative overflow-hidden w-full">
              <div className="pointer-events-none absolute inset-0 bg-radial-hero" />
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-violet-600 text-white flex items-center justify-center font-bold shadow-xl shadow-indigo-500/30 border border-white/20 relative z-10">
                <Sparkles className="h-6 w-6" />
              </div>
              <Heading level={2} size="h1" gradient className="relative z-10">
                Explore Skills & Projects
              </Heading>
              <p className="text-base text-[var(--muted)] max-w-xl leading-relaxed relative z-10">
                Check technical domain skills, software release projects, or request a complete resume copy.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 mt-2 font-mono text-xs relative z-10">
                <Button href="/skills" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />} className="font-bold shadow-xl shadow-indigo-500/25">
                  View Technical Skills
                </Button>
                <Button href="/projects" variant="secondary" size="lg" rightIcon={<ArrowRight className="h-4 w-4 text-white" />} className="font-bold">
                  View Projects
                </Button>
                <MagneticButton>
                  <Button
                    href="/DevOpsEngineer.pdf"
                    download="Shrinath_Bhosale_Release_Engineer.pdf"
                    variant="outline"
                    size="lg"
                    leftIcon={<Download className="h-4 w-4 text-blue-500 dark:text-blue-400" />}
                    className="font-bold"
                  >
                    Download Resume
                  </Button>
                </MagneticButton>
              </div>
            </Card>
          </Container>
        </Section>
      </main>

      {/* Footer */}
      <ResponsiveFooter />
    </div>
  );
}

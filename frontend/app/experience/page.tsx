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
      <Section spacing="md" className="border-b border-slate-200/80 dark:border-white/[0.06] bg-radial-hero">
        <Container size="xl">
          <div className="flex flex-col gap-3">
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
        <Section spacing="md">
          <Container size="xl">
            {isLoading ? (
              /* Loading Skeletons */
              <div className="space-y-8 max-w-4xl">
                {[1, 2, 3].map((idx) => (
                  <Card key={idx} variant="default" className="p-6 flex flex-col gap-4">
                    <Skeleton shape="text" className="w-1/3 h-6" />
                    <Skeleton shape="text" className="w-1/4 h-4" />
                    <Skeleton shape="text" className="w-full h-4" />
                    <Skeleton shape="text" className="w-full h-4" />
                  </Card>
                ))}
              </div>
            ) : (
              <div className="relative pl-6 md:pl-8 border-l-2 border-slate-200 dark:border-white/[0.1] flex flex-col gap-12 max-w-4xl">
                {experience.map((item) => (
                  <ScrollReveal key={item.id}>
                    <div className="relative flex flex-col gap-4 group">
                      {/* Timeline Dot */}
                      <div className="absolute -left-[31px] md:-left-[39px] top-1.5 h-4 w-4 rounded-full border-2 border-blue-500 bg-white dark:bg-[#050816] shadow-[0_0_8px_rgba(59,130,246,0.8)] transition-transform group-hover:scale-125 group-hover:bg-blue-500" />

                      <Card variant="default" isHoverable className="p-6 md:p-8 flex flex-col gap-6 transition-all duration-200">
                        {/* Header Row */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-white/[0.08]">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h2 className="font-bold text-xl text-[var(--text)] tracking-tight">
                                {item.role}
                              </h2>
                              {item.current && (
                                <Badge variant="success" size="sm" className="font-mono text-xs">Current Role</Badge>
                              )}
                            </div>
                            <h3 className="text-base font-semibold text-blue-600 dark:text-blue-400 mt-1 font-mono">
                              {item.company}
                            </h3>
                          </div>

                          <div className="flex flex-col sm:items-end gap-1 shrink-0 text-xs font-mono">
                            <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium">
                              <Calendar className="h-3.5 w-3.5" />
                              <span>{item.period}</span>
                            </div>
                            <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                              <MapPin className="h-3.5 w-3.5" />
                              <span>{item.location}</span>
                            </div>
                          </div>
                        </div>

                        {/* Bullet Highlights */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Key Responsibilities & Achievements:
                          </h4>
                          <ul className="space-y-2.5 text-sm text-[var(--muted)] leading-relaxed">
                            {item.highlights.map((highlight, hIdx) => (
                              <li key={hIdx} className="flex items-start gap-2.5">
                                <CheckCircle2 className="h-4 w-4 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                                <span className="text-[var(--text)]">{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Technology Badges */}
                        <div className="pt-3 border-t border-slate-200/80 dark:border-white/[0.08] flex flex-wrap items-center gap-2">
                          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono font-semibold mr-1">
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
            )}
          </Container>
        </Section>

        {/* Education & Academic Background */}
        <Section spacing="md" className="border-t border-slate-200/80 dark:border-white/[0.06] bg-slate-50/50 dark:bg-white/[0.01]">
          <Container size="xl">
            <ScrollReveal>
              <div className="flex flex-col gap-3 mb-10 max-w-4xl">
                <Badge variant="secondary" className="w-fit font-mono">ACADEMIC FOUNDATION</Badge>
                <Heading level={2} size="h2" gradient>
                  Education & Qualifications
                </Heading>
              </div>
            </ScrollReveal>

            <StaggerScrollContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
              {education.map((edu) => (
                <StaggerScrollItem key={edu.id}>
                  <Card variant="default" className="p-6 flex flex-col justify-between h-full">
                    <div className="space-y-3">
                      <div className="p-3 rounded-xl bg-slate-100 dark:bg-white/[0.04] text-blue-600 dark:text-blue-400 w-fit border border-slate-200 dark:border-white/[0.08]">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <h3 className="font-bold text-base text-[var(--text)]">{edu.degree}</h3>
                      <p className="text-xs text-[var(--muted)]">{edu.institution}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between text-xs font-mono">
                      <span className="text-[var(--muted)]">{edu.location}</span>
                      <Badge variant="success">{edu.score}</Badge>
                    </div>
                  </Card>
                </StaggerScrollItem>
              ))}
            </StaggerScrollContainer>
          </Container>
        </Section>

        {/* Career Navigation CTA */}
        <Section spacing="lg" className="bg-gradient-to-b from-transparent to-[var(--background)]">
          <Container size="lg">
            <Card variant="glass" className="p-8 md:p-12 text-center flex flex-col items-center gap-6 relative overflow-hidden">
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

'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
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
  StaggerContainer,
  StaggerItem,
  ScrollReveal,
  MagneticButton,
} from '@/components/animations/motion';
import {
  getExperience,
  getEducation,
  ExperienceItem,
  EducationItem,
} from '@/services/experience';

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
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200">
      {/* Header */}
      <ResponsiveHeader />

      {/* Page Banner */}
      <Section spacing="md" className="border-b border-[var(--border)] bg-gradient-to-b from-[var(--surface)] to-[var(--background)]">
        <Container size="xl">
          <FadeUp>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="primary" icon={<Briefcase className="h-3.5 w-3.5" />}>
                Career History
              </Badge>
              <Badge variant="success">5 Years Total Experience</Badge>
            </div>
            <Heading level={1} size="display" gradient>
              Professional Experience
            </Heading>
            <p className="mt-3 text-base md:text-lg text-[var(--muted)] max-w-3xl leading-relaxed">
              Detailed career breakdown spanning Enterprise Release Engineering, DevOps CI/CD Automation, and L2 Production Operations across BFSI clients.
            </p>

            {/* Statistics Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-6 pt-6 border-t border-[var(--border)] text-sm">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl text-[var(--primary)]">5 Yrs</span>
                <span className="text-[var(--muted)] font-medium">IT Experience</span>
              </div>
              <div className="h-4 w-px bg-[var(--border)]" />
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl text-emerald-500">2 Yrs</span>
                <span className="text-[var(--muted)] font-medium">Release Engineering & DevOps</span>
              </div>
              <div className="h-4 w-px bg-[var(--border)]" />
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl text-[var(--accent)]">3 Yrs</span>
                <span className="text-[var(--muted)] font-medium">Production Support</span>
              </div>
              <div className="h-4 w-px bg-[var(--border)]" />
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl text-amber-500">0 Failure</span>
                <span className="text-[var(--muted)] font-medium">Critical Release Failures</span>
              </div>
            </div>
          </FadeUp>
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
              <div className="relative pl-6 md:pl-8 border-l-2 border-[var(--border)] flex flex-col gap-12 max-w-4xl">
                {experience.map((item) => (
                  <ScrollReveal key={item.id}>
                    <div className="relative flex flex-col gap-4 group">
                      {/* Timeline Dot */}
                      <div className="absolute -left-[31px] md:-left-[39px] top-1.5 h-4 w-4 rounded-full border-2 border-[var(--primary)] bg-[var(--background)] transition-transform group-hover:scale-125 group-hover:bg-[var(--primary)]" />

                      <Card variant="default" isHoverable className="p-6 md:p-8 flex flex-col gap-6">
                        {/* Header Row */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h2 className="font-bold text-xl text-[var(--text)] tracking-tight">
                                {item.role}
                              </h2>
                              {item.current && (
                                <Badge variant="success" size="sm">Current Role</Badge>
                              )}
                            </div>
                            <h3 className="text-base font-semibold text-[var(--primary)] mt-1">
                              {item.company}
                            </h3>
                          </div>

                          <div className="flex flex-col sm:items-end gap-1 shrink-0 text-xs">
                            <div className="flex items-center gap-1 text-[var(--muted)] font-medium">
                              <Calendar className="h-3.5 w-3.5 text-[var(--primary)]" />
                              <span>{item.period}</span>
                            </div>
                            <div className="flex items-center gap-1 text-[var(--muted)]">
                              <MapPin className="h-3.5 w-3.5" />
                              <span>{item.location}</span>
                            </div>
                          </div>
                        </div>

                        {/* Bullet Highlights */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                            Key Responsibilities & Achievements:
                          </h4>
                          <ul className="space-y-2.5 text-sm text-[var(--muted)] leading-relaxed">
                            {item.highlights.map((highlight, hIdx) => (
                              <li key={hIdx} className="flex items-start gap-2.5">
                                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                                <span className="text-[var(--text)]">{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Technology Badges */}
                        <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center gap-2">
                          <span className="text-xs text-[var(--muted)] font-semibold mr-1">
                            Technologies & Standards:
                          </span>
                          {item.technologies.map((tech, tIdx) => (
                            <Badge key={tIdx} variant="outline" size="sm">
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
        <Section spacing="md" className="border-t border-[var(--border)] bg-[var(--surface)]">
          <Container size="xl">
            <ScrollReveal>
              <div className="flex flex-col gap-3 mb-10 max-w-4xl">
                <Badge variant="secondary" className="w-fit">Academic Foundation</Badge>
                <Heading level={2} size="h2">
                  Education & Qualifications
                </Heading>
              </div>
            </ScrollReveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
              {education.map((edu) => (
                <StaggerItem key={edu.id}>
                  <Card variant="default" className="p-6 flex flex-col justify-between h-full">
                    <div className="space-y-3">
                      <div className="p-3 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] w-fit">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <h3 className="font-bold text-base text-[var(--text)]">{edu.degree}</h3>
                      <p className="text-xs text-[var(--muted)]">{edu.institution}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs">
                      <span className="text-[var(--muted)]">{edu.location}</span>
                      <Badge variant="success">{edu.score}</Badge>
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </Container>
        </Section>

        {/* Career Navigation CTA */}
        <Section spacing="lg">
          <Container size="lg">
            <Card variant="glass" className="p-8 md:p-12 text-center flex flex-col items-center gap-6 border-[var(--primary)]/30">
              <div className="h-12 w-12 rounded-2xl bg-[var(--primary)] text-white flex items-center justify-center font-bold shadow-xl">
                <Sparkles className="h-6 w-6" />
              </div>
              <Heading level={2} size="h1" gradient>
                Explore Skills & Projects
              </Heading>
              <p className="text-base text-[var(--muted)] max-w-xl leading-relaxed">
                Check technical domain skills, software release projects, or request a complete resume copy.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
                <Link href="/skills">
                  <Button size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                    View Technical Skills
                  </Button>
                </Link>
                <Link href="/projects">
                  <Button variant="secondary" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                    View Projects
                  </Button>
                </Link>
                <a href="/DevOpsEngineer.pdf" download="Shrinath_Bhosale_Release_Engineer.pdf">
                  <MagneticButton>
                    <Button variant="outline" size="lg" leftIcon={<Download className="h-4 w-4" />}>
                      Download Resume
                    </Button>
                  </MagneticButton>
                </a>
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

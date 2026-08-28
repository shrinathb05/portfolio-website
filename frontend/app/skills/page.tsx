'use client';

import React, { useEffect, useState } from 'react';
import {
  Code2,
  Search,
  RotateCcw,
  GitBranch,
  Cloud,
  Database,
  ShieldCheck,
  Terminal,
  Download,
  ArrowRight,
  Sparkles,
  X,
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
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import {
  FadeUp,
  ScrollReveal,
  StaggerScrollContainer,
  StaggerScrollItem,
  MagneticButton,
} from '@/components/animations/motion';
import { getSkills, SkillsData } from '@/services/skills';

import { ParticleBackground } from '@/components/ui/particle-background';

export default function SkillsPage() {
  const [skillsData, setSkillsData] = useState<SkillsData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getSkills();
        setSkillsData(data);
      } catch (err) {
        console.error('Error loading skills page data:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'release-devops': return <GitBranch className="h-5 w-5 text-[var(--success)]" />;
      case 'cloud-containers': return <Cloud className="h-5 w-5 text-[var(--primary)]" />;
      case 'databases-scripting': return <Database className="h-5 w-5 text-[var(--secondary)]" />;
      case 'security-tools': return <ShieldCheck className="h-5 w-5 text-amber-500" />;
      default: return <Terminal className="h-5 w-5 text-[var(--primary)]" />;
    }
  };

  const detailedDomains = [
    { title: 'CI/CD & Automation', skills: skillsData?.cicdAutomation || [], icon: <GitBranch className="h-4 w-4 text-[var(--success)]" /> },
    { title: 'Cloud & Infrastructure', skills: skillsData?.cloudAndInfrastructure || [], icon: <Cloud className="h-4 w-4 text-[var(--primary)]" /> },
    { title: 'Databases', skills: skillsData?.databases || [], icon: <Database className="h-4 w-4 text-[var(--secondary)]" /> },
    { title: 'Scripting & Automation', skills: skillsData?.scripting || [], icon: <Terminal className="h-4 w-4 text-amber-500" /> },
    { title: 'Containers & Orchestration', skills: skillsData?.containersAndOrchestration || [], icon: <Cpu className="h-4 w-4 text-[var(--primary)]" /> },
    { title: 'Version Control', skills: skillsData?.versionControl || [], icon: <Code2 className="h-4 w-4 text-[var(--secondary)]" /> },
    { title: 'Release Management', skills: skillsData?.releaseManagement || [], icon: <Layers className="h-4 w-4 text-[var(--success)]" /> },
    { title: 'Operating Systems', skills: skillsData?.operatingSystems || [], icon: <Terminal className="h-4 w-4 text-amber-500" /> },
    { title: 'Security & Quality', skills: skillsData?.securityAndQuality || [], icon: <ShieldCheck className="h-4 w-4 text-rose-500" /> },
    { title: 'Tools & Platform Access', skills: skillsData?.toolsAndAccess || [], icon: <Layers className="h-4 w-4 text-[var(--primary)]" /> },
  ];

  // Filtering Logic
  const categoriesList = ['All', ...(skillsData?.categories.map((c) => c.category) || [])];

  const filteredCategories = (skillsData?.categories || []).filter((cat) => {
    const matchesCategory = selectedCategory === 'All' || cat.category === selectedCategory;
    const matchesSearch =
      searchTerm.trim() === '' ||
      cat.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.skills.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
  };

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
                <Badge variant="primary" icon={<Code2 className="h-3.5 w-3.5" />}>
                  TECHNICAL COMPETENCIES
                </Badge>
                <Badge variant="secondary">VERIFIED STACK</Badge>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <Heading level={1} size="display" gradient>
                Technical Skills & Tooling
              </Heading>
            </FadeUp>

            <FadeUp delay={0.3}>
              <p className="text-base md:text-lg text-[var(--muted)] max-w-3xl leading-relaxed">
                Comprehensive technical capabilities across release engineering, CI/CD automation, cloud platforms, database deployments, and operations scripting.
              </p>
            </FadeUp>

            {/* Metrics Bar */}
            <FadeUp delay={0.4}>
              <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6 pt-6 border-t border-white/[0.08] text-xs sm:text-sm font-mono">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-blue-400">10</span>
                  <span className="text-[var(--muted)]">Technical Domains</span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-white/[0.1]" />
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-emerald-400">4 DBs</span>
                  <span className="text-[var(--muted)]">Oracle, Postgres, MySQL, MSSQL</span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-white/[0.1]" />
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-purple-400">2 CI/CD</span>
                  <span className="text-[var(--muted)]">Jenkins & HCL DevOps</span>
                </div>
              </div>
            </FadeUp>
          </div>
        </Container>
      </Section>

      {/* Main Content Body */}
      <main className="flex-1">
        <Section spacing="md">
          <Container size="xl">
            {/* Search and Category Filter Bar */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
              <div className="relative flex-1 max-w-md">
                <Input
                  placeholder="Search technologies, tools, or categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  leftIcon={<Search className="h-4 w-4 text-blue-500 dark:text-blue-400" />}
                  rightIcon={
                    searchTerm ? (
                      <button
                        onClick={() => setSearchTerm('')}
                        aria-label="Clear search input"
                        className="hover:text-blue-500 transition-colors p-0.5 rounded"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    ) : undefined
                  }
                  className="w-full font-mono text-xs"
                />
              </div>

              {/* Category Filter Chips */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono font-semibold shrink-0 mr-1">
                  CATEGORY:
                </span>
                {categoriesList.map((cat) => (
                  <button key={cat} onClick={() => setSelectedCategory(cat)} className="shrink-0">
                    <Badge
                      variant={selectedCategory === cat ? 'primary' : 'outline'}
                      className="cursor-pointer transition-all font-mono text-xs"
                    >
                      {cat}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>

            {/* Core Domain Cards */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {[1, 2, 3, 4].map((idx) => (
                  <Card key={idx} variant="default" className="p-6 flex flex-col gap-4">
                    <Skeleton shape="text" className="w-1/2 h-6" />
                    <Skeleton shape="text" className="w-full h-4" />
                    <div className="flex gap-2 pt-2">
                      <Skeleton shape="text" className="w-16 h-6" />
                      <Skeleton shape="text" className="w-16 h-6" />
                    </div>
                  </Card>
                ))}
              </div>
            ) : filteredCategories.length === 0 ? (
              /* Empty Search State */
              <Card variant="outline" className="p-12 text-center flex flex-col items-center gap-4 max-w-lg mx-auto my-8">
                <div className="h-16 w-16 rounded-2xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.1] text-blue-500 dark:text-blue-400 flex items-center justify-center">
                  <Search className="h-8 w-8 text-blue-500 dark:text-blue-400" />
                </div>
                <Heading level={3} size="h3">
                  No Matching Skills Found
                </Heading>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  No skills matched your search for &quot;{searchTerm}&quot;. Try adjusting your search term or category filter.
                </p>
                <Button
                  variant="outline"
                  leftIcon={<RotateCcw className="h-4 w-4 text-blue-500 dark:text-blue-400" />}
                  onClick={handleResetFilters}
                  className="mt-2 font-mono"
                >
                  Reset Filters
                </Button>
              </Card>
            ) : (
              <StaggerScrollContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {filteredCategories.map((cat) => (
                  <StaggerScrollItem key={cat.id}>
                    <Card variant="default" isHoverable className="p-6 flex flex-col justify-between h-full transition-all duration-200">
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] shrink-0">
                            {getCategoryIcon(cat.id)}
                          </div>
                          <h3 className="font-bold text-lg text-[var(--text)]">{cat.category}</h3>
                        </div>
                        <div className="flex flex-wrap gap-2 pt-2">
                          {cat.skills.map((skill, sIdx) => (
                            <Badge key={sIdx} variant="secondary" className="font-mono text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </Card>
                  </StaggerScrollItem>
                ))}
              </StaggerScrollContainer>
            )}

            {/* Detailed Technical Skill Matrix */}
            <ScrollReveal>
              <div className="mt-8 border-t border-slate-200/80 dark:border-white/[0.08] pt-12">
                <div className="flex flex-col gap-2 mb-8">
                  <Badge variant="primary" className="w-fit font-mono">DETAILED BREAKDOWN</Badge>
                  <Heading level={2} size="h2" gradient>
                    Complete Technical Matrix
                  </Heading>
                  <p className="text-sm text-[var(--muted)]">
                    All technical tools, operating systems, and database engines verified on resume.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 font-mono text-xs">
                  {detailedDomains.map((domain, idx) => (
                    <Card key={idx} variant="default" className="p-5 flex flex-col gap-3">
                      <div className="flex items-center gap-2 font-bold text-sm text-[var(--text)] pb-2 border-b border-slate-200/80 dark:border-white/[0.08] font-sans">
                        {domain.icon}
                        <span>{domain.title}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {domain.skills.map((item, i) => (
                          <Badge key={i} variant="outline" size="sm" className="font-mono">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </Container>
        </Section>

        {/* Navigation CTA */}
        <Section spacing="lg" className="bg-gradient-to-b from-transparent to-[var(--background)]">
          <Container size="lg">
            <Card variant="glass" className="p-8 md:p-12 text-center flex flex-col items-center gap-6 relative overflow-hidden">
              <div className="pointer-events-none absolute inset-0 bg-radial-hero" />
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-violet-600 text-white flex items-center justify-center font-bold shadow-xl shadow-indigo-500/30 border border-white/20 relative z-10">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <Heading level={2} size="h1" gradient className="relative z-10">
                See Skills In Action
              </Heading>
              <p className="text-base text-[var(--muted)] max-w-xl leading-relaxed relative z-10">
                Review production projects built with these technologies or inspect the career timeline.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 mt-2 font-mono text-xs relative z-10">
                <Button href="/projects" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />} className="font-bold shadow-xl shadow-indigo-500/25">
                  View Projects Showcase
                </Button>
                <Button href="/experience" variant="secondary" size="lg" rightIcon={<ArrowRight className="h-4 w-4 text-white" />} className="font-bold">
                  View Career Timeline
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

'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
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
  StaggerContainer,
  StaggerItem,
  ScrollReveal,
  MagneticButton,
} from '@/components/animations/motion';
import { getSkills, SkillsData } from '@/services/skills';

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
      case 'release-devops': return <GitBranch className="h-5 w-5 text-emerald-500" />;
      case 'cloud-containers': return <Cloud className="h-5 w-5 text-blue-500" />;
      case 'databases-scripting': return <Database className="h-5 w-5 text-rose-500" />;
      case 'security-tools': return <ShieldCheck className="h-5 w-5 text-amber-500" />;
      default: return <Terminal className="h-5 w-5 text-indigo-500" />;
    }
  };

  const detailedDomains = [
    { title: 'CI/CD & Automation', skills: skillsData?.cicdAutomation || [], icon: <GitBranch className="h-4 w-4 text-emerald-500" /> },
    { title: 'Cloud & Infrastructure', skills: skillsData?.cloudAndInfrastructure || [], icon: <Cloud className="h-4 w-4 text-blue-500" /> },
    { title: 'Databases', skills: skillsData?.databases || [], icon: <Database className="h-4 w-4 text-rose-500" /> },
    { title: 'Scripting & Automation', skills: skillsData?.scripting || [], icon: <Terminal className="h-4 w-4 text-amber-500" /> },
    { title: 'Containers & Orchestration', skills: skillsData?.containersAndOrchestration || [], icon: <Cpu className="h-4 w-4 text-cyan-500" /> },
    { title: 'Version Control', skills: skillsData?.versionControl || [], icon: <Code2 className="h-4 w-4 text-indigo-500" /> },
    { title: 'Release Management', skills: skillsData?.releaseManagement || [], icon: <Layers className="h-4 w-4 text-violet-500" /> },
    { title: 'Operating Systems', skills: skillsData?.operatingSystems || [], icon: <Terminal className="h-4 w-4 text-emerald-500" /> },
    { title: 'Security & Quality', skills: skillsData?.securityAndQuality || [], icon: <ShieldCheck className="h-4 w-4 text-red-500" /> },
    { title: 'Tools & Platform Access', skills: skillsData?.toolsAndAccess || [], icon: <Layers className="h-4 w-4 text-blue-400" /> },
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
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200">
      {/* Header */}
      <ResponsiveHeader />

      {/* Page Banner */}
      <Section spacing="md" className="border-b border-[var(--border)] bg-gradient-to-b from-[var(--surface)] to-[var(--background)]">
        <Container size="xl">
          <FadeUp>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="primary" icon={<Code2 className="h-3.5 w-3.5" />}>
                Technical Competencies
              </Badge>
              <Badge variant="secondary">Verified Resume Stack</Badge>
            </div>
            <Heading level={1} size="display" gradient>
              Technical Skills & Tooling
            </Heading>
            <p className="mt-3 text-base md:text-lg text-[var(--muted)] max-w-3xl leading-relaxed">
              Comprehensive technical capabilities across release engineering, CI/CD automation, cloud platforms, database deployments, and operations scripting.
            </p>

            {/* Metrics Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-6 pt-6 border-t border-[var(--border)] text-sm">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl text-[var(--primary)]">10</span>
                <span className="text-[var(--muted)] font-medium">Technical Domains</span>
              </div>
              <div className="h-4 w-px bg-[var(--border)]" />
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl text-emerald-500">4 DBs</span>
                <span className="text-[var(--muted)] font-medium">Oracle, Postgres, MySQL, MSSQL</span>
              </div>
              <div className="h-4 w-px bg-[var(--border)]" />
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl text-[var(--accent)]">2 CI/CD</span>
                <span className="text-[var(--muted)] font-medium">Jenkins & HCL DevOps</span>
              </div>
            </div>
          </FadeUp>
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
                  leftIcon={<Search className="h-4 w-4" />}
                  rightIcon={
                    searchTerm ? (
                      <button
                        onClick={() => setSearchTerm('')}
                        aria-label="Clear search input"
                        className="hover:text-[var(--text)] transition-colors p-0.5 rounded"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    ) : undefined
                  }
                  className="w-full"
                />
              </div>

              {/* Category Filter Chips */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                <span className="text-xs text-[var(--muted)] font-semibold shrink-0 mr-1">
                  Category:
                </span>
                {categoriesList.map((cat) => (
                  <button key={cat} onClick={() => setSelectedCategory(cat)} className="shrink-0">
                    <Badge
                      variant={selectedCategory === cat ? 'primary' : 'outline'}
                      className="cursor-pointer transition-all hover:scale-105"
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
                <div className="h-16 w-16 rounded-2xl bg-[var(--muted-background)] border border-[var(--border)] text-[var(--muted)] flex items-center justify-center">
                  <Search className="h-8 w-8" />
                </div>
                <Heading level={3} size="h3">
                  No Matching Skills Found
                </Heading>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  No skills matched your search for &quot;{searchTerm}&quot;. Try adjusting your search term or category filter.
                </p>
                <Button
                  variant="outline"
                  leftIcon={<RotateCcw className="h-4 w-4" />}
                  onClick={handleResetFilters}
                  className="mt-2"
                >
                  Reset Filters
                </Button>
              </Card>
            ) : (
              <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {filteredCategories.map((cat) => (
                  <StaggerItem key={cat.id}>
                    <Card variant="default" isHoverable className="p-6 flex flex-col justify-between h-full">
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 rounded-xl bg-[var(--muted-background)] border border-[var(--border)] shrink-0">
                            {getCategoryIcon(cat.id)}
                          </div>
                          <h3 className="font-bold text-lg text-[var(--text)]">{cat.category}</h3>
                        </div>
                        <div className="flex flex-wrap gap-2 pt-2">
                          {cat.skills.map((skill, sIdx) => (
                            <Badge key={sIdx} variant="secondary">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </Card>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}

            {/* Detailed Technical Skill Matrix */}
            <ScrollReveal>
              <div className="mt-8 border-t border-[var(--border)] pt-12">
                <div className="flex flex-col gap-2 mb-8">
                  <Badge variant="primary" className="w-fit">Detailed Breakdown</Badge>
                  <Heading level={2} size="h2">
                    Complete Technical Matrix
                  </Heading>
                  <p className="text-sm text-[var(--muted)]">
                    All technical tools, operating systems, and database engines verified on resume.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {detailedDomains.map((domain, idx) => (
                    <Card key={idx} variant="default" className="p-5 flex flex-col gap-3">
                      <div className="flex items-center gap-2 font-bold text-sm text-[var(--text)] pb-2 border-b border-[var(--border)]">
                        {domain.icon}
                        <span>{domain.title}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {domain.skills.map((item, i) => (
                          <Badge key={i} variant="outline" size="sm">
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
        <Section spacing="lg" className="bg-gradient-to-b from-[var(--surface)] to-[var(--background)]">
          <Container size="lg">
            <Card variant="glass" className="p-8 md:p-12 text-center flex flex-col items-center gap-6 border-[var(--primary)]/30">
              <div className="h-12 w-12 rounded-2xl bg-[var(--primary)] text-white flex items-center justify-center font-bold shadow-xl">
                <Sparkles className="h-6 w-6" />
              </div>
              <Heading level={2} size="h1" gradient>
                See Skills In Action
              </Heading>
              <p className="text-base text-[var(--muted)] max-w-xl leading-relaxed">
                Review production projects built with these technologies or inspect the career timeline.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
                <Link href="/projects">
                  <Button size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                    View Projects Showcase
                  </Button>
                </Link>
                <Link href="/experience">
                  <Button variant="secondary" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                    View Career Timeline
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

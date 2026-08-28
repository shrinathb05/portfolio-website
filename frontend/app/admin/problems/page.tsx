'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Save, FileText, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getApiUrl } from '@/lib/api';

import rawProblems from '@content/profile/problems.json';

export interface ProblemItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  technologies: string[];
  problem: string;
  context: string;
  investigation: string;
  rootCause: string;
  solution: string;
  implementation: string[];
  result: string;
  lessonsLearned: string[];
  createdAt: string;
}

export default function AdminProblemsPage() {
  const { toast } = useToast();
  const [problems, setProblems] = useState<ProblemItem[]>(
    () => rawProblems as unknown as ProblemItem[]
  );

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('admin_problems_data');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            queueMicrotask(() => {
              setProblems(parsed);
            });
          }
        } catch {
          // Fallback
        }
      }
    }
  }, []);

  // Helper to persist changes to both localStorage and backend disk
  const persistProblems = async (updated: ProblemItem[]) => {
    setProblems(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('admin_problems_data', JSON.stringify(updated));
    }
    try {
      await fetch(getApiUrl('/api/v1/content/save'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'problems', data: updated }),
      });
    } catch {
      // Disk sync optional if offline
    }
  };

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProb, setEditingProb] = useState<ProblemItem | null>(null);

  // Form State
  const [formData, setFormData] = useState<{
    title: string;
    slug: string;
    category: string;
    shortDescription: string;
    technologies: string;
    problem: string;
    context: string;
    investigation: string;
    rootCause: string;
    solution: string;
    implementation: string;
    result: string;
    lessonsLearned: string;
  }>({
    title: '',
    slug: '',
    category: 'Release Engineering & CI/CD',
    shortDescription: '',
    technologies: '',
    problem: '',
    context: '',
    investigation: '',
    rootCause: '',
    solution: '',
    implementation: '',
    result: '',
    lessonsLearned: '',
  });

  const handleOpenAdd = () => {
    setEditingProb(null);
    setFormData({
      title: '',
      slug: '',
      category: 'Release Engineering & CI/CD',
      shortDescription: '',
      technologies: 'Jenkins, HCL DevOps, Git, GitHub, Oracle, PostgreSQL, ITIL',
      problem: '',
      context: '',
      investigation: '',
      rootCause: '',
      solution: '',
      implementation: 'Configured automated release pipelines in Jenkins and HCL DevOps.\nImplemented database validation scripts.\nEstablished ITIL RFC and CAB change checkpoints.',
      result: 'Maintained 100% release success rate with zero critical deployment failures.',
      lessonsLearned: 'Pre-release dry runs in DR environments eliminate 90% of go-live schema conflicts.\nStandardized change management accelerates cross-functional alignment.',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (prob: ProblemItem) => {
    setEditingProb(prob);
    setFormData({
      title: prob.title || '',
      slug: prob.slug || '',
      category: prob.category || '',
      shortDescription: prob.shortDescription || '',
      technologies: Array.isArray(prob.technologies) ? prob.technologies.join(', ') : '',
      problem: prob.problem || '',
      context: prob.context || '',
      investigation: prob.investigation || '',
      rootCause: prob.rootCause || '',
      solution: prob.solution || '',
      implementation: Array.isArray(prob.implementation) ? prob.implementation.join('\n') : prob.implementation || '',
      result: prob.result || '',
      lessonsLearned: Array.isArray(prob.lessonsLearned) ? prob.lessonsLearned.join('\n') : prob.lessonsLearned || '',
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    const parsedTech = formData.technologies
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const parsedImplementation = formData.implementation
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const parsedLessons = formData.lessonsLearned
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const generatedSlug =
      formData.slug || formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    let updatedList: ProblemItem[];

    if (editingProb) {
      updatedList = problems.map((p) =>
        p.id === editingProb.id
          ? {
              ...p,
              title: formData.title,
              slug: generatedSlug,
              category: formData.category,
              shortDescription: formData.shortDescription,
              technologies: parsedTech,
              problem: formData.problem,
              context: formData.context,
              investigation: formData.investigation,
              rootCause: formData.rootCause,
              solution: formData.solution,
              implementation: parsedImplementation,
              result: formData.result,
              lessonsLearned: parsedLessons,
            }
          : p
      );
      toast.success('Case Study Saved', `"${formData.title}" updated and persisted.`);
    } else {
      const newProb: ProblemItem = {
        id: `prob-${Date.now()}`,
        slug: generatedSlug,
        title: formData.title,
        category: formData.category || 'Release Engineering',
        shortDescription: formData.shortDescription,
        technologies: parsedTech,
        problem: formData.problem,
        context: formData.context,
        investigation: formData.investigation,
        rootCause: formData.rootCause,
        solution: formData.solution,
        implementation: parsedImplementation,
        result: formData.result,
        lessonsLearned: parsedLessons,
        createdAt: new Date().toISOString().split('T')[0],
      };
      updatedList = [newProb, ...problems];
      toast.success('Case Study Published', `"${newProb.title}" added to portfolio.`);
    }

    await persistProblems(updatedList);
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`Delete case study "${title}"?`)) {
      const updatedList = problems.filter((p) => p.id !== id);
      await persistProblems(updatedList);
      toast.success('Case Study Deleted', `"${title}" has been removed.`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Heading level={1} size="h2" gradient>Problems Solved Management</Heading>
          <p className="text-xs md:text-sm text-slate-400">Upload and manage complete engineering case studies, RCA investigations, solutions, and implementation steps.</p>
        </div>
        <Button onClick={handleOpenAdd} leftIcon={<Plus className="h-4 w-4" />} className="font-bold shadow-lg shadow-indigo-500/25">Add Full Case Study</Button>
      </div>

      <div className="space-y-4">
        {problems.map((prob) => (
          <Card key={prob.id} variant="default" className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-[#0a0f24]/80 border-white/[0.08] hover:border-blue-500/30">
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2">
                <Badge variant="primary" size="sm" className="font-mono text-xs">{prob.category}</Badge>
                <span className="text-xs text-slate-400 font-mono">{prob.createdAt}</span>
              </div>
              <h3 className="font-extrabold text-base text-white">{prob.title}</h3>
              <p className="text-xs text-slate-400 line-clamp-1">{prob.shortDescription}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link href={`/problems/${prob.slug}`} target="_blank">
                <Button variant="ghost" size="sm" leftIcon={<ExternalLink className="h-3.5 w-3.5" />} className="text-slate-300 hover:text-white">
                  View Live
                </Button>
              </Link>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenEdit(prob)}
                leftIcon={<Edit2 className="h-3.5 w-3.5" />}
                className="border-white/[0.12] hover:bg-white/[0.08]"
              >
                Edit
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                onClick={() => handleDelete(prob.id, prob.title)}
                leftIcon={<Trash2 className="h-3.5 w-3.5" />}
              >
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Full Case Study Edit / Upload Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <Card variant="default" className="w-full max-w-3xl p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto bg-[#0a0f24]/95 border-white/[0.14]">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 sticky top-0 bg-[#0a0f24] z-10 pt-1">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-400" />
                <Heading level={2} size="h3" gradient>
                  {editingProb ? 'Edit Full Case Study' : 'Upload Full Case Study'}
                </Heading>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)}>
                <X className="h-5 w-5 text-slate-400 hover:text-white" />
              </Button>
            </div>

            <form onSubmit={handleSave} className="space-y-6">
              {/* Section 1: Overview */}
              <div className="space-y-4">
                <h4 className="font-bold text-xs uppercase tracking-wider text-blue-400 border-b border-white/[0.08] pb-1 font-mono">
                  1. Title & Overview
                </h4>
                
                <Input
                  label="Case Study Title *"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Enterprise BFSI Release Management & Zero-Failure Deployment Pipeline"
                  required
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Category *"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="e.g. Release Engineering & CI/CD"
                    required
                  />
                  <Input
                    label="URL Slug (Optional)"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="zero-failure-bfsi-release-pipeline"
                  />
                </div>

                <Textarea
                  label="Short Card Description *"
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  placeholder="Brief 1-2 sentence summary displayed on cards..."
                  rows={2}
                  required
                />

                <Input
                  label="Technologies Used (Comma separated)"
                  value={formData.technologies}
                  onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                  placeholder="Jenkins, HCL DevOps, Git, GitHub, Oracle, PostgreSQL, ITIL, CAB"
                />
              </div>

              {/* Section 2: Problem & Context */}
              <div className="space-y-4">
                <h4 className="font-bold text-xs uppercase tracking-wider text-blue-400 border-b border-white/[0.08] pb-1 font-mono">
                  2. Problem & Context
                </h4>

                <Textarea
                  label="Problem Statement *"
                  value={formData.problem}
                  onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                  placeholder="Describe the challenge or risk encountered..."
                  rows={3}
                  required
                />

                <Textarea
                  label="Environment & Context *"
                  value={formData.context}
                  onChange={(e) => setFormData({ ...formData, context: e.target.value })}
                  placeholder="Client environment, applications involved, and background context..."
                  rows={3}
                  required
                />
              </div>

              {/* Section 3: Investigation & Root Cause */}
              <div className="space-y-4">
                <h4 className="font-bold text-xs uppercase tracking-wider text-blue-400 border-b border-white/[0.08] pb-1 font-mono">
                  3. Investigation & Technical Root Cause
                </h4>

                <Textarea
                  label="Investigation & Audit Steps *"
                  value={formData.investigation}
                  onChange={(e) => setFormData({ ...formData, investigation: e.target.value })}
                  placeholder="Audit procedures, log analysis, and discovery process..."
                  rows={3}
                  required
                />

                <Textarea
                  label="Technical Root Cause *"
                  value={formData.rootCause}
                  onChange={(e) => setFormData({ ...formData, rootCause: e.target.value })}
                  placeholder="Underlying technical failure or inefficiency..."
                  rows={3}
                  required
                />
              </div>

              {/* Section 4: Solution & Implementation */}
              <div className="space-y-4">
                <h4 className="font-bold text-xs uppercase tracking-wider text-blue-400 border-b border-white/[0.08] pb-1 font-mono">
                  4. Solution & Implementation Steps
                </h4>

                <Textarea
                  label="Solution Overview *"
                  value={formData.solution}
                  onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                  placeholder="Architecture & strategy implemented to solve the issue..."
                  rows={3}
                  required
                />

                <Textarea
                  label="Implementation Action Steps (One per line) *"
                  value={formData.implementation}
                  onChange={(e) => setFormData({ ...formData, implementation: e.target.value })}
                  placeholder="Step 1: Configured Jenkins pipelines...\nStep 2: Built database validation scripts..."
                  rows={4}
                  required
                />
              </div>

              {/* Section 5: Results & Lessons Learned */}
              <div className="space-y-4">
                <h4 className="font-bold text-xs uppercase tracking-wider text-blue-400 border-b border-white/[0.08] pb-1 font-mono">
                  5. Measurable Impact & Lessons Learned
                </h4>

                <Textarea
                  label="Measurable Results / Impact *"
                  value={formData.result}
                  onChange={(e) => setFormData({ ...formData, result: e.target.value })}
                  placeholder="Maintained 100% release success rate with zero critical deployment failures..."
                  rows={2}
                  required
                />

                <Textarea
                  label="Lessons Learned (One per line)"
                  value={formData.lessonsLearned}
                  onChange={(e) => setFormData({ ...formData, lessonsLearned: e.target.value })}
                  placeholder="Lesson 1: Pre-release dry runs in DR environments eliminate 90% of conflicts...\nLesson 2: Standardized change management accelerates alignment..."
                  rows={3}
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/[0.08] sticky bottom-0 bg-[#0a0f24] py-3">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="border-white/[0.12]">
                  Cancel
                </Button>
                <Button type="submit" leftIcon={<Save className="h-4 w-4" />} className="font-bold shadow-lg shadow-indigo-500/25">
                  Save Full Case Study
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X, Save } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import rawProblems from '@content/profile/problems.json';

interface ProblemItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  impactMetric?: string;
  createdAt: string;
}

export default function AdminProblemsPage() {
  const { toast } = useToast();
  const [problems, setProblems] = useState<ProblemItem[]>(
    rawProblems as unknown as ProblemItem[]
  );

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProb, setEditingProb] = useState<ProblemItem | null>(null);
  const [formData, setFormData] = useState<Partial<ProblemItem>>({
    title: '',
    category: 'CI/CD Automation',
    shortDescription: '',
    impactMetric: '100% SLA Compliance',
  });

  const handleOpenAdd = () => {
    setEditingProb(null);
    setFormData({
      title: '',
      category: 'CI/CD Automation',
      shortDescription: '',
      impactMetric: 'Zero Critical Release Failures',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (prob: ProblemItem) => {
    setEditingProb(prob);
    setFormData({ ...prob });
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    if (editingProb) {
      setProblems(
        problems.map((p) =>
          p.id === editingProb.id ? ({ ...p, ...formData } as ProblemItem) : p
        )
      );
      toast.success('Case Study Saved', `"${formData.title}" updated.`);
    } else {
      const newProb: ProblemItem = {
        id: `prob-${Date.now()}`,
        slug: formData.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'new-case-study',
        title: formData.title || 'New Case Study',
        category: formData.category || 'Release Automation',
        shortDescription: formData.shortDescription || '',
        impactMetric: formData.impactMetric || '100% Success Rate',
        createdAt: '2026-08-08',
      };
      setProblems([newProb, ...problems]);
      toast.success('Case Study Added', `"${newProb.title}" published.`);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id: string, title: string) => {
    if (confirm(`Delete case study "${title}"?`)) {
      setProblems(problems.filter((p) => p.id !== id));
      toast.success('Case Study Deleted', `"${title}" has been removed.`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Heading level={1} size="h2">Problems Solved Management</Heading>
          <p className="text-xs md:text-sm text-[var(--muted)]">Manage engineering case studies, RCA investigations, and solution steps.</p>
        </div>
        <Button onClick={handleOpenAdd} leftIcon={<Plus className="h-4 w-4" />}>Add Case Study</Button>
      </div>

      <div className="space-y-4">
        {problems.map((prob) => (
          <Card key={prob.id} variant="default" className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant="primary" size="sm">{prob.category}</Badge>
                <span className="text-xs text-[var(--muted)] font-mono">{prob.createdAt}</span>
              </div>
              <h3 className="font-bold text-base text-[var(--text)]">{prob.title}</h3>
              <p className="text-xs text-[var(--muted)] line-clamp-1">{prob.shortDescription}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenEdit(prob)}
                leftIcon={<Edit2 className="h-3.5 w-3.5" />}
              >
                Edit
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-rose-500 hover:bg-rose-500/10"
                onClick={() => handleDelete(prob.id, prob.title)}
                leftIcon={<Trash2 className="h-3.5 w-3.5" />}
              >
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <Card variant="default" className="w-full max-w-xl p-6 space-y-6 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <Heading level={2} size="h3">
                {editingProb ? 'Edit Case Study' : 'Add Case Study'}
              </Heading>
              <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <Input
                label="Case Study Title *"
                value={formData.title || ''}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />

              <Input
                label="Category *"
                value={formData.category || ''}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                required
              />

              <Input
                label="Impact Metric *"
                value={formData.impactMetric || ''}
                onChange={(e) => setFormData({ ...formData, impactMetric: e.target.value })}
                placeholder="e.g. 100% Release Compliance & 0 Downtime"
                required
              />

              <Textarea
                label="Short Problem Summary *"
                value={formData.shortDescription || ''}
                onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                rows={3}
                required
              />

              <div className="flex justify-end gap-3 pt-4 border-t border-[var(--border)]">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" leftIcon={<Save className="h-4 w-4" />}>
                  Save Case Study
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}

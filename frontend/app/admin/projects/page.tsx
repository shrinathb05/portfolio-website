'use client';

import React, { useState, useEffect } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  X,
  Save,
  ExternalLink,
} from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getApiUrl } from '@/lib/api';
import rawProjects from '@content/profile/projects.json';

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  isFeatured: boolean;
  demoUrl?: string;
  githubUrl?: string;
}

export default function AdminProjectsPage() {
  const { toast } = useToast();
  const [projects, setProjects] = useState<ProjectItem[]>(
    () => rawProjects as ProjectItem[]
  );

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('admin_projects_data');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            queueMicrotask(() => {
              setProjects(parsed);
            });
          }
        } catch {
          // Fallback
        }
      }
    }
  }, []);

  const persistProjects = async (updated: ProjectItem[]) => {
    setProjects(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('admin_projects_data', JSON.stringify(updated));
    }
    try {
      await fetch(getApiUrl('/api/v1/content/save'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'projects', data: updated }),
      });
    } catch {
      // Offline fallback
    }
  };

  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [formData, setFormData] = useState<Partial<ProjectItem>>({
    title: '',
    category: 'DevOps / Release',
    summary: '',
    description: '',
    isFeatured: false,
    demoUrl: '',
    githubUrl: '',
  });

  const filtered = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingProject(null);
    setFormData({
      title: '',
      category: 'Release Engineering',
      summary: '',
      description: '',
      isFeatured: false,
      demoUrl: 'https://github.com/shrinathb05',
      githubUrl: 'https://github.com/shrinathb05',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (project: ProjectItem) => {
    setEditingProject(project);
    setFormData({ ...project });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    let updatedList: ProjectItem[];

    if (editingProject) {
      updatedList = projects.map((p) =>
        p.id === editingProject.id ? ({ ...p, ...formData } as ProjectItem) : p
      );
      toast.success('Project Updated', `"${formData.title}" saved.`);
    } else {
      const newItem: ProjectItem = {
        id: `proj-${Date.now()}`,
        title: formData.title || 'New Project',
        category: formData.category || 'Release Engineering',
        summary: formData.summary || '',
        description: formData.description || '',
        isFeatured: Boolean(formData.isFeatured),
        demoUrl: formData.demoUrl,
        githubUrl: formData.githubUrl,
      };
      updatedList = [newItem, ...projects];
      toast.success('Project Created', `"${newItem.title}" added to showcase.`);
    }

    await persistProjects(updatedList);
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      const updatedList = projects.filter((p) => p.id !== id);
      await persistProjects(updatedList);
      toast.success('Project Deleted', `"${title}" has been removed.`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Heading level={1} size="h2" gradient>
            Projects Management
          </Heading>
          <p className="text-xs md:text-sm text-slate-400">
            Create, edit, search, and manage portfolio project showcases.
          </p>
        </div>

        <Button onClick={handleOpenAdd} leftIcon={<Plus className="h-4 w-4" />} className="font-bold shadow-lg shadow-indigo-500/25">
          Add New Project
        </Button>
      </div>

      <Card variant="default" className="p-4 flex items-center justify-between gap-4 bg-[#0a0f24]/80 border-white/[0.08]">
        <div className="relative flex-1 max-w-md">
          <Input
            placeholder="Filter projects by title or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            leftIcon={<Search className="h-4 w-4 text-blue-400" />}
          />
        </div>
        <Badge variant="primary" className="font-mono">{filtered.length} Projects</Badge>
      </Card>

      <div className="space-y-3">
        {filtered.map((item) => (
          <Card key={item.id} variant="default" className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-[#0a0f24]/80 border-white/[0.08] hover:border-blue-500/30">
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2">
                <Badge variant="primary" size="sm" className="font-mono text-xs">{item.category}</Badge>
                {item.isFeatured && <Badge variant="success" size="sm" className="font-mono text-xs">Featured</Badge>}
              </div>
              <h3 className="font-extrabold text-base text-white">{item.title}</h3>
              <p className="text-xs text-slate-400 line-clamp-1">{item.summary}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link href="/projects" target="_blank">
                <Button variant="ghost" size="sm" leftIcon={<ExternalLink className="h-3.5 w-3.5" />} className="text-slate-300 hover:text-white">
                  View Public
                </Button>
              </Link>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenEdit(item)}
                leftIcon={<Edit2 className="h-3.5 w-3.5" />}
                className="border-white/[0.12] hover:bg-white/[0.08]"
              >
                Edit
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                onClick={() => handleDelete(item.id, item.title)}
                leftIcon={<Trash2 className="h-3.5 w-3.5" />}
              >
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Edit / Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <Card variant="default" className="w-full max-w-xl p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto bg-[#0a0f24]/95 border-white/[0.14]">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 sticky top-0 bg-[#0a0f24] z-10 pt-1">
              <Heading level={2} size="h3" gradient>
                {editingProject ? 'Edit Project' : 'Add New Project'}
              </Heading>
              <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)}>
                <X className="h-5 w-5 text-slate-400 hover:text-white" />
              </Button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <Input
                label="Project Title *"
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

              <Textarea
                label="Short Summary"
                value={formData.summary || ''}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                rows={2}
              />

              <Textarea
                label="Full Description"
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Demo / Documentation URL"
                  value={formData.demoUrl || ''}
                  onChange={(e) => setFormData({ ...formData, demoUrl: e.target.value })}
                />
                <Input
                  label="GitHub Repository URL"
                  value={formData.githubUrl || ''}
                  onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="isFeatured"
                  checked={Boolean(formData.isFeatured)}
                  onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  className="rounded border-white/20 bg-white/5 text-blue-500 focus:ring-blue-500"
                />
                <label htmlFor="isFeatured" className="text-xs font-semibold text-white">
                  Highlight as Featured Showcase
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/[0.08] sticky bottom-0 bg-[#0a0f24] py-2">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="border-white/[0.12]">
                  Cancel
                </Button>
                <Button type="submit" leftIcon={<Save className="h-4 w-4" />} className="font-bold shadow-lg shadow-indigo-500/25">
                  Save Project
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}

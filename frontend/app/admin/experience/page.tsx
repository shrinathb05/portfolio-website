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
import rawExperience from '@content/profile/experience.json';

interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  startDate: string;
  endDate: string;
  current: boolean;
  highlights: string[];
  technologies: string[];
}

export default function AdminExperiencePage() {
  const { toast } = useToast();
  const [experiences, setExperiences] = useState<ExperienceItem[]>(rawExperience as ExperienceItem[]);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExp, setEditingExp] = useState<ExperienceItem | null>(null);
  const [formData, setFormData] = useState<Partial<ExperienceItem>>({
    company: '',
    role: '',
    location: '',
    period: '',
    highlights: [],
  });

  const handleOpenAdd = () => {
    setEditingExp(null);
    setFormData({
      company: '',
      role: '',
      location: 'Navi Mumbai, India',
      period: '2024 – Present',
      highlights: ['Led end-to-end release lifecycle for enterprise applications.'],
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (exp: ExperienceItem) => {
    setEditingExp(exp);
    setFormData({ ...exp });
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.role || !formData.company) return;

    if (editingExp) {
      setExperiences(
        experiences.map((exp) =>
          exp.id === editingExp.id ? ({ ...exp, ...formData } as ExperienceItem) : exp
        )
      );
      toast.success('Role Updated', `"${formData.role}" at ${formData.company} saved.`);
    } else {
      const newItem: ExperienceItem = {
        id: `exp-${Date.now()}`,
        role: formData.role || 'Engineeer',
        company: formData.company || 'Company',
        location: formData.location || 'India',
        period: formData.period || '2024 – Present',
        startDate: '2024-05',
        endDate: 'Present',
        current: true,
        highlights: typeof formData.highlights === 'string'
          ? (formData.highlights as string).split('\n').filter(Boolean)
          : formData.highlights || [],
        technologies: ['Jenkins', 'Git', 'Linux'],
      };
      setExperiences([newItem, ...experiences]);
      toast.success('Role Added', `"${newItem.role}" added to experience.`);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id: string, role: string) => {
    if (confirm(`Delete role entry "${role}"?`)) {
      setExperiences(experiences.filter((e) => e.id !== id));
      toast.success('Experience Deleted', `Role "${role}" has been removed.`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Heading level={1} size="h2" gradient>Experience Management</Heading>
          <p className="text-xs md:text-sm text-slate-400">Manage professional career entries, client roles, and responsibilities.</p>
        </div>
        <Button onClick={handleOpenAdd} leftIcon={<Plus className="h-4 w-4" />} className="font-bold shadow-lg shadow-indigo-500/25">Add Role</Button>
      </div>

      <div className="space-y-4">
        {experiences.map((exp) => (
          <Card key={exp.id} variant="default" className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-[#0a0f24]/80 border-white/[0.08] hover:border-blue-500/30">
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2">
                <Badge variant="primary" size="sm" className="font-mono text-xs">{exp.period}</Badge>
                <span className="text-xs text-slate-400 font-medium font-mono">{exp.location}</span>
              </div>
              <h3 className="font-extrabold text-base text-white">{exp.role}</h3>
              <p className="text-xs font-bold text-blue-400 font-mono">{exp.company}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenEdit(exp)}
                leftIcon={<Edit2 className="h-3.5 w-3.5" />}
                className="border-white/[0.12] hover:bg-white/[0.08]"
              >
                Edit
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                onClick={() => handleDelete(exp.id, exp.role)}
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <Card variant="default" className="w-full max-w-xl p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto bg-[#0a0f24]/95 border-white/[0.14]">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 sticky top-0 bg-[#0a0f24] z-10 pt-1">
              <Heading level={2} size="h3" gradient>
                {editingExp ? 'Edit Work Role' : 'Add Work Role'}
              </Heading>
              <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)}>
                <X className="h-5 w-5 text-slate-400 hover:text-white" />
              </Button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <Input
                label="Role Title *"
                value={formData.role || ''}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                required
              />

              <Input
                label="Company / Employer *"
                value={formData.company || ''}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Period *"
                  value={formData.period || ''}
                  onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                  required
                />
                <Input
                  label="Location"
                  value={formData.location || ''}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>

              <Textarea
                label="Key Highlights (One per line)"
                value={
                  Array.isArray(formData.highlights)
                    ? formData.highlights.join('\n')
                    : (formData.highlights as unknown as string) || ''
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    highlights: e.target.value.split('\n'),
                  })
                }
                rows={4}
              />

              <div className="flex justify-end gap-3 pt-4 border-t border-white/[0.08] sticky bottom-0 bg-[#0a0f24] py-2">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="border-white/[0.12]">
                  Cancel
                </Button>
                <Button type="submit" leftIcon={<Save className="h-4 w-4" />} className="font-bold shadow-lg shadow-indigo-500/25">
                  Save Experience Role
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}

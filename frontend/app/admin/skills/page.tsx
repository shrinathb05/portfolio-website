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
import rawSkills from '@content/profile/skills.json';

interface SkillCategory {
  id: string;
  category: string;
  skills: string[];
}

export default function AdminSkillsPage() {
  const { toast } = useToast();
  const [categories, setCategories] = useState<SkillCategory[]>(
    (rawSkills.categories || []) as SkillCategory[]
  );

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<SkillCategory | null>(null);
  const [categoryName, setCategoryName] = useState('');
  const [skillsInput, setSkillsInput] = useState('');

  const handleOpenAdd = () => {
    setEditingCategory(null);
    setCategoryName('');
    setSkillsInput('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (cat: SkillCategory) => {
    setEditingCategory(cat);
    setCategoryName(cat.category);
    setSkillsInput(cat.skills.join(', '));
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryName) return;

    const parsedSkills = skillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (editingCategory) {
      setCategories(
        categories.map((c) =>
          c.id === editingCategory.id
            ? { ...c, category: categoryName, skills: parsedSkills }
            : c
        )
      );
      toast.success('Domain Updated', `Domain "${categoryName}" saved.`);
    } else {
      const newCat: SkillCategory = {
        id: `cat-${Date.now()}`,
        category: categoryName,
        skills: parsedSkills,
      };
      setCategories([...categories, newCat]);
      toast.success('Domain Created', `Domain "${categoryName}" added.`);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Delete skill category "${name}"?`)) {
      setCategories(categories.filter((c) => c.id !== id));
      toast.success('Category Deleted', `Domain "${name}" removed.`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Heading level={1} size="h2" gradient>Technical Skills Management</Heading>
          <p className="text-xs md:text-sm text-slate-400">Manage technical domain matrices and skill badges.</p>
        </div>
        <Button onClick={handleOpenAdd} leftIcon={<Plus className="h-4 w-4" />} className="font-bold shadow-lg shadow-indigo-500/25">Add Skill Domain</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((catItem) => (
          <Card key={catItem.id} variant="default" className="p-5 flex flex-col justify-between bg-[#0a0f24]/80 border-white/[0.08] hover:border-blue-500/30">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
                <h3 className="font-extrabold text-sm text-white">{catItem.category}</h3>
                <Badge variant="outline" size="sm" className="font-mono text-xs text-blue-400 border-blue-500/30">{catItem.skills.length} Skills</Badge>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {catItem.skills.map((skill: string, idx: number) => (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.1] text-xs text-cyan-300 font-mono font-medium shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-white/[0.08] flex justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenEdit(catItem)}
                leftIcon={<Edit2 className="h-3.5 w-3.5" />}
                className="border-white/[0.12] hover:bg-white/[0.08]"
              >
                Edit Domain
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                onClick={() => handleDelete(catItem.id, catItem.category)}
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
          <Card variant="default" className="w-full max-w-lg p-6 space-y-6 shadow-2xl relative bg-[#0a0f24]/95 border-white/[0.14]">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <Heading level={2} size="h3" gradient>
                {editingCategory ? 'Edit Skill Domain' : 'Add Skill Domain'}
              </Heading>
              <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)}>
                <X className="h-5 w-5 text-slate-400 hover:text-white" />
              </Button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <Input
                label="Domain Category Name *"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                placeholder="e.g. Release Engineering & CI/CD"
                required
              />

              <Textarea
                label="Skills List (Comma separated) *"
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
                placeholder="Jenkins, HCL DevOps, Git, GitHub, UAT Deployments"
                rows={4}
                required
              />

              <div className="flex justify-end gap-3 pt-4 border-t border-white/[0.08]">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="border-white/[0.12]">
                  Cancel
                </Button>
                <Button type="submit" leftIcon={<Save className="h-4 w-4" />} className="font-bold shadow-lg shadow-indigo-500/25">
                  Save Skill Domain
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}

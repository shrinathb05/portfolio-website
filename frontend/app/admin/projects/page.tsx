'use client';

import React, { useState } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  Search,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import rawProjects from '@content/profile/projects.json';

export default function AdminProjectsPage() {
  const { toast } = useToast();
  const [projects, setProjects] = useState(rawProjects);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string, title: string) => {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      setProjects(projects.filter((p) => p.id !== id));
      toast.success('Project Deleted', `"${title}" has been removed.`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Heading level={1} size="h2">
            Projects Management
          </Heading>
          <p className="text-xs md:text-sm text-[var(--muted)]">
            Create, view, update, and manage portfolio project showcases.
          </p>
        </div>

        <Button leftIcon={<Plus className="h-4 w-4" />}>
          Add New Project
        </Button>
      </div>

      <Card variant="default" className="p-4 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Input
            placeholder="Filter projects by title or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            leftIcon={<Search className="h-4 w-4" />}
          />
        </div>
        <Badge variant="primary">{filtered.length} Projects</Badge>
      </Card>

      <div className="space-y-3">
        {filtered.map((item) => (
          <Card key={item.id} variant="default" className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1 flex-1">
              <div className="flex items-center gap-2">
                <Badge variant="primary" size="sm">{item.category}</Badge>
                {item.isFeatured && <Badge variant="success" size="sm">Featured</Badge>}
              </div>
              <h3 className="font-bold text-base text-[var(--text)]">{item.title}</h3>
              <p className="text-xs text-[var(--muted)] line-clamp-1">{item.summary}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button variant="outline" size="sm" leftIcon={<Edit2 className="h-3.5 w-3.5" />}>
                Edit
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-rose-500 hover:text-rose-600 hover:bg-rose-500/10"
                onClick={() => handleDelete(item.id, item.title)}
                leftIcon={<Trash2 className="h-3.5 w-3.5" />}
              >
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

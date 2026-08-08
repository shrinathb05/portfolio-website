'use client';

import React, { useState } from 'react';

import { Plus, Edit2, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import rawExperience from '@content/profile/experience.json';

export default function AdminExperiencePage() {
  const { toast } = useToast();
  const [experiences, setExperiences] = useState(rawExperience);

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
          <Heading level={1} size="h2">Experience Management</Heading>
          <p className="text-xs md:text-sm text-[var(--muted)]">Manage professional career entries, client roles, and responsibilities.</p>
        </div>
        <Button leftIcon={<Plus className="h-4 w-4" />}>Add Role</Button>
      </div>

      <div className="space-y-4">
        {experiences.map((exp) => (
          <Card key={exp.id} variant="default" className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant="primary" size="sm">{exp.period}</Badge>
                <span className="text-xs text-[var(--muted)] font-medium">{exp.location}</span>
              </div>
              <h3 className="font-bold text-base text-[var(--text)]">{exp.role}</h3>
              <p className="text-xs font-semibold text-[var(--primary)]">{exp.company}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button variant="outline" size="sm" leftIcon={<Edit2 className="h-3.5 w-3.5" />}>Edit</Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-rose-500 hover:bg-rose-500/10"
                onClick={() => handleDelete(exp.id, exp.role)}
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

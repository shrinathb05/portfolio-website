'use client';

import { Plus, Edit2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import rawSkills from '@content/profile/skills.json';

export default function AdminSkillsPage() {
  const categories = rawSkills.categories || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Heading level={1} size="h2">Technical Skills Management</Heading>
          <p className="text-xs md:text-sm text-[var(--muted)]">Manage 10 technical domain matrices and skill badges.</p>
        </div>
        <Button leftIcon={<Plus className="h-4 w-4" />}>Add Skill Domain</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((catItem) => (
          <Card key={catItem.id} variant="default" className="p-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
                <h3 className="font-bold text-sm text-[var(--text)]">{catItem.category}</h3>
                <Badge variant="outline" size="sm">{catItem.skills.length} Skills</Badge>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {catItem.skills.map((skill: string, idx: number) => (
                  <Badge key={idx} variant="secondary" size="sm">{skill}</Badge>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--border)] flex justify-end gap-2">
              <Button variant="outline" size="sm" leftIcon={<Edit2 className="h-3.5 w-3.5" />}>Edit Domain</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { Award, Plus, Trash2, Edit2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Button } from '@/components/ui/button';
import rawCertifications from '@content/profile/certifications.json';
import { CertificationItem } from '@/app/certifications/page';

export default function AdminCertificationsPage() {
  const [certifications] = useState<CertificationItem[]>(rawCertifications as CertificationItem[]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Heading level={1} size="h2">Certifications Management</Heading>
          <p className="text-xs md:text-sm text-[var(--muted)]">Add, edit, or manage verified certifications and credential links.</p>
        </div>
        <Button leftIcon={<Plus className="h-4 w-4" />}>Add Certification</Button>
      </div>

      {certifications.length === 0 ? (
        <Card variant="outline" className="p-8 text-center space-y-3">
          <Award className="h-10 w-10 text-[var(--muted)] mx-auto" />
          <Heading level={3} size="h3">No Certifications Recorded</Heading>
          <p className="text-xs text-[var(--muted)] max-w-sm mx-auto">
            You currently have zero formal external certifications in certifications.json. Click below to add a new credential.
          </p>
          <Button variant="outline" size="sm" leftIcon={<Plus className="h-4 w-4" />}>
            Add Certification Entry
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {certifications.map((c, idx) => (
            <Card key={c.id || idx} variant="default" className="p-5 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-base text-[var(--text)]">{c.name}</h3>
                <p className="text-xs text-[var(--muted)]">{c.issuer}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" leftIcon={<Edit2 className="h-3.5 w-3.5" />}>Edit</Button>
                <Button variant="ghost" size="sm" className="text-rose-500" leftIcon={<Trash2 className="h-3.5 w-3.5" />}>Delete</Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

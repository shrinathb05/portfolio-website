'use client';

import React, { useState } from 'react';
import { Award, Plus, Trash2, Edit2, X, Save } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import rawCertifications from '@content/profile/certifications.json';
import { CertificationItem } from '@/app/certifications/page';

export default function AdminCertificationsPage() {
  const { toast } = useToast();
  const [certifications, setCertifications] = useState<CertificationItem[]>(
    rawCertifications as CertificationItem[]
  );

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<CertificationItem | null>(null);
  const [formData, setFormData] = useState<Partial<CertificationItem>>({
    name: '',
    issuer: '',
    issueDate: '',
    credentialId: '',
    credentialUrl: '',
    description: '',
  });

  const handleOpenAdd = () => {
    setEditingCert(null);
    setFormData({
      name: '',
      issuer: 'AWS / RedHat / ITIL',
      issueDate: '2024',
      credentialId: '',
      credentialUrl: '',
      description: '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (cert: CertificationItem) => {
    setEditingCert(cert);
    setFormData({ ...cert });
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    if (editingCert) {
      setCertifications(
        certifications.map((c) =>
          c.id === editingCert.id ? ({ ...c, ...formData } as CertificationItem) : c
        )
      );
      toast.success('Certification Saved', `"${formData.name}" updated.`);
    } else {
      const newCert: CertificationItem = {
        id: `cert-${Date.now()}`,
        name: formData.name || 'New Certification',
        issuer: formData.issuer || 'Issuer',
        issueDate: formData.issueDate || '2024',
        credentialId: formData.credentialId,
        credentialUrl: formData.credentialUrl,
        description: formData.description,
      };
      setCertifications([...certifications, newCert]);
      toast.success('Certification Added', `"${newCert.name}" added.`);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Delete certification "${name}"?`)) {
      setCertifications(certifications.filter((c) => c.id !== id));
      toast.success('Certification Deleted', `"${name}" removed.`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Heading level={1} size="h2" gradient>Certifications Management</Heading>
          <p className="text-xs md:text-sm text-slate-400">Add, edit, or manage verified certifications and credential links.</p>
        </div>
        <Button onClick={handleOpenAdd} leftIcon={<Plus className="h-4 w-4" />} className="font-bold shadow-lg shadow-indigo-500/25">Add Certification</Button>
      </div>

      {certifications.length === 0 ? (
        <Card variant="outline" className="p-8 text-center space-y-3 bg-[#0a0f24]/80 border-white/[0.08]">
          <Award className="h-10 w-10 text-slate-500 mx-auto" />
          <Heading level={3} size="h3" gradient>No Certifications Recorded</Heading>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            You currently have zero formal external certifications in certifications.json. Click below to add a new credential.
          </p>
          <Button onClick={handleOpenAdd} variant="outline" size="sm" leftIcon={<Plus className="h-4 w-4" />} className="border-white/[0.12]">
            Add Certification Entry
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {certifications.map((c, idx) => (
            <Card key={c.id || idx} variant="default" className="p-5 flex justify-between items-center bg-[#0a0f24]/80 border-white/[0.08] hover:border-blue-500/30">
              <div className="space-y-1">
                <h3 className="font-extrabold text-base text-white">{c.name}</h3>
                <p className="text-xs text-blue-400 font-mono">{c.issuer} ({c.issueDate})</p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleOpenEdit(c)}
                  leftIcon={<Edit2 className="h-3.5 w-3.5" />}
                  className="border-white/[0.12] hover:bg-white/[0.08]"
                >
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                  onClick={() => handleDelete(c.id || `${idx}`, c.name || 'Certification')}
                  leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                >
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <Card variant="default" className="w-full max-w-lg p-6 space-y-6 shadow-2xl relative bg-[#0a0f24]/95 border-white/[0.14]">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <Heading level={2} size="h3" gradient>
                {editingCert ? 'Edit Certification' : 'Add Certification'}
              </Heading>
              <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)}>
                <X className="h-5 w-5 text-slate-400 hover:text-white" />
              </Button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <Input
                label="Certification Name *"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />

              <Input
                label="Issuing Organization *"
                value={formData.issuer || ''}
                onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Issue Date"
                  value={formData.issueDate || ''}
                  onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                />
                <Input
                  label="Credential ID"
                  value={formData.credentialId || ''}
                  onChange={(e) => setFormData({ ...formData, credentialId: e.target.value })}
                />
              </div>

              <Input
                label="Credential Verification URL"
                value={formData.credentialUrl || ''}
                onChange={(e) => setFormData({ ...formData, credentialUrl: e.target.value })}
              />

              <Textarea
                label="Description / Scope"
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
              />

              <div className="flex justify-end gap-3 pt-4 border-t border-white/[0.08]">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="border-white/[0.12]">
                  Cancel
                </Button>
                <Button type="submit" leftIcon={<Save className="h-4 w-4" />} className="font-bold shadow-lg shadow-indigo-500/25">
                  Save Certification
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}

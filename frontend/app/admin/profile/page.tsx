'use client';

import React, { useState } from 'react';

import { Save } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import rawProfile from '@content/profile/profile.json';

export default function AdminProfilePage() {
  const { toast } = useToast();
  const [profile, setProfile] = useState(rawProfile);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast.success('Profile Saved', 'Public profile information updated successfully.');
    }, 400);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <Heading level={1} size="h2" gradient>Profile Metadata Settings</Heading>
        <p className="text-xs md:text-sm text-slate-400">Manage public title, headline, status availability, and location.</p>
      </div>

      <Card variant="default" className="p-6 md:p-8 bg-[#0a0f24]/80 border-white/[0.08]">
        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              required
            />
            <Input
              label="Primary Email"
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              required
            />
          </div>

          <Input
            label="Professional Headline"
            value={profile.headline}
            onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
            required
          />

          <Textarea
            label="Tagline Summary"
            value={profile.tagline}
            onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
            rows={3}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Location"
              value={profile.location}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
            />
            <Input
              label="Current Role & Client"
              value={profile.currentCompany}
              onChange={(e) => setProfile({ ...profile, currentCompany: e.target.value })}
            />
          </div>

          <div className="pt-4 border-t border-white/[0.08] flex justify-end">
            <Button type="submit" isLoading={isSaving} leftIcon={<Save className="h-4 w-4" />} className="font-bold shadow-lg shadow-indigo-500/25">
              Save Profile Changes
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

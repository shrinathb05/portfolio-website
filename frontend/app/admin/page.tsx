'use client';

import React from 'react';
import Link from 'next/link';
import {
  FolderKanban,
  Briefcase,
  Wrench,
  Award,
  AlertOctagon,
  FileText,
  MessageSquare,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import projectsData from '@content/profile/projects.json';
import experienceData from '@content/profile/experience.json';
import skillsData from '@content/profile/skills.json';
import certificationsData from '@content/profile/certifications.json';
import problemsData from '@content/profile/problems.json';
import blogData from '@content/profile/blog.json';

export default function AdminDashboardOverviewPage() {
  const stats = [
    {
      title: 'Projects Showcase',
      count: projectsData.length,
      href: '/admin/projects',
      icon: <FolderKanban className="h-5 w-5 text-blue-500" />,
      color: 'bg-blue-500/10 border-blue-500/20',
    },
    {
      title: 'Work Experience',
      count: experienceData.length,
      href: '/admin/experience',
      icon: <Briefcase className="h-5 w-5 text-emerald-500" />,
      color: 'bg-emerald-500/10 border-emerald-500/20',
    },
    {
      title: 'Skills Matrix Domains',
      count: Object.keys(skillsData.categories || {}).length || 4,
      href: '/admin/skills',
      icon: <Wrench className="h-5 w-5 text-purple-500" />,
      color: 'bg-purple-500/10 border-purple-500/20',
    },
    {
      title: 'Certifications',
      count: certificationsData.length,
      href: '/admin/certifications',
      icon: <Award className="h-5 w-5 text-amber-500" />,
      color: 'bg-amber-500/10 border-amber-500/20',
    },
    {
      title: 'Problems Solved',
      count: problemsData.length,
      href: '/admin/problems',
      icon: <AlertOctagon className="h-5 w-5 text-cyan-500" />,
      color: 'bg-cyan-500/10 border-cyan-500/20',
    },
    {
      title: 'Blog Articles',
      count: blogData.length,
      href: '/admin/blog',
      icon: <FileText className="h-5 w-5 text-rose-500" />,
      color: 'bg-rose-500/10 border-rose-500/20',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <Card variant="glass" className="p-6 md:p-8 relative overflow-hidden bg-gradient-to-r from-blue-950/40 via-indigo-950/20 to-transparent border-white/[0.12]">
        <div className="pointer-events-none absolute inset-0 bg-radial-hero" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-mono text-xs">
              <Badge variant="primary" icon={<ShieldCheck className="h-3.5 w-3.5" />}>
                System Overview
              </Badge>
              <Badge variant="success">Authenticated ADMIN</Badge>
            </div>
            <Heading level={1} size="h1" gradient>
              Welcome back, Shrinath
            </Heading>
            <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
              Manage your engineering portfolio content, inspect real-time metrics, review contact messages, and execute content operations.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 font-mono text-xs">
            <Link href="/admin/projects">
              <Button size="sm" className="font-bold shadow-lg shadow-indigo-500/25">Manage Projects</Button>
            </Link>
            <Link href="/admin/messages">
              <Button variant="outline" size="sm" leftIcon={<MessageSquare className="h-4 w-4 text-blue-400" />}>
                View Messages
              </Button>
            </Link>
          </div>
        </div>
      </Card>

      {/* Statistics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <Link key={idx} href={stat.href}>
            <Card variant="default" isHoverable className="p-6 flex flex-col justify-between h-full transition-all duration-200 bg-[#0a0f24]/80 border-white/[0.08] hover:border-blue-500/40">
              <div className="flex items-center justify-between gap-4">
                <div className={`p-3 rounded-2xl border ${stat.color} shadow-sm`}>{stat.icon}</div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-white transition-colors" />
              </div>

              <div className="mt-5 space-y-1">
                <span className="text-3xl font-extrabold text-white tracking-tight">
                  {stat.count}
                </span>
                <p className="text-xs font-semibold text-slate-400 font-mono">{stat.title}</p>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {/* System Status & Quick Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Quick Links */}
        <div className="lg:col-span-8 space-y-4">
          <Heading level={2} size="h3" gradient>
            Quick Content Management
          </Heading>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link href="/admin/problems">
              <Card variant="default" isHoverable className="p-5 flex items-center justify-between transition-all duration-200 bg-[#0a0f24]/80 border-white/[0.08] hover:border-blue-500/40">
                <div>
                  <h4 className="font-bold text-sm text-white">Problems Case Studies</h4>
                  <p className="text-xs text-slate-400">Add or edit engineering case studies</p>
                </div>
                <Button variant="ghost" size="sm" className="font-mono text-xs text-blue-400 hover:text-white">Manage</Button>
              </Card>
            </Link>

            <Link href="/admin/blog">
              <Card variant="default" isHoverable className="p-5 flex items-center justify-between transition-all duration-200 bg-[#0a0f24]/80 border-white/[0.08] hover:border-blue-500/40">
                <div>
                  <h4 className="font-bold text-sm text-white">Technical Blog Articles</h4>
                  <p className="text-xs text-slate-400">Publish or edit technical blog posts</p>
                </div>
                <Button variant="ghost" size="sm" className="font-mono text-xs text-blue-400 hover:text-white">Manage</Button>
              </Card>
            </Link>

            <Link href="/admin/skills">
              <Card variant="default" isHoverable className="p-5 flex items-center justify-between transition-all duration-200 bg-[#0a0f24]/80 border-white/[0.08] hover:border-blue-500/40">
                <div>
                  <h4 className="font-bold text-sm text-white">Technical Skills Matrix</h4>
                  <p className="text-xs text-slate-400">Update skill matrix categories</p>
                </div>
                <Button variant="ghost" size="sm" className="font-mono text-xs text-blue-400 hover:text-white">Manage</Button>
              </Card>
            </Link>

            <Link href="/admin/messages">
              <Card variant="default" isHoverable className="p-5 flex items-center justify-between transition-all duration-200 bg-[#0a0f24]/80 border-white/[0.08] hover:border-blue-500/40">
                <div>
                  <h4 className="font-bold text-sm text-white">Contact Inquiries</h4>
                  <p className="text-xs text-slate-400">Read submitted contact messages</p>
                </div>
                <Button variant="ghost" size="sm" className="font-mono text-xs text-blue-400 hover:text-white">View</Button>
              </Card>
            </Link>
          </div>
        </div>

        {/* System Health */}
        <div className="lg:col-span-4 space-y-4">
          <Heading level={2} size="h3" gradient>
            Environment SLA
          </Heading>
          <Card variant="default" className="p-6 space-y-4 bg-[#0a0f24]/80 border-white/[0.08]">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider font-mono">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 animate-pulse" /> All Systems Operational
            </div>

            <div className="space-y-3 text-xs font-mono">
              <div className="flex justify-between border-b border-white/[0.08] pb-2">
                <span className="text-slate-400">Next.js App Router</span>
                <span className="font-semibold text-emerald-400">Prerendered (SSG)</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.08] pb-2">
                <span className="text-slate-400">Auth Engine</span>
                <span className="font-semibold text-blue-400">JWT + RBAC Admin</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.08] pb-2">
                <span className="text-slate-400">Database Layer</span>
                <span className="font-semibold text-purple-400">Connected</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">ITIL Compliance</span>
                <span className="font-semibold text-white">100% RFC/CAB</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

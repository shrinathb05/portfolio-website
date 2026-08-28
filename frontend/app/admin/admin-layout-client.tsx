'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  FolderKanban,
  Briefcase,
  Wrench,
  Award,
  AlertOctagon,
  FileText,
  UserCheck,
  MessageSquare,
  LogOut,
  Menu,
  X,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ParticleBackground } from '@/components/ui/particle-background';

interface NavLinkItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const ADMIN_NAV_ITEMS: NavLinkItem[] = [
  { label: 'Overview', href: '/admin', icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: 'Projects', href: '/admin/projects', icon: <FolderKanban className="h-4 w-4" /> },
  { label: 'Experience', href: '/admin/experience', icon: <Briefcase className="h-4 w-4" /> },
  { label: 'Skills Matrix', href: '/admin/skills', icon: <Wrench className="h-4 w-4" /> },
  { label: 'Certifications', href: '/admin/certifications', icon: <Award className="h-4 w-4" /> },
  { label: 'Problems Solved', href: '/admin/problems', icon: <AlertOctagon className="h-4 w-4" /> },
  { label: 'Blog Posts', href: '/admin/blog', icon: <FileText className="h-4 w-4" /> },
  { label: 'Profile Settings', href: '/admin/profile', icon: <UserCheck className="h-4 w-4" /> },
  { label: 'Contact Messages', href: '/admin/messages', icon: <MessageSquare className="h-4 w-4" /> },
];

export default function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, isAdmin, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || !isAdmin)) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, isAdmin, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050816] text-white p-6 relative overflow-hidden">
        <ParticleBackground density="sparse" />
        <div className="flex flex-col items-center gap-4 relative z-10">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold shadow-[0_0_24px_rgba(79,124,255,0.4)] animate-pulse border border-white/20">
            <Layers className="h-6 w-6" />
          </div>
          <Skeleton shape="text" className="w-48 h-6" />
          <p className="text-xs text-slate-400 font-mono">Verifying administrator authorization...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen flex bg-[#050816] text-[#F8FAFC] relative overflow-x-hidden">
      <ParticleBackground density="sparse" />

      {/* Desktop Sidebar Navigation */}
      <aside className="hidden lg:flex w-64 flex-col border-r border-white/[0.08] bg-[#070b1e]/90 backdrop-blur-3xl shrink-0 sticky top-0 h-screen z-40">
        {/* Brand Logo Header */}
        <div className="h-16 px-5 border-b border-white/[0.08] flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2.5 group">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold shadow-[0_0_16px_rgba(79,124,255,0.35)] border border-white/20 group-hover:scale-105 transition-transform">
              <Layers className="h-4 w-4" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-sm text-white leading-tight tracking-tight">Admin Portal</span>
              <span className="text-[10px] text-blue-400 uppercase font-bold font-mono">Shrinath Bhosale</span>
            </div>
          </Link>
          <Badge variant="primary" size="sm" className="font-mono text-[10px]">v1.0</Badge>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-none">
          {ADMIN_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_4px_20px_rgba(79,124,255,0.3)] border border-white/20 font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={isActive ? 'text-white' : 'text-blue-400'}>{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                  {isActive && <ChevronRight className="h-3.5 w-3.5 text-white/80" />}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* User Info & Footer Logout */}
        <div className="p-4 border-t border-white/[0.08] flex flex-col gap-3 bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0 border border-white/20 shadow-[0_0_12px_rgba(79,124,255,0.3)]">
              SB
            </div>
            <div className="flex flex-col min-w-0 flex-1">
              <span className="text-xs font-bold text-white truncate">
                {user?.firstName ? `${user.firstName} ${user.lastName || ''}` : 'Shrinath Bhosale'}
              </span>
              <span className="text-[10px] text-slate-400 font-medium truncate font-mono">{user?.email}</span>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={logout}
            leftIcon={<LogOut className="h-3.5 w-3.5" />}
            className="w-full text-xs font-mono border-white/[0.12] hover:bg-white/[0.08]"
          >
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Container Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#050816] relative z-10">
        {/* Top Header Bar */}
        <header className="h-16 px-4 md:px-8 border-b border-white/[0.08] bg-[#070b1e]/80 backdrop-blur-2xl sticky top-0 z-30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-white hover:bg-white/[0.06]"
              aria-label="Open navigation drawer"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <h2 className="font-extrabold text-base md:text-lg text-white tracking-tight">
              {ADMIN_NAV_ITEMS.find((n) => n.href === pathname)?.label || 'Admin Management'}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/" target="_blank">
              <Button variant="outline" size="sm" className="text-xs font-mono border-white/[0.12] hover:bg-white/[0.08]">
                View Public Site
              </Button>
            </Link>
          </div>
        </header>

        {/* Main Content Render */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">{children}</main>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-md" onClick={() => setMobileOpen(false)} />

          <div className="relative w-72 max-w-[80vw] bg-[#070b1e] border-r border-white/[0.1] text-white flex flex-col h-full z-10 shadow-2xl">
            <div className="h-16 px-5 border-b border-white/[0.08] flex items-center justify-between">
              <span className="font-extrabold text-sm text-white">Navigation</span>
              <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)} aria-label="Close drawer">
                <X className="h-5 w-5 text-slate-400 hover:text-white" />
              </Button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3 space-y-1">
              {ADMIN_NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
                    <div
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md font-bold'
                          : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={isActive ? 'text-white' : 'text-blue-400'}>{item.icon}</span>
                        <span>{item.label}</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-white/[0.08]">
              <Button variant="outline" size="sm" onClick={logout} leftIcon={<LogOut className="h-4 w-4" />} className="w-full font-mono border-white/[0.12]">
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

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
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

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
      <div className="min-h-screen flex items-center justify-center bg-[var(--background)] p-6">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-[var(--primary)] text-white flex items-center justify-center font-bold animate-pulse">
            <Layers className="h-5 w-5" />
          </div>
          <Skeleton shape="text" className="w-48 h-6" />
          <p className="text-xs text-[var(--muted)]">Verifying administrator authorization...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen flex bg-[var(--background)] text-[var(--text)] transition-colors duration-200">
      {/* Desktop Sidebar Navigation */}
      <aside className="hidden lg:flex w-64 flex-col border-r border-[var(--border)] bg-[var(--surface)] shrink-0 sticky top-0 h-screen z-40">
        {/* Brand Logo Header */}
        <div className="h-16 px-6 border-b border-[var(--border)] flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-[var(--primary)] text-white flex items-center justify-center font-bold shadow-md">
              <Layers className="h-4 w-4" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-sm text-[var(--text)] leading-tight">Admin Portal</span>
              <span className="text-[10px] text-[var(--muted)] uppercase font-semibold">Shrinath Bhosale</span>
            </div>
          </Link>
          <Badge variant="primary" size="sm">v1.0</Badge>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {ADMIN_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[var(--primary)] text-white shadow-md shadow-[var(--primary)]/20'
                      : 'text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--muted-background)]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {isActive && <ChevronRight className="h-3.5 w-3.5" />}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* User Info & Footer Logout */}
        <div className="p-4 border-t border-[var(--border)] flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-[var(--primary)]/20 text-[var(--primary)] font-bold text-xs flex items-center justify-center shrink-0">
              SB
            </div>
            <div className="flex flex-col min-w-0 flex-1">
              <span className="text-xs font-bold text-[var(--text)] truncate">
                {user?.firstName ? `${user.firstName} ${user.lastName || ''}` : 'Shrinath Bhosale'}
              </span>
              <span className="text-[10px] text-[var(--muted)] truncate">{user?.email}</span>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={logout}
            leftIcon={<LogOut className="h-3.5 w-3.5" />}
            className="w-full text-xs"
          >
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Container Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="h-16 px-4 md:px-8 border-b border-[var(--border)] bg-[var(--surface)] sticky top-0 z-30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden"
              aria-label="Open navigation drawer"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <h2 className="font-bold text-base md:text-lg text-[var(--text)] tracking-tight">
              {ADMIN_NAV_ITEMS.find((n) => n.href === pathname)?.label || 'Admin Management'}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/" target="_blank">
              <Button variant="ghost" size="sm" className="hidden sm:flex text-xs">
                View Public Site
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </header>

        {/* Main Content Render */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">{children}</main>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />

          <div className="relative w-72 max-w-[80vw] bg-[var(--surface)] text-[var(--text)] flex flex-col h-full z-10 shadow-2xl">
            <div className="h-16 px-6 border-b border-[var(--border)] flex items-center justify-between">
              <span className="font-bold text-sm text-[var(--text)]">Admin Menu</span>
              <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            <nav className="flex-1 overflow-y-auto p-4 space-y-1">
              {ADMIN_NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
                  <div
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold ${
                      pathname === item.href
                        ? 'bg-[var(--primary)] text-white'
                        : 'text-[var(--muted)] hover:bg-[var(--muted-background)]'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                </Link>
              ))}
            </nav>

            <div className="p-4 border-t border-[var(--border)]">
              <Button variant="outline" size="sm" onClick={logout} leftIcon={<LogOut className="h-4 w-4" />} className="w-full">
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

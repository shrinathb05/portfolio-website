'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import {
  Sparkles,
  Zap,
  CheckCircle2,
  Bell,
  Mail,
  User,
  ArrowRight,
} from 'lucide-react';
import { ResponsiveHeader } from '@/components/layout/responsive-header';
import { ResponsiveFooter } from '@/components/layout/responsive-footer';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar } from '@/components/ui/avatar';
import { Spinner } from '@/components/ui/spinner';
import { Skeleton } from '@/components/ui/skeleton';
import { Modal } from '@/components/ui/modal';
import { Tooltip } from '@/components/ui/tooltip';
import { useToast } from '@/hooks/use-toast';
import { useModal } from '@/hooks/use-modal';
import {
  FadeUp,
  SlideLeft,
  ScaleIn,
  StaggerContainer,
  StaggerItem,
  ScrollReveal,
  MagneticButton,
  FloatingCard,
} from '@/components/animations/motion';

interface DemoFormData {
  username: string;
  email: string;
  bio: string;
}

export default function DesignSystemPage() {
  const { toast } = useToast();
  const { isOpen, openModal, closeModal } = useModal();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<DemoFormData>();

  const onSubmitForm = async (data: DemoFormData) => {
    await new Promise((res) => setTimeout(res, 800));
    toast.success('Form Submitted Successfully', `Welcome ${data.username}! Your details have been validated.`);
    reset();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)]">
      {/* Global Header */}
      <ResponsiveHeader />

      {/* Hero Banner Section for Design System */}
      <Section spacing="lg" className="border-b border-[var(--border)] bg-gradient-to-b from-[var(--surface)] to-[var(--background)]">
        <Container size="xl">
          <FadeUp>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge variant="primary" icon={<Sparkles className="h-3.5 w-3.5" />}>
                v0.4.0 Foundation
              </Badge>
              <Badge variant="success" icon={<CheckCircle2 className="h-3.5 w-3.5" />}>
                WCAG AAA / AA Accessible
              </Badge>
              <Badge variant="secondary">Next.js 16 App Router</Badge>
            </div>
            <Heading level={1} size="display" gradient className="max-w-4xl">
              Enterprise Portfolio Platform Design System
            </Heading>
            <p className="mt-4 text-lg md:text-xl text-[var(--muted)] max-w-3xl leading-relaxed">
              A high-performance component architecture, dark/light theme engine, design token system, and Framer Motion animation suite engineered for speed, simplicity, and accessibility.
            </p>
          </FadeUp>

          {/* Action Quick Links */}
          <FadeUp delay={0.2} className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Button size="lg" leftIcon={<Zap className="h-5 w-5" />} onClick={openModal}>
                Open Modal Demo
              </Button>
            </MagneticButton>
            <Button
              variant="outline"
              size="lg"
              leftIcon={<Bell className="h-5 w-5" />}
              onClick={() => toast.info('Toast Notification', 'Triggered from design system action button.')}
            >
              Test Notification
            </Button>
          </FadeUp>
        </Container>
      </Section>

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Section 1: Color System & Tokens */}
        <Section id="tokens" spacing="md" className="border-b border-[var(--border)]">
          <ScrollReveal>
            <div className="flex flex-col gap-2 mb-8">
              <Heading level={2} size="h2">
                1. Color System & Design Tokens
              </Heading>
              <p className="text-sm text-[var(--muted)]">
                Standardized HSL & Hex theme tokens defining dark (#09090B) and light (#FAFAFA) mode color spaces.
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {[
              { label: 'Background', darkHex: '#09090B', lightHex: '#FAFAFA', cssVar: 'var(--background)' },
              { label: 'Surface', darkHex: '#111827', lightHex: '#FFFFFF', cssVar: 'var(--surface)' },
              { label: 'Card', darkHex: '#18181B', lightHex: '#FFFFFF', cssVar: 'var(--card)' },
              { label: 'Border', darkHex: '#27272A', lightHex: '#E5E7EB', cssVar: 'var(--border)' },
              { label: 'Primary', darkHex: '#3B82F6', lightHex: '#2563EB', cssVar: 'var(--primary)' },
              { label: 'Accent', darkHex: '#06B6D4', lightHex: '#0891B2', cssVar: 'var(--accent)' },
              { label: 'Text', darkHex: '#FAFAFA', lightHex: '#111827', cssVar: 'var(--text)' },
              { label: 'Muted', darkHex: '#A1A1AA', lightHex: '#6B7280', cssVar: 'var(--muted)' },
            ].map((token) => (
              <StaggerItem key={token.label}>
                <Card variant="outline" className="p-3 flex flex-col gap-3 text-center items-center">
                  <div
                    className="h-12 w-full rounded-md border border-[var(--border)] shadow-inner transition-colors"
                    style={{ backgroundColor: token.cssVar }}
                  />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-semibold text-[var(--text)]">{token.label}</span>
                    <span className="text-[10px] font-mono text-[var(--muted)]">Dark: {token.darkHex}</span>
                    <span className="text-[10px] font-mono text-[var(--muted)]">Light: {token.lightHex}</span>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Typography Scale Preview */}
          <div className="mt-12">
            <Heading level={3} size="h3" className="mb-4">
              Typography Scale (Geist / Inter & JetBrains Mono)
            </Heading>
            <Card variant="default" className="flex flex-col gap-4 divide-y divide-[var(--border)]">
              <div className="pt-2 flex flex-col md:flex-row md:items-center justify-between gap-2">
                <span className="text-xs font-mono text-[var(--muted)]">Display (48px / 60px)</span>
                <span className="text-3xl md:text-4xl font-extrabold tracking-tight">The quick brown fox jumps</span>
              </div>
              <div className="pt-4 flex flex-col md:flex-row md:items-center justify-between gap-2">
                <span className="text-xs font-mono text-[var(--muted)]">Heading 2 (24px / 30px)</span>
                <span className="text-xl md:text-2xl font-bold tracking-tight">Enterprise Portfolio Architecture</span>
              </div>
              <div className="pt-4 flex flex-col md:flex-row md:items-center justify-between gap-2">
                <span className="text-xs font-mono text-[var(--muted)]">Body Text (16px)</span>
                <span className="text-base text-[var(--text)] leading-relaxed">
                  Clean code and modular components engineered for scale and speed.
                </span>
              </div>
              <div className="pt-4 flex flex-col md:flex-row md:items-center justify-between gap-2">
                <span className="text-xs font-mono text-[var(--muted)]">Code Mono (14px)</span>
                <code className="text-sm font-mono text-[var(--accent)] bg-[var(--muted-background)] px-2 py-1 rounded">
                  const system = new DesignSystem(&#123; theme: &apos;dark&apos; &#125;);
                </code>
              </div>
            </Card>
          </div>
        </Section>

        {/* Section 2: UI Component Suite */}
        <Section id="components" spacing="md" className="border-b border-[var(--border)]">
          <ScrollReveal>
            <div className="flex flex-col gap-2 mb-8">
              <Heading level={2} size="h2">
                2. UI Component Library (`components/ui`)
              </Heading>
              <p className="text-sm text-[var(--muted)]">
                Reusable, accessible components built with TailwindCSS and Framer Motion.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Buttons Showcase */}
            <Card variant="default" className="flex flex-col gap-6">
              <CardHeader>
                <CardTitle>Button Variants & States</CardTitle>
                <CardDescription>Primary, Secondary, Outline, Ghost, Danger, Link, and Loading states.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="danger">Danger</Button>
                  <Button variant="link">Link</Button>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                  <Button size="icon"><Sparkles className="h-4 w-4" /></Button>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Button isLoading variant="primary">Loading</Button>
                  <Button disabled variant="primary">Disabled</Button>
                  <Button leftIcon={<Mail className="h-4 w-4" />}>Icon Left</Button>
                  <Button rightIcon={<ArrowRight className="h-4 w-4" />}>Icon Right</Button>
                </div>
              </CardContent>
            </Card>

            {/* Cards Showcase */}
            <Card variant="default" className="flex flex-col gap-6">
              <CardHeader>
                <CardTitle>Card Variants & Hover Motion</CardTitle>
                <CardDescription>Default, Outline, Glassmorphism, and Floating cards.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card variant="default" isHoverable className="p-4">
                  <h4 className="font-bold text-sm">Default Card</h4>
                  <p className="text-xs text-[var(--muted)] mt-1">Standard container styling.</p>
                </Card>
                <Card variant="glass" isHoverable className="p-4">
                  <h4 className="font-bold text-sm">Glassmorphism Card</h4>
                  <p className="text-xs text-[var(--muted)] mt-1">Backdrop blur glass effect.</p>
                </Card>
                <FloatingCard>
                  <Card variant="floating" className="p-4">
                    <h4 className="font-bold text-sm">Floating Motion Card</h4>
                    <p className="text-xs text-[var(--muted)] mt-1">Subtle floating continuous animation.</p>
                  </Card>
                </FloatingCard>
                <Card variant="outline" isHoverable className="p-4">
                  <h4 className="font-bold text-sm">Outline Card</h4>
                  <p className="text-xs text-[var(--muted)] mt-1">Transparent bordered container.</p>
                </Card>
              </CardContent>
            </Card>

            {/* Badges, Avatars & Spinners */}
            <Card variant="default" className="flex flex-col gap-6">
              <CardHeader>
                <CardTitle>Badges, Avatars & Spinners</CardTitle>
                <CardDescription>Status indicators, user avatars, and loading spinners.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="default">Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="success" icon={<CheckCircle2 className="h-3 w-3" />}>Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="danger">Danger</Badge>
                  <Badge variant="outline">Outline</Badge>
                </div>
                <div className="flex items-center gap-4">
                  <Avatar size="sm" initials="SM" status="online" />
                  <Avatar size="md" initials="MD" status="away" />
                  <Avatar size="lg" initials="LG" status="offline" />
                  <Avatar size="xl" initials="XL" status="online" />
                </div>
                <div className="flex items-center gap-4">
                  <Spinner size="sm" variant="primary" />
                  <Spinner size="md" variant="accent" />
                  <Spinner size="lg" variant="muted" />
                </div>
              </CardContent>
            </Card>

            {/* Skeletons, Tooltips & Toasts */}
            <Card variant="default" className="flex flex-col gap-6">
              <CardHeader>
                <CardTitle>Skeletons, Tooltips & Toast Triggers</CardTitle>
                <CardDescription>Loading states and interactive notifications.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <Skeleton shape="text" className="w-3/4" />
                  <Skeleton shape="text" className="w-1/2" />
                  <Skeleton shape="rectangular" className="h-10 w-full" />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Tooltip content="Tooltip on top" position="top">
                    <Button variant="outline" size="sm">Top Tooltip</Button>
                  </Tooltip>
                  <Tooltip content="Tooltip on right" position="right">
                    <Button variant="outline" size="sm">Right Tooltip</Button>
                  </Tooltip>
                  <Tooltip content="Tooltip on bottom" position="bottom">
                    <Button variant="outline" size="sm">Bottom Tooltip</Button>
                  </Tooltip>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button size="sm" variant="outline" onClick={() => toast.success('Action Saved', 'Your preferences have been saved.')}>
                    Toast Success
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => toast.error('Connection Failed', 'Unable to reach backend server.')}>
                    Toast Error
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => toast.warning('Storage Warning', 'Disk capacity at 90% quota.')}>
                    Toast Warning
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Section 3: Form Controls & React Hook Form Integration */}
        <Section id="forms" spacing="md" className="border-b border-[var(--border)]">
          <ScrollReveal>
            <div className="flex flex-col gap-2 mb-8">
              <Heading level={2} size="h2">
                3. Form Controls & Validation Integration
              </Heading>
              <p className="text-sm text-[var(--muted)]">
                Accessible form inputs and textareas integrated with React Hook Form validation.
              </p>
            </div>
          </ScrollReveal>

          <Card variant="default" className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit(onSubmitForm)} className="flex flex-col gap-5">
              <Input
                label="Username"
                placeholder="e.g. dev_architect"
                leftIcon={<User className="h-4 w-4" />}
                error={errors.username?.message}
                {...register('username', { required: 'Username is required', minLength: { value: 3, message: 'Minimum 3 characters' } })}
              />

              <Input
                label="Email Address"
                type="email"
                placeholder="developer@enterprise.local"
                leftIcon={<Mail className="h-4 w-4" />}
                error={errors.email?.message}
                {...register('email', {
                  required: 'Email address is required',
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' },
                })}
              />

              <Textarea
                label="Developer Biography"
                placeholder="Describe your engineering experience and technical interests..."
                maxLength={250}
                error={errors.bio?.message}
                {...register('bio', { required: 'Bio description is required' })}
              />

              <Button type="submit" variant="primary" isLoading={isSubmitting} leftIcon={<CheckCircle2 className="h-4 w-4" />}>
                Submit Form Validation
              </Button>
            </form>
          </Card>
        </Section>

        {/* Section 4: Framer Motion Animation Suite */}
        <Section id="animations" spacing="md">
          <ScrollReveal>
            <div className="flex flex-col gap-2 mb-8">
              <Heading level={2} size="h2">
                4. Framer Motion Animation Suite
              </Heading>
              <p className="text-sm text-[var(--muted)]">
                Reusable motion components for entrance transitions, stagger effects, and scroll-triggered animations.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FadeUp delay={0.1}>
              <Card variant="outline" className="p-6 text-center">
                <Heading level={4} size="h4">FadeUp Component</Heading>
                <p className="text-xs text-[var(--muted)] mt-2">Smooth vertical entry transition.</p>
              </Card>
            </FadeUp>

            <SlideLeft delay={0.2}>
              <Card variant="outline" className="p-6 text-center">
                <Heading level={4} size="h4">SlideLeft Component</Heading>
                <p className="text-xs text-[var(--muted)] mt-2">Horizontal entrance motion.</p>
              </Card>
            </SlideLeft>

            <ScaleIn delay={0.3}>
              <Card variant="outline" className="p-6 text-center">
                <Heading level={4} size="h4">ScaleIn Component</Heading>
                <p className="text-xs text-[var(--muted)] mt-2">Scale expansion animation.</p>
              </Card>
            </ScaleIn>
          </div>
        </Section>
      </main>

      {/* Modal Dialog Instance */}
      <Modal
        isOpen={isOpen}
        onClose={closeModal}
        title="Interactive Modal Foundation"
        description="Built with Framer Motion, backdrop blur, ESC listener, and WCAG dialog semantics."
        footer={
          <>
            <Button variant="secondary" onClick={closeModal}>Cancel</Button>
            <Button variant="primary" onClick={() => { closeModal(); toast.success('Modal Confirmed', 'Dialog action executed successfully.'); }}>Confirm Action</Button>
          </>
        }
      >
        <div className="flex flex-col gap-4 text-sm text-[var(--text)]">
          <p>
            This modal dialog demonstrates full accessibility keyboard focus trapping, background scroll locking, and smooth entrance/exit animations.
          </p>
          <Input label="Sample Modal Input" placeholder="Type inside modal..." />
        </div>
      </Modal>

      {/* Global Footer */}
      <ResponsiveFooter />
    </div>
  );
}

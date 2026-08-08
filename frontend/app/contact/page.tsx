'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Mail,
  MapPin,
  Share2,
  Code2,
  Send,
  CheckCircle2,
  Copy,
  Clock,
  Sparkles,
  MessageSquare,
  User,
  FileText,
} from 'lucide-react';
import { ResponsiveHeader } from '@/components/layout/responsive-header';
import { ResponsiveFooter } from '@/components/layout/responsive-footer';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import {
  FadeUp,
  StaggerContainer,
  StaggerItem,
  ScrollReveal,
  MagneticButton,
} from '@/components/animations/motion';
import { getContactData, ContactData } from '@/services/contact';

export default function ContactPage() {
  const { toast } = useToast();
  const [contactData, setContactData] = useState<ContactData | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getContactData();
        setContactData(data);
      } catch (err) {
        console.error('Error loading contact data:', err);
      }
    }
    loadData();
  }, []);

  const handleCopyEmail = () => {
    const email = contactData?.email || 'bhosaleshri05@gmail.com';
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    toast.success('Email Copied', `${email} has been copied to your clipboard.`);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Validation Error', 'Please fill out all required fields.');
      return;
    }

    setIsSubmitting(true);

    // Simulate sending contact message
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success(
        'Message Sent Successfully!',
        'Thank you for reaching out, Shrinath will get back to you shortly.'
      );
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 600);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200">
      {/* Header */}
      <ResponsiveHeader />

      {/* Page Banner */}
      <Section spacing="md" className="border-b border-[var(--border)] bg-gradient-to-b from-[var(--surface)] to-[var(--background)]">
        <Container size="xl">
          <FadeUp>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="primary" icon={<Mail className="h-3.5 w-3.5" />}>
                Direct Communication
              </Badge>
              <Badge variant="success" icon={<span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />}>
                Available for Roles
              </Badge>
            </div>
            <Heading level={1} size="display" gradient>
              Get In Touch
            </Heading>
            <p className="mt-3 text-base md:text-lg text-[var(--muted)] max-w-3xl leading-relaxed">
              Open for Release Engineering, DevOps Automation, and L2 Production Support opportunities. Send a message or connect directly through professional channels.
            </p>
          </FadeUp>
        </Container>
      </Section>

      {/* Main Contact Section */}
      <main className="flex-1">
        <Section spacing="lg">
          <Container size="xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left Column (5 Cols): Direct Contact Information & Cards */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                <ScrollReveal>
                  <div className="flex flex-col gap-2 mb-2">
                    <Badge variant="secondary" className="w-fit">Contact Details</Badge>
                    <Heading level={2} size="h2">
                      Reach Out Directly
                    </Heading>
                    <p className="text-sm text-[var(--muted)]">
                      Preferred communication method is email or LinkedIn message.
                    </p>
                  </div>
                </ScrollReveal>

                <StaggerContainer className="flex flex-col gap-4">
                  {/* Email Card */}
                  <StaggerItem>
                    <Card variant="default" isHoverable className="p-5 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] shrink-0">
                          <Mail className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs text-[var(--muted)] font-medium">Direct Email</p>
                          <a
                            href={`mailto:${contactData?.email || 'bhosaleshri05@gmail.com'}`}
                            className="font-bold text-sm text-[var(--text)] hover:text-[var(--primary)] transition-colors"
                          >
                            {contactData?.email || 'bhosaleshri05@gmail.com'}
                          </a>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="shrink-0"
                      >
                        {copiedEmail ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </Card>
                  </StaggerItem>

                  {/* Location Card */}
                  <StaggerItem>
                    <Card variant="default" className="p-5 flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-[var(--accent)]/10 text-[var(--accent)] shrink-0">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs text-[var(--muted)] font-medium">Location</p>
                        <p className="font-bold text-sm text-[var(--text)]">
                          {contactData?.location || 'Dombivli, Thane, India'}
                        </p>
                      </div>
                    </Card>
                  </StaggerItem>

                  {/* LinkedIn Card */}
                  <StaggerItem>
                    <Card variant="default" isHoverable className="p-5 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 shrink-0">
                          <Share2 className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs text-[var(--muted)] font-medium">LinkedIn Network</p>
                          <p className="font-bold text-sm text-[var(--text)]">shrinathbhosale05</p>
                        </div>
                      </div>
                      <a
                        href={contactData?.socials.linkedin || 'https://www.linkedin.com/in/shrinathbhosale05'}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Button variant="outline" size="sm">Connect</Button>
                      </a>
                    </Card>
                  </StaggerItem>

                  {/* GitHub Card */}
                  <StaggerItem>
                    <Card variant="default" isHoverable className="p-5 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-xl bg-slate-500/10 text-[var(--text)] shrink-0">
                          <Code2 className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs text-[var(--muted)] font-medium">GitHub Repository</p>
                          <p className="font-bold text-sm text-[var(--text)]">shrinathb05</p>
                        </div>
                      </div>
                      <a
                        href={contactData?.socials.github || 'https://github.com/shrinathb05'}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Button variant="outline" size="sm">View Repos</Button>
                      </a>
                    </Card>
                  </StaggerItem>
                </StaggerContainer>

                {/* Status Box */}
                <Card variant="glass" className="p-6 border-[var(--primary)]/20 flex flex-col gap-3 mt-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                    <Clock className="h-4 w-4" />
                    <span>Response Time SLA</span>
                  </div>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">
                    Typically responds within 24 hours for engineering recruitment, technical discussions, and consulting inquiries.
                  </p>
                </Card>
              </div>

              {/* Right Column (7 Cols): Interactive Form */}
              <div className="lg:col-span-7">
                <Card variant="default" className="p-6 md:p-10 flex flex-col gap-6 shadow-xl border-[var(--border)]">
                  <div>
                    <Badge variant="primary" icon={<MessageSquare className="h-3.5 w-3.5" />} className="w-fit mb-2">
                      Send a Message
                    </Badge>
                    <Heading level={2} size="h2">
                      Inquire or Leave a Message
                    </Heading>
                    <p className="text-sm text-[var(--muted)] mt-1">
                      Fill out the form below and I will respond to your message directly.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-5 mt-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Input
                        label="Full Name *"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        leftIcon={<User className="h-4 w-4" />}
                        required
                      />

                      <Input
                        label="Email Address *"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        leftIcon={<Mail className="h-4 w-4" />}
                        required
                      />
                    </div>

                    <Input
                      label="Subject"
                      placeholder="Engineering Role / Project Discussion"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      leftIcon={<FileText className="h-4 w-4" />}
                    />

                    <Textarea
                      label="Message *"
                      placeholder="Please share details about your role, team, or project inquiry..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={5}
                      required
                    />

                    <MagneticButton className="mt-2">
                      <Button
                        type="submit"
                        size="lg"
                        isLoading={isSubmitting}
                        leftIcon={<Send className="h-4 w-4" />}
                        className="w-full sm:w-auto"
                      >
                        Send Message
                      </Button>
                    </MagneticButton>
                  </form>
                </Card>
              </div>
            </div>
          </Container>
        </Section>

        {/* Navigation CTA */}
        <Section spacing="lg" className="border-t border-[var(--border)] bg-[var(--surface)]">
          <Container size="lg">
            <Card variant="glass" className="p-8 md:p-12 text-center flex flex-col items-center gap-6 border-[var(--primary)]/30">
              <div className="h-12 w-12 rounded-2xl bg-[var(--primary)] text-white flex items-center justify-center font-bold shadow-xl">
                <Sparkles className="h-6 w-6" />
              </div>
              <Heading level={2} size="h1" gradient>
                Looking for Technical Resume Details?
              </Heading>
              <p className="text-base text-[var(--muted)] max-w-xl leading-relaxed">
                Download the complete PDF resume or inspect dedicated career timeline and technical skills.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
                <a href="/DevOpsEngineer.pdf" download="Shrinath_Bhosale_Release_Engineer.pdf">
                  <MagneticButton>
                    <Button size="lg" leftIcon={<Mail className="h-4 w-4" />}>
                      Download Resume PDF
                    </Button>
                  </MagneticButton>
                </a>
                <Link href="/about">
                  <Button variant="secondary" size="lg">
                    About Shrinath
                  </Button>
                </Link>
                <Link href="/experience">
                  <Button variant="outline" size="lg">
                    Experience Timeline
                  </Button>
                </Link>
              </div>
            </Card>
          </Container>
        </Section>
      </main>

      {/* Footer */}
      <ResponsiveFooter />
    </div>
  );
}

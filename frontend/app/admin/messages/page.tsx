'use client';

import React, { useState } from 'react';

import { Mail, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface ContactMessageItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

const SAMPLE_MESSAGES: ContactMessageItem[] = [
  {
    id: 'msg-1',
    name: 'Robert Vance',
    email: 'robert.vance@techcorp.com',
    subject: 'Senior Release Engineer Opportunity (BFSI)',
    message: 'Hi Shrinath, we reviewed your release engineering background at L&T Finance and YES Bank. We have an open Senior Release Engineer role leading our CI/CD pipeline team.',
    isRead: false,
    createdAt: '2026-08-07 14:30',
  },
  {
    id: 'msg-2',
    name: 'Ananya Sharma',
    email: 'ananya.s@fintech-solutions.in',
    subject: 'DevOps & Database Release Operations Consulting',
    message: 'Hello Shrinath, loved your case study on multi-database schema validation. Would like to connect regarding an advisory session for our DevOps platform.',
    isRead: true,
    createdAt: '2026-08-05 09:15',
  },
];

export default function AdminMessagesPage() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<ContactMessageItem[]>(SAMPLE_MESSAGES);
  const [selectedMsg, setSelectedMsg] = useState<ContactMessageItem | null>(SAMPLE_MESSAGES[0] || null);

  const handleMarkAsRead = (id: string) => {
    setMessages(messages.map((m) => (m.id === id ? { ...m, isRead: true } : m)));
    if (selectedMsg?.id === id) {
      setSelectedMsg({ ...selectedMsg, isRead: true });
    }
    toast.success('Message Status Updated', 'Marked as read.');
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this contact message?')) {
      setMessages(messages.filter((m) => m.id !== id));
      if (selectedMsg?.id === id) {
        setSelectedMsg(null);
      }
      toast.success('Message Deleted', 'Contact message removed.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Heading level={1} size="h2">Contact Messages</Heading>
        <p className="text-xs md:text-sm text-[var(--muted)]">Review and manage submitted contact inquiries and recruitment messages.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Messages List (5 Cols) */}
        <div className="lg:col-span-5 space-y-3">
          {messages.length === 0 ? (
            <Card variant="outline" className="p-6 text-center text-xs text-[var(--muted)]">
              No submitted contact messages found.
            </Card>
          ) : (
            messages.map((msg) => (
              <Card
                key={msg.id}
                variant="default"
                isHoverable
                onClick={() => {
                  setSelectedMsg(msg);
                  if (!msg.isRead) handleMarkAsRead(msg.id);
                }}
                className={`p-4 flex flex-col gap-2 cursor-pointer transition-all ${
                  selectedMsg?.id === msg.id ? 'border-[var(--primary)] bg-[var(--primary)]/5' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-xs text-[var(--text)] truncate">{msg.name}</span>
                  {!msg.isRead ? (
                    <Badge variant="primary" size="sm">New</Badge>
                  ) : (
                    <span className="text-[10px] text-[var(--muted)] font-mono">{msg.createdAt}</span>
                  )}
                </div>
                <p className="text-xs font-semibold text-[var(--primary)] truncate">{msg.subject}</p>
                <p className="text-xs text-[var(--muted)] line-clamp-2">{msg.message}</p>
              </Card>
            ))
          )}
        </div>

        {/* Selected Message Inspector (7 Cols) */}
        <div className="lg:col-span-7">
          {selectedMsg ? (
            <Card variant="default" className="p-6 md:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
                <div>
                  <Badge variant="secondary" className="mb-2">{selectedMsg.isRead ? 'Read' : 'Unread'}</Badge>
                  <h3 className="font-bold text-lg text-[var(--text)]">{selectedMsg.subject}</h3>
                  <p className="text-xs text-[var(--muted)] mt-1">From: {selectedMsg.name} ({selectedMsg.email})</p>
                  <span className="text-[10px] text-[var(--muted)] font-mono block mt-1">Received: {selectedMsg.createdAt}</span>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  className="text-rose-500"
                  onClick={() => handleDelete(selectedMsg.id)}
                  leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                >
                  Delete
                </Button>
              </div>

              <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs md:text-sm text-[var(--text)] leading-relaxed whitespace-pre-line">
                {selectedMsg.message}
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <a href={`mailto:${selectedMsg.email}?subject=RE: ${encodeURIComponent(selectedMsg.subject)}`}>
                  <Button size="sm" leftIcon={<Mail className="h-4 w-4" />}>
                    Reply via Email
                  </Button>
                </a>
              </div>
            </Card>
          ) : (
            <Card variant="outline" className="p-12 text-center text-xs text-[var(--muted)]">
              Select a message from the left list to view details.
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

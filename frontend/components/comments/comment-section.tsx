'use client';

import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  CornerDownRight,
  Send,
  User,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/auth-context';

export interface CommentReply {
  id: string;
  authorName: string;
  authorEmail: string;
  content: string;
  createdAt: string;
  likes: number;
  dislikes: number;
  userLiked?: boolean;
  userDisliked?: boolean;
}

export interface CommentItem {
  id: string;
  authorName: string;
  authorEmail: string;
  content: string;
  createdAt: string;
  likes: number;
  dislikes: number;
  userLiked?: boolean;
  userDisliked?: boolean;
  replies: CommentReply[];
}

interface CommentSectionProps {
  targetId: string; // e.g. "prob-1" or "blog-1"
  targetTitle?: string;
}

const DEFAULT_COMMENTS: Record<string, CommentItem[]> = {
  default: [
    {
      id: 'c-1',
      authorName: 'Alex Rivera',
      authorEmail: 'alex.rivera@devops.org',
      content: 'Excellent breakdown! The pre-release dry runs in DR environments approach really highlights how critical CAB validation is for enterprise banking systems.',
      createdAt: '2 hours ago',
      likes: 8,
      dislikes: 0,
      replies: [
        {
          id: 'r-1',
          authorName: 'Shrinath Bhosale',
          authorEmail: 'bhosaleshri05@gmail.com',
          content: 'Thank you Alex! Indeed, pre-prod and DR dry runs helped us catch 90% of database schema drift before touching production clusters.',
          createdAt: '1 hour ago',
          likes: 5,
          dislikes: 0,
        },
      ],
    },
    {
      id: 'c-2',
      authorName: 'Priya Sharma',
      authorEmail: 'priya.s@techfin.in',
      content: 'Great case study. How did you manage Oracle and PostgreSQL schema lock timeouts during peak release windows?',
      createdAt: '5 hours ago',
      likes: 4,
      dislikes: 0,
      replies: [],
    },
  ],
};

export function CommentSection({ targetId, targetTitle }: CommentSectionProps) {
  const { toast } = useToast();
  const { user } = useAuth();

  const storageKey = `comments_${targetId}`;

  // Deterministic state initializer for SSR
  const [comments, setComments] = useState<CommentItem[]>(
    () => DEFAULT_COMMENTS[targetId] || DEFAULT_COMMENTS['default']
  );

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            queueMicrotask(() => {
              setComments(parsed);
            });
          }
        } catch {
          // Fallback
        }
      }
    }
  }, [storageKey]);

  const [newCommentText, setNewCommentText] = useState('');
  
  // Lazy state initializers for user info
  const [authorName, setAuthorName] = useState(() => {
    if (user?.firstName) return `${user.firstName} ${user.lastName || ''}`.trim();
    return '';
  });
  
  const [authorEmail, setAuthorEmail] = useState(() => user?.email || '');
  const [isReplyingTo, setIsReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [expandedReplies, setExpandedReplies] = useState<Record<string, boolean>>({});

  const saveComments = (updated: CommentItem[]) => {
    setComments(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const nameToUse = authorName.trim() || 'Anonymous Engineer';
    const emailToUse = authorEmail.trim() || 'visitor@portfolio.test';

    const newComment: CommentItem = {
      id: `comment-${Date.now()}`,
      authorName: nameToUse,
      authorEmail: emailToUse,
      content: newCommentText.trim(),
      createdAt: 'Just now',
      likes: 0,
      dislikes: 0,
      replies: [],
    };

    const updated = [newComment, ...comments];
    saveComments(updated);
    setNewCommentText('');
    toast.success('Comment Posted', 'Your comment is now live on this article.');
  };

  const handleAddReply = (commentId: string) => {
    if (!replyText.trim()) return;

    const nameToUse = authorName.trim() || 'Anonymous Engineer';
    const emailToUse = authorEmail.trim() || 'visitor@portfolio.test';

    const newReply: CommentReply = {
      id: `reply-${Date.now()}`,
      authorName: nameToUse,
      authorEmail: emailToUse,
      content: replyText.trim(),
      createdAt: 'Just now',
      likes: 0,
      dislikes: 0,
    };

    const updated = comments.map((c) => {
      if (c.id === commentId) {
        return {
          ...c,
          replies: [...c.replies, newReply],
        };
      }
      return c;
    });

    saveComments(updated);
    setReplyText('');
    setIsReplyingTo(null);
    setExpandedReplies((prev) => ({ ...prev, [commentId]: true }));
    toast.success('Reply Posted', 'Your reply has been added to the discussion thread.');
  };

  const handleLikeComment = (commentId: string) => {
    const updated = comments.map((c) => {
      if (c.id === commentId) {
        const userLiked = !c.userLiked;
        const likesDelta = userLiked ? 1 : -1;
        let dislikes = c.dislikes;
        let userDisliked = c.userDisliked;
        if (userLiked && userDisliked) {
          userDisliked = false;
          dislikes -= 1;
        }
        return {
          ...c,
          likes: c.likes + likesDelta,
          dislikes,
          userLiked,
          userDisliked,
        };
      }
      return c;
    });
    saveComments(updated);
  };

  const handleDislikeComment = (commentId: string) => {
    const updated = comments.map((c) => {
      if (c.id === commentId) {
        const userDisliked = !c.userDisliked;
        const dislikesDelta = userDisliked ? 1 : -1;
        let likes = c.likes;
        let userLiked = c.userLiked;
        if (userDisliked && userLiked) {
          userLiked = false;
          likes -= 1;
        }
        return {
          ...c,
          dislikes: c.dislikes + dislikesDelta,
          likes,
          userLiked,
          userDisliked,
        };
      }
      return c;
    });
    saveComments(updated);
  };

  const toggleExpandReplies = (commentId: string) => {
    setExpandedReplies((prev) => ({
      ...prev,
      [commentId]: !prev[commentId],
    }));
  };

  const totalComments = comments.reduce((acc, c) => acc + 1 + c.replies.length, 0);

  return (
    <Card variant="glass" className="p-6 md:p-8 space-y-6 mt-10">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/[0.08] pb-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-blue-500 dark:text-blue-400" />
          <h3 className="font-bold text-lg text-[var(--text)] font-mono">
            Discussion & Comments ({totalComments})
          </h3>
        </div>
        {targetTitle && <span className="sr-only">{targetTitle}</span>}
        <Badge variant="primary" size="sm" className="font-mono text-xs">Community Thread</Badge>
      </div>

      {/* Main Comment Input Box (YouTube Style) */}
      <form onSubmit={handleAddComment} className="space-y-3 bg-slate-50/80 dark:bg-white/[0.02] p-4 rounded-2xl border border-slate-200/80 dark:border-white/[0.08] backdrop-blur-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            placeholder="Your Name *"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            required
            className="text-xs font-mono"
          />
          <Input
            placeholder="Your Email *"
            type="email"
            value={authorEmail}
            onChange={(e) => setAuthorEmail(e.target.value)}
            required
            className="text-xs font-mono"
          />
        </div>

        <Textarea
          placeholder="Add a public comment..."
          value={newCommentText}
          onChange={(e) => setNewCommentText(e.target.value)}
          rows={3}
          required
          className="text-xs md:text-sm"
        />

        <div className="flex justify-end gap-2 pt-1">
          {newCommentText.trim() && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setNewCommentText('')}
              className="text-xs font-mono"
            >
              Cancel
            </Button>
          )}
          <Button
            type="submit"
            size="sm"
            disabled={!newCommentText.trim()}
            leftIcon={<Send className="h-3.5 w-3.5" />}
            className="text-xs rounded-full px-5 font-bold shadow-md shadow-indigo-500/25"
          >
            Comment
          </Button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-6 pt-2">
        {comments.length === 0 ? (
          <p className="text-xs text-[var(--muted)] text-center py-6">
            No comments yet. Be the first to share your thoughts!
          </p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="space-y-3">
              {/* Parent Comment */}
              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-full bg-[var(--primary)]/15 text-[var(--primary)] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {comment.authorName ? comment.authorName.charAt(0).toUpperCase() : <User className="h-4 w-4" />}
                </div>

                <div className="flex-1 space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-[var(--text)]">{comment.authorName}</span>
                    <span className="text-[10px] text-[var(--muted)]">{comment.createdAt}</span>
                  </div>

                  <p className="text-xs md:text-sm text-[var(--text)] leading-relaxed whitespace-pre-line">
                    {comment.content}
                  </p>

                  {/* YouTube Action Bar (Like, Dislike, Reply) */}
                  <div className="flex items-center gap-4 text-xs pt-1">
                    <button
                      type="button"
                      onClick={() => handleLikeComment(comment.id)}
                      className={`flex items-center gap-1 hover:text-[var(--primary)] transition-colors ${
                        comment.userLiked ? 'text-[var(--primary)] font-bold' : 'text-[var(--muted)]'
                      }`}
                    >
                      <ThumbsUp className="h-3.5 w-3.5" />
                      <span>{comment.likes > 0 ? comment.likes : ''}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDislikeComment(comment.id)}
                      className={`flex items-center gap-1 hover:text-rose-500 transition-colors ${
                        comment.userDisliked ? 'text-rose-500 font-bold' : 'text-[var(--muted)]'
                      }`}
                    >
                      <ThumbsDown className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setIsReplyingTo(isReplyingTo === comment.id ? null : comment.id)
                      }
                      className="text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)] transition-colors rounded-full px-2 py-0.5"
                    >
                      Reply
                    </button>
                  </div>

                  {/* Reply Input Box */}
                  {isReplyingTo === comment.id && (
                    <div className="mt-3 space-y-2 bg-[var(--surface)] p-3 rounded-xl border border-[var(--border)]">
                      <Textarea
                        placeholder={`Reply to @${comment.authorName}...`}
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        rows={2}
                        className="text-xs"
                      />
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setIsReplyingTo(null);
                            setReplyText('');
                          }}
                          className="text-xs"
                        >
                          Cancel
                        </Button>
                        <Button
                          size="sm"
                          disabled={!replyText.trim()}
                          onClick={() => handleAddReply(comment.id)}
                          className="text-xs rounded-full"
                        >
                          Reply
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Threaded Replies Collapsible */}
                  {comment.replies.length > 0 && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => toggleExpandReplies(comment.id)}
                        className="flex items-center gap-1 text-xs font-semibold text-[var(--primary)] hover:underline"
                      >
                        <CornerDownRight className="h-3.5 w-3.5" />
                        {expandedReplies[comment.id] ? (
                          <>
                            <span>Hide {comment.replies.length} replies</span>
                            <ChevronUp className="h-3 w-3" />
                          </>
                        ) : (
                          <>
                            <span>View {comment.replies.length} {comment.replies.length === 1 ? 'reply' : 'replies'}</span>
                            <ChevronDown className="h-3 w-3" />
                          </>
                        )}
                      </button>

                      {/* Nested Replies List */}
                      {expandedReplies[comment.id] && (
                        <div className="pl-4 mt-3 border-l-2 border-[var(--border)] space-y-3">
                          {comment.replies.map((reply) => (
                            <div key={reply.id} className="flex items-start gap-2.5">
                              <div className="h-7 w-7 rounded-full bg-[var(--primary)]/20 text-[var(--primary)] font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                                {reply.authorName.charAt(0).toUpperCase()}
                              </div>
                              <div className="space-y-1 flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-bold text-xs text-[var(--text)]">{reply.authorName}</span>
                                  <span className="text-[10px] text-[var(--muted)]">{reply.createdAt}</span>
                                </div>
                                <p className="text-xs text-[var(--text)] leading-normal whitespace-pre-line">
                                  {reply.content}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}

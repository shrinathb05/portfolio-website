'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Save, FileText, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getApiUrl } from '@/lib/api';
import rawBlog from '@content/profile/blog.json';

interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  tags: string[];
  readingTime: string;
  publishedAt: string;
  isFeatured: boolean;
}

export default function AdminBlogPage() {
  const { toast } = useToast();
  const [posts, setPosts] = useState<BlogPostItem[]>(
    () => rawBlog as BlogPostItem[]
  );

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('admin_blog_data');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            queueMicrotask(() => {
              setPosts(parsed);
            });
          }
        } catch {
          // Fallback
        }
      }
    }
  }, []);

  const persistBlog = async (updated: BlogPostItem[]) => {
    setPosts(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('admin_blog_data', JSON.stringify(updated));
    }
    try {
      await fetch(getApiUrl('/api/v1/content/save'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'blog', data: updated }),
      });
    } catch {
      // Offline fallback
    }
  };

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPostItem | null>(null);
  const [formData, setFormData] = useState<{
    title: string;
    slug: string;
    category: string;
    excerpt: string;
    content: string;
    tags: string;
    readingTime: string;
    publishedAt: string;
    isFeatured: boolean;
  }>({
    title: '',
    slug: '',
    category: 'Release Engineering',
    excerpt: '',
    content: '',
    tags: '',
    readingTime: '6 min read',
    publishedAt: '2026-08-08',
    isFeatured: false,
  });

  const handleOpenAdd = () => {
    setEditingPost(null);
    setFormData({
      title: '',
      slug: '',
      category: 'Release Engineering',
      excerpt: '',
      content: '### 1. Overview\nEnter article details here...\n\n### 2. Strategy\nFurther technical breakdown...',
      tags: 'Jenkins, HCL DevOps, ITIL, Release Management, Git',
      readingTime: '5 min read',
      publishedAt: new Date().toISOString().split('T')[0],
      isFeatured: false,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (post: BlogPostItem) => {
    setEditingPost(post);
    setFormData({
      title: post.title || '',
      slug: post.slug || '',
      category: post.category || '',
      excerpt: post.excerpt || '',
      content: post.content || '',
      tags: Array.isArray(post.tags) ? post.tags.join(', ') : '',
      readingTime: post.readingTime || '5 min read',
      publishedAt: post.publishedAt || new Date().toISOString().split('T')[0],
      isFeatured: Boolean(post.isFeatured),
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    const parsedTags = formData.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const generatedSlug =
      formData.slug || formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    let updatedList: BlogPostItem[];

    if (editingPost) {
      updatedList = posts.map((p) =>
        p.id === editingPost.id
          ? {
              ...p,
              title: formData.title,
              slug: generatedSlug,
              category: formData.category,
              excerpt: formData.excerpt,
              content: formData.content,
              tags: parsedTags,
              readingTime: formData.readingTime,
              publishedAt: formData.publishedAt,
              isFeatured: formData.isFeatured,
            }
          : p
      );
      toast.success('Article Saved', `"${formData.title}" updated.`);
    } else {
      const newPost: BlogPostItem = {
        id: `blog-${Date.now()}`,
        slug: generatedSlug,
        title: formData.title,
        category: formData.category || 'Engineering',
        excerpt: formData.excerpt || '',
        content: formData.content || '',
        tags: parsedTags,
        readingTime: formData.readingTime || '5 min read',
        publishedAt: formData.publishedAt || new Date().toISOString().split('T')[0],
        isFeatured: Boolean(formData.isFeatured),
      };
      updatedList = [newPost, ...posts];
      toast.success('Article Published', `"${newPost.title}" created.`);
    }

    await persistBlog(updatedList);
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`Delete blog post "${title}"?`)) {
      const updatedList = posts.filter((p) => p.id !== id);
      await persistBlog(updatedList);
      toast.success('Article Deleted', `"${title}" has been removed.`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Heading level={1} size="h2" gradient>Technical Blog Management</Heading>
          <p className="text-xs md:text-sm text-slate-400">Publish, edit, draft, and write full technical articles.</p>
        </div>
        <Button onClick={handleOpenAdd} leftIcon={<Plus className="h-4 w-4" />} className="font-bold shadow-lg shadow-indigo-500/25">New Article</Button>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <Card key={post.id} variant="default" className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-[#0a0f24]/80 border-white/[0.08] hover:border-blue-500/30">
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2">
                <Badge variant="primary" size="sm" className="font-mono text-xs">{post.category}</Badge>
                {post.isFeatured && <Badge variant="success" size="sm" className="font-mono text-xs">Featured Spotlight</Badge>}
                <span className="text-xs text-slate-400 font-mono">{post.publishedAt}</span>
              </div>
              <h3 className="font-extrabold text-base text-white">{post.title}</h3>
              <p className="text-xs text-slate-400 line-clamp-1">{post.excerpt}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link href={`/blog/${post.slug}`} target="_blank">
                <Button variant="ghost" size="sm" leftIcon={<ExternalLink className="h-3.5 w-3.5" />} className="text-slate-300 hover:text-white">
                  View Live
                </Button>
              </Link>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenEdit(post)}
                leftIcon={<Edit2 className="h-3.5 w-3.5" />}
                className="border-white/[0.12] hover:bg-white/[0.08]"
              >
                Edit
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                onClick={() => handleDelete(post.id, post.title)}
                leftIcon={<Trash2 className="h-3.5 w-3.5" />}
              >
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <Card variant="default" className="w-full max-w-3xl p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto bg-[#0a0f24]/95 border-white/[0.14]">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 sticky top-0 bg-[#0a0f24] z-10 pt-1">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-400" />
                <Heading level={2} size="h3" gradient>
                  {editingPost ? 'Edit Blog Article Body' : 'New Blog Article Body'}
                </Heading>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)}>
                <X className="h-5 w-5 text-slate-400 hover:text-white" />
              </Button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <Input
                label="Article Title *"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Category *"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                />
                <Input
                  label="URL Slug (Optional)"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="zero-failure-enterprise-releases"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Reading Time"
                  value={formData.readingTime}
                  onChange={(e) => setFormData({ ...formData, readingTime: e.target.value })}
                />
                <Input
                  label="Publish Date"
                  value={formData.publishedAt}
                  onChange={(e) => setFormData({ ...formData, publishedAt: e.target.value })}
                />
              </div>

              <Input
                label="Tags (Comma separated)"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                placeholder="Jenkins, HCL DevOps, ITIL, Release Management, Git"
              />

              <Textarea
                label="Excerpt Summary *"
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                rows={2}
                required
              />

              <Textarea
                label="Full Article Body (Markdown supported) *"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Write full article body text and markdown headers..."
                rows={10}
                required
              />

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="isFeaturedBlog"
                  checked={Boolean(formData.isFeatured)}
                  onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  className="rounded border-white/20 bg-white/5 text-blue-500 focus:ring-blue-500"
                />
                <label htmlFor="isFeaturedBlog" className="text-xs font-semibold text-white">
                  Pin as Featured Blog Spotlight
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/[0.08] sticky bottom-0 bg-[#0a0f24] py-3">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="border-white/[0.12]">
                  Cancel
                </Button>
                <Button type="submit" leftIcon={<Save className="h-4 w-4" />} className="font-bold shadow-lg shadow-indigo-500/25">
                  Save Full Article
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}

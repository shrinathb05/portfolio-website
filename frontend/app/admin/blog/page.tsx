'use client';

import React, { useState } from 'react';

import { Plus, Edit2, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import rawBlog from '@content/profile/blog.json';

export default function AdminBlogPage() {
  const { toast } = useToast();
  const [posts, setPosts] = useState(rawBlog);

  const handleDelete = (id: string, title: string) => {
    if (confirm(`Delete blog post "${title}"?`)) {
      setPosts(posts.filter((p) => p.id !== id));
      toast.success('Article Deleted', `"${title}" has been removed.`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Heading level={1} size="h2">Technical Blog Management</Heading>
          <p className="text-xs md:text-sm text-[var(--muted)]">Publish, edit, draft, and manage technical articles.</p>
        </div>
        <Button leftIcon={<Plus className="h-4 w-4" />}>New Article</Button>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <Card key={post.id} variant="default" className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant="primary" size="sm">{post.category}</Badge>
                {post.isFeatured && <Badge variant="success" size="sm">Featured Spotlight</Badge>}
                <span className="text-xs text-[var(--muted)] font-mono">{post.publishedAt}</span>
              </div>
              <h3 className="font-bold text-base text-[var(--text)]">{post.title}</h3>
              <p className="text-xs text-[var(--muted)] line-clamp-1">{post.excerpt}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button variant="outline" size="sm" leftIcon={<Edit2 className="h-3.5 w-3.5" />}>Edit</Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-rose-500 hover:bg-rose-500/10"
                onClick={() => handleDelete(post.id, post.title)}
                leftIcon={<Trash2 className="h-3.5 w-3.5" />}
              >
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

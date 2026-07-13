"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBlog } from "@/lib/actions/content";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const CATEGORIES = ["Career Advice", "Technical", "Strategy", "Cost Optimization", "Industry News"];

export default function NewBlogPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    try {
      await createBlog({
        title: fd.get("title") as string,
        content: fd.get("content") as string,
        excerpt: fd.get("excerpt") as string || undefined,
        author: fd.get("author") as string,
        category: fd.get("category") as string || undefined,
        tags: (fd.get("tags") as string).split(",").map(t => t.trim()).filter(Boolean),
        seoTitle: fd.get("seoTitle") as string || undefined,
        seoDesc: fd.get("seoDesc") as string || undefined,
      });
      router.push("/admin/content/blogs");
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/content/blogs" className="text-muted hover:text-ink transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-ink text-[24px] font-semibold" style={{ letterSpacing: "-0.4px" }}>New Blog Post</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="bg-semantic-down/10 border border-semantic-down/20 text-semantic-down text-[14px] px-4 py-3 rounded-lg">{error}</div>
        )}

        <div className="bg-canvas rounded-xl border border-hairline p-6 space-y-4">
          <h2 className="text-ink text-[16px] font-semibold">Post Details</h2>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Title *</label>
            <input name="title" required className="input-base" placeholder="Enter blog post title..." />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Excerpt</label>
            <textarea name="excerpt" rows={2} className="input-base h-auto resize-none"
              placeholder="Brief summary of the post..." />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Content *</label>
            <textarea name="content" required rows={12} className="input-base h-auto resize-none font-mono text-[14px]"
              placeholder="Write your content here (HTML supported)..." />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[14px] font-medium text-ink mb-1.5">Author *</label>
              <input name="author" required className="input-base" placeholder="Dr. Sarah Chen" />
            </div>
            <div>
              <label className="block text-[14px] font-medium text-ink mb-1.5">Category</label>
              <select name="category" className="input-base">
                <option value="">Select category</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Tags (comma separated)</label>
            <input name="tags" className="input-base" placeholder="AWS, Career, Certification" />
          </div>
        </div>

        <div className="bg-canvas rounded-xl border border-hairline p-6 space-y-4">
          <h2 className="text-ink text-[16px] font-semibold">SEO</h2>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Meta Title</label>
            <input name="seoTitle" className="input-base" placeholder="Post title for search engines" />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Meta Description</label>
            <textarea name="seoDesc" rows={2} className="input-base h-auto resize-none"
              placeholder="Brief description for search engines..." />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" disabled={loading} className="btn-primary">{loading ? "Creating..." : "Create Post"}</button>
          <Link href="/admin/content/blogs" className="btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
}

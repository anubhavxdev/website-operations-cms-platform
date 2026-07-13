"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createCourse } from "@/lib/actions/content";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const CATEGORIES = ["Cloud Computing", "Data Engineering", "DevOps", "Security", "AI/ML", "Networking"];
const LEVELS = ["Beginner", "Intermediate", "Advanced"];

export default function NewCoursePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    try {
      await createCourse({
        title: fd.get("title") as string,
        description: fd.get("description") as string,
        category: fd.get("category") as string,
        level: fd.get("level") as string,
        instructor: fd.get("instructor") as string,
        price: parseFloat(fd.get("price") as string) || 0,
        duration: fd.get("duration") as string || undefined,
        tags: (fd.get("tags") as string).split(",").map(t => t.trim()).filter(Boolean),
        seoTitle: fd.get("seoTitle") as string || undefined,
        seoDesc: fd.get("seoDesc") as string || undefined,
      });
      router.push("/admin/content/courses");
    } catch (err: any) {
      setError(err.message || "Something went wrong");
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/content/courses" className="text-muted hover:text-ink transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-ink text-[24px] font-semibold" style={{ letterSpacing: "-0.4px" }}>New Course</h1>
          <p className="text-body text-[14px]">Create a new course</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="bg-semantic-down/10 border border-semantic-down/20 text-semantic-down text-[14px] px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {/* Basic info card */}
        <div className="bg-canvas rounded-xl border border-hairline p-6 space-y-4">
          <h2 className="text-ink text-[16px] font-semibold">Course Details</h2>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Title *</label>
            <input name="title" required className="input-base" placeholder="e.g. AWS Solutions Architect – Associate" />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Description *</label>
            <textarea name="description" required rows={4} className="input-base h-auto resize-none"
              placeholder="Describe what students will learn..." />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[14px] font-medium text-ink mb-1.5">Category *</label>
              <select name="category" required className="input-base">
                <option value="">Select category</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[14px] font-medium text-ink mb-1.5">Level</label>
              <select name="level" className="input-base">
                {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[14px] font-medium text-ink mb-1.5">Instructor *</label>
              <input name="instructor" required className="input-base" placeholder="Dr. Sarah Chen" />
            </div>
            <div>
              <label className="block text-[14px] font-medium text-ink mb-1.5">Price ($)</label>
              <input name="price" type="number" min="0" step="0.01" className="input-base" placeholder="299" />
            </div>
            <div>
              <label className="block text-[14px] font-medium text-ink mb-1.5">Duration</label>
              <input name="duration" className="input-base" placeholder="40 hours" />
            </div>
          </div>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Tags (comma separated)</label>
            <input name="tags" className="input-base" placeholder="AWS, Cloud, Architecture" />
          </div>
        </div>

        {/* SEO card */}
        <div className="bg-canvas rounded-xl border border-hairline p-6 space-y-4">
          <h2 className="text-ink text-[16px] font-semibold">SEO</h2>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Meta Title</label>
            <input name="seoTitle" className="input-base" placeholder="AWS Solutions Architect Course | CloudLearn" />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Meta Description</label>
            <textarea name="seoDesc" rows={2} className="input-base h-auto resize-none"
              placeholder="Prepare for the AWS SAA-C03 exam..." />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? "Creating..." : "Create Course"}
          </button>
          <Link href="/admin/content/courses" className="btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
}

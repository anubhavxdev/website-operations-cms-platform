"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createWebinar } from "@/lib/actions/content";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NewWebinarPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    try {
      await createWebinar({
        title: fd.get("title") as string,
        description: fd.get("description") as string,
        host: fd.get("host") as string,
        scheduledAt: fd.get("scheduledAt") ? new Date(fd.get("scheduledAt") as string) : undefined,
        duration: fd.get("duration") ? parseInt(fd.get("duration") as string) : undefined,
        tags: (fd.get("tags") as string).split(",").map(t => t.trim()).filter(Boolean),
      });
      router.push("/admin/content/webinars");
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/content/webinars" className="text-muted hover:text-ink transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-ink text-[24px] font-semibold" style={{ letterSpacing: "-0.4px" }}>New Webinar</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="bg-[#cf202f1a] border border-[#cf202f33] text-[#cf202f] text-[14px] px-4 py-3 rounded-[16px]">{error}</div>
        )}

        <div className="bg-white rounded-[24px] border border-[#dee1e6] p-6 space-y-4">
          <h2 className="text-[#0a0b0d] text-[16px] font-semibold">Webinar Details</h2>
          <div>
            <label className="block text-[14px] font-medium text-[#0a0b0d] mb-1.5">Title *</label>
            <input name="title" required className="input-base" placeholder="e.g. AWS re:Invent Recap 2026" />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-[#0a0b0d] mb-1.5">Description *</label>
            <textarea name="description" required rows={4} className="input-base" style={{ height: "auto" }}
              placeholder="Describe what attendees will learn..." />
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[14px] font-medium text-[#0a0b0d] mb-1.5">Host *</label>
              <input name="host" required className="input-base" placeholder="Dr. Sarah Chen" />
            </div>
            <div>
              <label className="block text-[14px] font-medium text-[#0a0b0d] mb-1.5">Date & Time</label>
              <input name="scheduledAt" type="datetime-local" className="input-base" />
            </div>
            <div>
              <label className="block text-[14px] font-medium text-[#0a0b0d] mb-1.5">Duration (min)</label>
              <input name="duration" type="number" min="15" className="input-base" placeholder="60" />
            </div>
          </div>
          <div>
            <label className="block text-[14px] font-medium text-[#0a0b0d] mb-1.5">Tags (comma separated)</label>
            <input name="tags" className="input-base" placeholder="AWS, Cloud, Architecture" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" disabled={loading} className="btn-primary">{loading ? "Creating..." : "Create Webinar"}</button>
          <Link href="/admin/content/webinars" className="btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
}

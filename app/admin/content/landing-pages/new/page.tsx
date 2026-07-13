"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createLandingPage } from "@/lib/actions/content";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const TEMPLATES = ["default", "bootcamp", "lead-gen", "enterprise", "webinar"];

export default function NewLandingPagePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    try {
      await createLandingPage({
        title: fd.get("title") as string,
        template: fd.get("template") as string,
        conversionGoal: fd.get("conversionGoal") as string || undefined,
        seoTitle: fd.get("seoTitle") as string || undefined,
        seoDesc: fd.get("seoDesc") as string || undefined,
      });
      router.push("/admin/content/landing-pages");
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/content/landing-pages" className="text-muted hover:text-ink transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-ink text-[24px] font-semibold" style={{ letterSpacing: "-0.4px" }}>New Landing Page</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div style={{ background: "#cf202f1a", border: "1px solid #cf202f33", color: "#cf202f" }}
            className="text-[14px] px-4 py-3 rounded-[16px]">{error}</div>
        )}

        <div className="feature-card space-y-4">
          <h2 className="text-[#0a0b0d] text-[16px] font-semibold">Page Details</h2>
          <div>
            <label className="block text-[14px] font-medium text-[#0a0b0d] mb-1.5">Page Title *</label>
            <input name="title" required className="input-base" placeholder="e.g. AWS Bootcamp 2026" />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[14px] font-medium text-[#0a0b0d] mb-1.5">Template</label>
              <select name="template" className="input-base" defaultValue="default">
                {TEMPLATES.map(t => (
                  <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1).replace("-", " ")}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[14px] font-medium text-[#0a0b0d] mb-1.5">Conversion Goal</label>
              <input name="conversionGoal" className="input-base" placeholder="e.g. Email capture" />
            </div>
          </div>
        </div>

        <div className="feature-card space-y-4">
          <h2 className="text-[#0a0b0d] text-[16px] font-semibold">SEO</h2>
          <div>
            <label className="block text-[14px] font-medium text-[#0a0b0d] mb-1.5">Meta Title</label>
            <input name="seoTitle" className="input-base" placeholder="Page title for search engines" />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-[#0a0b0d] mb-1.5">Meta Description</label>
            <textarea name="seoDesc" rows={2} className="input-base" style={{ height: "auto" }}
              placeholder="Brief page description for SEO..." />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" disabled={loading} className="btn-primary">{loading ? "Creating..." : "Create Page"}</button>
          <Link href="/admin/content/landing-pages" className="btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
}

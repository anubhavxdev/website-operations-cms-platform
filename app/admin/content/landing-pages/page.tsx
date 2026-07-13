import Link from "next/link";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/Badge";
import { Plus, Layout } from "lucide-react";
import { publishLandingPage, deleteLandingPage } from "@/lib/actions/content";
import DeleteButton from "@/components/admin/DeleteButton";

export default async function LandingPagesPage() {
  const pages = await db.landingPage.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-ink text-[24px] font-semibold" style={{ letterSpacing: "-0.4px" }}>Landing Pages</h1>
          <p className="text-body text-[14px] mt-0.5">{pages.length} total pages</p>
        </div>
        <Link href="/admin/content/landing-pages/new" className="btn-primary gap-2">
          <Plus size={16} /> New Page
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pages.map((page) => (
          <div key={page.id} className="bg-canvas rounded-xl border border-hairline p-6 hover:shadow-card transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-full bg-surface-strong flex items-center justify-center">
                <Layout size={16} className="text-primary" />
              </div>
              <StatusBadge status={page.status} />
            </div>
            <h3 className="text-ink text-[16px] font-semibold mb-1">{page.title}</h3>
            <p className="text-muted text-[12px] mb-2">/{page.slug}</p>
            {page.conversionGoal && (
              <p className="text-body text-[13px] mb-4 line-clamp-1">Goal: {page.conversionGoal}</p>
            )}
            <p className="text-muted text-[12px] mb-4">Updated {formatDate(page.updatedAt)}</p>
            <div className="flex items-center gap-2">
              {page.status === "DRAFT" && (
                <form action={publishLandingPage.bind(null, page.id)}>
                  <button type="submit" className="btn-primary text-[13px] h-auto py-1.5 px-3">Publish</button>
                </form>
              )}
              {page.status === "PUBLISHED" && (
                <Link href={`/landing/${page.slug}`} target="_blank" className="btn-secondary text-[13px] h-auto py-1.5 px-3">
                  View →
                </Link>
              )}
              <form action={deleteLandingPage.bind(null, page.id)}>
                <DeleteButton confirmMessage="Delete this page?" />
              </form>
            </div>
          </div>
        ))}
        {pages.length === 0 && (
          <div className="col-span-3 text-center py-16">
            <Layout size={40} className="text-hairline mx-auto mb-3" />
            <p className="text-muted text-[14px]">No landing pages yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

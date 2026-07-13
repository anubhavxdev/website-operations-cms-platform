import Link from "next/link";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/Badge";
import { Plus, Megaphone, Calendar } from "lucide-react";
import { publishWebinar, deleteWebinar } from "@/lib/actions/content";
import DeleteButton from "@/components/admin/DeleteButton";

export default async function WebinarsAdminPage() {
  const webinars = await db.webinar.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-ink text-[24px] font-semibold" style={{ letterSpacing: "-0.4px" }}>Webinars</h1>
          <p className="text-body text-[14px] mt-0.5">{webinars.length} total webinars</p>
        </div>
        <Link href="/admin/content/webinars/new" className="btn-primary gap-2">
          <Plus size={16} /> New Webinar
        </Link>
      </div>

      <div className="bg-canvas rounded-xl border border-hairline overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-hairline bg-surface-soft">
              <th className="text-left text-[12px] font-semibold text-muted uppercase tracking-wide px-6 py-3">Webinar</th>
              <th className="text-left text-[12px] font-semibold text-muted uppercase tracking-wide px-4 py-3">Scheduled</th>
              <th className="text-left text-[12px] font-semibold text-muted uppercase tracking-wide px-4 py-3">Status</th>
              <th className="px-6 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {webinars.map((webinar) => (
              <tr key={webinar.id} className="hover:bg-surface-soft/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-surface-strong flex items-center justify-center flex-shrink-0">
                      <Megaphone size={14} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-ink text-[14px] font-medium line-clamp-1">{webinar.title}</p>
                      <p className="text-muted text-[12px]">{webinar.host} · {webinar.duration ? `${webinar.duration} min` : "—"}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-muted text-[13px]">
                  {webinar.scheduledAt ? (
                    <span className="flex items-center gap-1.5"><Calendar size={13} /> {formatDate(webinar.scheduledAt)}</span>
                  ) : "—"}
                </td>
                <td className="px-4 py-4"><StatusBadge status={webinar.status} /></td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 justify-end">
                    {webinar.status === "DRAFT" && (
                      <form action={publishWebinar.bind(null, webinar.id)}>
                        <button type="submit" className="btn-primary text-[13px] h-auto py-1.5 px-3">Publish</button>
                      </form>
                    )}
                    <form action={deleteWebinar.bind(null, webinar.id)}>
                      <DeleteButton confirmMessage="Delete this webinar?" />
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {webinars.length === 0 && (
          <div className="text-center py-16">
            <Megaphone size={40} className="text-hairline mx-auto mb-3" />
            <p className="text-muted text-[14px]">No webinars yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { AlertTriangle, CheckCircle, AlertCircle, Info } from "lucide-react";

const ISSUE_TYPE_LABELS: Record<string, string> = {
  MISSING_META_TITLE: "Missing Meta Title",
  MISSING_META_DESCRIPTION: "Missing Meta Description",
  MISSING_ALT_TEXT: "Missing Alt Text",
  DUPLICATE_H1: "Duplicate H1 Tag",
  BROKEN_INTERNAL_LINK: "Broken Internal Link",
  BROKEN_EXTERNAL_LINK: "Broken External Link",
  LARGE_IMAGE: "Large Image",
  MISSING_FEATURED_IMAGE: "Missing Featured Image",
  LOW_CONTENT: "Low Content",
  ORPHAN_PAGE: "Orphan Page",
  MISSING_OG_IMAGE: "Missing OG Image",
};

const SEVERITY_ICONS: Record<string, any> = {
  CRITICAL: AlertTriangle,
  HIGH: AlertCircle,
  MEDIUM: Info,
  LOW: Info,
};

const SEVERITY_STYLES: Record<string, string> = {
  CRITICAL: "bg-semantic-down/10 text-semantic-down border-semantic-down/20",
  HIGH: "bg-semantic-down/10 text-semantic-down border-semantic-down/20",
  MEDIUM: "bg-accent-yellow/10 text-[#b37f00] border-accent-yellow/20",
  LOW: "bg-surface-strong text-muted border-hairline",
};

export default async function SeoPage({
  searchParams,
}: { searchParams: Promise<{ type?: string; severity?: string }> }) {
  const params = await searchParams;

  const issues = await db.seoIssue.findMany({
    where: {
      isResolved: false,
      ...(params.type && { issueType: params.type }),
      ...(params.severity && { severity: params.severity as any }),
    },
    orderBy: [{ severity: "desc" }, { detectedAt: "desc" }],
  });

  const counts = await db.seoIssue.groupBy({
    by: ["severity"],
    where: { isResolved: false },
    _count: true,
  });
  const countMap = Object.fromEntries(counts.map((c) => [c.severity, c._count]));

  const totalIssues = issues.length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-ink text-[24px] font-semibold" style={{ letterSpacing: "-0.4px" }}>SEO Management</h1>
        <p className="text-body text-[14px] mt-0.5">{totalIssues} open issues detected</p>
      </div>

      {/* Severity summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Critical", key: "CRITICAL", color: "text-semantic-down", bg: "bg-semantic-down/10" },
          { label: "High", key: "HIGH", color: "text-semantic-down", bg: "bg-semantic-down/10" },
          { label: "Medium", key: "MEDIUM", color: "text-[#b37f00]", bg: "bg-accent-yellow/10" },
          { label: "Low", key: "LOW", color: "text-muted", bg: "bg-surface-strong" },
        ].map((sev) => (
          <a
            key={sev.key}
            href={`/admin/seo?severity=${sev.key}`}
            className={`bg-canvas rounded-xl border p-5 hover:shadow-card transition-shadow ${params.severity === sev.key ? "border-primary" : "border-hairline"}`}
          >
            <div className={`text-ink font-mono text-[28px] font-medium ${sev.color}`}>
              {countMap[sev.key] ?? 0}
            </div>
            <p className="text-muted text-[13px] mt-1">{sev.label} priority</p>
          </a>
        ))}
      </div>

      {/* Issue type filter */}
      <div className="flex flex-wrap gap-2">
        <a href="/admin/seo" className={`badge-pill cursor-pointer hover:bg-hairline transition-colors ${!params.type && !params.severity ? "bg-ink text-canvas" : ""}`}>
          All Issues
        </a>
        {Object.entries(ISSUE_TYPE_LABELS).map(([key, label]) => (
          <a key={key} href={`/admin/seo?type=${key}`}
            className={`badge-pill cursor-pointer hover:bg-hairline transition-colors text-[11px] ${params.type === key ? "bg-ink text-canvas" : ""}`}>
            {label}
          </a>
        ))}
      </div>

      {/* Issues table */}
      <div className="bg-canvas rounded-xl border border-hairline overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-hairline bg-surface-soft">
              <th className="text-left text-[12px] font-semibold text-muted uppercase tracking-wide px-6 py-3">Page</th>
              <th className="text-left text-[12px] font-semibold text-muted uppercase tracking-wide px-4 py-3">Issue</th>
              <th className="text-left text-[12px] font-semibold text-muted uppercase tracking-wide px-4 py-3">Severity</th>
              <th className="text-left text-[12px] font-semibold text-muted uppercase tracking-wide px-4 py-3">Detected</th>
              <th className="px-6 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {issues.map((issue) => {
              const SevIcon = SEVERITY_ICONS[issue.severity] ?? Info;
              return (
                <tr key={issue.id} className="hover:bg-surface-soft/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-ink text-[14px] font-medium">{issue.pageTitle || "Unknown Page"}</p>
                    <p className="text-muted text-[12px] font-mono">{issue.pageUrl}</p>
                  </td>
                  <td className="px-4 py-4">
                    <p className="text-ink text-[13px]">{ISSUE_TYPE_LABELS[issue.issueType] ?? issue.issueType}</p>
                    {issue.issueDetail && (
                      <p className="text-muted text-[12px] mt-0.5">{issue.issueDetail}</p>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-pill text-[12px] font-semibold border ${SEVERITY_STYLES[issue.severity]}`}>
                      <SevIcon size={12} />
                      {issue.severity}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-muted text-[13px]">{formatDate(issue.detectedAt)}</td>
                  <td className="px-6 py-4">
                    <button className="text-primary text-[13px] font-medium hover:text-primary-active transition-colors flex items-center gap-1">
                      <CheckCircle size={14} /> Resolve
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {issues.length === 0 && (
          <div className="text-center py-16">
            <CheckCircle size={40} className="text-semantic-up mx-auto mb-3" />
            <p className="text-ink text-[16px] font-medium mb-1">No SEO issues</p>
            <p className="text-muted text-[14px]">All pages look great!</p>
          </div>
        )}
      </div>
    </div>
  );
}

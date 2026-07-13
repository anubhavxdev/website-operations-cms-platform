import { db } from "@/lib/db";
import { AlertTriangle, AlertCircle, Info, CheckCircle, ExternalLink, Play } from "lucide-react";
import { triggerQualityScan } from "@/lib/actions/quality";

const ISSUE_CHECKS = [
  { type: "MISSING_META_TITLE", label: "Missing Meta Titles", severity: "HIGH" },
  { type: "MISSING_META_DESCRIPTION", label: "Missing Meta Descriptions", severity: "HIGH" },
  { type: "MISSING_ALT_TEXT", label: "Missing Image Alt Text", severity: "MEDIUM" },
  { type: "DUPLICATE_H1", label: "Duplicate H1 Tags", severity: "MEDIUM" },
  { type: "BROKEN_INTERNAL_LINK", label: "Broken Internal Links", severity: "CRITICAL" },
  { type: "BROKEN_EXTERNAL_LINK", label: "Broken External Links", severity: "HIGH" },
  { type: "LARGE_IMAGE", label: "Large Images (>1MB)", severity: "LOW" },
  { type: "MISSING_FEATURED_IMAGE", label: "Missing Featured Images", severity: "MEDIUM" },
  { type: "LOW_CONTENT", label: "Low Content Pages", severity: "MEDIUM" },
  { type: "ORPHAN_PAGE", label: "Orphan Pages", severity: "LOW" },
];

const SEV_ICONS: Record<string, any> = {
  CRITICAL: AlertTriangle,
  HIGH: AlertCircle,
  MEDIUM: Info,
  LOW: Info,
};

const SEV_STYLES: Record<string, string> = {
  CRITICAL: "bg-semantic-down/10 text-semantic-down",
  HIGH: "bg-semantic-down/10 text-semantic-down",
  MEDIUM: "bg-accent-yellow/10 text-[#b37f00]",
  LOW: "bg-surface-strong text-muted",
};

export default async function QualityPage() {
  const issues = await db.seoIssue.findMany({ where: { isResolved: false } });

  // Group by type
  const byType = ISSUE_CHECKS.map((check) => ({
    ...check,
    count: issues.filter((i) => i.issueType === check.type).length,
    issues: issues.filter((i) => i.issueType === check.type),
  }));

  const totalIssues = issues.length;
  const criticalCount = issues.filter((i) => i.severity === "CRITICAL").length;
  const highCount = issues.filter((i) => i.severity === "HIGH").length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-ink text-[24px] font-semibold" style={{ letterSpacing: "-0.4px" }}>Website Quality Center</h1>
          <p className="text-body text-[14px] mt-0.5">
            Automated scan results · {totalIssues} issues detected
          </p>
        </div>
        <form action={triggerQualityScan}>
          <button type="submit" className="btn-primary gap-2">
            <Play size={16} /> Run Audit Scan
          </button>
        </form>
      </div>

      {/* Summary banner */}
      {totalIssues === 0 ? (
        <div className="bg-semantic-up/10 border border-semantic-up/20 rounded-xl p-6 flex items-center gap-4">
          <CheckCircle size={32} className="text-semantic-up flex-shrink-0" />
          <div>
            <p className="text-ink text-[16px] font-semibold">All checks passing</p>
            <p className="text-body text-[14px]">No quality issues detected on your website.</p>
          </div>
        </div>
      ) : (
        <div className="bg-semantic-down/10 border border-semantic-down/20 rounded-xl p-6 flex items-center gap-4">
          <AlertTriangle size={32} className="text-semantic-down flex-shrink-0" />
          <div>
            <p className="text-ink text-[16px] font-semibold">
              {criticalCount > 0 && `${criticalCount} critical`}
              {criticalCount > 0 && highCount > 0 && ", "}
              {highCount > 0 && `${highCount} high priority`}
              {" "}issues need attention
            </p>
            <p className="text-body text-[14px]">Iops/seo check found {totalIssues} total issues across all pages.</p>
          </div>
        </div>
      )}

      {/* Check results grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {byType.map((check) => {
          const SevIcon = SEV_ICONS[check.severity];
          return (
            <div
              key={check.type}
              className="bg-canvas rounded-xl border border-hairline overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-hairline">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${SEV_STYLES[check.severity]}`}>
                    <SevIcon size={15} />
                  </div>
                  <span className="text-ink text-[14px] font-semibold">{check.label}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-pill text-[12px] font-semibold ${check.count > 0 ? SEV_STYLES[check.severity] : "bg-semantic-up/10 text-semantic-up"}`}>
                    {check.count > 0 ? `${check.count} issues` : "✓ Clear"}
                  </span>
                </div>
              </div>

              {check.issues.length > 0 && (
                <div className="divide-y divide-hairline max-h-40 overflow-y-auto">
                  {check.issues.slice(0, 5).map((issue) => (
                    <div key={issue.id} className="px-5 py-2.5 flex items-center justify-between">
                      <div>
                        <p className="text-ink text-[13px]">{issue.pageTitle || "Unknown"}</p>
                        <p className="text-muted text-[11px] font-mono">{issue.pageUrl}</p>
                      </div>
                      <ExternalLink size={13} className="text-muted flex-shrink-0" />
                    </div>
                  ))}
                  {check.issues.length > 5 && (
                    <div className="px-5 py-2 text-primary text-[12px] font-medium">
                      +{check.issues.length - 5} more
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

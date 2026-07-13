import { cn, STATUS_LABELS, PRIORITY_LABELS, PRIORITY_COLORS } from "@/lib/utils";

interface BadgeProps {
  label?: string;
  className?: string;
  children?: React.ReactNode;
}

export function Badge({ label, className, children }: BadgeProps) {
  return (
    <span className={cn("badge-pill", className)}>
      {label ?? children}
    </span>
  );
}

interface StatusBadgeProps {
  status: string;
  className?: string;
}

const statusClasses: Record<string, string> = {
  DRAFT: "bg-surface-strong text-muted",
  PUBLISHED: "bg-semantic-up/10 text-semantic-up",
  SCHEDULED: "bg-accent-yellow/10 text-[#b37f00]",
  ARCHIVED: "bg-surface-strong text-muted-soft",
  PENDING: "bg-surface-strong text-body",
  IN_REVIEW: "bg-primary/10 text-primary",
  COMPLETED: "bg-semantic-up/10 text-semantic-up",
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-pill text-[12px] font-semibold leading-[1.5] uppercase tracking-wide",
        statusClasses[status] ?? "bg-surface-strong text-muted",
        className
      )}
    >
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}

interface PriorityBadgeProps {
  priority: string;
  className?: string;
}

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-pill text-[12px] font-semibold leading-[1.5] uppercase tracking-wide",
        PRIORITY_COLORS[priority] ?? "bg-surface-strong text-muted",
        className
      )}
    >
      {PRIORITY_LABELS[priority] ?? priority}
    </span>
  );
}

import Link from "next/link";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { StatusBadge, PriorityBadge } from "@/components/shared/Badge";
import { Plus, Clock, User } from "lucide-react";
import { updateTaskStatus } from "@/lib/actions/tasks";

const COLUMNS = [
  { key: "PENDING", label: "Pending", color: "bg-surface-strong" },
  { key: "IN_REVIEW", label: "In Review", color: "bg-primary/10" },
  { key: "COMPLETED", label: "Completed", color: "bg-semantic-up/10" },
] as const;

export default async function OperationsPage() {
  const tasks = await db.websiteTask.findMany({
    include: {
      requestedBy: { select: { name: true } },
      assignedTo: { select: { name: true } },
    },
    orderBy: [{ priority: "desc" }, { dueDate: "asc" }],
  });

  const byStatus = (status: string) => tasks.filter((t) => t.status === status);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-ink text-[24px] font-semibold" style={{ letterSpacing: "-0.4px" }}>Website Operations</h1>
          <p className="text-body text-[14px] mt-0.5">Task tracker · {tasks.length} total tasks</p>
        </div>
        <Link href="/admin/operations/new" className="btn-primary gap-2">
          <Plus size={16} /> New Task
        </Link>
      </div>

      {/* Kanban board */}
      <div className="grid md:grid-cols-3 gap-6">
        {COLUMNS.map((col) => {
          const colTasks = byStatus(col.key);
          return (
            <div key={col.key} className="bg-canvas rounded-xl border border-hairline overflow-hidden">
              {/* Column header */}
              <div className={`px-5 py-3 border-b border-hairline flex items-center justify-between ${col.color}`}>
                <span className="text-ink text-[14px] font-semibold">{col.label}</span>
                <span className="badge-pill text-[11px]">{colTasks.length}</span>
              </div>

              {/* Task cards */}
              <div className="p-4 space-y-3 min-h-[200px]">
                {colTasks.map((task) => (
                  <div
                    key={task.id}
                    className="bg-surface-soft rounded-lg border border-hairline p-4 hover:shadow-card transition-shadow"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <p className="text-ink text-[13px] font-medium leading-tight flex-1">{task.title}</p>
                      <PriorityBadge priority={task.priority} />
                    </div>
                    <p className="text-body text-[12px] leading-tight mb-3 line-clamp-2">{task.description}</p>
                    <div className="flex items-center justify-between text-muted text-[11px]">
                      <div className="flex items-center gap-2">
                        {task.dueDate && (
                          <span className="flex items-center gap-1">
                            <Clock size={11} /> {formatDate(task.dueDate)}
                          </span>
                        )}
                        {task.assignedTo && (
                          <span className="flex items-center gap-1">
                            <User size={11} /> {task.assignedTo.name}
                          </span>
                        )}
                      </div>
                    </div>
                    {/* Status transitions */}
                    <div className="flex gap-1.5 mt-3 pt-3 border-t border-hairline">
                      {col.key !== "PENDING" && (
                        <form action={updateTaskStatus.bind(null, task.id, "PENDING")}>
                          <button type="submit" className="text-muted text-[11px] px-2 py-1 rounded hover:bg-surface-strong transition-colors">← Pending</button>
                        </form>
                      )}
                      {col.key === "PENDING" && (
                        <form action={updateTaskStatus.bind(null, task.id, "IN_REVIEW")}>
                          <button type="submit" className="text-primary text-[11px] px-2 py-1 rounded hover:bg-primary/10 transition-colors font-medium">Start Review →</button>
                        </form>
                      )}
                      {col.key === "IN_REVIEW" && (
                        <form action={updateTaskStatus.bind(null, task.id, "COMPLETED")}>
                          <button type="submit" className="text-semantic-up text-[11px] px-2 py-1 rounded hover:bg-semantic-up/10 transition-colors font-medium">Complete ✓</button>
                        </form>
                      )}
                    </div>
                  </div>
                ))}
                {colTasks.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-24 text-muted text-[13px]">
                    No tasks here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createTask } from "@/lib/actions/tasks";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const PRIORITIES = ["LOW", "MEDIUM", "HIGH", "URGENT"];

export default function NewTaskPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    try {
      await createTask({
        title: fd.get("title") as string,
        description: fd.get("description") as string,
        priority: fd.get("priority") as string,
        dueDate: fd.get("dueDate") ? new Date(fd.get("dueDate") as string) : undefined,
      });
      router.push("/admin/operations");
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/operations" className="text-muted hover:text-ink transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-ink text-[24px] font-semibold" style={{ letterSpacing: "-0.4px" }}>New Task</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="bg-semantic-down/10 border border-semantic-down/20 text-semantic-down text-[14px] px-4 py-3 rounded-lg">{error}</div>
        )}

        <div className="bg-canvas rounded-xl border border-hairline p-6 space-y-4">
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Task Title *</label>
            <input name="title" required className="input-base" placeholder="e.g. Update homepage hero banner" />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Description *</label>
            <textarea name="description" required rows={4} className="input-base h-auto resize-none"
              placeholder="Describe the task in detail..." />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[14px] font-medium text-ink mb-1.5">Priority</label>
              <select name="priority" className="input-base" defaultValue="MEDIUM">
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>{p.charAt(0) + p.slice(1).toLowerCase()}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[14px] font-medium text-ink mb-1.5">Due Date</label>
              <input name="dueDate" type="date" className="input-base" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? "Creating..." : "Create Task"}
          </button>
          <Link href="/admin/operations" className="btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
}

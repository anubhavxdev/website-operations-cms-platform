import Link from "next/link";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/Badge";
import { Plus, BookOpen, Pencil } from "lucide-react";
import { publishCourse, deleteCourse } from "@/lib/actions/content";
import DeleteButton from "@/components/admin/DeleteButton";

export default async function CoursesAdminPage() {
  const courses = await db.course.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-ink text-[24px] font-semibold" style={{ letterSpacing: "-0.4px" }}>Courses</h1>
          <p className="text-body text-[14px] mt-0.5">{courses.length} total courses</p>
        </div>
        <Link href="/admin/content/courses/new" className="btn-primary gap-2">
          <Plus size={16} /> New Course
        </Link>
      </div>

      <div className="bg-canvas rounded-xl border border-hairline overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-hairline bg-surface-soft">
              <th className="text-left text-[12px] font-semibold text-muted uppercase tracking-wide px-6 py-3">Course</th>
              <th className="text-left text-[12px] font-semibold text-muted uppercase tracking-wide px-4 py-3">Category</th>
              <th className="text-left text-[12px] font-semibold text-muted uppercase tracking-wide px-4 py-3">Status</th>
              <th className="text-left text-[12px] font-semibold text-muted uppercase tracking-wide px-4 py-3">Price</th>
              <th className="text-left text-[12px] font-semibold text-muted uppercase tracking-wide px-4 py-3">Updated</th>
              <th className="px-6 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {courses.map((course) => (
              <tr key={course.id} className="hover:bg-surface-soft/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-surface-strong flex items-center justify-center flex-shrink-0">
                      <BookOpen size={14} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-ink text-[14px] font-medium leading-tight">{course.title}</p>
                      <p className="text-muted text-[12px]">{course.instructor}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span className="badge-pill text-[11px]">{course.category}</span>
                </td>
                <td className="px-4 py-4">
                  <StatusBadge status={course.status} />
                </td>
                <td className="px-4 py-4 font-mono text-[14px] text-ink">${course.price}</td>
                <td className="px-4 py-4 text-muted text-[13px]">{formatDate(course.updatedAt)}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 justify-end">
                    {course.status === "DRAFT" && (
                      <form action={publishCourse.bind(null, course.id)}>
                        <button type="submit" className="btn-primary text-[13px] h-auto py-1.5 px-3">
                          Publish
                        </button>
                      </form>
                    )}
                    <Link href={`/admin/content/courses/${course.id}/edit`}
                      className="btn-secondary text-[13px] h-auto py-1.5 px-3 flex items-center gap-1.5">
                      <Pencil size={13} /> Edit
                    </Link>
                    <form action={deleteCourse.bind(null, course.id)}>
                      <DeleteButton confirmMessage="Delete this course?" />
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {courses.length === 0 && (
          <div className="text-center py-16">
            <BookOpen size={40} className="text-hairline mx-auto mb-3" />
            <p className="text-muted text-[14px]">No courses yet. Create your first course.</p>
            <Link href="/admin/content/courses/new" className="btn-primary mt-4 inline-flex gap-2">
              <Plus size={16} /> New Course
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

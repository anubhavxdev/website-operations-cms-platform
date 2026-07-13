import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { updateCourse } from "@/lib/actions/content";

const CATEGORIES = ["Cloud Computing", "Data Engineering", "DevOps", "Security", "AI/ML", "Networking"];
const LEVELS = ["Beginner", "Intermediate", "Advanced"];

export default async function EditCoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = await db.course.findUnique({
    where: { id },
  });

  if (!course) {
    notFound();
  }

  async function handleUpdate(fd: FormData) {
    "use server";
    const tagsInput = fd.get("tags") as string;
    const tags = tagsInput
      ? tagsInput.split(",").map((t) => t.trim()).filter(Boolean)
      : [];

    await updateCourse(id, {
      title: fd.get("title") as string,
      description: fd.get("description") as string,
      category: fd.get("category") as string,
      level: fd.get("level") as string,
      instructor: fd.get("instructor") as string,
      price: parseFloat(fd.get("price") as string) || 0,
      duration: (fd.get("duration") as string) || undefined,
      tags,
      seoTitle: (fd.get("seoTitle") as string) || undefined,
      seoDesc: (fd.get("seoDesc") as string) || undefined,
      status: fd.get("status") as string,
    });

    redirect("/admin/content/courses");
  }

  return (
    <div className="max-w-3xl animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/content/courses" className="text-muted hover:text-ink transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-ink text-[24px] font-semibold" style={{ letterSpacing: "-0.4px" }}>Edit Course</h1>
          <p className="text-body text-[14px]">Modify course settings and content</p>
        </div>
      </div>

      <form action={handleUpdate} className="space-y-6">
        {/* Basic info card */}
        <div className="bg-canvas rounded-xl border border-hairline p-6 space-y-4">
          <h2 className="text-ink text-[16px] font-semibold">Course Details</h2>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Title *</label>
            <input
              name="title"
              required
              defaultValue={course.title}
              className="input-base"
              placeholder="e.g. AWS Solutions Architect – Associate"
            />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Description *</label>
            <textarea
              name="description"
              required
              rows={4}
              defaultValue={course.description}
              className="input-base h-auto resize-none"
              placeholder="Describe what students will learn..."
            />
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[14px] font-medium text-ink mb-1.5">Category *</label>
              <select name="category" required defaultValue={course.category} className="input-base">
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[14px] font-medium text-ink mb-1.5">Level</label>
              <select name="level" defaultValue={course.level} className="input-base">
                {LEVELS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[14px] font-medium text-ink mb-1.5">Status</label>
              <select name="status" defaultValue={course.status} className="input-base">
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="SCHEDULED">Scheduled</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[14px] font-medium text-ink mb-1.5">Instructor *</label>
              <input
                name="instructor"
                required
                defaultValue={course.instructor}
                className="input-base"
                placeholder="Dr. Sarah Chen"
              />
            </div>
            <div>
              <label className="block text-[14px] font-medium text-ink mb-1.5">Price ($)</label>
              <input
                name="price"
                type="number"
                min="0"
                step="0.01"
                defaultValue={course.price}
                className="input-base"
                placeholder="299"
              />
            </div>
            <div>
              <label className="block text-[14px] font-medium text-ink mb-1.5">Duration</label>
              <input
                name="duration"
                defaultValue={course.duration || ""}
                className="input-base"
                placeholder="40 hours"
              />
            </div>
          </div>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Tags (comma separated)</label>
            <input
              name="tags"
              defaultValue={course.tags || ""}
              className="input-base"
              placeholder="AWS, Cloud, Architecture"
            />
          </div>
        </div>

        {/* SEO card */}
        <div className="bg-canvas rounded-xl border border-hairline p-6 space-y-4">
          <h2 className="text-ink text-[16px] font-semibold">SEO</h2>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Meta Title</label>
            <input
              name="seoTitle"
              defaultValue={course.seoTitle || ""}
              className="input-base"
              placeholder="AWS Solutions Architect Course | CloudLearn"
            />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Meta Description</label>
            <textarea
              name="seoDesc"
              rows={2}
              defaultValue={course.seoDesc || ""}
              className="input-base h-auto resize-none"
              placeholder="Prepare for the AWS SAA-C03 exam..."
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" className="btn-primary">
            Save Changes
          </button>
          <Link href="/admin/content/courses" className="btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}

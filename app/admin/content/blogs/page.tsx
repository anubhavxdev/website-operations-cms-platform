import Link from "next/link";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/Badge";
import { Plus, FileText, Pencil } from "lucide-react";
import { publishBlog, deleteBlog } from "@/lib/actions/content";
import DeleteButton from "@/components/admin/DeleteButton";

export default async function BlogsAdminPage() {
  const blogs = await db.blog.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-ink text-[24px] font-semibold" style={{ letterSpacing: "-0.4px" }}>Blogs</h1>
          <p className="text-body text-[14px] mt-0.5">{blogs.length} total posts</p>
        </div>
        <Link href="/admin/content/blogs/new" className="btn-primary gap-2">
          <Plus size={16} /> New Post
        </Link>
      </div>

      <div className="bg-canvas rounded-xl border border-hairline overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-hairline bg-surface-soft">
              <th className="text-left text-[12px] font-semibold text-muted uppercase tracking-wide px-6 py-3">Post</th>
              <th className="text-left text-[12px] font-semibold text-muted uppercase tracking-wide px-4 py-3">Category</th>
              <th className="text-left text-[12px] font-semibold text-muted uppercase tracking-wide px-4 py-3">Status</th>
              <th className="text-left text-[12px] font-semibold text-muted uppercase tracking-wide px-4 py-3">Published</th>
              <th className="px-6 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {blogs.map((blog) => (
              <tr key={blog.id} className="hover:bg-surface-soft/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-surface-strong flex items-center justify-center flex-shrink-0">
                      <FileText size={14} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-ink text-[14px] font-medium leading-tight line-clamp-1">{blog.title}</p>
                      <p className="text-muted text-[12px]">{blog.author} · {blog.readTime ? `${blog.readTime} min` : "—"}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  {blog.category ? <span className="badge-pill text-[11px]">{blog.category}</span> : <span className="text-muted">—</span>}
                </td>
                <td className="px-4 py-4">
                  <StatusBadge status={blog.status} />
                </td>
                <td className="px-4 py-4 text-muted text-[13px]">{formatDate(blog.publishedAt)}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 justify-end">
                    {blog.status === "DRAFT" && (
                      <form action={publishBlog.bind(null, blog.id)}>
                        <button type="submit" className="btn-primary text-[13px] h-auto py-1.5 px-3">Publish</button>
                      </form>
                    )}
                    <button className="btn-secondary text-[13px] h-auto py-1.5 px-3 flex items-center gap-1.5">
                      <Pencil size={13} /> Edit
                    </button>
                    <form action={deleteBlog.bind(null, blog.id)}>
                      <DeleteButton confirmMessage="Delete this post?" />
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {blogs.length === 0 && (
          <div className="text-center py-16">
            <FileText size={40} className="text-hairline mx-auto mb-3" />
            <p className="text-muted text-[14px]">No blog posts yet.</p>
            <Link href="/admin/content/blogs/new" className="btn-primary mt-4 inline-flex gap-2"><Plus size={16} /> New Post</Link>
          </div>
        )}
      </div>
    </div>
  );
}

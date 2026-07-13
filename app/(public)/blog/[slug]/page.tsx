import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, Clock } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = await db.blog.findUnique({ where: { slug } });
  if (!blog) return {};
  return {
    title: blog.seoTitle || `${blog.title} | CloudLearn Blog`,
    description: blog.seoDesc || blog.excerpt || "",
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = await db.blog.findUnique({ where: { slug, status: "PUBLISHED" } });
  if (!blog) notFound();

  return (
    <>
      {/* Article header — light hero */}
      <section className="hero-light border-b border-hairline" style={{ padding: "64px 0 48px" }}>
        <div className="container-content max-w-[780px]">
          <Link href="/blog" className="inline-flex items-center gap-2 text-muted text-[14px] mb-6 hover:text-body transition-colors">
            <ArrowLeft size={16} /> Blog
          </Link>
          {blog.category && <div className="badge-pill mb-4">{blog.category}</div>}
          <h1
            className="text-ink font-display font-normal mb-4"
            style={{ fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.0", letterSpacing: "-1.3px" }}
          >
            {blog.title}
          </h1>
          {blog.excerpt && (
            <p className="text-body text-[18px] leading-[1.5] mb-6">{blog.excerpt}</p>
          )}
          <div className="flex flex-wrap items-center gap-4 text-muted text-[14px]">
            <span className="font-medium text-ink">{blog.author}</span>
            <span>{formatDate(blog.publishedAt)}</span>
            {blog.readTime && (
              <span className="flex items-center gap-1"><Clock size={14} /> {blog.readTime} min read</span>
            )}
          </div>
        </div>
      </section>

      {/* Article body */}
      <section className="section bg-canvas">
        <div className="container-content max-w-[780px]">
          <div
            className="prose prose-lg max-w-none text-body leading-relaxed"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {blog.tags && (
            <div className="flex flex-wrap gap-2 mt-12 pt-8 border-t border-hairline">
              {blog.tags.split(",").map((t) => t.trim()).filter(Boolean).map((tag) => (
                <span key={tag} className="badge-pill">{tag}</span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container-content">
          <h2 className="text-on-dark font-display font-normal text-[44px] mb-4" style={{ letterSpacing: "-1px" }}>
            Ready to get certified?
          </h2>
          <Link href="/courses" className="btn-pill-cta">Browse Courses</Link>
        </div>
      </section>
    </>
  );
}

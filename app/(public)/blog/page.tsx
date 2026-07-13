import Link from "next/link";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { Clock, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Blog | CloudLearn",
  description: "Cloud computing insights, certification tips, and industry news from the CloudLearn team.",
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const params = await searchParams;

  const blogs = await db.blog.findMany({
    where: {
      status: "PUBLISHED",
      ...(params.category && { category: params.category }),
      ...(params.q && {
        OR: [
          { title: { contains: params.q } },
          { excerpt: { contains: params.q } },
        ],
      }),
    },
    orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
  });

  const categories = ["Career Advice", "Technical", "Strategy", "Cost Optimization"];

  const featured = blogs.find((b) => b.featured);
  const rest = blogs.filter((b) => !b.featured || b.id !== featured?.id);

  return (
    <>
      {/* Hero */}
      <section className="hero-light border-b border-hairline" style={{ padding: "64px 0" }}>
        <div className="container-content">
          <div className="badge-pill mb-4 inline-flex">CloudLearn Blog</div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h1
              className="text-ink font-display font-normal"
              style={{ fontSize: "clamp(36px, 5vw, 64px)", lineHeight: "1.0", letterSpacing: "-1.6px" }}
            >
              Insights & resources
            </h1>
            <form className="flex gap-3 w-full md:max-w-xs">
              <input name="q" defaultValue={params.q} placeholder="Search articles..." className="input-search flex-1" />
              <button type="submit" className="btn-primary px-4">Go</button>
            </form>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-3 mt-8">
            <Link href="/blog" className={`badge-pill cursor-pointer hover:bg-hairline transition-colors ${!params.category ? "bg-ink text-canvas" : ""}`}>
              All
            </Link>
            {categories.map((cat) => (
              <Link key={cat} href={`/blog?category=${cat}`}
                className={`badge-pill cursor-pointer hover:bg-hairline transition-colors ${params.category === cat ? "bg-ink text-canvas" : ""}`}>
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-canvas">
        <div className="container-content">
          {/* Featured post */}
          {featured && !params.q && !params.category && (
            <Link href={`/blog/${featured.slug}`} className="feature-card group block mb-8 md:flex gap-8 items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  {featured.category && <div className="badge-pill text-[11px]">{featured.category}</div>}
                  <div className="badge-pill bg-primary/10 text-primary text-[11px]">Featured</div>
                </div>
                <h2 className="text-[28px] font-display font-normal text-ink mb-3 group-hover:text-primary transition-colors" style={{ letterSpacing: "-0.4px", lineHeight: "1.13" }}>
                  {featured.title}
                </h2>
                {featured.excerpt && (
                  <p className="text-body text-[15px] leading-[1.5] mb-4">{featured.excerpt}</p>
                )}
                <div className="flex items-center gap-4 text-muted text-[13px]">
                  <span>{featured.author}</span>
                  <span>{formatDate(featured.publishedAt)}</span>
                  {featured.readTime && (
                    <span className="flex items-center gap-1"><Clock size={12} /> {featured.readTime} min</span>
                  )}
                </div>
              </div>
              <div className="hidden md:flex items-center text-primary">
                <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          )}

          {rest.length === 0 && !featured && (
            <p className="text-center text-muted py-16">No articles found.</p>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((blog) => (
              <Link key={blog.id} href={`/blog/${blog.slug}`} className="feature-card group block">
                <div className="flex items-center gap-2 mb-3">
                  {blog.category && <div className="badge-pill text-[11px]">{blog.category}</div>}
                  {blog.readTime && (
                    <span className="text-muted text-[12px] flex items-center gap-1"><Clock size={11} /> {blog.readTime} min</span>
                  )}
                </div>
                <h2 className="text-title-md text-ink mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {blog.title}
                </h2>
                {blog.excerpt && (
                  <p className="text-body text-[14px] leading-[1.5] line-clamp-2 mb-4">{blog.excerpt}</p>
                )}
                <div className="flex items-center justify-between pt-4 border-t border-hairline">
                  <span className="text-muted text-[13px]">{blog.author}</span>
                  <span className="text-muted text-[13px]">{formatDate(blog.publishedAt)}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { db } from "@/lib/db";
import { BookOpen, Clock, Globe, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Courses | CloudLearn",
  description: "Browse our full library of cloud certification courses for AWS, Azure, GCP, Kubernetes, and more.",
};

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; level?: string; q?: string }>;
}) {
  const params = await searchParams;

  const courses = await db.course.findMany({
    where: {
      status: "PUBLISHED",
      ...(params.category && { category: params.category }),
      ...(params.level && { level: params.level }),
      ...(params.q && {
        OR: [
          { title: { contains: params.q } },
          { description: { contains: params.q } },
        ],
      }),
    },
    orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
  });

  const categories = ["Cloud Computing", "Data Engineering", "DevOps", "Security"];
  const levels = ["Beginner", "Intermediate", "Advanced"];

  return (
    <>
      {/* Hero */}
      <section className="hero-light border-b border-hairline" style={{ padding: "64px 0" }}>
        <div className="container-content text-center">
          <div className="badge-pill mb-4 inline-flex">120+ Courses</div>
          <h1
            className="text-ink font-display font-normal mb-4"
            style={{ fontSize: "clamp(36px, 5vw, 64px)", lineHeight: "1.0", letterSpacing: "-1.6px" }}
          >
            Cloud Certification Courses
          </h1>
          <p className="text-body text-[16px] leading-[1.5] mb-8 max-w-lg mx-auto">
            Expert-led courses for AWS, Azure, GCP, and Kubernetes. Pass your exam or your money back.
          </p>
          {/* Search */}
          <form className="flex gap-3 max-w-md mx-auto">
            <input
              name="q"
              defaultValue={params.q}
              placeholder="Search courses..."
              className="input-search flex-1"
            />
            <button type="submit" className="btn-primary px-6">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="section bg-canvas">
        <div className="container-content">
          {/* Category filters */}
          <div className="flex flex-wrap gap-3 mb-10">
            <Link
              href="/courses"
              className={`badge-pill cursor-pointer hover:bg-hairline transition-colors ${!params.category ? "bg-ink text-canvas" : ""}`}
            >
              All
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/courses?category=${cat}`}
                className={`badge-pill cursor-pointer hover:bg-hairline transition-colors ${params.category === cat ? "bg-ink text-canvas" : ""}`}
              >
                {cat}
              </Link>
            ))}
          </div>

          {courses.length === 0 ? (
            <div className="text-center py-20">
              <BookOpen size={48} className="text-hairline mx-auto mb-4" />
              <p className="text-muted text-[16px]">No courses found. Try a different search.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <Link key={course.id} href={`/courses/${course.slug}`} className="feature-card group block">
                  {course.featured && (
                    <div className="badge-pill bg-primary/10 text-primary text-[11px] mb-3">Featured</div>
                  )}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-surface-strong flex items-center justify-center flex-shrink-0">
                      <BookOpen size={18} className="text-primary" />
                    </div>
                    <div className="badge-pill text-[11px]">{course.category}</div>
                  </div>
                  <h2 className="text-title-md text-ink mb-2 group-hover:text-primary transition-colors">
                    {course.title}
                  </h2>
                  <p className="text-body text-[14px] leading-[1.5] mb-4 line-clamp-2">{course.description}</p>
                  <div className="flex items-center gap-1 text-muted text-[12px] mb-2">
                    <Globe size={12} /> <span>{course.instructor}</span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-hairline">
                    <div className="flex items-center gap-3 text-muted text-[13px]">
                      {course.duration && (
                        <span className="flex items-center gap-1"><Clock size={12} /> {course.duration}</span>
                      )}
                      <span className="badge-pill text-[11px] py-0.5">{course.level}</span>
                    </div>
                    <span className="text-ink font-mono font-medium text-[16px]">${course.price}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container-content">
          <h2 className="text-on-dark font-display font-normal mb-4 text-[44px]" style={{ letterSpacing: "-1px" }}>
            Can't find what you're looking for?
          </h2>
          <p className="text-on-dark-soft text-[16px] mb-8">We add new courses every month. Get notified when we launch.</p>
          <Link href="/contact" className="btn-pill-cta">
            Request a Course <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

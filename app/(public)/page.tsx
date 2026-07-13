import Link from "next/link";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";
import { formatDate } from "@/lib/utils";
import {
  BookOpen, Users, Award, TrendingUp, ArrowRight,
  CheckCircle, Star, Clock, Globe
} from "lucide-react";

async function getHomeData() {
  const [courses, blogs, webinars] = await Promise.all([
    db.course.findMany({
      where: { status: "PUBLISHED", featured: true },
      take: 3,
      orderBy: { publishedAt: "desc" },
    }),
    db.blog.findMany({
      where: { status: "PUBLISHED" },
      take: 3,
      orderBy: { publishedAt: "desc" },
    }),
    db.webinar.findMany({
      where: { status: "PUBLISHED" },
      take: 2,
      orderBy: { scheduledAt: "asc" },
    }),
  ]);
  return { courses, blogs, webinars };
}

export default async function HomePage() {
  const { courses, blogs, webinars } = await getHomeData();

  return (
    <>
      {/* Hero Band — dark (design.md: hero-band-dark) */}
      <section className="hero-dark relative overflow-hidden">
        <div className="container-content relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: headline */}
            <div>
              <div className="badge-pill mb-6 inline-flex">
                #1 Cloud Training Platform
              </div>
              <h1
                className="text-on-dark font-display font-normal mb-6"
                style={{
                  fontSize: "clamp(40px, 6vw, 80px)",
                  lineHeight: "1.0",
                  letterSpacing: "-2px",
                }}
              >
                Master the cloud.
                <br />
                <span className="text-primary">Accelerate</span> your career.
              </h1>
              <p className="text-on-dark-soft text-[16px] leading-[1.5] mb-8 max-w-md">
                Industry-leading courses for AWS, Azure, GCP, and Kubernetes.
                Join 50,000+ professionals who've advanced their careers with CloudLearn.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/courses" className="btn-pill-cta">
                  Explore Courses
                </Link>
                <Link href="/webinars" className="btn-outline-dark">
                  Free Webinars
                </Link>
              </div>

              {/* Trust signals */}
              <div className="flex flex-wrap items-center gap-6 mt-10">
                {[
                  { icon: Users, label: "50,000+ students" },
                  { icon: Award, label: "95% pass rate" },
                  { icon: Star, label: "4.9 / 5 rating" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2">
                    <Icon size={16} className="text-on-dark-soft" />
                    <span className="text-on-dark-soft text-[14px]">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: floating product-UI cards (design.md: product-ui-card-dark) */}
            <div className="hidden lg:flex flex-col gap-4 relative">
              {/* Main card */}
              <div className="product-card-dark animate-fade-in">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Award size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-on-dark text-[14px] font-semibold">AWS SAA-C03</p>
                    <p className="text-on-dark-soft text-[12px]">Solutions Architect</p>
                  </div>
                  <div className="ml-auto">
                    <span className="text-semantic-up text-[12px] font-mono font-medium">95% pass</span>
                  </div>
                </div>
                <div className="space-y-2">
                  {["EC2 & Auto Scaling", "S3 & Storage", "RDS & DynamoDB", "Lambda & Serverless"].map((topic) => (
                    <div key={topic} className="flex items-center gap-2">
                      <CheckCircle size={14} className="text-semantic-up flex-shrink-0" />
                      <span className="text-on-dark-soft text-[13px]">{topic}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-on-dark-soft text-[12px]">Progress</span>
                    <span className="text-on-dark text-[12px] font-mono">68%</span>
                  </div>
                  <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: "68%" }} />
                  </div>
                </div>
              </div>

              {/* Secondary overlapping card */}
              <div className="product-card-dark ml-8 -mt-2 border border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-on-dark-soft text-[12px]">Next live session</p>
                    <p className="text-on-dark text-[14px] font-semibold mt-1">AWS re:Invent Recap</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/20 text-primary rounded-sm text-[11px] font-semibold">
                      LIVE
                    </span>
                    <p className="text-on-dark-soft text-[11px] mt-1 font-mono">18:00 UTC</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Background grid decoration */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </section>

      {/* Stats band — surface-soft */}
      <section className="bg-surface-soft border-y border-hairline">
        <div className="container-content py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "50,000+", label: "Students Trained" },
              { value: "95%", label: "Exam Pass Rate" },
              { value: "120+", label: "Courses Available" },
              { value: "4.9/5", label: "Average Rating" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-ink font-mono text-[32px] font-medium leading-none mb-2" style={{ letterSpacing: "-0.4px" }}>
                  {value}
                </div>
                <p className="text-body text-[14px]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="section bg-canvas">
        <div className="container-content">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="badge-pill mb-4">Featured Courses</div>
              <h2
                className="text-ink font-display font-normal"
                style={{ fontSize: "52px", lineHeight: "1.0", letterSpacing: "-1.3px" }}
              >
                Learn from the best
              </h2>
            </div>
            <Link href="/courses" className="btn-tertiary hidden md:flex items-center gap-1">
              View all courses <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Link key={course.id} href={`/courses/${course.slug}`} className="feature-card group block">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-surface-strong flex items-center justify-center flex-shrink-0">
                    <BookOpen size={18} className="text-primary" />
                  </div>
                  <div className="badge-pill text-[11px]">{course.category}</div>
                </div>
                <h3 className="text-title-md text-ink mb-2 group-hover:text-primary transition-colors">
                  {course.title}
                </h3>
                <p className="text-body text-[14px] leading-[1.5] mb-4 line-clamp-2">
                  {course.description}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-hairline">
                  <div className="flex items-center gap-3 text-muted text-[13px]">
                    <span className="flex items-center gap-1"><Clock size={12} /> {course.duration}</span>
                    <span className="flex items-center gap-1"><Globe size={12} /> {course.level}</span>
                  </div>
                  <span className="text-ink font-mono font-medium text-[16px]">
                    ${course.price}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why CloudLearn — surface-soft */}
      <section className="section bg-surface-soft">
        <div className="container-content">
          <div className="text-center mb-16">
            <div className="badge-pill mb-4">Why CloudLearn</div>
            <h2
              className="text-ink font-display font-normal"
              style={{ fontSize: "52px", lineHeight: "1.0", letterSpacing: "-1.3px" }}
            >
              Built for cloud professionals
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Award,
                title: "Exam-Focused Content",
                desc: "Every course is aligned to the latest certification exam domains. No filler, no fluff.",
              },
              {
                icon: Users,
                title: "Expert Instructors",
                desc: "Learn from certified cloud architects with real-world enterprise experience.",
              },
              {
                icon: TrendingUp,
                title: "Hands-On Labs",
                desc: "Practice in live cloud environments. Build real infrastructure alongside the theory.",
              },
              {
                icon: Clock,
                title: "Learn at Your Pace",
                desc: "Lifetime access to all course materials. Download videos and study offline.",
              },
              {
                icon: CheckCircle,
                title: "Pass Guarantee",
                desc: "We're so confident, we offer a full refund if you don't pass on your first attempt.",
              },
              {
                icon: Globe,
                title: "Community Support",
                desc: "Join 50,000+ students in our active community. Get help when you need it.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="feature-card">
                <div className="w-10 h-10 rounded-full bg-surface-strong flex items-center justify-center mb-4">
                  <Icon size={18} className="text-primary" />
                </div>
                <h3 className="text-title-md text-ink mb-2">{title}</h3>
                <p className="text-body text-[14px] leading-[1.5]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest from Blog */}
      {blogs.length > 0 && (
        <section className="section bg-canvas">
          <div className="container-content">
            <div className="flex items-end justify-between mb-12">
              <div>
                <div className="badge-pill mb-4">From the Blog</div>
                <h2
                  className="text-ink font-display font-normal"
                  style={{ fontSize: "52px", lineHeight: "1.0", letterSpacing: "-1.3px" }}
                >
                  Latest insights
                </h2>
              </div>
              <Link href="/blog" className="btn-tertiary hidden md:flex items-center gap-1">
                All posts <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {blogs.map((blog) => (
                <Link key={blog.id} href={`/blog/${blog.slug}`} className="feature-card group block">
                  <div className="flex items-center gap-2 mb-3">
                    {blog.category && <div className="badge-pill text-[11px]">{blog.category}</div>}
                    {blog.readTime && (
                      <span className="text-muted text-[12px] flex items-center gap-1">
                        <Clock size={11} /> {blog.readTime} min read
                      </span>
                    )}
                  </div>
                  <h3 className="text-title-md text-ink mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {blog.title}
                  </h3>
                  {blog.excerpt && (
                    <p className="text-body text-[14px] leading-[1.5] line-clamp-2">{blog.excerpt}</p>
                  )}
                  <div className="mt-4 pt-4 border-t border-hairline flex items-center justify-between">
                    <span className="text-muted text-[13px]">{blog.author}</span>
                    <span className="text-muted text-[13px]">{formatDate(blog.publishedAt)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Band — dark (design.md: cta-band-dark) */}
      <section className="cta-band">
        <div className="container-content">
          <div className="max-w-2xl mx-auto">
            <h2
              className="text-on-dark font-display font-normal mb-6"
              style={{ fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.0", letterSpacing: "-1.3px" }}
            >
              Ready to get certified?
            </h2>
            <p className="text-on-dark-soft text-[16px] leading-[1.5] mb-8">
              Join thousands of cloud professionals who've launched their careers with CloudLearn.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/courses" className="btn-pill-cta">
                Browse Courses
              </Link>
              <Link href="/contact" className="btn-outline-dark">
                Talk to Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

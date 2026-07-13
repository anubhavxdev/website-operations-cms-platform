import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { Clock, Globe, CheckCircle, ArrowLeft, Users, Award } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = await db.course.findUnique({ where: { slug } });
  if (!course) return {};
  return {
    title: course.seoTitle || `${course.title} | CloudLearn`,
    description: course.seoDesc || course.description,
  };
}

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = await db.course.findUnique({ where: { slug, status: "PUBLISHED" } });
  if (!course) notFound();

  return (
    <>
      {/* Hero dark */}
      <section className="hero-dark">
        <div className="container-content">
          <Link href="/courses" className="inline-flex items-center gap-2 text-on-dark-soft text-[14px] mb-6 hover:text-on-dark transition-colors">
            <ArrowLeft size={16} /> Back to Courses
          </Link>
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="badge-pill text-[11px]">{course.category}</div>
                <div className="badge-pill bg-white/10 text-on-dark-soft text-[11px]">{course.level}</div>
              </div>
              <h1
                className="text-on-dark font-display font-normal mb-4"
                style={{ fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.0", letterSpacing: "-1.3px" }}
              >
                {course.title}
              </h1>
              <p className="text-on-dark-soft text-[16px] leading-[1.5] mb-6">{course.description}</p>
              <div className="flex flex-wrap items-center gap-6 text-on-dark-soft text-[14px] mb-8">
                {course.duration && <span className="flex items-center gap-2"><Clock size={16} /> {course.duration}</span>}
                <span className="flex items-center gap-2"><Globe size={16} /> {course.instructor}</span>
                <span className="flex items-center gap-2"><Users size={16} /> 2,400+ enrolled</span>
                <span className="flex items-center gap-2"><Award size={16} /> Certificate included</span>
              </div>
              <div className="flex items-center gap-4">
                <button className="btn-pill-cta">
                  Enroll Now — ${course.price}
                </button>
                <span className="text-on-dark-soft text-[13px]">30-day money back guarantee</span>
              </div>
            </div>

            {/* Product UI card */}
            <div className="product-card-dark">
              <h3 className="text-on-dark text-[18px] font-semibold mb-4">What you'll learn</h3>
              <div className="space-y-3">
                {[
                  "Core exam domains and objectives",
                  "Hands-on lab exercises",
                  "Real-world architecture patterns",
                  "Practice exam questions",
                  "Downloadable study notes",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-semantic-up flex-shrink-0 mt-0.5" />
                    <span className="text-on-dark-soft text-[14px]">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-on-dark-soft">Pass Rate</span>
                  <span className="text-semantic-up font-mono font-medium">95%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tags */}
      {course.tags && (
        <section className="border-b border-hairline bg-surface-soft py-6">
          <div className="container-content flex flex-wrap gap-2">
            {course.tags.split(",").map((t) => t.trim()).filter(Boolean).map((tag) => (
              <span key={tag} className="badge-pill">{tag}</span>
            ))}
          </div>
        </section>
      )}

      {/* CTA Band */}
      <section className="cta-band">
        <div className="container-content">
          <h2 className="text-on-dark font-display font-normal text-[44px] mb-4" style={{ letterSpacing: "-1px" }}>
            Ready to start learning?
          </h2>
          <p className="text-on-dark-soft text-[16px] mb-8">
            Join 2,400+ students already enrolled in {course.title}.
          </p>
          <button className="btn-pill-cta">Enroll Now — ${course.price}</button>
        </div>
      </section>
    </>
  );
}

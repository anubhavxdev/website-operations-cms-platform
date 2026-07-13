import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import Link from "next/link";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await db.landingPage.findUnique({ where: { slug } });
  if (!page) return {};
  return {
    title: page.seoTitle || page.title,
    description: page.seoDesc || "",
  };
}

export default async function LandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await db.landingPage.findUnique({ where: { slug, status: "PUBLISHED" } });
  if (!page) notFound();

  return (
    <>
      <section className="hero-dark">
        <div className="container-content text-center">
          <h1
            className="text-on-dark font-display font-normal mb-6"
            style={{ fontSize: "clamp(36px, 5vw, 64px)", lineHeight: "1.0", letterSpacing: "-1.6px" }}
          >
            {page.title}
          </h1>
          {page.conversionGoal && (
            <p className="text-on-dark-soft text-[16px] mb-8">{page.conversionGoal}</p>
          )}
          <Link href="/courses" className="btn-pill-cta">Get Started</Link>
        </div>
      </section>
      {page.content && (
        <section className="section bg-canvas">
          <div className="container-content max-w-[780px]">
            <div className="prose max-w-none text-body" dangerouslySetInnerHTML={{ __html: page.content }} />
          </div>
        </section>
      )}
    </>
  );
}

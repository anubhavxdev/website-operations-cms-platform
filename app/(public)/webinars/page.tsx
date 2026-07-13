import Link from "next/link";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { Calendar, Clock, Users } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Webinars | CloudLearn",
  description: "Free live webinars on AWS, Azure, GCP, and cloud careers. Register now.",
};

export default async function WebinarsPage() {
  const webinars = await db.webinar.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { scheduledAt: "asc" },
  });

  const upcoming = webinars.filter((w) => w.scheduledAt && new Date(w.scheduledAt) >= new Date());
  const past = webinars.filter((w) => !w.scheduledAt || new Date(w.scheduledAt) < new Date());

  return (
    <>
      <section className="hero-dark">
        <div className="container-content text-center">
          <div className="badge-pill bg-white/10 text-on-dark mb-4 inline-flex">Free Webinars</div>
          <h1
            className="text-on-dark font-display font-normal mb-4"
            style={{ fontSize: "clamp(36px, 5vw, 64px)", lineHeight: "1.0", letterSpacing: "-1.6px" }}
          >
            Live cloud training sessions
          </h1>
          <p className="text-on-dark-soft text-[16px] leading-[1.5] max-w-md mx-auto">
            Join our expert instructors for free live webinars on the latest cloud topics.
          </p>
        </div>
      </section>

      <section className="section bg-canvas">
        <div className="container-content">
          {upcoming.length > 0 && (
            <>
              <h2 className="text-title-lg text-ink mb-8" style={{ letterSpacing: "-0.4px" }}>Upcoming</h2>
              <div className="grid md:grid-cols-2 gap-6 mb-16">
                {upcoming.map((webinar) => (
                  <div key={webinar.id} className="feature-card">
                    {webinar.featured && <div className="badge-pill bg-primary/10 text-primary text-[11px] mb-3">Featured</div>}
                    <h3 className="text-title-md text-ink mb-2">{webinar.title}</h3>
                    <p className="text-body text-[14px] leading-[1.5] mb-4 line-clamp-2">{webinar.description}</p>
                    <div className="flex flex-wrap items-center gap-4 text-muted text-[13px] mb-4">
                      {webinar.scheduledAt && (
                        <span className="flex items-center gap-1">
                          <Calendar size={13} /> {formatDate(webinar.scheduledAt)}
                        </span>
                      )}
                      {webinar.duration && (
                        <span className="flex items-center gap-1"><Clock size={13} /> {webinar.duration} min</span>
                      )}
                      <span className="flex items-center gap-1"><Users size={13} /> {webinar.host}</span>
                    </div>
                    {webinar.tags && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {webinar.tags.split(",").map((t) => t.trim()).filter(Boolean).map((t) => (
                          <span key={t} className="badge-pill text-[11px]">{t}</span>
                        ))}
                      </div>
                    )}
                    <button className="btn-primary">Register Free</button>
                  </div>
                ))}
              </div>
            </>
          )}

          {past.length > 0 && (
            <>
              <h2 className="text-title-lg text-ink mb-8" style={{ letterSpacing: "-0.4px" }}>Past Webinars</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {past.map((webinar) => (
                  <div key={webinar.id} className="feature-card opacity-75">
                    <h3 className="text-title-sm text-ink mb-2">{webinar.title}</h3>
                    <div className="flex items-center gap-3 text-muted text-[13px]">
                      {webinar.scheduledAt && <span>{formatDate(webinar.scheduledAt)}</span>}
                      {webinar.duration && <span>{webinar.duration} min</span>}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {webinars.length === 0 && (
            <p className="text-center text-muted py-16">No webinars scheduled yet. Check back soon.</p>
          )}
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { Users, Award, Globe, TrendingUp } from "lucide-react";

export const metadata = {
  title: "About CloudLearn | Cloud Training Platform",
  description: "Learn about CloudLearn's mission to make cloud certifications accessible to everyone.",
};

export default function AboutPage() {
  return (
    <>
      <section className="hero-dark">
        <div className="container-content max-w-3xl">
          <div className="badge-pill bg-white/10 text-on-dark mb-4 inline-flex">Our Mission</div>
          <h1
            className="text-on-dark font-display font-normal mb-6"
            style={{ fontSize: "clamp(40px, 5vw, 64px)", lineHeight: "1.0", letterSpacing: "-1.6px" }}
          >
            Democratizing cloud education
          </h1>
          <p className="text-on-dark-soft text-[18px] leading-[1.5]">
            CloudLearn was founded with a simple mission: make world-class cloud training accessible to everyone,
            regardless of background or budget.
          </p>
        </div>
      </section>

      <section className="section bg-canvas">
        <div className="container-content">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-ink font-display font-normal mb-6" style={{ fontSize: "44px", letterSpacing: "-1px", lineHeight: "1.09" }}>
                Built by cloud professionals, for cloud professionals
              </h2>
              <p className="text-body text-[16px] leading-[1.5] mb-4">
                Our instructors are certified cloud architects with real-world enterprise experience at companies like AWS, Google, Microsoft, Netflix, and Airbnb.
              </p>
              <p className="text-body text-[16px] leading-[1.5]">
                Every course is designed from the ground up to align with current exam objectives and real-world scenarios.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Users, value: "50K+", label: "Students Trained" },
                { icon: Award, value: "95%", label: "Pass Rate" },
                { icon: Globe, value: "120+", label: "Courses" },
                { icon: TrendingUp, value: "4.9", label: "Avg Rating" },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label} className="feature-card text-center">
                  <Icon size={24} className="text-primary mx-auto mb-3" />
                  <div className="text-ink font-mono text-[28px] font-medium mb-1">{value}</div>
                  <p className="text-body text-[13px]">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container-content">
          <h2 className="text-on-dark font-display font-normal text-[44px] mb-4" style={{ letterSpacing: "-1px" }}>
            Join our community
          </h2>
          <Link href="/courses" className="btn-pill-cta">Start Learning Today</Link>
        </div>
      </section>
    </>
  );
}

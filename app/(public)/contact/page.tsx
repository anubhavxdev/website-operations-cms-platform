"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
    setLoading(false);
  }

  return (
    <>
      <section className="hero-light border-b border-hairline" style={{ padding: "64px 0" }}>
        <div className="container-content text-center">
          <div className="badge-pill mb-4 inline-flex">Contact Us</div>
          <h1
            className="text-ink font-display font-normal mb-4"
            style={{ fontSize: "clamp(36px, 5vw, 64px)", lineHeight: "1.0", letterSpacing: "-1.6px" }}
          >
            Get in touch
          </h1>
          <p className="text-body text-[16px] leading-[1.5] max-w-md mx-auto">
            Questions about our courses or enterprise plans? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="section bg-canvas">
        <div className="container-content">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact info */}
            <div>
              <h2 className="text-title-lg text-ink mb-8" style={{ letterSpacing: "-0.4px" }}>Contact information</h2>
              <div className="space-y-6">
                {[
                  { icon: Mail, label: "Email", value: "hello@cloudlearn.com" },
                  { icon: Phone, label: "Phone", value: "+1 (555) 000-0000" },
                  { icon: MapPin, label: "Location", value: "San Francisco, CA" },
                  { icon: MessageSquare, label: "Support hours", value: "Mon–Fri, 9am–6pm PST" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-surface-strong flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-muted text-[13px] mb-0.5">{label}</p>
                      <p className="text-ink text-[16px] font-medium">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div>
              {submitted ? (
                <div className="feature-card text-center py-16">
                  <div className="w-12 h-12 rounded-full bg-semantic-up/10 flex items-center justify-center mx-auto mb-4">
                    <MessageSquare size={24} className="text-semantic-up" />
                  </div>
                  <h3 className="text-title-md text-ink mb-2">Message sent!</h3>
                  <p className="text-body text-[14px]">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[14px] font-medium text-ink mb-1.5">First name</label>
                      <input required className="input-base" placeholder="Alex" />
                    </div>
                    <div>
                      <label className="block text-[14px] font-medium text-ink mb-1.5">Last name</label>
                      <input required className="input-base" placeholder="Morgan" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[14px] font-medium text-ink mb-1.5">Email</label>
                    <input required type="email" className="input-base" placeholder="you@company.com" />
                  </div>
                  <div>
                    <label className="block text-[14px] font-medium text-ink mb-1.5">Subject</label>
                    <input required className="input-base" placeholder="How can we help?" />
                  </div>
                  <div>
                    <label className="block text-[14px] font-medium text-ink mb-1.5">Message</label>
                    <textarea required rows={5} className="input-base resize-none h-auto" placeholder="Tell us more..." />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center" disabled={loading}>
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

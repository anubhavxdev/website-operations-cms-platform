import Link from "next/link";

const footerLinks = {
  Courses: [
    { label: "AWS Certifications", href: "/courses?category=AWS" },
    { label: "Google Cloud", href: "/courses?category=GCP" },
    { label: "Microsoft Azure", href: "/courses?category=Azure" },
    { label: "DevOps & Kubernetes", href: "/courses?category=DevOps" },
    { label: "Cloud Security", href: "/courses?category=Security" },
  ],
  Resources: [
    { label: "Blog", href: "/blog" },
    { label: "Webinars", href: "/webinars" },
    { label: "Study Guides", href: "/resources" },
    { label: "Practice Exams", href: "/practice" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Press", href: "/press" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-canvas border-t border-hairline">
      {/* Main footer */}
      <div className="container-content py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm">CL</span>
              </div>
              <span className="text-ink font-semibold text-[16px]">CloudLearn</span>
            </Link>
            <p className="text-body text-[14px] leading-[1.5] max-w-[200px]">
              The leading platform for cloud computing certifications and training.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-ink text-[14px] font-semibold mb-4">{section}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-body text-[14px] hover:text-ink transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Legal band */}
      <div className="border-t border-hairline">
        <div className="container-content py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted text-[13px]">
            © {new Date().getFullYear()} CloudLearn, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-muted text-[13px] hover:text-body transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-muted text-[13px] hover:text-body transition-colors">
              Terms
            </Link>
            <Link href="/cookies" className="text-muted text-[13px] hover:text-body transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

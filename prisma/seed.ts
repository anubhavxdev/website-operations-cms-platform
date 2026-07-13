import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";

const adapter = new PrismaBetterSqlite3({
  url: "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...");

  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@cloudlearn.com" },
    update: {},
    create: {
      name: "Alex Morgan",
      email: "admin@cloudlearn.com",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  const editor = await prisma.user.upsert({
    where: { email: "editor@cloudlearn.com" },
    update: {},
    create: {
      name: "Jordan Lee",
      email: "editor@cloudlearn.com",
      password: hashedPassword,
      role: "EDITOR",
    },
  });

  console.log("✓ Users created");

  // Courses
  const courses = [
    {
      title: "AWS Solutions Architect – Associate",
      slug: "aws-solutions-architect-associate",
      description: "Master AWS architecture principles and pass the SAA-C03 exam. Covers EC2, S3, RDS, Lambda, and more.",
      status: "PUBLISHED" as const,
      category: "Cloud Computing",
      level: "Intermediate",
      instructor: "Dr. Sarah Chen",
      price: 299,
      duration: "40 hours",
      featured: true,
      tags: "AWS, Cloud, Architecture, Certification",
      seoTitle: "AWS Solutions Architect Associate Course | CloudLearn",
      seoDesc: "Prepare for the AWS SAA-C03 exam with our comprehensive course covering all exam domains.",
    },
    {
      title: "Google Cloud Professional Data Engineer",
      slug: "gcp-professional-data-engineer",
      description: "Build and operationalize data processing systems on Google Cloud. Covers BigQuery, Dataflow, and ML APIs.",
      status: "PUBLISHED" as const,
      category: "Data Engineering",
      level: "Advanced",
      instructor: "Marcus Johnson",
      price: 349,
      duration: "35 hours",
      featured: true,
      tags: "GCP, Data Engineering, BigQuery, Certification",
      seoTitle: "GCP Professional Data Engineer Course | CloudLearn",
      seoDesc: "Become a certified Google Cloud Data Engineer with our expert-led training.",
    },
    {
      title: "Microsoft Azure Administrator",
      slug: "microsoft-azure-administrator",
      description: "Learn to implement, monitor, and maintain Microsoft Azure solutions. AZ-104 exam preparation.",
      status: "PUBLISHED" as const,
      category: "Cloud Computing",
      level: "Intermediate",
      instructor: "Priya Patel",
      price: 279,
      duration: "32 hours",
      featured: false,
      tags: "Azure, Microsoft, Administration, Certification",
      seoTitle: "Microsoft Azure Administrator AZ-104 | CloudLearn",
      seoDesc: "Prepare for the AZ-104 exam with hands-on labs and expert instruction.",
    },
    {
      title: "Kubernetes for Developers",
      slug: "kubernetes-for-developers",
      description: "Deploy, scale, and manage containerized applications with Kubernetes. CKAD preparation included.",
      status: "DRAFT" as const,
      category: "DevOps",
      level: "Advanced",
      instructor: "Carlos Rodriguez",
      price: 199,
      duration: "28 hours",
      featured: false,
      tags: "Kubernetes, Docker, DevOps, Containers",
      seoTitle: "Kubernetes for Developers | CloudLearn",
      seoDesc: "Master Kubernetes container orchestration for modern application development.",
    },
    {
      title: "Cloud Security Fundamentals",
      slug: "cloud-security-fundamentals",
      description: "Understand cloud security architecture, identity management, and compliance across AWS, Azure, and GCP.",
      status: "SCHEDULED" as const,
      category: "Security",
      level: "Beginner",
      instructor: "Emma Wilson",
      price: 149,
      duration: "20 hours",
      featured: false,
      tags: "Security, Compliance, IAM, Cloud",
    },
  ];

  for (const course of courses) {
    await prisma.course.upsert({
      where: { slug: course.slug },
      update: {},
      create: course,
    });
  }
  console.log("✓ Courses created");

  // Blogs
  const blogs = [
    {
      title: "10 Reasons to Get AWS Certified in 2026",
      slug: "10-reasons-aws-certified-2026",
      excerpt: "Cloud certifications have never been more valuable. Here's why AWS certification can accelerate your career.",
      content: "<p>The cloud computing market continues to grow at an unprecedented rate...</p>",
      status: "PUBLISHED" as const,
      category: "Career Advice",
      tags: "AWS, Career, Certification",
      author: "Dr. Sarah Chen",
      featured: true,
      readTime: 8,
      seoTitle: "10 Reasons to Get AWS Certified in 2026 | CloudLearn Blog",
      seoDesc: "Discover the top reasons why AWS certification is a career-changing investment in 2026.",
      publishedAt: new Date("2026-07-01"),
    },
    {
      title: "Multi-Cloud vs Single-Cloud: What's Right for Your Business?",
      slug: "multi-cloud-vs-single-cloud",
      excerpt: "Comparing the pros and cons of multi-cloud and single-cloud strategies for enterprise organizations.",
      content: "<p>Choosing between multi-cloud and single-cloud is one of the most important strategic decisions...</p>",
      status: "PUBLISHED" as const,
      category: "Strategy",
      tags: "Multi-Cloud, Strategy, Enterprise",
      author: "Marcus Johnson",
      featured: false,
      readTime: 12,
      publishedAt: new Date("2026-07-05"),
    },
    {
      title: "Understanding Kubernetes Networking",
      slug: "understanding-kubernetes-networking",
      excerpt: "A deep dive into how Kubernetes handles networking, from pods to services to ingress controllers.",
      content: "<p>Kubernetes networking can seem complex at first...</p>",
      status: "DRAFT" as const,
      category: "Technical",
      tags: "Kubernetes, Networking, DevOps",
      author: "Carlos Rodriguez",
      featured: false,
      readTime: 15,
    },
    {
      title: "Top Cloud Cost Optimization Strategies for 2026",
      slug: "cloud-cost-optimization-2026",
      excerpt: "Learn proven strategies to reduce your cloud bill without sacrificing performance or reliability.",
      content: "<p>Cloud costs can spiral out of control without proper governance...</p>",
      status: "PUBLISHED" as const,
      category: "Cost Optimization",
      tags: "Cost, FinOps, AWS, Azure",
      author: "Priya Patel",
      featured: true,
      readTime: 10,
      publishedAt: new Date("2026-07-10"),
    },
  ];

  for (const blog of blogs) {
    await prisma.blog.upsert({
      where: { slug: blog.slug },
      update: {},
      create: blog,
    });
  }
  console.log("✓ Blogs created");

  // Landing Pages
  const landingPages = [
    {
      title: "AWS Bootcamp 2026",
      slug: "aws-bootcamp-2026",
      status: "PUBLISHED" as const,
      template: "bootcamp",
      conversionGoal: "Course enrollment",
      seoTitle: "AWS Bootcamp 2026 | 6-Week Intensive Program",
      seoDesc: "Join 500+ professionals in our intensive AWS bootcamp. Pass your exam in 6 weeks.",
    },
    {
      title: "Cloud Career Starter Kit",
      slug: "cloud-career-starter",
      status: "PUBLISHED" as const,
      template: "lead-gen",
      conversionGoal: "Email capture",
    },
    {
      title: "Enterprise Training Packages",
      slug: "enterprise-training",
      status: "DRAFT" as const,
      template: "enterprise",
      conversionGoal: "Demo request",
    },
  ];

  for (const page of landingPages) {
    await prisma.landingPage.upsert({
      where: { slug: page.slug },
      update: {},
      create: page,
    });
  }
  console.log("✓ Landing pages created");

  // Webinars
  const webinars = [
    {
      title: "AWS re:Invent Recap — What's New in 2026",
      slug: "aws-reinvent-recap-2026",
      description: "Join our experts as they break down the most important announcements from AWS re:Invent.",
      status: "PUBLISHED" as const,
      host: "Dr. Sarah Chen",
      scheduledAt: new Date("2026-07-20T18:00:00Z"),
      duration: 90,
      featured: true,
      tags: "AWS, News, re:Invent",
    },
    {
      title: "Getting Started with Google Cloud Run",
      slug: "getting-started-cloud-run",
      description: "Learn how to deploy containerized applications with Google Cloud Run in this hands-on webinar.",
      status: "PUBLISHED" as const,
      host: "Marcus Johnson",
      scheduledAt: new Date("2026-07-27T17:00:00Z"),
      duration: 60,
      featured: false,
      tags: "GCP, Serverless, Containers",
    },
    {
      title: "Azure AI Services Deep Dive",
      slug: "azure-ai-services-deep-dive",
      description: "Explore Azure Cognitive Services, OpenAI integration, and AI-powered development patterns.",
      status: "DRAFT" as const,
      host: "Priya Patel",
      scheduledAt: new Date("2026-08-03T16:00:00Z"),
      duration: 75,
      tags: "Azure, AI, Machine Learning",
    },
  ];

  for (const webinar of webinars) {
    await prisma.webinar.upsert({
      where: { slug: webinar.slug },
      update: {},
      create: webinar,
    });
  }
  console.log("✓ Webinars created");

  // Website Tasks
  const tasks = [
    {
      title: "Update homepage hero with Q3 campaign",
      description: "Replace current hero banner with the new Q3 campaign creative. Update headline, subheadline, and CTA button text.",
      priority: "HIGH" as const,
      status: "PENDING" as const,
      dueDate: new Date("2026-07-18"),
      requestedById: admin.id,
      assignedToId: editor.id,
    },
    {
      title: "Fix broken links in blog posts",
      description: "Several blog posts have external links returning 404. Identify and update or remove broken links.",
      priority: "MEDIUM" as const,
      status: "IN_REVIEW" as const,
      dueDate: new Date("2026-07-15"),
      requestedById: admin.id,
      assignedToId: editor.id,
    },
    {
      title: "Add alt text to course thumbnail images",
      description: "Multiple course thumbnails are missing alt text. Add descriptive alt text for accessibility compliance.",
      priority: "HIGH" as const,
      status: "PENDING" as const,
      dueDate: new Date("2026-07-20"),
      requestedById: editor.id,
      assignedToId: editor.id,
    },
    {
      title: "Create AWS Bootcamp landing page",
      description: "Design and publish the landing page for the upcoming AWS Bootcamp program with registration form.",
      priority: "URGENT" as const,
      status: "COMPLETED" as const,
      dueDate: new Date("2026-07-10"),
      requestedById: admin.id,
      assignedToId: editor.id,
    },
    {
      title: "Optimize large images on courses page",
      description: "Several course thumbnails are over 1MB. Compress and convert to WebP format for better performance.",
      priority: "MEDIUM" as const,
      status: "PENDING" as const,
      dueDate: new Date("2026-07-25"),
      requestedById: editor.id,
    },
  ];

  for (const task of tasks) {
    await prisma.websiteTask.create({ data: task });
  }
  console.log("✓ Website tasks created");

  // SEO Issues
  const seoIssues = [
    {
      pageUrl: "/courses/kubernetes-for-developers",
      pageTitle: "Kubernetes for Developers",
      issueType: "MISSING_META_DESCRIPTION",
      issueDetail: "This page has no meta description tag.",
      severity: "HIGH" as const,
    },
    {
      pageUrl: "/blog/understanding-kubernetes-networking",
      pageTitle: "Understanding Kubernetes Networking",
      issueType: "MISSING_META_TITLE",
      issueDetail: "This page has no SEO-optimized title tag.",
      severity: "HIGH" as const,
    },
    {
      pageUrl: "/courses/cloud-security-fundamentals",
      pageTitle: "Cloud Security Fundamentals",
      issueType: "MISSING_OG_IMAGE",
      issueDetail: "No Open Graph image configured for social sharing.",
      severity: "MEDIUM" as const,
    },
    {
      pageUrl: "/webinars/azure-ai-services-deep-dive",
      pageTitle: "Azure AI Services Deep Dive",
      issueType: "MISSING_ALT_TEXT",
      issueDetail: "Thumbnail image has no alt text attribute.",
      severity: "MEDIUM" as const,
    },
    {
      pageUrl: "/courses/aws-solutions-architect-associate",
      pageTitle: "AWS Solutions Architect",
      issueType: "LARGE_IMAGE",
      issueDetail: "Hero image is 2.4MB — exceeds 1MB threshold.",
      severity: "LOW" as const,
    },
    {
      pageUrl: "/landing/enterprise-training",
      pageTitle: "Enterprise Training",
      issueType: "MISSING_META_DESCRIPTION",
      issueDetail: "Landing page is missing meta description.",
      severity: "CRITICAL" as const,
    },
  ];

  for (const issue of seoIssues) {
    await prisma.seoIssue.create({ data: issue });
  }
  console.log("✓ SEO issues created");

  // Activities
  const activities = [
    { userId: admin.id, action: "published", resource: "Course", resourceTitle: "AWS Solutions Architect – Associate" },
    { userId: editor.id, action: "created", resource: "Blog", resourceTitle: "Top Cloud Cost Optimization Strategies" },
    { userId: admin.id, action: "published", resource: "Webinar", resourceTitle: "AWS re:Invent Recap 2026" },
    { userId: editor.id, action: "updated", resource: "LandingPage", resourceTitle: "AWS Bootcamp 2026" },
    { userId: admin.id, action: "deleted", resource: "Blog", resourceTitle: "Old Course Announcement" },
    { userId: editor.id, action: "created", resource: "Course", resourceTitle: "Kubernetes for Developers" },
  ];

  for (const act of activities) {
    await prisma.activity.create({ data: act });
  }
  console.log("✓ Activities created");

  console.log("\n✅ Seed complete!");
  console.log("   Admin: admin@cloudlearn.com / admin123");
  console.log("   Editor: editor@cloudlearn.com / admin123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

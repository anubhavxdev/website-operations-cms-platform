import { db } from "@/lib/db";

export async function runQualityScan() {
  console.log("🔍 Running website quality check...");

  // 1. Clear existing resolved/unresolved issues to prevent duplicates
  await db.seoIssue.deleteMany({});

  const issuesToCreate: any[] = [];

  // Fetch all resources to scan
  const [courses, blogs, landingPages, webinars] = await Promise.all([
    db.course.findMany(),
    db.blog.findMany(),
    db.landingPage.findMany(),
    db.webinar.findMany(),
  ]);

  // Scan Courses
  for (const course of courses) {
    const url = `/courses/${course.slug}`;

    // Meta Title Check
    if (!course.seoTitle) {
      issuesToCreate.push({
        pageUrl: url,
        pageTitle: course.title,
        issueType: "MISSING_META_TITLE",
        issueDetail: "Course has no SEO title configured.",
        severity: "HIGH",
      });
    }

    // Meta Description Check
    if (!course.seoDesc) {
      issuesToCreate.push({
        pageUrl: url,
        pageTitle: course.title,
        issueType: "MISSING_META_DESCRIPTION",
        issueDetail: "Course has no SEO meta description configured.",
        severity: "HIGH",
      });
    }

    // Featured Image/Thumbnail Check
    if (!course.thumbnail) {
      issuesToCreate.push({
        pageUrl: url,
        pageTitle: course.title,
        issueType: "MISSING_FEATURED_IMAGE",
        issueDetail: "Course thumbnail is missing.",
        severity: "MEDIUM",
      });
    }

    // OG Image Check
    if (!course.ogImage) {
      issuesToCreate.push({
        pageUrl: url,
        pageTitle: course.title,
        issueType: "MISSING_OG_IMAGE",
        issueDetail: "Open Graph image not configured.",
        severity: "MEDIUM",
      });
    }

    // Low Content Check
    const wordCount = (course.description?.split(/\s+/) || []).length;
    if (wordCount < 15) {
      issuesToCreate.push({
        pageUrl: url,
        pageTitle: course.title,
        issueType: "LOW_CONTENT",
        issueDetail: `Very short description (${wordCount} words).`,
        severity: "MEDIUM",
      });
    }
  }

  // Scan Blogs
  for (const blog of blogs) {
    const url = `/blog/${blog.slug}`;

    // Meta Title
    if (!blog.seoTitle) {
      issuesToCreate.push({
        pageUrl: url,
        pageTitle: blog.title,
        issueType: "MISSING_META_TITLE",
        issueDetail: "Blog post has no SEO title.",
        severity: "HIGH",
      });
    }

    // Meta Description
    if (!blog.seoDesc) {
      issuesToCreate.push({
        pageUrl: url,
        pageTitle: blog.title,
        issueType: "MISSING_META_DESCRIPTION",
        issueDetail: "Blog post has no SEO description.",
        severity: "HIGH",
      });
    }

    // Alt text check on images (simulated content check)
    if (blog.content && blog.content.includes("<img") && !blog.content.includes("alt=")) {
      issuesToCreate.push({
        pageUrl: url,
        pageTitle: blog.title,
        issueType: "MISSING_ALT_TEXT",
        issueDetail: "Found image tags without alt attributes.",
        severity: "HIGH",
      });
    }

    // Low Content Check
    const blogWords = (blog.content?.split(/\s+/) || []).length;
    if (blogWords < 100) {
      issuesToCreate.push({
        pageUrl: url,
        pageTitle: blog.title,
        issueType: "LOW_CONTENT",
        issueDetail: `Blog post has only ${blogWords} words.`,
        severity: "MEDIUM",
      });
    }
  }

  // Scan Landing Pages
  for (const page of landingPages) {
    const url = `/landing/${page.slug}`;

    // Meta Description Check
    if (!page.seoDesc) {
      issuesToCreate.push({
        pageUrl: url,
        pageTitle: page.title,
        issueType: "MISSING_META_DESCRIPTION",
        issueDetail: "Landing page is missing meta description tag.",
        severity: "CRITICAL",
      });
    }

    // Template target/Conversion check
    if (!page.conversionGoal) {
      issuesToCreate.push({
        pageUrl: url,
        pageTitle: page.title,
        issueType: "ORPHAN_PAGE",
        issueDetail: "Landing page is missing clear conversion target.",
        severity: "LOW",
      });
    }
  }

  // Scan Webinars
  for (const webinar of webinars) {
    const url = `/webinars`;

    // Registration URL Check
    if (!webinar.registrationUrl && webinar.status === "PUBLISHED") {
      issuesToCreate.push({
        pageUrl: url,
        pageTitle: webinar.title,
        issueType: "BROKEN_INTERNAL_LINK",
        issueDetail: "Registration URL is missing on published webinar.",
        severity: "CRITICAL",
      });
    }
  }

  // Bulk create issues
  if (issuesToCreate.length > 0) {
    await db.seoIssue.createMany({
      data: issuesToCreate,
    });
  }

  console.log(`✓ Scan finished. Detected ${issuesToCreate.length} issues.`);
  return issuesToCreate.length;
}

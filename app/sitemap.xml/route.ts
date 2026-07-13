import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const [courses, blogs, landingPages] = await Promise.all([
    db.course.findMany({ where: { status: "PUBLISHED" } }),
    db.blog.findMany({ where: { status: "PUBLISHED" } }),
    db.landingPage.findMany({ where: { status: "PUBLISHED" } }),
  ]);

  const baseUrl = "https://cloudlearn.com";

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}</loc>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/courses</loc>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/blog</loc>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/webinars</loc>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/about</loc>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>${baseUrl}/contact</loc>
    <priority>0.5</priority>
  </url>`;

  courses.forEach((course) => {
    xml += `
  <url>
    <loc>${baseUrl}/courses/${course.slug}</loc>
    <priority>0.7</priority>
  </url>`;
  });

  blogs.forEach((blog) => {
    xml += `
  <url>
    <loc>${baseUrl}/blog/${blog.slug}</loc>
    <priority>0.6</priority>
  </url>`;
  });

  landingPages.forEach((page) => {
    xml += `
  <url>
    <loc>${baseUrl}/landing/${page.slug}</loc>
    <priority>0.6</priority>
  </url>`;
  });

  xml += `
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}

export const dynamic = "force-dynamic";

export async function GET() {
  const robots = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /login

Sitemap: https://cloudlearn.com/sitemap.xml
`;

  return new Response(robots, {
    headers: {
      "Content-Type": "text/plain",
    },
  });
}

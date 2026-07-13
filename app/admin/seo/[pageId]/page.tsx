import { db } from "@/lib/db";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import GooglePreview from "@/components/admin/seo/GooglePreview";
import { updateSeoMeta } from "@/lib/actions/seo";

export default async function SeoPageEditor({
  params,
}: {
  params: Promise<{ pageId: string }>;
}) {
  const { pageId } = await params;

  // Find the resource
  const [course, blog, landing, webinar] = await Promise.all([
    db.course.findUnique({ where: { id: pageId } }),
    db.blog.findUnique({ where: { id: pageId } }),
    db.landingPage.findUnique({ where: { id: pageId } }),
    db.webinar.findUnique({ where: { id: pageId } }),
  ]);

  let type: "course" | "blog" | "landingPage" | "webinar";
  let item: any;
  let defaultUrl = "";

  if (course) {
    type = "course";
    item = course;
    defaultUrl = `/courses/${course.slug}`;
  } else if (blog) {
    type = "blog";
    item = blog;
    defaultUrl = `/blog/${blog.slug}`;
  } else if (landing) {
    type = "landingPage";
    item = landing;
    defaultUrl = `/landing/${landing.slug}`;
  } else if (webinar) {
    type = "webinar";
    item = webinar;
    defaultUrl = `/webinars/${webinar.slug}`;
  } else {
    notFound();
  }

  async function handleUpdateSeo(fd: FormData) {
    "use server";
    await updateSeoMeta(type, pageId, {
      seoTitle: fd.get("seoTitle") as string,
      seoDesc: fd.get("seoDesc") as string,
      seoSlug: fd.get("seoSlug") as string,
      canonicalUrl: fd.get("canonicalUrl") as string,
      ogImage: fd.get("ogImage") as string,
    });
    redirect("/admin/seo");
  }

  return (
    <div className="max-w-3xl space-y-8 animate-fade-in">
      <div className="flex items-center gap-3">
        <Link href="/admin/seo" className="text-muted hover:text-ink transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-ink text-[24px] font-semibold" style={{ letterSpacing: "-0.4px" }}>
            Edit SEO Meta Settings
          </h1>
          <p className="text-body text-[14px]">
            Manage search optimization for: <span className="font-semibold">{item.title}</span>
          </p>
        </div>
      </div>

      <form action={handleUpdateSeo} className="space-y-6">
        {/* Fields */}
        <div className="bg-canvas border border-hairline rounded-xl p-6 space-y-4">
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Meta Title</label>
            <input
              name="seoTitle"
              defaultValue={item.seoTitle || ""}
              className="input-base"
              placeholder="e.g. AWS Solutions Architect Course | CloudLearn"
            />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Meta Description</label>
            <textarea
              name="seoDesc"
              rows={3}
              defaultValue={item.seoDesc || ""}
              className="input-base h-auto resize-none"
              placeholder="e.g. Prepare for the AWS Solutions Architect exam..."
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[14px] font-medium text-ink mb-1.5">URL Slug override</label>
              <input
                name="seoSlug"
                defaultValue={item.seoSlug || item.slug}
                className="input-base font-mono"
              />
            </div>
            <div>
              <label className="block text-[14px] font-medium text-ink mb-1.5">Canonical URL</label>
              <input
                name="canonicalUrl"
                defaultValue={item.canonicalUrl || ""}
                placeholder="https://cloudlearn.com/..."
                className="input-base font-mono"
              />
            </div>
          </div>
          <div>
            <label className="block text-[14px] font-medium text-ink mb-1.5">Open Graph (OG) Image URL</label>
            <input
              name="ogImage"
              defaultValue={item.ogImage || ""}
              placeholder="https://cloudlearn.com/images/og-default.jpg"
              className="input-base font-mono"
            />
          </div>
        </div>

        {/* Live Search Preview */}
        <GooglePreview
          title={item.seoTitle || item.title}
          description={item.seoDesc || item.description || item.excerpt || ""}
          url={defaultUrl}
        />

        <div className="flex items-center gap-3">
          <button type="submit" className="btn-primary">
            Save SEO Settings
          </button>
          <Link href="/admin/seo" className="btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}

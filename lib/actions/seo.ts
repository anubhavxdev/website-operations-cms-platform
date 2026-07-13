"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function updateSeoMeta(
  type: "course" | "blog" | "landingPage" | "webinar",
  id: string,
  data: {
    seoTitle?: string;
    seoDesc?: string;
    seoSlug?: string;
    canonicalUrl?: string;
    ogImage?: string;
  }
) {
  const updateData = {
    seoTitle: data.seoTitle || null,
    seoDesc: data.seoDesc || null,
    seoSlug: data.seoSlug || null,
    canonicalUrl: data.canonicalUrl || null,
    ogImage: data.ogImage || null,
  };

  if (type === "course") {
    await db.course.update({ where: { id }, data: updateData });
    revalidatePath("/admin/seo");
    revalidatePath("/courses");
  } else if (type === "blog") {
    await db.blog.update({ where: { id }, data: updateData });
    revalidatePath("/admin/seo");
    revalidatePath("/blog");
  } else if (type === "landingPage") {
    await db.landingPage.update({ where: { id }, data: updateData });
    revalidatePath("/admin/seo");
  } else if (type === "webinar") {
    await db.webinar.update({ where: { id }, data: {
      seoTitle: data.seoTitle || null,
      seoDesc: data.seoDesc || null,
      ogImage: data.ogImage || null,
    } });
    revalidatePath("/admin/seo");
    revalidatePath("/webinars");
  }
}

export async function resolveSeoIssue(id: string) {
  await db.seoIssue.update({
    where: { id },
    data: { isResolved: true, resolvedAt: new Date() },
  });
  revalidatePath("/admin/seo");
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/quality");
}

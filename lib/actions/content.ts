"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { slugify } from "@/lib/utils";
import { auth } from "@/auth";

// ——— Courses ———
export async function createCourse(data: {
  title: string; description: string; category: string; level: string;
  instructor: string; price: number; duration?: string; tags?: string[];
  seoTitle?: string; seoDesc?: string;
}) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  const slug = slugify(data.title);
  const course = await db.course.create({
    data: {
      ...data,
      slug,
      tags: data.tags ? data.tags.join(", ") : "",
    },
  });

  await db.activity.create({
    data: {
      userId: session.user.id!,
      action: "created",
      resource: "Course",
      resourceId: course.id,
      resourceTitle: course.title,
    },
  });

  revalidatePath("/admin/content/courses");
  revalidatePath("/courses");
  return course;
}

export async function updateCourse(id: string, data: Partial<{
  title: string; description: string; category: string; level: string;
  instructor: string; price: number; duration?: string; tags?: string[];
  seoTitle?: string; seoDesc?: string; status: string;
}>) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  const course = await db.course.update({
    where: { id },
    data: {
      ...data,
      tags: data.tags ? data.tags.join(", ") : undefined,
    } as any,
  });

  await db.activity.create({
    data: {
      userId: session.user.id!,
      action: "updated",
      resource: "Course",
      resourceId: course.id,
      resourceTitle: course.title,
    },
  });

  revalidatePath("/admin/content/courses");
  revalidatePath(`/courses/${course.slug}`);
  return course;
}

export async function publishCourse(id: string) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  const course = await db.course.update({
    where: { id },
    data: { status: "PUBLISHED", publishedAt: new Date() },
  });

  await db.activity.create({
    data: {
      userId: session.user.id!,
      action: "published",
      resource: "Course",
      resourceId: course.id,
      resourceTitle: course.title,
    },
  });

  revalidatePath("/admin/content/courses");
  revalidatePath("/courses");
}

export async function unpublishCourse(id: string) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  await db.course.update({
    where: { id },
    data: { status: "DRAFT" },
  });

  revalidatePath("/admin/content/courses");
}

export async function deleteCourse(id: string) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  await db.course.delete({ where: { id } });
  revalidatePath("/admin/content/courses");
  revalidatePath("/courses");
}

// ——— Blogs ———
export async function createBlog(data: {
  title: string; content: string; author: string;
  category?: string; tags?: string[]; excerpt?: string;
  seoTitle?: string; seoDesc?: string;
}) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  const slug = slugify(data.title);
  const blog = await db.blog.create({
    data: {
      ...data,
      slug,
      tags: data.tags ? data.tags.join(", ") : "",
    },
  });

  await db.activity.create({
    data: {
      userId: session.user.id!,
      action: "created",
      resource: "Blog",
      resourceId: blog.id,
      resourceTitle: blog.title,
    },
  });

  revalidatePath("/admin/content/blogs");
  revalidatePath("/blog");
  return blog;
}

export async function publishBlog(id: string) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  const blog = await db.blog.update({
    where: { id },
    data: { status: "PUBLISHED", publishedAt: new Date() },
  });

  await db.activity.create({
    data: {
      userId: session.user.id!,
      action: "published",
      resource: "Blog",
      resourceId: blog.id,
      resourceTitle: blog.title,
    },
  });

  revalidatePath("/admin/content/blogs");
  revalidatePath("/blog");
}

export async function deleteBlog(id: string) {
  await db.blog.delete({ where: { id } });
  revalidatePath("/admin/content/blogs");
  revalidatePath("/blog");
}

// ——— Landing Pages ———
export async function createLandingPage(data: {
  title: string; template?: string; conversionGoal?: string;
  seoTitle?: string; seoDesc?: string;
}) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  const slug = slugify(data.title);
  const page = await db.landingPage.create({ data: { ...data, slug } });

  await db.activity.create({
    data: {
      userId: session.user.id!,
      action: "created",
      resource: "LandingPage",
      resourceId: page.id,
      resourceTitle: page.title,
    },
  });

  revalidatePath("/admin/content/landing-pages");
  return page;
}

export async function publishLandingPage(id: string) {
  await db.landingPage.update({
    where: { id },
    data: { status: "PUBLISHED", publishedAt: new Date() },
  });
  revalidatePath("/admin/content/landing-pages");
}

export async function deleteLandingPage(id: string) {
  await db.landingPage.delete({ where: { id } });
  revalidatePath("/admin/content/landing-pages");
}

// ——— Webinars ———
export async function createWebinar(data: {
  title: string; description: string; host: string;
  scheduledAt?: Date; duration?: number; tags?: string[];
}) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  const slug = slugify(data.title);
  const webinar = await db.webinar.create({
    data: {
      ...data,
      slug,
      tags: data.tags ? data.tags.join(", ") : "",
    },
  });

  await db.activity.create({
    data: {
      userId: session.user.id!,
      action: "created",
      resource: "Webinar",
      resourceId: webinar.id,
      resourceTitle: webinar.title,
    },
  });

  revalidatePath("/admin/content/webinars");
  return webinar;
}

export async function publishWebinar(id: string) {
  await db.webinar.update({
    where: { id },
    data: { status: "PUBLISHED", publishedAt: new Date() },
  });
  revalidatePath("/admin/content/webinars");
}

export async function deleteWebinar(id: string) {
  await db.webinar.delete({ where: { id } });
  revalidatePath("/admin/content/webinars");
}

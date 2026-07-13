"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";

export async function createTask(data: {
  title: string;
  description: string;
  priority: string;
  dueDate?: Date;
  assignedToId?: string;
}) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  const task = await db.websiteTask.create({
    data: {
      ...data,
      priority: data.priority as any,
      requestedById: session.user.id!,
    },
  });

  revalidatePath("/admin/operations");
  revalidatePath("/admin/dashboard");
  return task;
}

export async function updateTaskStatus(id: string, status: "PENDING" | "IN_REVIEW" | "COMPLETED") {
  await db.websiteTask.update({
    where: { id },
    data: { status },
  });
  revalidatePath("/admin/operations");
  revalidatePath("/admin/dashboard");
}

export async function assignTask(id: string, assignedToId: string) {
  const task = await db.websiteTask.update({
    where: { id },
    data: { assignedToId },
  });
  revalidatePath("/admin/operations");
  return task;
}

export async function deleteTask(id: string) {
  await db.websiteTask.delete({ where: { id } });
  revalidatePath("/admin/operations");
}

export async function updateTask(id: string, data: Partial<{
  title: string;
  description: string;
  priority: string;
  dueDate: Date | null;
  assignedToId: string | null;
  status: string;
}>) {
  const task = await db.websiteTask.update({
    where: { id },
    data: data as any,
  });
  revalidatePath("/admin/operations");
  return task;
}

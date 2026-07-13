"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";

export async function updateAltText(id: string, altText: string) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  const asset = await db.mediaAsset.update({
    where: { id },
    data: { altText },
  });

  revalidatePath("/admin/media");
  return asset;
}

export async function deleteAsset(id: string) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  await db.mediaAsset.delete({ where: { id } });
  revalidatePath("/admin/media");
}

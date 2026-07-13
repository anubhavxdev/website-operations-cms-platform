"use server";

import { runQualityScan } from "@/lib/quality/scanner";
import { revalidatePath } from "next/cache";

export async function triggerQualityScan() {
  await runQualityScan();
  revalidatePath("/admin/quality");
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/seo");
}

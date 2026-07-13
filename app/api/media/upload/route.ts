import { db } from "@/lib/db";
import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";

export async function POST(req: Request) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadsDir = join(process.cwd(), "public", "uploads");
    await mkdir(uploadsDir, { recursive: true });

    const filename = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
    const path = join(uploadsDir, filename);
    await writeFile(path, buffer);

    const url = `/uploads/${filename}`;

    // Get media type
    let type: "IMAGE" | "VIDEO" | "PDF" | "BANNER" = "IMAGE";
    if (file.type.startsWith("video/")) {
      type = "VIDEO";
    } else if (file.type === "application/pdf") {
      type = "PDF";
    } else if (file.name.toLowerCase().includes("banner") || file.name.toLowerCase().includes("hero")) {
      type = "BANNER";
    }

    const asset = await db.mediaAsset.create({
      data: {
        filename,
        originalName: file.name,
        url,
        type,
        mimeType: file.type,
        size: file.size,
        uploadedById: session.user.id!,
      },
    });

    return NextResponse.json(asset);
  } catch (error: any) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: error.message || "Failed to upload file" }, { status: 500 });
  }
}

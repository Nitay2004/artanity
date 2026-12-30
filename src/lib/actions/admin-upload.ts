"use server";

import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { requireAdmin } from "@/lib/admin-auth";

const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8 MB per image

const MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

const SHARP_FORMATS = new Set(["jpeg", "png", "webp", "avif"]);

export async function uploadAdminImage(
  formData: FormData
): Promise<{ url?: string; error?: string }> {
  await requireAdmin();

  const entry = formData.get("file");
  if (!entry || typeof entry === "string" || typeof entry.arrayBuffer !== "function") {
    return { error: "No image file was received. Please choose an image file." };
  }

  const file = entry as File;
  if (file.size === 0) {
    return { error: "The selected file is empty." };
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return { error: "Image is larger than 8 MB. Please choose a smaller image." };
  }

  const ext = MIME_TO_EXT[file.type.toLowerCase()];
  if (!ext) {
    return { error: "Unsupported format. Upload a JPG, PNG, WebP or AVIF image." };
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  let metadata;
  try {
    metadata = await sharp(buffer).metadata();
  } catch {
    return { error: "That file is not a valid image. Please choose a JPG, PNG, WebP or AVIF photo." };
  }

  if (!metadata.format || !SHARP_FORMATS.has(metadata.format) || !metadata.width || !metadata.height) {
    return { error: "That file is not a valid image. Please choose a JPG, PNG, WebP or AVIF photo." };
  }
  if (metadata.width > 12000 || metadata.height > 12000) {
    return { error: "Image dimensions are too large. Please resize below 12000px." };
  }

  try {
    const filename = `${randomUUID()}.${ext}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, filename), buffer);

    return { url: `/uploads/${filename}` };
  } catch (err) {
    if (err instanceof Error && err.message.startsWith("Admin session")) throw err;
    console.error("[admin/uploadAdminImage]", err);
    return { error: "Could not upload image. Please try another file." };
  }
}

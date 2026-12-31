import "server-only";

import { randomUUID } from "node:crypto";

import type { requireAdmin } from "./auth";
import { mutationFailed } from "./forms";

export const bucket = "pla-public-media";
const maxImageBytes = 2 * 1024 * 1024;

export async function getImageExtension(file: File) {
  if (file.size > maxImageBytes) return null;
  const bytes = Buffer.from(await file.slice(0, 12).arrayBuffer());
  if (file.type === "image/png" && bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return "png";
  if (file.type === "image/jpeg" && bytes.subarray(0, 3).equals(Buffer.from([255, 216, 255]))) return "jpg";
  if (file.type === "image/webp" && bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") return "webp";
  return null;
}

export async function uploadProfilePhoto(
  db: Awaited<ReturnType<typeof requireAdmin>>,
  form: FormData,
  folder: "founder" | "educators",
  path: string,
  id?: string | null,
) {
  const file = form.get("profile_photo");
  if (!(file instanceof File) || file.size === 0) return null;
  const extension = await getImageExtension(file);
  if (!extension) mutationFailed(path, "image", id);

  const objectPath = `${folder}/${randomUUID()}.${extension}`;
  const storage = db.storage.from(bucket);
  const { error } = await storage.upload(objectPath, file, { contentType: file.type, cacheControl: "3600" });
  if (error) mutationFailed(path, "storage", id);
  return storage.getPublicUrl(objectPath).data.publicUrl;
}

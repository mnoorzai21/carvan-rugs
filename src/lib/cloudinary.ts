import { createHash } from "node:crypto";

const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

// Cloudinary signature: sorted params + secret, hashed with SHA-1.
// Server only: uses the API secret.
export function signParams(params: Record<string, string | number>) {
  const toSign = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");
  return createHash("sha1")
    .update(toSign + process.env.CLOUDINARY_API_SECRET)
    .digest("hex");
}

// Delete a file from Cloudinary. Never throws: a leftover file
// shouldn't stop the database change.
export async function destroyImage(publicId: string) {
  try {
    const timestamp = Math.round(Date.now() / 1000);
    await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/image/destroy`, {
      method: "POST",
      body: new URLSearchParams({
        public_id: publicId,
        timestamp: String(timestamp),
        api_key: process.env.CLOUDINARY_API_KEY!,
        signature: signParams({ public_id: publicId, timestamp }),
      }),
    });
  } catch (e) {
    console.error("Cloudinary delete failed:", e);
  }
}
"use client";

import { useRef, useState, useTransition } from "react";
import CldImage from "@/components/CldImage";
import { addImage, deleteImage, getUploadSignature } from "./photo-actions";

type Photo = {
  id: string;
  url: string;
  alt_text: string | null;
};

type Props = {
  itemId: string;
  itemTitle: string;
  photos: Photo[];
};

const MAX_BYTES = 10 * 1024 * 1024; // Cloudinary free plan limit

export default function PhotoManager({ itemId, itemTitle, photos }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  const [deleting, startDelete] = useTransition();

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setError("");
    setUploading(true);

    try {
      const sig = await getUploadSignature();
      const list = Array.from(files);

      for (const [index, file] of list.entries()) {
        if (!file.type.startsWith("image/")) {
          throw new Error(`${file.name} is not an image.`);
        }
        if (file.size > MAX_BYTES) {
          throw new Error(`${file.name} is larger than 10 MB.`);
        }

        setProgress(`Uploading ${index + 1} of ${list.length}…`);

        const body = new FormData();
        body.append("file", file);
        body.append("api_key", sig.apiKey);
        body.append("timestamp", String(sig.timestamp));
        body.append("signature", sig.signature);
        body.append("folder", sig.folder);

        const res = await fetch(
          `https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`,
          { method: "POST", body },
        );
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json.error?.message ?? "Upload failed.");
        }

        await addImage(itemId, json.secure_url, json.public_id);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setUploading(false);
      setProgress("");
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function handleDelete(photoId: string) {
    if (!window.confirm("Delete this photo?")) return;
    setError("");
    startDelete(async () => {
      try {
        await deleteImage(photoId);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Could not delete the photo.");
      }
    });
  }

  return (
    <section aria-labelledby="photos-heading" className="flex flex-col gap-3">
      <h2
        id="photos-heading"
        className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark"
      >
        Photos
      </h2>

      <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {photos.map((photo, i) => (
          <li key={photo.id} className="relative">
            <CldImage
              src={photo.url}
              alt={photo.alt_text ?? `${itemTitle}, photo ${i + 1}`}
              transform="c_fill,w_300,h_300"
              className="aspect-square w-full rounded-sm object-cover"
            />
            {i === 0 && (
              <span className="absolute left-1 top-1 rounded-sm bg-charcoal/80 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-white">
                Main
              </span>
            )}
            <button
              type="button"
              aria-label={`Delete photo ${i + 1}`}
              disabled={deleting}
              onClick={() => handleDelete(photo.id)}
              className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow disabled:opacity-60"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </li>
        ))}

        <li>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="flex aspect-square w-full flex-col items-center justify-center gap-1 rounded-sm border border-dashed border-gold bg-[#FAF6E8] p-2 text-center text-xs font-semibold text-gold-dark disabled:opacity-60"
          >
            <span aria-hidden="true" className="text-2xl leading-none">+</span>
            {uploading ? progress || "Uploading…" : "Add photos"}
          </button>
        </li>
      </ul>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      <p className="text-xs text-stone-500">
        Tip: front, back (knots), a close-up and one in a room. The first photo is the main one.
      </p>

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </section>
  );
}
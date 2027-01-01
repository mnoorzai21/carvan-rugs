"use client";

import { useState } from "react";
import CldImage from "@/components/CldImage";

type Photo = {
  url: string;
  alt_text: string | null;
};

type Props = {
  photos: Photo[];
  title: string;
};

export default function PhotoGallery({ photos, title }: Props) {
  const [active, setActive] = useState(0);

  if (photos.length === 0) {
    return (
      <div className="flex aspect-[4/5] w-full items-center justify-center bg-sand text-stone-600">
        Photo coming soon
      </div>
    );
  }

  const current = photos[active];

  return (
    <div className="flex flex-col gap-3">
      <div className="bg-sand">
        <CldImage
          src={current.url}
          alt={current.alt_text ?? `${title}, photo ${active + 1} of ${photos.length}`}
          transform="c_limit,w_1200"
          className="aspect-[4/5] w-full object-contain"
        />
      </div>

      {photos.length > 1 && (
        <ul className="grid grid-cols-5 gap-2">
          {photos.map((photo, i) => (
            <li key={photo.url}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === active ? "true" : undefined}
                className={`block w-full overflow-hidden border-2 ${i === active ? "border-gold" : "border-transparent"
                  }`}
              >
                <CldImage
                  src={photo.url}
                  alt=""
                  transform="c_fill,w_160,h_160"
                  className="aspect-square w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
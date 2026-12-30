import Link from "next/link";
import CldImage from "@/components/CldImage";

export type JewelryCardData = {
  id: string;
  title: string;
  status?: string;
  jewelry_kind: string | null;
  jewelry_type: string | null;
  main_stone: string | null;
  carat: number | string | null;
  item_images?: { url: string }[] | null;
};

export function jewelrySubtitle(
  item: Pick<JewelryCardData, "jewelry_kind" | "jewelry_type" | "main_stone" | "carat">,
) {
  const parts =
    item.jewelry_kind === "loose_stone"
      ? ["Loose stone", item.main_stone, item.carat ? `${item.carat} ct` : null]
      : [item.jewelry_type, item.main_stone];
  return parts.filter(Boolean).join(" · ");
}

export default function JewelryCard({ item }: { item: JewelryCardData }) {
  const photo = item.item_images?.[0];

  return (
    <Link href={`/jewelry/${item.id}`} className="group flex flex-col gap-3">
      <div className="relative overflow-hidden bg-sand">
        {photo ? (
          <CldImage
            src={photo.url}
            alt={item.title}
            transform="c_fill,w_600,h_600"
            className="aspect-square w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex aspect-square w-full items-center justify-center text-sm text-stone-500">
            Photo coming soon
          </div>
        )}
        {item.status === "on_hold" && (
          <span className="absolute left-2 top-2 rounded-sm bg-charcoal/85 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
            Reserved
          </span>
        )}
      </div>
      <div>
        <h3 className="font-serif text-xl font-semibold leading-tight group-hover:text-gold-dark">
          {item.title}
        </h3>
        <p className="text-sm text-stone-600">{jewelrySubtitle(item)}</p>
        <p className="mt-1 text-sm font-semibold text-gold-dark">Call for price</p>
      </div>
    </Link>
  );
}
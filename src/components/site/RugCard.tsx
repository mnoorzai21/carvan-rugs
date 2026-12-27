import Link from "next/link";
import CldImage from "@/components/CldImage";
import { formatPrice } from "@/lib/format";

export type RugCardData = {
  id: string;
  title: string;
  size_label: string | null;
  price: number | string | null;
  show_price: boolean;
  status?: string;
  item_images?: { url: string }[] | null;
};

export default function RugCard({ rug }: { rug: RugCardData }) {
  const photo = rug.item_images?.[0];

  return (
    <Link href={`/rugs/${rug.id}`} className="group flex flex-col gap-3">
      <div className="relative overflow-hidden bg-sand">
        {photo ? (
          <CldImage
            src={photo.url}
            alt={rug.title}
            transform="c_fill,w_600,h_750"
            className="aspect-[4/5] w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex aspect-[4/5] w-full items-center justify-center text-sm text-stone-500">
            Photo coming soon
          </div>
        )}
        {rug.status === "on_hold" && (
          <span className="absolute left-2 top-2 rounded-sm bg-charcoal/85 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
            Reserved
          </span>
        )}
      </div>
      <div>
        <h3 className="font-serif text-xl font-semibold leading-tight group-hover:text-gold-dark">
          {rug.title}
        </h3>
        <p className="text-sm text-stone-600">
          {[rug.size_label, formatPrice(rug.price, rug.show_price)]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>
    </Link>
  );
}
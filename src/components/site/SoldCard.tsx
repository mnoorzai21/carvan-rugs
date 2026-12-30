import Link from "next/link";
import CldImage from "@/components/CldImage";

export type SoldCardData = {
  id: string;
  title: string;
  category: "rug" | "jewelry";
  sold_at: string | null;
  item_images?: { url: string }[] | null;
};

const monthFmt = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "America/Los_Angeles",
});

export default function SoldCard({ item }: { item: SoldCardData }) {
  const photo = item.item_images?.[0];
  const href = `/${item.category === "rug" ? "rugs" : "jewelry"}/${item.id}`;

  return (
    <Link href={href} className="group flex flex-col gap-3">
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
        <span className="absolute left-2 top-2 rounded-sm bg-charcoal/85 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
          Sold
        </span>
      </div>
      <div>
        <h3 className="font-serif text-xl font-semibold leading-tight group-hover:text-gold-dark">
          {item.title}
        </h3>
        {item.sold_at && (
          <p className="text-sm text-stone-600">
            Sold {monthFmt.format(new Date(item.sold_at))}
          </p>
        )}
      </div>
    </Link>
  );
}
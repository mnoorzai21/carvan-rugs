import { notFound } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import RugForm from "@/app/admin/new/rug/RugForm";
import JewelryForm from "@/app/admin/new/jewelry/JewelryForm";
import { updateRug } from "@/app/admin/new/rug/actions";
import { updateJewelry } from "@/app/admin/new/jewelry/actions";
import PhotoManager from "./PhotoManager";
import ItemDangerZone from "./ItemDangerZone";

// Turn database values (numbers, null) into form text
const text = (value: unknown) => (value == null ? "" : String(value));

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditItem({ params }: Props) {
  await connection();
  const { id } = await params;

  const supabase = await createClient();
  const { data: item } = await supabase
    .from("items")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!item) {
    notFound();
  }

  const [{ data: photos }, { data: isOwner }] = await Promise.all([
    supabase
      .from("item_images")
      .select("id, url, alt_text")
      .eq("item_id", item.id)
      .order("position"),
    supabase.rpc("is_owner"),
  ]);

  const header = (
    <>
      <div className="flex flex-col gap-1">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
          Edit {item.category === "rug" ? "rug" : "jewelry"}
        </span>
        <h1 className="font-serif text-4xl font-semibold">{item.title}</h1>
      </div>
      <PhotoManager itemId={item.id} itemTitle={item.title} photos={photos ?? []} />
    </>
  );

  const footer = (
    <ItemDangerZone itemId={item.id} itemTitle={item.title} isOwner={Boolean(isOwner)} />
  );

  if (item.category === "rug") {
    return (
      <>
        {header}
        <RugForm
          mode="edit"
          action={updateRug.bind(null, item.id)}
          initialValues={{
            title: text(item.title),
            sku: text(item.sku),
            rug_style: text(item.rug_style),
            size_label: text(item.size_label),
            age: text(item.age),
            material: text(item.material),
            dyes: text(item.dyes),
            colors: item.colors ?? [],
            price: text(item.price),
            description: text(item.description),
          }}
        />
        {footer}
      </>
    );
  }

  return (
    <>
      {header}
      <JewelryForm
        mode="edit"
        action={updateJewelry.bind(null, item.id)}
        initialValues={{
          jewelry_kind: text(item.jewelry_kind),
          title: text(item.title),
          sku: text(item.sku),
          jewelry_type: text(item.jewelry_type),
          main_stone: text(item.main_stone),
          carat: text(item.carat),
          weight_g: text(item.weight_g),
          size_or_length: text(item.size_or_length),
          certificate_available: Boolean(item.certificate_available),
          price: text(item.price),
          description: text(item.description),
        }}
      />
      {footer}
    </>
  );
}
import Link from "next/link";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import InquiryActions from "./InquiryActions";

const TABS = [
  { value: "new", label: "New" },
  { value: "replied", label: "Replied" },
  { value: "closed", label: "Closed" },
  { value: "all", label: "All" },
] as const;

type Inquiry = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  message: string;
  status: "new" | "replied" | "closed";
  created_at: string;
  items: { id: string; title: string; category: "rug" | "jewelry" } | null;
};

const STATUS_STYLE = {
  new: "bg-[#F4EBC8] text-gold-dark",
  replied: "bg-green-50 text-green-800",
  closed: "bg-stone-100 text-stone-600",
};

const dateFmt = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/Los_Angeles",
});

function whatsappFor(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits.length === 10 ? `1${digits}` : digits}`;
}

const contactLink =
  "flex h-10 items-center rounded border border-line px-3 text-sm font-semibold hover:border-charcoal";

export default async function InquiryList({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await connection();
  const { status: raw } = await searchParams;
  const status = TABS.find((t) => t.value === raw)?.value ?? "new";

  const supabase = await createClient();
  let query = supabase
    .from("inquiries")
    .select("id, name, email, phone, message, status, created_at, items(id, title, category)")
    .order("created_at", { ascending: false })
    .limit(100);
  if (status !== "all") query = query.eq("status", status);

  const { data, error } = await query;
  const inquiries = (data ?? []) as unknown as Inquiry[];

  return (
    <div className="flex flex-col gap-6">
      <nav aria-label="Filter messages" className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const active = tab.value === status;
          return (
            <Link
              key={tab.value}
              href={tab.value === "new" ? "/admin/inquiries" : `/admin/inquiries?status=${tab.value}`}
              aria-current={active ? "page" : undefined}
              className={`flex h-11 items-center rounded px-4 text-sm font-semibold uppercase tracking-[0.06em] ${active ? "bg-charcoal text-white" : "border border-line bg-white hover:border-charcoal"
                }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>

      {error && (
        <p role="alert" className="text-red-700">
          Couldn&apos;t load messages. Please refresh the page.
        </p>
      )}

      {!error && inquiries.length === 0 ? (
        <p className="border border-line bg-white px-6 py-12 text-center text-stone-600">
          {status === "new" ? "No new messages. You're all caught up." : "No messages here."}
        </p>
      ) : (
        <ul className="flex flex-col gap-4">
          {inquiries.map((q) => (
            <li key={q.id} className="flex flex-col gap-4 border border-line bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-serif text-2xl font-semibold">{q.name}</p>
                  <p className="text-sm text-stone-600">
                    <time dateTime={q.created_at}>{dateFmt.format(new Date(q.created_at))}</time>
                  </p>
                </div>
                <span
                  className={`rounded-sm px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] ${STATUS_STYLE[q.status]}`}
                >
                  {q.status}
                </span>
              </div>

              {q.items && (
                <p className="text-sm">
                  About:{" "}
                  <Link
                    href={`/${q.items.category === "rug" ? "rugs" : "jewelry"}/${q.items.id}`}
                    target="_blank"
                    className="font-semibold text-gold-dark hover:underline"
                  >
                    {q.items.title}
                  </Link>
                </p>
              )}

              <p className="whitespace-pre-line leading-relaxed text-stone-700">{q.message}</p>

              <div className="flex flex-wrap gap-2">
                {q.email && (
                  <a
                    href={`mailto:${q.email}?subject=${encodeURIComponent("Your message to Carvan Rugs & Jewelry")}`}
                    className={contactLink}
                  >
                    Email {q.email}
                  </a>
                )}
                {q.phone && (
                  <>
                    <a href={`tel:${q.phone.replace(/[^\d+]/g, "")}`} className={contactLink}>
                      Call {q.phone}
                    </a>
                    <a
                      href={whatsappFor(q.phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={contactLink}
                    >
                      WhatsApp
                    </a>
                  </>
                )}
              </div>

              <div className="border-t border-line pt-4">
                <InquiryActions id={q.id} status={q.status} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
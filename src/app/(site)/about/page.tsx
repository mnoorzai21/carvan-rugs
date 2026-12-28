import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/site/PageIntro";
import { outlineBtn, primaryBtn } from "@/lib/styles";

export const metadata: Metadata = {
  title: "About",
  description:
    "Carvan Rugs & Jewelry: hand-knotted Afghan rugs and Afghan gemstones set in silver, in El Cajon, CA.",
};

const PROMISES = [
  {
    title: "Authentic Afghan rugs",
    body: "Every rug is hand-knotted, so no two are the same.",
  },
  {
    title: "Natural dyes & wool",
    body: "Hand-spun wool and rich, lasting color.",
  },
  {
    title: "Certified gemstones",
    body: "Certificates for our stones are available on request.",
  },
  {
    title: "See it in person",
    body: "Visit the showroom and take your time with every piece.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 py-10">
      <PageIntro eyebrow="Our story" title="About Carvan">
        Hand-knotted Afghan rugs and Afghan gemstones set in silver, in El
        Cajon, California.
      </PageIntro>

      <section className="grid gap-10 md:grid-cols-2">
        <div className="flex aspect-[4/3] items-center justify-center bg-sand text-sm text-stone-500">
          Showroom photo coming soon
        </div>
        <div className="flex flex-col gap-4 text-lg leading-relaxed text-stone-700">
          <h2 className="font-serif text-3xl font-semibold text-charcoal">
            Where it began
          </h2>
          {/* TODO: replace with the owner's story before launch */}
          <p>
            [Our story: how Carvan started, the family behind it, and their
            connection to Afghan rugs and gemstones.]
          </p>
          <p>
            [Why the name Carvan, and what the owner wants every customer to
            feel when they visit.]
          </p>
        </div>
      </section>

      <section aria-labelledby="promise-heading" className="flex flex-col gap-6">
        <h2 id="promise-heading" className="font-serif text-3xl font-semibold">
          What you can expect
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map((p) => (
            <li key={p.title} className="flex flex-col gap-1 border-t-2 border-gold pt-4">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-stone-600">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link href="/rugs" className={primaryBtn}>
          Shop rugs
        </Link>
        <Link href="/jewelry" className={outlineBtn}>
          See jewelry
        </Link>
        <Link href="/visit" className={outlineBtn}>
          Visit the showroom
        </Link>
      </div>
    </div>
  );
}
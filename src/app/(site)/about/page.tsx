import type { Metadata } from "next";
import Link from "next/link";
import CldImage from "@/components/CldImage";
import PageIntro from "@/components/site/PageIntro";
import { OWNER, SITE_PHOTOS } from "@/lib/site";
import { outlineBtn, primaryBtn } from "@/lib/styles";

export const metadata: Metadata = {
  title: "About",
  description:
    "Carvan Rugs & Jewelry shares the living craft of Afghanistan: hand-knotted rugs woven by skilled Afghan women, and jewelry set with Afghan gemstones.",
};

const STORY = [
  {
    title: "A land of precious stones",
    body: "Afghanistan's mountains hold some of the most beautiful natural stones in the world, from deep red rubies to rich green emeralds. Yet through nearly five decades of war, Afghans had little chance to bring these stones to the international market themselves.",
  },
  {
    title: "Hands that deserve the credit",
    body: "Every rug we carry is woven by the hands of skilled Afghan women and men, knot by knot, over months of patient work. Their craft has been passed down through generations, but for decades it was rarely seen and seldom given the credit it deserves.",
  },
  {
    title: "Why we do this",
    body: "Afghanistan's rich culture was overlooked for too long, but it never disappeared. Now Carvan has the chance to share it with the world: to put Afghan makers front and center, and to direct real support back to the artisans and small businesses behind every piece.",
  },
];

const PROMISES = [
  { title: "Authentic Afghan rugs", body: "Every rug is hand-knotted, so no two are the same." },
  { title: "Natural dyes & wool", body: "Hand-spun wool and rich, lasting color." },
  { title: "Certified gemstones", body: "Certificates for our stones are available on request." },
  { title: "See it in person", body: "Visit the showroom and take your time with every piece." },
];

export default function AboutPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 py-10">
      <PageIntro eyebrow="Our story" title="About Carvan">
        Hand-knotted Afghan rugs and Afghan gemstones set in silver, in El
        Cajon, California.
      </PageIntro>

      <section className="flex flex-col items-center gap-10 md:flex-row md:items-center md:gap-14">
        <figure className="flex shrink-0 flex-col items-center gap-4 text-center">
          <CldImage
            src={SITE_PHOTOS.owner}
            alt={`${OWNER.name}, owner of Carvan Rugs & Jewelry`}
            transform="c_thumb,g_face,z_0.7,w_400,h_400"
            className="size-40 rounded-full object-cover ring-2 ring-gold ring-offset-4 ring-offset-ivory md:size-48"
          />
          <figcaption className="flex flex-col gap-1">
            <span className="font-serif text-2xl font-semibold">{OWNER.name}</span>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
              {OWNER.title}
            </span>
          </figcaption>
        </figure>

        <div className="flex max-w-2xl flex-col gap-4">
          <h2 className="font-serif text-4xl font-semibold leading-tight">
            The living craft of Afghanistan
          </h2>
          <p className="text-lg leading-relaxed text-stone-700">
            Carvan Rugs &amp; Jewelry was founded to share the living craft of
            Afghanistan: luxury rugs knotted by hand over many months, and
            jewelry set with the gemstones the country has been known for since
            ancient times. Each piece reflects rich cultural traditions and
            tells a story of its own.
          </p>
        </div>
      </section>

      <section aria-label="Our story" className="grid gap-10 md:grid-cols-3">
        {STORY.map((part) => (
          <div key={part.title} className="flex flex-col gap-3">
            <h2 className="font-serif text-2xl font-semibold">{part.title}</h2>
            <p className="leading-relaxed text-stone-700">{part.body}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="promise-heading" className="flex flex-col gap-6 border-t border-line pt-12">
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
        <Link href="/rugs" className={primaryBtn}>Shop rugs</Link>
        <Link href="/jewelry" className={outlineBtn}>See jewelry</Link>
        <Link href="/visit" className={outlineBtn}>Visit the showroom</Link>
      </div>
    </div>
  );
}
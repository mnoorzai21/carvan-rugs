import Link from "next/link";
import { Suspense } from "react";
import FeaturedRugs from "@/components/site/FeaturedRugs";
import { CONTACT, HOURS, SITE_PHOTOS } from "@/lib/site";
import CldImage from "@/components/CldImage";
import JsonLd from "@/components/site/JsonLd";
import { storeJsonLd } from "@/lib/seo";

const eyebrow =
  "text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark";
const primaryBtn =
  "inline-flex h-12 items-center rounded bg-gold px-6 text-sm font-semibold uppercase tracking-[0.08em] text-charcoal hover:bg-[#9B7F2D]";
const outlineBtn =
  "inline-flex h-12 items-center rounded border border-charcoal px-6 text-sm font-semibold uppercase tracking-[0.08em] hover:bg-charcoal hover:text-white";

const TRUST = [
  { title: "Authentic Afghan rugs", text: "Hand-knotted, each one unique" },
  { title: "Natural dyes & wool", text: "Hand-spun wool, rich lasting color" },
  { title: "Certified gemstones", text: "Certificates available on request" },
  { title: "Visit in person", text: "See and feel every piece" },
];

const STONES = [
  { name: "Ruby", gem: "radial-gradient(circle at 38% 32%, #FF8A9A 0 8%, #C21E3A 35%, #7A0C22 100%)" },
  { name: "Emerald", gem: "radial-gradient(circle at 38% 32%, #9BF0C0 0 8%, #1E9A5C 35%, #0E5E36 100%)" },
  { name: "Sapphire", gem: "radial-gradient(circle at 38% 32%, #A9C3FF 0 8%, #2A55C9 35%, #16307A 100%)" },
];

const SERVICES = [
  { title: "Cleaning", text: "Gentle hand washing for wool and silk rugs." },
  { title: "Repair & restoration", text: "Fringes, edges, holes and worn areas." },
  { title: "Appraisal", text: "Know what your rug is worth." },
];

function FeaturedRugsSkeleton() {
  return (
    <ul aria-hidden="true" className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
      {[0, 1, 2, 3].map((i) => (
        <li key={i} className="flex flex-col gap-3">
          <div className="aspect-[4/5] w-full bg-sand motion-safe:animate-pulse" />
          <div className="h-5 w-3/4 bg-sand" />
          <div className="h-4 w-1/2 bg-sand" />
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={storeJsonLd()} />
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-8 md:pt-12">
        <div className="grid overflow-hidden border border-line bg-white md:grid-cols-2">
          <div className="flex flex-col justify-center gap-5 px-6 py-12 md:px-12 md:py-20">
            <p className={eyebrow}>Hand-knotted in Afghanistan</p>
            <h1 className="font-serif text-5xl font-semibold leading-[1.02] md:text-6xl">
              Rugs and jewelry with a story
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-stone-600">
              Chobi, Ziegler, Kazak and Turkmen rugs, plus Afghan ruby, emerald
              and sapphire set in silver. Each piece is one of a kind.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/rugs" className={primaryBtn}>Shop rugs</Link>
              <Link href="/jewelry" className={outlineBtn}>See jewelry</Link>
            </div>
          </div>
          <div className="flex items-center justify-center bg-sand p-6 md:p-10">
            <CldImage
              src={SITE_PHOTOS.hero}
              alt="A hand-knotted Afghan rug on display in the Carvan showroom"
              transform="c_limit,w_900"
              width={900}
              height={983}
              priority
              className="aspect-[952/1040] h-auto w-full max-w-[476px] object-contain shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Why Carvan */}
      <section aria-label="Why Carvan" className="mx-auto max-w-6xl px-4 py-10">
        <ul className="grid gap-6 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST.map((item) => (
            <li key={item.title} className="flex flex-col gap-1">
              <span className="font-serif text-xl font-semibold">{item.title}</span>
              <span className="text-sm text-stone-600">{item.text}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Featured rugs */}
      <section aria-labelledby="featured-heading" className="mx-auto max-w-6xl px-4 pb-16">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className={eyebrow}>New arrivals</p>
            <h2 id="featured-heading" className="font-serif text-4xl font-semibold">
              Featured rugs
            </h2>
          </div>
          <Link
            href="/rugs"
            className="py-3 text-sm font-semibold uppercase tracking-[0.08em] text-gold-dark hover:underline"
          >
            View all rugs →
          </Link>
        </div>
        <Suspense fallback={<FeaturedRugsSkeleton />}>
          <FeaturedRugs />
        </Suspense>
      </section>

      {/* Jewelry */}
      <section aria-labelledby="jewelry-heading" className="bg-charcoal text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
          {SITE_PHOTOS.jewelry ? (
            <div className="flex items-center justify-center bg-[#323235] p-6 md:p-10">
              <CldImage
                src={SITE_PHOTOS.jewelry}
                alt="A silver ring set with a blue star sapphire"
                transform="c_limit,w_900"
                width={900}
                height={675}
                className="aspect-[4/3] h-auto w-full max-w-[533px] object-contain shadow-2xl ring-1 ring-gold/40"
              />
            </div>
          ) : (
            <div
              aria-hidden="true"
              className="min-h-64 bg-[#3A3A3D] bg-[radial-gradient(circle_at_50%_45%,#46464A_0,#2E2E31_75%)]"
            />
          )}
          <div className="flex flex-col gap-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
              Jewelry
            </p>
            <h2 id="jewelry-heading" className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
              Afghan gemstones, set in silver
            </h2>
            <p className="leading-relaxed text-[#E4E0D6]">
              Rings, necklaces, earrings and loose stones. Certificates are
              available on request.
            </p>
            <ul className="flex flex-wrap gap-2">
              {STONES.map((stone) => (
                <li
                  key={stone.name}
                  className="flex h-10 items-center gap-2 rounded border border-[#55534F] px-3 text-sm"
                >
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 rotate-45 rounded-[3px]"
                    style={{ background: stone.gem }}
                  />
                  {stone.name}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/jewelry" className={primaryBtn}>View jewelry</Link>
              <span className="text-sm text-[#E4E0D6]">Prices on request · call or WhatsApp</span>
            </div>
          </div>
        </div>
      </section>

      {/* Our story */}
      <section aria-labelledby="story-heading" className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className={eyebrow}>Our story</p>
        <h2 id="story-heading" className="mt-2 font-serif text-4xl font-semibold">
          Carried along the caravan routes
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-stone-600">
          Carvan brings hand-knotted rugs and Afghan gemstones from their
          homeland to yours. Read how it started and where our pieces come from.
        </p>
        <Link
          href="/about"
          className="mt-5 inline-block py-3 text-sm font-semibold uppercase tracking-[0.08em] text-gold-dark hover:underline"
        >
          Read our story →
        </Link>
      </section>

      {/* Services */}
      <section aria-labelledby="services-heading" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="mb-7 flex flex-col gap-1">
            <p className={eyebrow}>Services</p>
            <h2 id="services-heading" className="font-serif text-4xl font-semibold">
              Care for the rugs you love
            </h2>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {SERVICES.map((service) => (
              <li key={service.title} className="flex flex-col gap-2 border border-line bg-white p-6">
                <span className="font-serif text-2xl font-semibold">{service.title}</span>
                <span className="text-stone-600">{service.text}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/services"
            className="mt-6 inline-block py-3 text-sm font-semibold uppercase tracking-[0.08em] text-gold-dark hover:underline"
          >
            All services →
          </Link>
        </div>
      </section>

      {/* Visit */}
      <section aria-labelledby="visit-heading" className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16">
          <div className="flex flex-col gap-1">
            <p className={eyebrow}>Visit us</p>
            <h2 id="visit-heading" className="font-serif text-4xl font-semibold">
              See every piece in person
            </h2>
          </div>
          <dl className="grid gap-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">Showroom</dt>
              <dd className="mt-1">{CONTACT.address}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">Hours</dt>
              <dd className="mt-1">
                {HOURS.map((h) => (
                  <span key={h.days} className="block">
                    {h.days} {h.time}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">Phone</dt>
              <dd className="mt-1">{CONTACT.phone}</dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-3">
            <a href={CONTACT.phoneHref} className={primaryBtn}>Call</a>
            <a href={CONTACT.whatsappHref} className={outlineBtn} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={CONTACT.directionsHref} className={outlineBtn} target="_blank" rel="noopener noreferrer">
              Directions
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
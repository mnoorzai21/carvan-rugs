import type { Metadata } from "next";
import PageIntro from "@/components/site/PageIntro";
import { CONTACT, whatsappLink } from "@/lib/site";
import { outlineBtn, primaryBtn } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Rug cleaning, repair and restoration, and appraisal at Carvan Rugs & Jewelry in El Cajon, CA.",
};

const SERVICES = [
  {
    title: "Cleaning",
    body: "Gentle hand washing for wool and silk rugs, suited to each rug's fibers and dyes.",
    ask: "rug cleaning",
  },
  {
    title: "Repair & restoration",
    body: "Fringes, edges, holes and worn areas, repaired with care to keep your rug in use for years.",
    ask: "a rug repair",
  },
  {
    title: "Appraisal",
    body: "Know what your rug is worth, for insurance, resale or peace of mind.",
    ask: "a rug appraisal",
  },
];

const STEPS = [
  {
    title: "Show us the rug",
    body: "Send photos on WhatsApp, or bring it to the showroom.",
  },
  {
    title: "Get a quote",
    body: "We look at the rug and tell you what it needs and what it costs.",
  },
  {
    title: "We take care of it",
    body: "We do the work and let you know when your rug is ready.",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 py-10">
      <PageIntro eyebrow="Services" title="Care for the rugs you love">
        A good rug lasts for generations with the right care. Ask us about
        cleaning, repairs or an appraisal.
      </PageIntro>

      <ul className="grid gap-6 md:grid-cols-3">
        {SERVICES.map((s) => (
          <li key={s.title} className="flex flex-col gap-3 border border-line bg-white p-6">
            <h2 className="font-serif text-2xl font-semibold">{s.title}</h2>
            <p className="flex-1 text-stone-600">{s.body}</p>
            <a
              href={whatsappLink(`Hello Carvan, I'd like a quote for ${s.ask}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start py-2 text-sm font-semibold uppercase tracking-[0.08em] text-gold-dark hover:underline"
            >
              Ask on WhatsApp →
            </a>
          </li>
        ))}
      </ul>

      <section aria-labelledby="how-heading" className="flex flex-col gap-6">
        <h2 id="how-heading" className="font-serif text-3xl font-semibold">
          How it works
        </h2>
        <ol className="grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-charcoal font-serif text-lg font-semibold text-white"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="text-stone-600">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-2 border-y border-line py-8">
        <h2 className="font-serif text-2xl font-semibold">Gemstone certificates</h2>
        <p className="max-w-xl text-stone-600">
          Certificates for our rubies, emeralds and sapphires are available on
          request, for an extra charge.
        </p>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappLink("Hello Carvan, I have a question about your rug services.")}
          target="_blank"
          rel="noopener noreferrer"
          className={primaryBtn}
        >
          Ask on WhatsApp
        </a>
        <a href={CONTACT.phoneHref} className={outlineBtn}>
          Call us
        </a>
      </div>
    </div>
  );
}
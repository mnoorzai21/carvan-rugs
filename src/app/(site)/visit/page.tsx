import type { Metadata } from "next";
import PageIntro from "@/components/site/PageIntro";
import { CONTACT, HOURS, whatsappLink } from "@/lib/site";
import { outlineBtn, primaryBtn } from "@/lib/styles";
import InquiryForm from "@/components/site/InquiryForm";

export const metadata: Metadata = {
  title: "Visit",
  description:
    "Visit the Carvan Rugs & Jewelry showroom at 306 Ballantyne Street, El Cajon, CA. Open 7 days a week.",
};

const heading =
  "text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark";

export default function VisitPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10">
      <PageIntro eyebrow="Visit us" title="See every piece in person">
        Colors and textures look different in person. Come walk on the rugs,
        hold the stones and take your time.
      </PageIntro>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-8">
          <section className="flex flex-col gap-2">
            <h2 className={heading}>Showroom</h2>
            <address className="text-lg not-italic">{CONTACT.address}</address>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className={heading}>Hours</h2>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-lg">
              {HOURS.map((h) => (
                <div key={h.days} className="contents">
                  <dt className="font-semibold">{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className={heading}>Contact</h2>
            <p className="text-lg">{CONTACT.phone}</p>
          </section>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={CONTACT.phoneHref} className={`${primaryBtn} sm:flex-1`}>
              Call
            </a>
            <a
              href={whatsappLink("Hello Carvan, I'd like to visit the showroom.")}
              target="_blank"
              rel="noopener noreferrer"
              className={`${outlineBtn} sm:flex-1`}
            >
              WhatsApp
            </a>
            <a
              href={CONTACT.directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${outlineBtn} sm:flex-1`}
            >
              Directions
            </a>
          </div>

          <section className="flex flex-col gap-2 border-t border-line pt-8">
            <h2 className="font-serif text-2xl font-semibold">Before you come</h2>
            <ul className="flex list-disc flex-col gap-1 pl-5 text-stone-600">
              <li>Bring your room measurements and a photo of the room.</li>
              <li>
                Saw something online? Send us the link on WhatsApp and we&apos;ll
                have it ready for you.
              </li>
            </ul>
          </section>
        </div>

        <iframe
          title="Map to Carvan Rugs & Jewelry"
          src={CONTACT.mapEmbedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="aspect-[4/3] w-full border border-line md:aspect-auto md:min-h-[420px]"
        />
      </div>

      <section className="max-w-2xl border-t border-line pt-10">
        <InquiryForm />
      </section>
    </div>
  );
}
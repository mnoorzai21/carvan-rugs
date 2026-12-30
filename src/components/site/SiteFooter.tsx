import Link from "next/link";
import HomeLink from "./HomeLink";
import { Suspense } from "react";
import { CONTACT, HOURS, NAV_LINKS } from "@/lib/site";

const heading =
  "text-xs font-semibold uppercase tracking-[0.14em] text-gold-light";

export default function SiteFooter() {
  return (
    <footer className="bg-charcoal text-[#E4E0D6]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-3">
        <div className="flex flex-col gap-2">
          <p className="font-serif text-2xl font-semibold text-white">
            Carvan Rugs &amp; Jewelry
          </p>
          <p className="text-sm leading-relaxed">
            Hand-knotted Afghan rugs and Afghan gemstones set in silver.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-3">
          <h2 className={heading}>Explore</h2>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Suspense
                fallback={
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                }
              >
                <HomeLink className="hover:text-white" />
              </Suspense>
            </li>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/sold" className="hover:text-white">
                Recently sold
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col gap-3">
          <h2 className={heading}>Visit us</h2>
          <address className="flex flex-col gap-2 text-sm not-italic">
            <span>{CONTACT.address}</span>
            <span>
              {HOURS.map((h) => (
                <span key={h.days} className="block">
                  {h.days} {h.time}
                </span>
              ))}
            </span>
            <a href={CONTACT.phoneHref} className="hover:text-white">
              {CONTACT.phone}
            </a>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-[#BDB8AE]">
          carvanrugs.com
        </p>
      </div>
    </footer>
  );
}
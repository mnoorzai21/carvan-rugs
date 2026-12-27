import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import MobileMenu from "./MobileMenu";
import NavLinks, { StaticNavLinks } from "./NavLinks";

export default function SiteHeader() {
  return (
    <header className="relative border-b border-line bg-white">
      <div className="bg-charcoal px-4 py-2 text-center text-xs text-[#F3EFE3]">
        Authentic hand-knotted Afghan rugs &amp; gemstone jewelry ·{" "}
        <Link
          href="/visit"
          className="font-semibold text-gold-light underline-offset-4 hover:underline"
        >
          Visit the showroom →
        </Link>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-2">
        <Link href="/">
          <Image
            src="/carvan-logo.png"
            alt="Carvan Rugs & Jewelry, home"
            width={1152}
            height={640}
            priority
            className="h-14 w-auto"
          />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <Suspense
            fallback={
              <StaticNavLinks
                className="flex gap-8"
                linkClassName="py-3 text-sm font-semibold uppercase tracking-[0.08em] hover:text-gold-dark"
              />
            }
          >
            <NavLinks
              className="flex gap-8"
              linkClassName="py-3 text-sm font-semibold uppercase tracking-[0.08em] hover:text-gold-dark"
            />
          </Suspense>
        </nav>

        <Link
          href="/visit"
          className="hidden h-11 items-center rounded bg-charcoal px-5 text-xs font-semibold uppercase tracking-[0.08em] text-white md:flex"
        >
          Book a visit
        </Link>

        <MobileMenu />
      </div>
    </header>
  );
}
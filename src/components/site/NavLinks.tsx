"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/site";

type Props = {
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
};

function NavList({
  className = "",
  linkClassName = "",
  onNavigate,
  pathname,
}: Props & { pathname?: string }) {
  return (
    <ul className={className}>
      {NAV_LINKS.map((link) => {
        const active =
          pathname !== undefined &&
          (pathname === link.href || pathname.startsWith(`${link.href}/`));
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`${linkClassName} ${active ? "text-gold-dark" : ""}`}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

// Highlights the current page (needs the URL, so wrap it in <Suspense>)
export default function NavLinks(props: Props) {
  const pathname = usePathname();
  return <NavList {...props} pathname={pathname} />;
}

// Same links without the highlight: used as the Suspense fallback
export function StaticNavLinks(props: Props) {
  return <NavList {...props} />;
}
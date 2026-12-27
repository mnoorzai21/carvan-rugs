"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/site";

type Props = {
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
};

export default function NavLinks({ className = "", linkClassName = "", onNavigate }: Props) {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {NAV_LINKS.map((link) => {
        const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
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
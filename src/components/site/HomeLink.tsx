"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function HomeLink({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <Link
      href="/"
      className={className}
      onClick={(event) => {
        // Already on the homepage: scroll back to the top instead
        if (pathname === "/") {
          event.preventDefault();
          const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        }
      }}
    >
      Home
    </Link>
  );
}
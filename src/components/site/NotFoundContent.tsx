import Link from "next/link";
import { outlineBtn, primaryBtn } from "@/lib/styles";

export default function NotFoundContent() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center gap-5 px-4 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">404</p>
      <h1 className="font-serif text-5xl font-semibold">We couldn&apos;t find that page</h1>
      <p className="text-stone-600">
        This piece may no longer be available, or the link may be out of date.
        Have a look at what&apos;s in the showroom now.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link href="/rugs" className={primaryBtn}>Browse rugs</Link>
        <Link href="/jewelry" className={outlineBtn}>See jewelry</Link>
      </div>
      <Link href="/" className="py-2 text-sm font-semibold text-gold-dark hover:underline">
        ← Back to home
      </Link>
    </div>
  );
}
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { logout } from "../login/actions";
import NewInquiriesBadge from "./NewInquiriesBadge";

export const metadata: Metadata = {
  manifest: "/admin.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Carvan Admin",
    statusBarStyle: "default",
  },
  icons: {
    apple: "/icons/apple-touch-icon.png",
  },
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ivory">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-2">
          <Link href="/admin" aria-label="Inventory">
            <Image
              src="/carvan-logo.png"
              alt="Carvan Rugs & Jewelry"
              width={1152}
              height={640}
              priority
              className="h-12 w-auto"
            />
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/admin/inquiries"
              className="flex h-10 items-center rounded px-3 text-xs font-semibold uppercase tracking-[0.08em] hover:bg-sand"
            >
              Messages
              <Suspense fallback={null}>
                <NewInquiriesBadge />
              </Suspense>
            </Link>
            <form action={logout}>
              <button
                type="submit"
                className="h-10 rounded border border-charcoal px-4 text-xs font-semibold uppercase tracking-[0.08em]"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}
import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Carvan Rugs & Jewelry",
    template: "%s | Carvan Rugs & Jewelry",
  },
  description:
    "Hand-knotted Afghan rugs and Afghan gemstone jewelry set in silver. Visit our showroom in El Cajon, CA.",
  openGraph: {
    siteName: "Carvan Rugs & Jewelry",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body suppressHydrationWarning className="bg-ivory font-sans text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
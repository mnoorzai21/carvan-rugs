import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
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
  title: {
    default: "Carvan Rugs & Jewelry",
    template: "%s | Carvan Rugs & Jewelry",
  },
  description:
    "Hand-knotted Afghan rugs and Afghan gemstone jewelry set in silver.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="bg-ivory font-sans text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
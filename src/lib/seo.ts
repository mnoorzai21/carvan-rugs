import { CONTACT, SITE_PHOTOS, SITE_URL } from "@/lib/site";

export const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Shorten text for meta descriptions (Google shows about 155 characters)
export function excerpt(text: string, max = 155) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

// A 1200 × 630 share image (the size WhatsApp, Facebook and others expect)
export function shareImage(cloudinaryUrl: string) {
  return cloudinaryUrl.replace("/upload/", "/upload/c_fill,w_1200,h_630,q_auto,f_jpg/");
}

export function storeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "Carvan Rugs & Jewelry",
    url: SITE_URL,
    logo: `${SITE_URL}/carvan-logo.png`,
    image: SITE_PHOTOS.hero,
    telephone: CONTACT.phoneHref.replace("tel:", ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: "306 Ballantyne Street",
      addressLocality: "El Cajon",
      addressRegion: "CA",
      postalCode: "92020",
      addressCountry: "US",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "20:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
  };
}
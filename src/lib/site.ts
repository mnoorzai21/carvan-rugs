export const SITE_URL = "https://carvanrugs.com";

export const NAV_LINKS = [
  { href: "/rugs", label: "Rugs" },
  { href: "/jewelry", label: "Jewelry" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/visit", label: "Visit" },
] as const;

// Placeholders until the owner confirms the real details
export const CONTACT = {
  phone: "(619) 201-5918",
  phoneHref: "tel:+16192015918",
  whatsappHref: "https://wa.me/16192015918",
  address: "306 Ballantyne Street, El Cajon, CA",
  hours: "Mon–Fri 9:00 am – 8:30 pm · Sat–Sun 9:00 am – 6:00 pm",
  directionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=306+Ballantyne+Street,+El+Cajon,+CA",
  mapEmbedSrc:
    "https://www.google.com/maps?q=306+Ballantyne+Street,+El+Cajon,+CA&output=embed",
};

export const HOURS = [
  { days: "Mon–Fri", time: "9:00 am – 8:30 pm" },
  { days: "Sat–Sun", time: "9:00 am – 6:00 pm" },
] as const;

export function whatsappLink(message: string) {
  return `${CONTACT.whatsappHref}?text=${encodeURIComponent(message)}`;
}

// Website photos, hosted on Cloudinary (folder: site)
export const SITE_PHOTOS = {
<<<<<<< HEAD
  hero: "https://res.cloudinary.com/vnlko0ej/image/upload/v1798684206/carvan_2.jpg",
=======
  hero: "https://res.cloudinary.com/vnlko0ej/image/upload/v1798648819/carvan_1.jpg",
>>>>>>> origin/main
  jewelry: "https://res.cloudinary.com/vnlko0ej/image/upload/v1798684205/carvan_6.jpg",
  owner: "https://res.cloudinary.com/vnlko0ej/image/upload/v1798612102/carvan-owner.jpg",
};

export const OWNER = {
  name: "Mohammad Yousuf Hajizada",
  title: "Owner, Carvan Rugs & Jewelry",
};
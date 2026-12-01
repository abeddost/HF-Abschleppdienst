import type { Metadata } from "next";
import { services, site } from "./site";
import { PLACES } from "./places";

/** absolute URL for structured data and the sitemap */
export const abs = (path = "/") => new URL(path, site.url).toString();

export const BUSINESS_ID = abs("/#business");

/** the shared link preview (app/opengraph-image.jpg) */
export const DEFAULT_SHARE_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "HF Abschleppdienst: gelber Abschleppwagen mit Warnlicht hält nachts im Regen hinter einem liegen gebliebenen Auto.",
};

/**
 * Metadata for a content page: own title (≤ 60 characters, used as is),
 * description, canonical URL and the social preview fields.
 * openGraph is set completely here because a nested openGraph replaces the
 * parent's (see Next.js metadata merging); the preview image defaults to
 * app/opengraph-image.jpg, guides pass their own photo.
 */
export function pageMetadata(o: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const image = o.image ?? DEFAULT_SHARE_IMAGE;
  return {
    title: { absolute: o.title },
    description: o.description,
    alternates: { canonical: o.path },
    openGraph: {
      type: o.type ?? "website",
      locale: "de_DE",
      siteName: site.name,
      title: o.title,
      description: o.description,
      url: o.path,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: [image] },
  };
}

/** the business itself (schema.org AutomotiveBusiness), referenced by @id from every page */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    "@id": BUSINESS_ID,
    name: site.name,
    url: abs("/"),
    image: abs("/opengraph-image.jpg"),
    telephone: site.phoneHref,
    // the e-mail is still a placeholder (example.com) and is left out until it is real
    ...(site.email.endsWith("example.com") ? {} : { email: site.email }),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.street,
      postalCode: site.zip,
      addressLocality: site.city,
      addressRegion: "Rheinland-Pfalz",
      addressCountry: "DE",
    },
    areaServed: site.towns.map((name) => {
      const p = PLACES[name];
      return p?.slug
        ? { "@type": "City", name, url: abs(`/abschleppdienst/${p.slug}`) }
        : { "@type": "City", name };
    }),
    ...(site.open24h
      ? {
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "00:00",
            closes: "23:59",
          },
        }
      : {}),
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.title, description: service.text },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function faqJsonLd(faqs: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      // answers may contain [label](/link) markup; keep only the label text
      acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "") },
    })),
  };
}

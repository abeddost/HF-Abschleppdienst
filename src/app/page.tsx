import { Reel } from "@/components/reel/Reel";
import { Area, CallCta, Faq, Services, Steps } from "@/components/Sections";
import { faqs, services, site } from "@/lib/site";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    name: site.name,
    url: site.url,
    telephone: site.phoneHref,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.street,
      postalCode: site.zip,
      addressLocality: site.city,
      addressCountry: "DE",
    },
    areaServed: site.towns.map((name) => ({ "@type": "City", name })),
    ...(site.open24h
      ? {
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        }
      : {}),
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.text,
      },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Reel />
      <Steps />
      <Services />
      <Area />
      <Faq />
      <CallCta />
    </>
  );
}

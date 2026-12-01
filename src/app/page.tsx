import type { Metadata } from "next";
import { Reel } from "@/components/reel/Reel";
import { Area, CallCta, Faq, Services, Steps } from "@/components/Sections";
import { faqs } from "@/lib/site";
import { abs, businessJsonLd, faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const jsonLd = [
  businessJsonLd(),
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "HF Abschleppdienst",
    url: abs("/"),
    inLanguage: "de-DE",
  },
  faqJsonLd(faqs),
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

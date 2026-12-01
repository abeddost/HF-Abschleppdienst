import Link from "next/link";
import { JsonLd } from "@/components/content/ContentShell";
import { guides } from "@/content/guides";
import { abs, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Ratgeber: Panne, Unfall, Abschleppen | HF Abschleppdienst",
  description:
    "Was tun bei einer Panne auf der Autobahn, nach einem Unfall oder bei leerer Batterie? Und wer zahlt das Abschleppen? Klare Antworten vom Abschleppdienst.",
  path: "/ratgeber",
});

export default function Ratgeber() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Ratgeber: Panne, Unfall, Abschleppen",
      url: abs("/ratgeber"),
      hasPart: guides.map((g) => ({ "@type": "Article", headline: g.h1, url: abs(`/ratgeber/${g.slug}`) })),
    },
    breadcrumbJsonLd([
      { name: "Start", path: "/" },
      { name: "Ratgeber", path: "/ratgeber" },
    ]),
  ];

  return (
    <div className="light bg-paper text-navy">
      <JsonLd data={jsonLd} />
      <div className="wrap pb-20 pt-28 md:pb-28 md:pt-36">
        <nav aria-label="Brotkrümelnavigation" className="text-small text-navy/65">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="underline-offset-4 hover:text-navy hover:underline">
                Start
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-navy">
              Ratgeber
            </li>
          </ol>
        </nav>

        <p className="label tag mt-8">Ratgeber</p>
        <h1 className="text-h2 mt-4 max-w-[20ch]">Panne, Unfall, Abschleppen: gut vorbereitet.</h1>
        <p className="text-lead measure mt-5 text-navy/75">
          Die meisten Fragen stellen sich genau dann, wenn man am Straßenrand steht. Hier finden Sie die
          Antworten vorher: kurz, verständlich und so, wie wir sie auch am Telefon geben würden.
        </p>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {guides.map((g) => (
            <li key={g.slug} className="card service overflow-hidden">
              <Link href={`/ratgeber/${g.slug}`} className="block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.image.src} alt="" width={1280} height={720} className="service-media" loading="lazy" decoding="async" />
                <div className="p-6 md:p-7">
                  <h2 className="text-h3">{g.h1}</h2>
                  <p className="text-body mt-3 text-navy/70">{g.description}</p>
                  <span className="text-body mt-4 inline-block font-semibold underline decoration-signal decoration-2 underline-offset-4">
                    Weiterlesen
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

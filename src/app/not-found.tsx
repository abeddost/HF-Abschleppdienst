import type { Metadata } from "next";
import Link from "next/link";
import { cities } from "@/content/cities";
import { site, telLink } from "@/lib/site";
import { PhoneIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="light bg-paper text-navy">
      <div className="wrap pb-24 pt-32 md:pt-40">
        <p className="label tag">Fehler 404</p>
        <h1 className="text-h2 mt-4 max-w-[18ch]">Diese Seite gibt es nicht.</h1>
        <p className="text-lead measure mt-5 text-navy/75">
          Vielleicht hat sich die Adresse geändert. Wenn Sie gerade liegen geblieben sind: Rufen Sie uns direkt an.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={telLink} className="btn btn-signal">
            <PhoneIcon className="h-4.5 w-4.5" />
            <span className="tabular-nums">{site.phoneDisplay}</span>
          </a>
          <Link href="/" className="btn btn-line">
            Zur Startseite
          </Link>
        </div>
        <p className="label mt-14 text-navy/60">Abschleppdienst in</p>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          {cities.map((c) => (
            <li key={c.slug}>
              <Link href={`/abschleppdienst/${c.slug}`} className="prose-link text-body">
                {c.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/ratgeber" className="prose-link text-body">
              Ratgeber
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

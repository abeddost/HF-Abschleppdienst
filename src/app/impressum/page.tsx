import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site, telLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impressum",
  alternates: { canonical: "/impressum" },
  robots: { index: false, follow: true },
};

export default function Impressum() {
  return (
    <LegalPage title="Impressum">
      <section>
        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          {site.name}
          <br />
          {site.owner}
          <br />
          {site.street}
          <br />
          {site.zip} {site.city}
        </p>
      </section>

      <section>
        <h2>Kontakt</h2>
        <p>
          Telefon:{" "}
          <a href={telLink} className="underline underline-offset-4">
            {site.phoneDisplay}
          </a>
          <br />
          E-Mail:{" "}
          <a href={`mailto:${site.email}`} className="underline underline-offset-4">
            {site.email}
          </a>
        </p>
      </section>

      <section>
        <h2>Umsatzsteuer-ID</h2>
        <p>[Platzhalter: Umsatzsteuer-Identifikationsnummer, falls vorhanden]</p>
      </section>

      <section>
        <h2>Weitere Pflichtangaben</h2>
        <p>
          [Platzhalter: je nach Rechtsform zum Beispiel Handelsregister,
          Registergericht, vertretungsberechtigte Personen, zuständige Kammer
          oder Aufsichtsbehörde]
        </p>
      </section>
    </LegalPage>
  );
}

import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Datenschutz",
  alternates: { canonical: "/datenschutz" },
  robots: { index: false, follow: true },
};

export default function Datenschutz() {
  return (
    <LegalPage title="Datenschutz">
      <section>
        <h2>Verantwortlicher</h2>
        <p>
          {site.name}
          <br />
          {site.owner}
          <br />
          {site.street}
          <br />
          {site.zip} {site.city}
          <br />
          {site.email}
        </p>
      </section>

      <section>
        <h2>Was diese Website technisch tut</h2>
        <p>
          Diese Website setzt keine Cookies, bindet keine Analyse-Werkzeuge ein
          und lädt Schriften vom eigenen Server, nicht von Dritten. Beim Aufruf
          verarbeitet der Hosting-Anbieter technisch notwendige Daten wie die
          IP-Adresse in Server-Protokollen.
        </p>
        <p>
          Die Knöpfe „Anrufen“ und „Standort per WhatsApp“ öffnen die
          Telefon-App beziehungsweise WhatsApp. Erst dann werden Daten an den
          jeweiligen Anbieter übertragen.
        </p>
      </section>

      <section>
        <h2>Noch zu ergänzen</h2>
        <p>
          [Platzhalter: vollständige Datenschutzerklärung mit Hosting-Anbieter,
          Rechtsgrundlagen, Speicherdauer, Betroffenenrechten und zuständiger
          Aufsichtsbehörde]
        </p>
      </section>
    </LegalPage>
  );
}

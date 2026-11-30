import Link from "next/link";
import { site, telLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-night text-paper">
      <div className="wrap py-14 md:py-16">
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p className="text-h3 font-display">
              <span className="text-amber">{site.mark}</span> {site.word}
            </p>
            <p className="text-body mt-3 max-w-[26rem] text-paper/70">
              Abschleppdienst, Pannenhilfe und Bergung in {site.city} und
              Umgebung.
            </p>
          </div>

          <div>
            <h2 className="label font-sans text-paper/60">Kontakt</h2>
            <address className="text-body mt-3 not-italic text-paper/85">
              <p>{site.name}</p>
              <p>{site.street}</p>
              <p>
                {site.zip} {site.city}
              </p>
              <p className="mt-3">
                <a href={telLink} className="tabular-nums hover:text-amber">
                  {site.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${site.email}`} className="hover:text-amber">
                  {site.email}
                </a>
              </p>
            </address>
          </div>

          <nav aria-label="Fußnavigation">
            <h2 className="label font-sans text-paper/60">Seiten</h2>
            <ul className="text-body mt-3 text-paper/85">
              <li>
                <Link href="/#leistungen" className="hover:text-amber">
                  Leistungen
                </Link>
              </li>
              <li>
                <Link href="/#einsatzgebiet" className="hover:text-amber">
                  Einsatzgebiet
                </Link>
              </li>
              <li>
                <Link href="/#fragen" className="hover:text-amber">
                  Fragen
                </Link>
              </li>
              <li className="mt-3">
                <Link href="/impressum" className="hover:text-amber">
                  Impressum
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="hover:text-amber">
                  Datenschutz
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="text-small mt-14 border-t border-paper/12 pt-6 text-paper/60">
          © 2026 {site.name}
        </p>
      </div>
    </footer>
  );
}

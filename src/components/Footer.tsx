import Link from "next/link";
import { cities } from "@/content/cities";
import { guides } from "@/content/guides";
import { site, telLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer overflow-hidden bg-navy-deep text-paper">
      <div className="wrap py-14 md:py-16">
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.6fr)_repeat(4,minmax(0,1fr))]">
          <div>
            <p className="text-h3 max-w-[18ch] font-display">
              Abschleppen, Pannenhilfe, Bergung.
            </p>
            <p className="text-body mt-3 max-w-[26rem] text-paper/70">
              Ihr Abschleppdienst in {site.city} und Umgebung. Ein Anruf
              genügt, wir kümmern uns um den Rest.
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
                <a href={telLink} className="tabular-nums hover:text-signal">
                  {site.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${site.email}`} className="hover:text-signal">
                  {site.email}
                </a>
              </p>
            </address>
          </div>

          <nav aria-label="Einsatzgebiet">
            <h2 className="label font-sans text-paper/60">Einsatzgebiet</h2>
            <ul className="text-body mt-3 text-paper/85">
              {cities.map((c) => (
                <li key={c.slug}>
                  <Link href={`/abschleppdienst/${c.slug}`} className="hover:text-signal">
                    {c.name.replace(/ am (Main|Rhein)$/, "")}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Ratgeber">
            <h2 className="label font-sans text-paper/60">Ratgeber</h2>
            <ul className="text-body mt-3 text-paper/85">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/ratgeber/${g.slug}`} className="hover:text-signal">
                    {g.short}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Fußnavigation">
            <h2 className="label font-sans text-paper/60">Seiten</h2>
            <ul className="text-body mt-3 text-paper/85">
              <li>
                <Link href="/#leistungen" className="hover:text-signal">
                  Leistungen
                </Link>
              </li>
              <li>
                <Link href="/#einsatzgebiet" className="hover:text-signal">
                  Einsatzgebiet
                </Link>
              </li>
              <li>
                <Link href="/#fragen" className="hover:text-signal">
                  Fragen
                </Link>
              </li>
              <li className="mt-3">
                <Link href="/impressum" className="hover:text-signal">
                  Impressum
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="hover:text-signal">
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
      <p className="footer-mark" aria-hidden="true">
        <span className="text-signal">{site.mark}</span> {site.word}
      </p>
    </footer>
  );
}

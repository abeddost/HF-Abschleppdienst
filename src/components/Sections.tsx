import type { CSSProperties } from "react";
import { faqs, promises, services, site, telLink, whatsappLink } from "@/lib/site";
import { PinIcon, PlusIcon } from "./Icons";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

export function Services() {
  return (
    <section id="leistungen" className="bg-night">
      <div className="wrap py-24 md:py-32">
        <p className="label text-amber" data-reveal>
          Leistungen
        </p>
        <h2 className="text-h2 mt-4 max-w-[18ch]" data-reveal>
          Was auch passiert ist: Wir kommen.
        </h2>
        <p className="text-lead measure mt-5 text-paper/75" data-reveal>
          Vom leeren Akku bis zum Unfall auf der Autobahn. Sagen Sie uns am
          Telefon, was los ist, wir bringen das passende Fahrzeug mit.
        </p>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <li
              key={service.title}
              className="card p-6 md:p-7"
              data-reveal
              style={order(i % 3)}
            >
              <p className="label tabular-nums text-paper/55">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="text-h3 mt-8">{service.title}</h3>
              <p className="text-body mt-3 text-paper/75">{service.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Area() {
  return (
    <section id="einsatzgebiet" className="bg-deep">
      <div className="wrap py-24 md:py-32">
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <div>
            <p className="label text-amber" data-reveal>
              Einsatzgebiet
            </p>
            <h2 className="text-h2 mt-4 max-w-[16ch]" data-reveal>
              {site.city} und {site.radiusKm} km drumherum.
            </h2>
            <p className="text-lead measure mt-5 text-paper/75" data-reveal>
              Wir sind in {site.city} zu Hause und in der ganzen Region
              unterwegs. Ihr Ort steht nicht dabei? Rufen Sie trotzdem an.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2" data-reveal>
              {site.towns.map((town) => (
                <li
                  key={town}
                  className="text-small rounded-full border border-paper/15 px-3.5 py-1.5 text-paper/85"
                >
                  {town}
                </li>
              ))}
            </ul>
          </div>

          <ul className="border-t border-paper/15">
            {promises.map((promise, i) => (
              <li
                key={promise.title}
                className="border-b border-paper/15 py-7"
                data-reveal
                style={order(i)}
              >
                <h3 className="text-h3">{promise.title}</h3>
                <p className="text-body mt-2 text-paper/75">{promise.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="fragen" className="faq bg-night">
      <div className="wrap py-24 md:py-32">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <p className="label text-amber" data-reveal>
              Fragen
            </p>
            <h2 className="text-h2 mt-4" data-reveal>
              Gut zu wissen.
            </h2>
          </div>

          <div className="border-t border-paper/15">
            {faqs.map((item) => (
              <details key={item.q} className="border-b border-paper/15" data-reveal>
                <summary className="flex items-start justify-between gap-6 py-5 md:py-6">
                  <h3 className="text-lead font-medium">{item.q}</h3>
                  <PlusIcon className="faq-icon mt-1 h-5 w-5 flex-none text-amber" />
                </summary>
                <p className="text-body measure pb-7 text-paper/75">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CallCta() {
  return (
    <section id="kontakt" className="dawn">
      <div className="wrap pb-44 pt-24 md:pb-56 md:pt-32">
        <p className="label flex items-center gap-2.5 text-paper/85" data-reveal>
          <span className="dot" aria-hidden="true" />
          Liegen geblieben? Jetzt anrufen
        </p>
        <a
          href={telLink}
          className="text-h1 mt-5 block w-fit font-display tabular-nums underline-offset-[0.12em] hover:underline"
          data-reveal
        >
          {site.phoneDisplay}
        </a>
        <p className="text-lead measure mt-6 text-paper/85" data-reveal>
          {site.open24h
            ? "Wir sind rund um die Uhr für Sie erreichbar, an 365 Tagen im Jahr."
            : "Rufen Sie uns an, wir kümmern uns sofort um Ihr Anliegen."}
        </p>
        {whatsappLink ? (
          <a
            href={whatsappLink}
            className="btn btn-glass mt-8"
            target="_blank"
            rel="noopener noreferrer"
            data-reveal
          >
            <PinIcon className="h-4.5 w-4.5" />
            Standort per WhatsApp
          </a>
        ) : null}
      </div>
    </section>
  );
}

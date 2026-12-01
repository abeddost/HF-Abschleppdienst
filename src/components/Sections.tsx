import type { CSSProperties } from "react";
import Link from "next/link";
import { guides } from "@/content/guides";
import { PLACES } from "@/lib/places";
import {
  faqs,
  promises,
  services,
  site,
  steps,
  telLink,
  whatsappLink,
} from "@/lib/site";
import { AreaMap } from "./AreaMap";
import { LoopVideo, StepStage } from "./LoopVideo";
import { PhoneIcon, PinIcon, PlusIcon, ServiceIcon, TowTruckTop } from "./Icons";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * How a call-out works, right after the film. The four steps sit on a road
 * and a small tow truck drives along it as the visitor scrolls
 * (the position comes from Effects via --p and data-reached).
 */
export function Steps() {
  return (
    <section id="ablauf" className="light overflow-x-clip bg-white text-navy">
      <div className="wrap py-20 md:py-28">
        <div className="grid gap-x-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <p className="label tag" data-reveal>
              Ablauf
            </p>
            <h2 className="text-h2 mt-4 max-w-[16ch]" data-reveal>
              In vier Schritten sicher ans Ziel.
            </h2>
            <p className="text-lead measure mt-5 text-navy/70" data-reveal>
              Vom ersten Anruf bis Ihr Fahrzeug dort steht, wo Sie es haben
              möchten. Sie wissen bei jedem Schritt, was passiert.
            </p>

            <div className="road mt-12" data-road>
              <div className="road-track" aria-hidden="true" />
              <div className="road-truck" aria-hidden="true">
                <TowTruckTop />
              </div>
              <ol className="road-steps">
                {steps.map((step, i) => (
                  <li key={step.title} className="road-step" data-stop>
                    <span className="stop" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div data-reveal style={order(i)}>
                      <h3 className="text-h3">
                        <span className="sr-only">Schritt {i + 1}: </span>
                        {step.title}
                      </h3>
                      <p className="text-body mt-2 text-navy/70">{step.text}</p>
                      <LoopVideo clip={step} className="mt-4 lg:hidden" />
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* wide screens: one screen that stays in view and follows the truck */}
          <div className="max-lg:hidden">
            <div className="stage-pin" data-reveal>
              <StepStage clips={steps} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Services as six equal tiles; towing, the main service, is the dark one with the photo. */
export function Services() {
  const [main, ...rest] = services;
  return (
    <section id="leistungen" className="light bg-paper text-navy">
      <div className="wrap py-20 md:py-28">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="label tag" data-reveal>
              Leistungen
            </p>
            <h2 className="text-h2 mt-4 max-w-[18ch]" data-reveal>
              Was auch passiert ist: Wir kommen.
            </h2>
          </div>
          <p className="text-lead measure text-navy/70" data-reveal>
            Vom leeren Akku bis zum Unfall auf der Autobahn. Sagen Sie uns am
            Telefon, was los ist, wir bringen das passende Fahrzeug mit.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <li className="feature" data-reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/abschleppdienst.webp"
              width={1440}
              height={810}
              alt="Gelber Abschleppwagen mit Warnlicht hält im Regen hinter einem liegen gebliebenen Auto"
              className="feature-img"
              loading="lazy"
              decoding="async"
            />
            <div className="feature-body">
              <span className="service-icon service-icon-solid" aria-hidden="true">
                <ServiceIcon name={main.icon} className="h-7 w-7" />
              </span>
              <h3 className="text-h3 mt-4">{main.title}</h3>
              <p className="text-body mt-3 text-paper/85">{main.text}</p>
            </div>
          </li>

          {rest.map((service, i) => (
            <li
              key={service.title}
              className="card service overflow-hidden"
              data-reveal
              style={order(i % 3)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={service.image}
                alt={service.imageAlt}
                width={1280}
                height={720}
                className="service-media"
                loading="lazy"
                decoding="async"
              />
              <div className="px-6 pb-6 md:px-7 md:pb-7">
                <span className="service-icon service-icon-lift" aria-hidden="true">
                  <ServiceIcon name={service.icon} className="h-7 w-7" />
                </span>
                <h3 className="text-h3 mt-4">{service.title}</h3>
                <p className="text-body mt-3 text-navy/70">{service.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Where we drive: the towns as yellow German place-name signs, and a map. */
export function Area() {
  return (
    <section id="einsatzgebiet" className="bg-navy text-paper">
      <div className="wrap py-20 md:py-28">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <div>
            <p className="label text-signal" data-reveal>
              Einsatzgebiet
            </p>
            <h2 className="text-h2 mt-4 max-w-[16ch]" data-reveal>
              {site.city} und {site.radiusKm} km drumherum.
            </h2>
            <p className="text-lead measure mt-5 text-paper/75" data-reveal>
              Wir sind in {site.city} zu Hause und im ganzen Rhein-Main-Gebiet
              unterwegs: von Mainz und Wiesbaden bis Frankfurt, Darmstadt und
              Rüsselsheim. Ihr Ort steht nicht dabei? Rufen Sie trotzdem an.
            </p>
            <ul className="mt-9 flex flex-wrap items-center gap-2.5" data-reveal aria-label="Orte im Einsatzgebiet">
              {site.towns.map((town, i) => {
                const slug = PLACES[town]?.slug;
                const cls = i === 0 ? "ortsschild ortsschild-main" : "ortsschild";
                return (
                  <li key={town}>
                    {slug ? (
                      <Link href={`/abschleppdienst/${slug}`} className={`${cls} ortsschild-link`}>
                        {town}
                      </Link>
                    ) : (
                      <span className={cls}>{town}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div data-reveal>
            <AreaMap />
          </div>
        </div>

        <ul className="mt-16 grid gap-3 border-t border-paper/12 pt-10 sm:grid-cols-3 sm:gap-8">
          {promises.map((promise, i) => (
            <li key={promise.title} data-reveal style={order(i)}>
              <h3 className="text-h3 flex items-start gap-3">
                <span className="mt-[0.5em] h-2 w-2 flex-none rounded-full bg-signal" aria-hidden="true" />
                {promise.title}
              </h3>
              <p className="text-body mt-2 text-paper/70">{promise.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="fragen" className="faq light bg-paper text-navy">
      <div className="wrap py-20 md:py-28">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <p className="label tag" data-reveal>
              Fragen
            </p>
            <h2 className="text-h2 mt-4" data-reveal>
              Gut zu wissen.
            </h2>

            <div className="card mt-8 max-w-[24rem] p-6 max-lg:hidden" data-reveal>
              <p className="text-h3">Ihre Frage ist nicht dabei?</p>
              <p className="text-body mt-2 text-navy/70">
                Rufen Sie an, wir beantworten sie gern am Telefon.
              </p>
              <a href={telLink} className="btn btn-signal mt-5">
                <PhoneIcon className="h-4.5 w-4.5" />
                <span className="tabular-nums">{site.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="border-t border-navy/15">
            {faqs.map((item) => (
              <details key={item.q} className="border-b border-navy/15" data-reveal>
                <summary className="flex items-start justify-between gap-6 py-5 md:py-6">
                  <h3 className="text-lead font-medium">{item.q}</h3>
                  <span className="faq-toggle" aria-hidden="true">
                    <PlusIcon className="faq-icon h-4 w-4" />
                  </span>
                </summary>
                <p className="text-body measure pb-7 text-navy/70">{item.a}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-navy/15 pt-10" data-reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="text-h3">Mehr im Ratgeber</h3>
            <Link href="/ratgeber" className="prose-link text-body">
              Alle Ratgeber
            </Link>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link href={`/ratgeber/${g.slug}`} className="card guide-link block h-full p-5">
                  <span className="font-display text-body block font-semibold">{g.short}</span>
                  <span className="text-small mt-1 block text-navy/65">{g.h1}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** The one big yellow area on the page: the number, as large as it fits. */
export function CallCta() {
  return (
    <section id="kontakt" className="light relative bg-signal text-navy">
      <div className="wrap pb-24 pt-20 md:pb-32 md:pt-28">
        <p className="label flex items-center gap-2.5" data-reveal>
          <span className="dot dot-navy" aria-hidden="true" />
          Liegen geblieben? Jetzt anrufen
        </p>
        <a href={telLink} className="call-number" data-reveal>
          {site.phoneDisplay}
        </a>
        <div className="mt-8 flex flex-col gap-x-10 gap-y-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-lead measure text-navy/80" data-reveal>
            {site.open24h
              ? "Wir sind rund um die Uhr für Sie erreichbar, an 365 Tagen im Jahr."
              : "Rufen Sie uns an, wir kümmern uns sofort um Ihr Anliegen."}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row" data-reveal>
            <a href={telLink} className="btn btn-navy">
              <PhoneIcon className="h-4.5 w-4.5" />
              Jetzt anrufen
            </a>
            {whatsappLink ? (
              <a
                href={whatsappLink}
                className="btn btn-line"
                target="_blank"
                rel="noopener noreferrer"
              >
                <PinIcon className="h-4.5 w-4.5" />
                Standort per WhatsApp
              </a>
            ) : null}
          </div>
        </div>
      </div>
      <div className="hazard" aria-hidden="true" />
    </section>
  );
}

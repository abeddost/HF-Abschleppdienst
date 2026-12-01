import Link from "next/link";
import type { ReactNode } from "react";
import { site, telLink, whatsappLink } from "@/lib/site";
import type { Faq } from "@/content/blocks";
import { PhoneIcon, PinIcon, PlusIcon } from "../Icons";
import { Inline } from "./Prose";

/** structured data for search engines */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export type Crumb = { name: string; path: string };

/** The frame of every long-form page: breadcrumbs, heading, article and a sticky side column. */
export function ContentShell({
  crumbs,
  kicker,
  title,
  lead,
  children,
  aside,
}: {
  crumbs: Crumb[];
  kicker: string;
  title: string;
  lead: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="light bg-paper text-navy">
      <div className="wrap pb-20 pt-28 md:pb-28 md:pt-36">
        <nav aria-label="Brotkrümelnavigation" className="text-small text-navy/65">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                {i > 0 ? <span aria-hidden="true">/</span> : null}
                {i < crumbs.length - 1 ? (
                  <Link href={c.path} className="underline-offset-4 hover:text-navy hover:underline">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-navy">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-8 grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
          <article className="min-w-0">
            <p className="label tag">{kicker}</p>
            <h1 className="text-h2 mt-4 max-w-[22ch]">{title}</h1>
            <p className="text-lead mt-5 max-w-[62ch] text-navy/75">{lead}</p>
            <div className="mt-10">{children}</div>
          </article>

          <aside className="min-w-0">
            <div className="content-aside">
              <CallBox />
              {aside}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function CallBox() {
  return (
    <div className="card p-6">
      <p className="text-h3">Liegen geblieben?</p>
      <p className="text-body mt-2 text-navy/70">
        {site.open24h ? "Wir sind rund um die Uhr erreichbar. " : ""}
        Rufen Sie an oder schicken Sie uns Ihren Standort.
      </p>
      <div className="mt-5 grid gap-3">
        <a href={telLink} className="btn btn-signal">
          <PhoneIcon className="h-4.5 w-4.5" />
          <span className="tabular-nums">{site.phoneDisplay}</span>
        </a>
        {whatsappLink ? (
          <a href={whatsappLink} className="btn btn-line" target="_blank" rel="noopener noreferrer">
            <PinIcon className="h-4.5 w-4.5" />
            Standort per WhatsApp
          </a>
        ) : null}
      </div>
    </div>
  );
}

export function FaqList({ faqs, title = "Häufige Fragen" }: { faqs: readonly Faq[]; title?: string }) {
  return (
    <section className="faq mt-14">
      <h2 className="text-h3">{title}</h2>
      <div className="mt-5 border-t border-navy/15">
        {faqs.map((f) => (
          <details key={f.q} className="border-b border-navy/15">
            <summary className="flex items-start justify-between gap-6 py-5">
              <h3 className="text-lead font-medium">{f.q}</h3>
              <span className="faq-toggle" aria-hidden="true">
                <PlusIcon className="faq-icon h-4 w-4" />
              </span>
            </summary>
            <p className="text-body measure pb-6 text-navy/75">
              <Inline text={f.a} />
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** a small list of links in the side column */
export function LinkList({ title, links }: { title: string; links: { href: string; label: string; note?: string }[] }) {
  return (
    <nav aria-label={title} className="card p-6">
      <p className="label text-navy/60">{title}</p>
      <ul className="mt-3 grid gap-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group block">
              <span className="font-display text-body font-semibold group-hover:underline">{l.label}</span>
              {l.note ? <span className="text-small block text-navy/65">{l.note}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

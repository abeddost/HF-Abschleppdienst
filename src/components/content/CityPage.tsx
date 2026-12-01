import { cities, cityBySlug } from "@/content/cities";
import { guideBySlug } from "@/content/guides";
import { BUSINESS_ID, abs, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { AreaMap } from "../AreaMap";
import { ContentShell, FaqList, JsonLd, LinkList } from "./ContentShell";
import { Sections } from "./Prose";

const pathOf = (slug: string) => `/abschleppdienst/${slug}`;

export function cityMetadata(slug: string) {
  const c = cityBySlug(slug);
  return pageMetadata({ title: c.title, description: c.description, path: pathOf(slug) });
}

export function CityPage({ slug }: { slug: string }) {
  const c = cityBySlug(slug);
  const path = pathOf(slug);
  const short = c.name.replace(/ am (Main|Rhein)$/, "");

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: c.h1,
      serviceType: "Abschleppdienst und Pannenhilfe",
      description: c.description,
      url: abs(path),
      provider: { "@id": BUSINESS_ID, "@type": "AutomotiveBusiness", name: site.name, telephone: site.phoneHref },
      areaServed: { "@type": "City", name: c.name },
    },
    breadcrumbJsonLd([
      { name: "Start", path: "/" },
      { name: c.h1, path },
    ]),
    faqJsonLd(c.faqs),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <ContentShell
        crumbs={[
          { name: "Start", path: "/" },
          { name: "Einsatzgebiet", path: "/#einsatzgebiet" },
          { name: c.name, path },
        ]}
        kicker="Einsatzgebiet"
        title={c.h1}
        lead={c.lead}
        aside={
          <>
            <div className="card p-6">
              <p className="label text-navy/60">{short} auf einen Blick</p>
              <dl className="mt-3 grid gap-3">
                {c.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-small text-navy/65">{f.label}</dt>
                    <dd className="text-body font-medium">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-[1.125rem] bg-navy p-5 text-paper">
              <AreaMap highlight={c.name} />
            </div>
            <LinkList
              title="Weitere Städte"
              links={cities
                .filter((x) => x.slug !== slug)
                .map((x) => ({ href: pathOf(x.slug), label: `Abschleppdienst ${x.name}` }))}
            />
            <LinkList
              title="Ratgeber"
              links={c.guides.map((g) => {
                const guide = guideBySlug(g);
                return { href: `/ratgeber/${g}`, label: guide.short, note: guide.description.split(":")[0] };
              })}
            />
          </>
        }
      >
        <Sections sections={c.sections} />
        <FaqList faqs={c.faqs} title={`Fragen zum Abschleppdienst in ${short}`} />
      </ContentShell>
    </>
  );
}

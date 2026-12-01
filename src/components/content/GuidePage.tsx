import { cities } from "@/content/cities";
import { guideBySlug } from "@/content/guides";
import { BUSINESS_ID, abs, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { ContentShell, FaqList, JsonLd, LinkList } from "./ContentShell";
import { Sections } from "./Prose";

const pathOf = (slug: string) => `/ratgeber/${slug}`;
const dateDe = (iso: string) => new Intl.DateTimeFormat("de-DE", { dateStyle: "long" }).format(new Date(iso));

export function guideMetadata(slug: string) {
  const g = guideBySlug(slug);
  return pageMetadata({
    title: g.title,
    description: g.description,
    path: pathOf(slug),
    type: "article",
    // a JPEG copy in the 1200×630 share format: messengers show it more reliably than WebP
    image: { url: `/media/teilen-${slug}.jpg`, width: 1200, height: 630, alt: g.image.alt },
  });
}

export function GuidePage({ slug }: { slug: string }) {
  const g = guideBySlug(slug);
  const path = pathOf(slug);
  const crumbs = [
    { name: "Start", path: "/" },
    { name: "Ratgeber", path: "/ratgeber" },
    { name: g.short, path },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.h1,
      description: g.description,
      image: abs(g.image.src),
      datePublished: g.published,
      dateModified: g.updated,
      inLanguage: "de-DE",
      mainEntityOfPage: abs(path),
      author: { "@type": "Organization", name: site.name, url: abs("/") },
      publisher: { "@id": BUSINESS_ID, "@type": "AutomotiveBusiness", name: site.name },
    },
    breadcrumbJsonLd(crumbs),
    ...(g.faqs ? [faqJsonLd(g.faqs)] : []),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <ContentShell
        crumbs={crumbs}
        kicker="Ratgeber"
        title={g.h1}
        lead={g.lead}
        aside={
          <>
            <LinkList
              title="Mehr im Ratgeber"
              links={g.related.map((r) => {
                const o = guideBySlug(r);
                return { href: pathOf(r), label: o.short, note: o.h1 };
              })}
            />
            <LinkList
              title="Einsatzgebiet"
              links={cities.map((c) => ({ href: `/abschleppdienst/${c.slug}`, label: `Abschleppdienst ${c.name}` }))}
            />
          </>
        }
      >
        <figure className="overflow-hidden rounded-[1.125rem]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={g.image.src} alt={g.image.alt} width={1280} height={720} className="block aspect-video w-full object-cover" fetchPriority="high" />
        </figure>
        <div className="mt-10">
          <Sections sections={g.sections} />
        </div>
        {g.faqs ? <FaqList faqs={g.faqs} /> : null}
        <p className="text-small mt-12 text-navy/60">
          Stand: <time dateTime={g.updated}>{dateDe(g.updated)}</time>
        </p>
      </ContentShell>
    </>
  );
}

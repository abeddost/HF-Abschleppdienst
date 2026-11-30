import Link from "next/link";
import type { ReactNode } from "react";

/** Shared layout for the legal pages. */
export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="light bg-paper text-navy">
      <div className="wrap pb-24 pt-32 md:pb-32 md:pt-40">
        <h1 className="text-h2">{title}</h1>

        <p className="text-body measure mt-8 rounded-2xl border border-signal bg-signal/20 p-5 font-medium">
          Platzhalter: Diese Seite enthält noch keinen gültigen Rechtstext. Vor
          dem Livegang müssen die echten Angaben eingesetzt und der Text
          rechtlich geprüft werden.
        </p>

        <div className="text-body measure mt-12 space-y-10 text-navy/85 [&_h2]:mb-3 [&_h2]:text-h3 [&_h2]:text-navy [&_p+p]:mt-3">
          {children}
        </div>

        <p className="text-body mt-14">
          <Link href="/" className="underline underline-offset-4 hover:no-underline">
            Zurück zur Startseite
          </Link>
        </p>
      </div>
    </div>
  );
}

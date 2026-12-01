import Link from "next/link";
import { site, telLink } from "@/lib/site";
import { PhoneIcon } from "./Icons";

const nav = [
  { href: "/#ablauf", label: "Ablauf" },
  { href: "/#leistungen", label: "Leistungen" },
  { href: "/#einsatzgebiet", label: "Einsatzgebiet" },
  { href: "/#fragen", label: "Fragen" },
  { href: "/ratgeber", label: "Ratgeber" },
  { href: "/#kontakt", label: "Kontakt" },
];

export function Header() {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 text-paper">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label={`${site.name}, zur Startseite`}
        >
          <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-signal font-display text-body font-semibold leading-none text-navy">
            {site.mark}
          </span>
          <span className="font-display text-body font-medium leading-none max-[360px]:hidden">
            {site.word}
          </span>
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden lg:block">
          <ul className="flex gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-small text-paper/75 transition-colors hover:text-paper"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={telLink}
          className="flex h-11 flex-none items-center gap-2.5 whitespace-nowrap rounded-full bg-signal px-5 text-small font-semibold leading-none text-navy transition-colors hover:bg-signal-soft"
          aria-label={`Jetzt anrufen: ${site.phoneDisplay}`}
        >
          <PhoneIcon className="h-4 w-4" />
          <span className="sm:hidden">Anrufen</span>
          <span className="hidden tabular-nums sm:inline">{site.phoneDisplay}</span>
        </a>
      </div>
    </header>
  );
}

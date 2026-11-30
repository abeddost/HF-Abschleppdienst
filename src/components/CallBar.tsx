import { site, telLink, whatsappLink } from "@/lib/site";
import { PhoneIcon, PinIcon } from "./Icons";

/**
 * Phones only: call and WhatsApp at the bottom of the screen, within reach of
 * the thumb. Effects shows it (data-callbar) once the hero's own buttons have
 * scrolled away, and hides it over the yellow contact panel.
 */
export function CallBar() {
  return (
    <aside className="callbar" aria-label="Schnell Kontakt aufnehmen">
      <a href={telLink} className="btn btn-signal callbar-call">
        <PhoneIcon className="h-4.5 w-4.5" />
        <span className="tabular-nums">{site.phoneDisplay}</span>
      </a>
      {whatsappLink ? (
        <a
          href={whatsappLink}
          className="btn btn-glass"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Standort per WhatsApp senden"
        >
          <PinIcon className="h-4.5 w-4.5" />
          WhatsApp
        </a>
      ) : null}
    </aside>
  );
}

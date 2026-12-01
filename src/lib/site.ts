/**
 * Alle Geschäftsdaten an einer Stelle.
 *
 * ACHTUNG: Alles mit "PLATZHALTER" ist erfunden und muss vor dem
 * Livegang durch die echten Daten ersetzt werden.
 */
export const site = {
  name: "HF Abschleppdienst",
  mark: "HF",
  word: "Abschleppdienst",

  // PLATZHALTER: Adresse der fertigen Website als NEXT_PUBLIC_SITE_URL setzen
  // (z. B. https://hf-abschleppdienst.de). Bis dahin: die Vercel-Produktionsadresse,
  // lokal localhost. Link-Vorschauen (WhatsApp, Google) brauchen die echte Adresse.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  city: "Bodenheim",
  // PLATZHALTER: Einsatzradius bitte bestätigen. Städte mit eigener Seite: siehe lib/places.ts
  radiusKm: 50,
  towns: [
    "Bodenheim",
    "Mainz",
    "Wiesbaden",
    "Frankfurt am Main",
    "Darmstadt",
    "Rüsselsheim am Main",
    "Ingelheim am Rhein",
    "Groß-Gerau",
    "Nierstein",
    "Oppenheim",
    "Nackenheim",
  ],

  phoneDisplay: "0176 62878366",
  phoneHref: "+4917662878366",

  // PLATZHALTER: Bitte bestätigen, dass diese Nummer WhatsApp hat. Leer lassen ("") blendet den Knopf aus
  whatsapp: "4917662878366",

  // PLATZHALTER: E-Mail und Inhaber
  email: "info@example.com",
  owner: "Vorname Nachname",

  street: "Am Kümmerling 41a",
  zip: "55294",

  // PLATZHALTER: Bitte bestätigen, dass der Notdienst wirklich rund um die Uhr besetzt ist
  open24h: true,
} as const;

export const telLink = `tel:${site.phoneHref}`;

export const whatsappLink = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
      "Hallo, ich brauche Hilfe. Mein Standort:",
    )}`
  : "";

// PLATZHALTER: Leistungen bitte prüfen, streichen oder ergänzen
export const services = [
  {
    title: "Abschleppdienst",
    icon: "tow",
    text: "Ihr Fahrzeug fährt nicht mehr? Wir laden es auf und bringen es in die Werkstatt Ihrer Wahl, zu Ihnen nach Hause oder an jeden anderen Wunschort.",
  },
  {
    title: "Pannenhilfe",
    icon: "wrench",
    image: "/media/leistung-pannenhilfe.webp",
    imageAlt: "Pannenhelfer in Warnkleidung leuchtet nachts im Regen mit der Taschenlampe in den offenen Motorraum eines weißen Autos, dahinter der gelbe Abschleppwagen.",
    text: "Oft geht es auch ohne Abschleppen weiter. Wir kommen zu Ihnen und versuchen, Ihr Auto direkt vor Ort wieder flottzumachen.",
  },
  {
    title: "Unfallbergung",
    icon: "warning",
    image: "/media/leistung-unfallbergung.webp",
    imageAlt: "Unfallwagen an der Leitplanke im Regen, davor ein Warndreieck, auf der Straße der gelbe Abschleppwagen mit Warnlicht.",
    text: "Nach einem Unfall bergen wir Ihr Fahrzeug sicher und transportieren es ab. Sie kümmern sich um sich, wir kümmern uns um das Auto.",
  },
  {
    title: "Starthilfe",
    icon: "battery",
    image: "/media/leistung-starthilfe.webp",
    imageAlt: "Nahaufnahme: Eine Hand im Arbeitshandschuh setzt die Starthilfeklemme an die Autobatterie, im Hintergrund das Warnlicht des Abschleppwagens.",
    text: "Batterie leer? Wir geben Starthilfe und sagen Ihnen ehrlich, ob die Batterie noch zu retten ist.",
  },
  {
    title: "Reifenpanne",
    icon: "tire",
    image: "/media/leistung-reifenpanne.webp",
    imageAlt: "Pannenhelfer kniet nachts im Regen am aufgebockten Auto und setzt das Ersatzrad ein.",
    text: "Platter Reifen und kein Ersatzrad? Wir wechseln das Rad vor Ort oder bringen Ihr Fahrzeug zum nächsten Reifenhändler.",
  },
  {
    title: "Fahrzeugtransport",
    icon: "transport",
    image: "/media/leistung-transport.webp",
    imageAlt: "Gelber Abschleppwagen transportiert in der Abenddämmerung einen festgezurrten Oldtimer.",
    text: "Oldtimer, Motorrad oder abgemeldetes Fahrzeug: Wir überführen es sicher verzurrt von A nach B.",
  },
] as const;

export const steps = [
  {
    title: "Anrufen",
    media: "/media/ablauf-1-anrufen",
    mediaAlt: "Animation: Eine Person steht nachts neben ihrem liegen gebliebenen Auto mit offener Motorhaube und Warnblinker und telefoniert.",
    text: "Ein Anruf genügt. Sagen Sie uns kurz, was passiert ist und um welches Fahrzeug es geht.",
  },
  {
    title: "Standort durchgeben",
    media: "/media/ablauf-2-standort",
    mediaAlt: "Animation: Auf einem Smartphone fällt eine gelbe Stecknadel auf die Karte, darunter erscheint „Standort gesendet“.",
    text: "Nennen Sie uns Straße oder Autobahnkilometer, oder schicken Sie Ihren Standort einfach per WhatsApp.",
  },
  {
    title: "Wir fahren los",
    media: "/media/ablauf-3-anfahrt",
    mediaAlt: "Animation: Der gelbe HF-Abschleppwagen fährt nachts mit Warnleuchte über die Landstraße.",
    text: "Sie erfahren am Telefon, wann wir bei Ihnen sind und was der Einsatz kostet. Dann machen wir uns auf den Weg.",
  },
  {
    title: "Sicher ans Ziel",
    media: "/media/ablauf-4-ziel",
    mediaAlt: "Animation: Fahrer und Kunde geben sich am Morgen vor der Werkstatt die Hand, das Auto steht sicher in der Halle.",
    text: "Wir laden Ihr Fahrzeug auf und bringen es in die Werkstatt, nach Hause oder an Ihren Wunschort.",
  },
] as const;

// PLATZHALTER: Zusagen bitte bestätigen
export const promises = [
  {
    title: "Rund um die Uhr",
    text: "Tag und Nacht erreichbar, auch am Wochenende und an Feiertagen.",
  },
  {
    title: "Preis vorab",
    text: "Sie erfahren die Kosten am Telefon, bevor wir losfahren.",
  },
  {
    title: "Vom Motorrad bis zum Transporter",
    text: "Wir verladen Pkw, Motorräder und Transporter sicher und schonend.",
  },
] as const;

export const faqs = [
  {
    q: "Was kostet das Abschleppen?",
    a: "Der Preis hängt von der Strecke, der Art des Fahrzeugs und der Uhrzeit ab. Rufen Sie uns an: Wir nennen Ihnen den Preis, bevor wir losfahren.",
  },
  {
    q: "Wie schnell sind Sie vor Ort?",
    a: "Das hängt davon ab, wo Sie stehen und wie die Verkehrslage ist. Am Telefon sagen wir Ihnen ehrlich, wie lange es dauert.",
  },
  {
    q: "Übernimmt meine Versicherung die Kosten?",
    a: "Viele Kfz-Versicherungen enthalten einen Schutzbrief, der Pannenhilfe und Abschleppen abdeckt. Auch Automobilclubs und die Mobilitätsgarantien der Hersteller übernehmen die Kosten häufig. Ein Blick in Ihre Unterlagen oder ein kurzer Anruf bei Ihrer Versicherung schafft Klarheit.",
  },
  {
    q: "Was soll ich bei einer Panne auf der Autobahn tun?",
    a: "Warnblinker einschalten, möglichst weit rechts auf dem Standstreifen halten und die Warnweste anziehen. Steigen Sie auf der vom Verkehr abgewandten Seite aus, stellen Sie das Warndreieck in mindestens 150 Metern Abstand auf und warten Sie hinter der Leitplanke. Rufen Sie uns erst an, wenn Sie in Sicherheit sind.",
  },
  {
    q: "Wohin wird mein Fahrzeug gebracht?",
    a: "Dorthin, wo Sie es haben möchten: in Ihre Werkstatt, zu Ihnen nach Hause oder an eine andere Adresse.",
  },
] as const;

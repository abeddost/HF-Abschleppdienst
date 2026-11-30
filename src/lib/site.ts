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

  // PLATZHALTER: Adresse der fertigen Website
  url: "https://example.com",

  city: "Bodenheim",
  // PLATZHALTER: Einsatzradius und Orte bitte bestätigen (Vorschlag: Nachbarorte von Bodenheim)
  radiusKm: 50,
  towns: [
    "Bodenheim",
    "Mainz",
    "Nackenheim",
    "Laubenheim",
    "Gau-Bischofsheim",
    "Harxheim",
    "Lörzweiler",
    "Nierstein",
    "Oppenheim",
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
    text: "Ihr Fahrzeug fährt nicht mehr? Wir laden es auf und bringen es in die Werkstatt Ihrer Wahl, zu Ihnen nach Hause oder an jeden anderen Wunschort.",
  },
  {
    title: "Pannenhilfe",
    text: "Oft geht es auch ohne Abschleppen weiter. Wir kommen zu Ihnen und versuchen, Ihr Auto direkt vor Ort wieder flottzumachen.",
  },
  {
    title: "Unfallbergung",
    text: "Nach einem Unfall bergen wir Ihr Fahrzeug sicher und transportieren es ab. Sie kümmern sich um sich, wir kümmern uns um das Auto.",
  },
  {
    title: "Starthilfe",
    text: "Batterie leer? Wir geben Starthilfe und sagen Ihnen ehrlich, ob die Batterie noch zu retten ist.",
  },
  {
    title: "Reifenpanne",
    text: "Platter Reifen und kein Ersatzrad? Wir wechseln das Rad vor Ort oder bringen Ihr Fahrzeug zum nächsten Reifenhändler.",
  },
  {
    title: "Fahrzeugtransport",
    text: "Oldtimer, Motorrad oder abgemeldetes Fahrzeug: Wir überführen es sicher verzurrt von A nach B.",
  },
] as const;

export const steps = [
  {
    title: "Anrufen",
    text: "Ein Anruf genügt. Sagen Sie uns kurz, was passiert ist und um welches Fahrzeug es geht.",
  },
  {
    title: "Standort durchgeben",
    text: "Nennen Sie uns Straße oder Autobahnkilometer, oder schicken Sie Ihren Standort einfach per WhatsApp.",
  },
  {
    title: "Wir fahren los",
    text: "Sie erfahren am Telefon, wann wir bei Ihnen sind und was der Einsatz kostet. Dann machen wir uns auf den Weg.",
  },
  {
    title: "Sicher ans Ziel",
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

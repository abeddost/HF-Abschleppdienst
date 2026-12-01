import type { Faq, Section } from "./blocks";

/*
 * The guides ("Ratgeber"). Practical, accurate answers to the questions people
 * search for before and during a breakdown. Legal points follow the German
 * Straßenverkehrs-Ordnung (StVO) and are simplified; each guide says so.
 */

export type Guide = {
  slug: string;
  /** <title>, at most 60 characters */
  title: string;
  description: string;
  h1: string;
  /** short name for cards and links */
  short: string;
  lead: string;
  image: { src: string; alt: string };
  sections: Section[];
  faqs?: Faq[];
  related: string[];
  published: string;
  updated: string;
};

const DATE = "2026-12-01";
const LEGAL = "Diese Hinweise geben die Rechtslage vereinfacht wieder und ersetzen keine Rechtsberatung.";

export const guides: Guide[] = [
  {
    slug: "panne-autobahn",
    title: "Panne auf der Autobahn: Was tun? | HF Abschleppdienst",
    description:
      "Warnblinker, Warnweste, Warndreieck, Notrufsäule: Schritt für Schritt, was bei einer Panne auf der Autobahn zu tun ist und was beim Abschleppen gilt.",
    h1: "Panne auf der Autobahn: Was jetzt zu tun ist",
    short: "Panne auf der Autobahn",
    lead: "Auf der Autobahn ist eine Panne gefährlicher als in der Stadt: Der Verkehr ist schnell, und wer neben dem Auto steht, wird leicht übersehen. In dieser Reihenfolge sind Sie und Ihre Mitfahrer am sichersten.",
    image: { src: "/media/abschleppdienst.webp", alt: "Gelber Abschleppwagen mit Warnlicht hält nachts im Regen hinter einem liegen gebliebenen Auto auf einer Landstraße" },
    sections: [
      {
        h: "Die ersten Minuten",
        blocks: [
          {
            steps: [
              "Warnblinker einschalten, sobald Sie merken, dass etwas nicht stimmt.",
              "Auf den Seitenstreifen fahren, so weit rechts wie möglich. Wenn das Auto noch rollt, nutzen Sie den Schwung bis zur nächsten Nothaltebucht, zum Parkplatz oder zur Ausfahrt.",
              "Warnweste anziehen, bevor Sie aussteigen. Mitführen müssen Sie sie ohnehin, am besten liegt sie griffbereit im Fahrerraum statt im Kofferraum.",
              "Auf der Beifahrerseite aussteigen. Mitfahrer steigen ebenfalls rechts aus, Kinder bringen Sie zuerst in Sicherheit.",
              "Hinter der Leitplanke warten, nicht auf dem Seitenstreifen und nicht im Auto.",
            ],
          },
        ],
      },
      {
        h: "Das Warndreieck richtig aufstellen",
        blocks: [
          {
            p: "Gehen Sie hinter der Leitplanke oder ganz am Rand entgegen der Fahrtrichtung und halten Sie das Warndreieck dabei vor sich. So werden Sie schon auf dem Weg gesehen. Auf der Autobahn gehört es mindestens 150 Meter hinter das Fahrzeug, vor einer Kurve oder Kuppe deutlich weiter, damit es rechtzeitig zu sehen ist.",
          },
          { widget: "triangle" },
          {
            p: "**Ein Trick zum Abschätzen:** Die weißen Leitpfosten am Rand stehen auf der Autobahn in der Regel 50 Meter auseinander. Drei Abstände entsprechen also etwa 150 Metern.",
          },
        ],
      },
      {
        h: "Hilfe rufen und den Standort angeben",
        blocks: [
          {
            p: "Bei Verletzten rufen Sie sofort den Notruf **112**. Für die Pannenhilfe gibt es zwei Wege:",
          },
          {
            list: [
              "**Notrufsäule:** Sie stehen etwa alle zwei Kilometer. Die kleinen schwarzen Pfeile auf den Leitpfosten zeigen, in welcher Richtung die nächste liegt. Die Zentrale sieht automatisch, von welcher Säule Sie anrufen.",
              "**Handy:** Nennen Sie die Autobahn, die Fahrtrichtung und die Kilometerangabe. Die steht auf kleinen Schildern am Fahrbahnrand, in der Regel alle 500 Meter. Auch die zuletzt passierte Ausfahrt hilft. Bei uns können Sie den Standort zusätzlich per WhatsApp schicken.",
            ],
          },
        ],
      },
      {
        h: "Wenn kein Seitenstreifen da ist",
        blocks: [
          {
            p: "In Baustellen und auf manchen Brücken fehlt der Seitenstreifen. Kommen Sie dort nicht mehr bis zu einer sicheren Stelle und können Sie nicht gefahrlos aussteigen, bleiben Sie mit Warnblinker und angelegtem Gurt im Auto und rufen den Notruf an. Die Polizei sichert die Stelle ab.",
          },
        ],
      },
      {
        h: "Abschleppen: Was auf der Autobahn erlaubt ist",
        blocks: [
          {
            list: [
              "Ein auf der Autobahn liegen gebliebenes Fahrzeug darf mit Seil oder Stange nur bis zur **nächsten Ausfahrt** abgeschleppt werden (§ 15a StVO).",
              "Wer außerhalb der Autobahn liegen bleibt, darf zum Abschleppen nicht auf die Autobahn auffahren.",
              "Während des Abschleppens fahren beide Fahrzeuge mit eingeschaltetem Warnblinker.",
            ],
          },
          {
            p: "Für den Abschleppwagen gelten diese Grenzen nicht: Er lädt Ihr Auto auf und bringt es direkt ans Ziel, zur Werkstatt oder zu Ihnen nach Hause.",
          },
        ],
      },
      {
        h: "Die Autobahnen in unserem Einsatzgebiet",
        blocks: [
          {
            p: "Rund um Bodenheim sind das vor allem die A60 und die A63 am [Mainzer Ring](/abschleppdienst/mainz), die A643 über die Schiersteiner Brücke nach [Wiesbaden](/abschleppdienst/wiesbaden), die A66 und die A3 zwischen Wiesbaden und [Frankfurt](/abschleppdienst/frankfurt) sowie die A67 und die A5 Richtung [Darmstadt](/abschleppdienst/darmstadt) und [Rüsselsheim](/abschleppdienst/ruesselsheim).",
          },
          { note: LEGAL },
        ],
      },
    ],
    related: ["abschleppkosten", "unfall-was-tun"],
    published: DATE,
    updated: DATE,
  },
  {
    slug: "abschleppkosten",
    title: "Abschleppen: Kosten und wer zahlt | HF Abschleppdienst",
    description:
      "Wovon die Kosten fürs Abschleppen abhängen und wer sie übernimmt: Schutzbrief, Automobilclub, Mobilitätsgarantie, Kasko oder die Versicherung des Gegners.",
    h1: "Abschleppen: Was es kostet und wer bezahlt",
    short: "Abschleppkosten",
    lead: "Eine feste Preisliste fürs Abschleppen gibt es nicht, dafür sind Strecke, Fahrzeug und Uhrzeit zu verschieden. Oft zahlen Sie am Ende aber nicht selbst. Hier steht, wovon die Kosten abhängen und wer sie übernimmt.",
    image: { src: "/media/leistung-transport.webp", alt: "Gelber Abschleppwagen transportiert in der Abenddämmerung einen festgezurrten Oldtimer" },
    sections: [
      {
        h: "Wovon der Preis abhängt",
        blocks: [
          {
            list: [
              "**Strecke:** die Anfahrt zu Ihnen und der Weg zum Ziel.",
              "**Fahrzeug:** Größe und Gewicht. Ein Transporter braucht anderes Gerät als ein Kleinwagen.",
              "**Uhrzeit:** Einsätze nachts, am Wochenende oder an Feiertagen sind meist teurer.",
              "**Aufwand:** Ein Auto am Straßenrand aufzuladen ist einfacher, als es nach einem Unfall aus dem Graben zu bergen oder aus einer Tiefgarage zu holen.",
              "**Standzeit:** Kann das Auto nicht sofort in die Werkstatt, etwa nachts, kann eine Unterstellung dazukommen.",
            ],
          },
          {
            p: "**Unser Rat:** Fragen Sie vor der Fahrt nach dem Preis. Ein seriöser Abschleppdienst nennt ihn am Telefon, bevor er losfährt.",
          },
        ],
      },
      {
        h: "Wer die Kosten übernimmt",
        blocks: [
          {
            list: [
              "**Schutzbrief:** Viele Kfz-Versicherungen bieten ihn als Zusatz an. Er übernimmt meist Pannenhilfe und Abschleppen bis zu einem bestimmten Betrag. Viele Schutzbriefe verlangen, dass Sie zuerst die Notrufnummer der Versicherung anrufen. Sonst gibt es eventuell nur einen Teil zurück.",
              "**Automobilclub:** Als Mitglied sind Pannenhilfe und Abschleppen oft enthalten, je nach Tarif mit unterschiedlichen Grenzen.",
              "**Mobilitätsgarantie:** Viele Hersteller geben sie, häufig verbunden mit der regelmäßigen Wartung in einer Vertragswerkstatt. Sie gilt meist für Pannen, nicht für Unfälle.",
              "**Unfall, den ein anderer verursacht hat:** Dann muss die Kfz-Haftpflichtversicherung des Unfallverursachers die notwendigen Abschleppkosten tragen, in der Regel bis zur nächsten geeigneten Werkstatt.",
              "**Unfall, den Sie selbst verursacht haben:** Dann kommt es auf Ihre Kaskoversicherung an. Viele Vollkasko-Tarife übernehmen Bergung und Abschleppen. Die Teilkasko zahlt nur bei bestimmten Schäden, etwa nach einem Wildunfall.",
            ],
          },
          {
            p: "Am besten werfen Sie jetzt einen Blick in Ihre Unterlagen und speichern die Notrufnummer Ihres Schutzbriefs im Handy, nicht erst am Straßenrand.",
          },
        ],
      },
      {
        h: "Rechnung und Belege",
        blocks: [
          {
            p: "Lassen Sie sich eine Rechnung mit Datum, Ort, Strecke und Leistung geben. Die brauchen Schutzbrief, Club oder Versicherung, wenn Sie sich die Kosten erstatten lassen. Fotos vom Fahrzeug und vom Ort helfen zusätzlich, vor allem nach einem Unfall.",
          },
        ],
      },
      {
        h: "Sie bestimmen das Ziel",
        blocks: [
          {
            p: "Wohin Ihr Auto gebracht wird, entscheiden Sie: Vertragswerkstatt, freie Werkstatt oder Ihre Adresse. Nach einem fremdverschuldeten Unfall können Sie Ihre Werkstatt frei wählen. Achten Sie nur darauf, dass die Strecke im Rahmen bleibt, denn die Versicherung muss nur notwendige Kosten erstatten.",
          },
          { note: LEGAL },
        ],
      },
    ],
    related: ["unfall-was-tun", "panne-autobahn"],
    published: DATE,
    updated: DATE,
  },
  {
    slug: "starthilfe",
    title: "Starthilfe geben: Schritt für Schritt | HF Abschleppdienst",
    description:
      "Starthilfe richtig geben: welches Kabel zuerst, wohin der Minuspol kommt, wann E-Autos keine Starthilfe geben dürfen und was tun, wenn nichts mehr geht.",
    h1: "Starthilfe geben: So geht es richtig",
    short: "Starthilfe",
    lead: "Eine leere Batterie ist eine der häufigsten Pannenursachen, besonders an kalten Morgen. Mit einem zweiten Auto und einem Starthilfekabel ist das Problem oft in zehn Minuten gelöst, wenn Sie die richtige Reihenfolge einhalten.",
    image: { src: "/media/leistung-starthilfe.webp", alt: "Eine Hand im Arbeitshandschuh setzt die Starthilfeklemme an die Autobatterie, im Hintergrund das Warnlicht des Abschleppwagens" },
    sections: [
      {
        h: "Bevor Sie anfangen",
        blocks: [
          {
            list: [
              "Beide Autos haben ein 12-Volt-Bordnetz. Das ist bei Pkw der Normalfall.",
              "Die Autos stehen nah beieinander, berühren sich aber nicht.",
              "Zündung und alle Verbraucher wie Licht, Radio und Lüftung sind in beiden Autos aus.",
              "Das Starthilfekabel ist dick genug: meist 16 mm² für Benziner und 25 mm² für Diesel und große Motoren.",
              "Die leere Batterie ist nicht beschädigt. Ist sie aufgebläht, ausgelaufen oder eingefroren, geben Sie keine Starthilfe.",
              "Ein Blick ins Handbuch: Viele Elektro- und Hybridautos dürfen keine Starthilfe geben. Manche können selbst welche bekommen.",
            ],
          },
        ],
      },
      {
        h: "Die Kabel in dieser Reihenfolge anschließen",
        blocks: [
          { widget: "jumpstart" },
          {
            steps: [
              "Rotes Kabel an den Pluspol (+) der leeren Batterie.",
              "Das andere Ende des roten Kabels an den Pluspol der vollen Batterie im Spenderauto.",
              "Schwarzes Kabel an den Minuspol (−) der vollen Batterie.",
              "Das andere Ende des schwarzen Kabels an ein blankes Metallteil im Motorraum des Pannenautos, etwa am Motorblock. Nicht an den Minuspol der leeren Batterie: Dort können Funken entstehende Gase entzünden.",
              "Motor des Spenderautos starten und kurz laufen lassen.",
              "Pannenauto starten. Springt es an, lassen Sie beide Motoren einige Minuten laufen.",
              "Im Pannenauto einen großen Verbraucher einschalten, etwa die Heckscheibenheizung. Das schützt die Elektronik vor Spannungsspitzen beim Abklemmen.",
              "Kabel in umgekehrter Reihenfolge abnehmen: zuerst Schwarz am Pannenauto, dann Schwarz am Spender, dann Rot am Spender, zuletzt Rot am Pannenauto.",
            ],
          },
        ],
      },
      {
        h: "Danach: eine halbe Stunde fahren",
        blocks: [
          {
            p: "Die Lichtmaschine braucht Zeit, um die Batterie wieder zu laden. Fahren Sie danach möglichst eine halbe Stunde am Stück, am besten über Land oder Autobahn. Kurze Stadtfahrten mit vielen Stopps reichen meist nicht.",
          },
        ],
      },
      {
        h: "Warum die Batterie im Winter aufgibt",
        blocks: [
          {
            p: "Bei Kälte laufen die chemischen Vorgänge in der Batterie langsamer ab, gleichzeitig braucht der kalte Motor beim Start mehr Kraft. Eine Batterie, die im Sommer gerade noch gereicht hat, schafft es an einem frostigen Morgen dann nicht mehr. Viele Batterien halten etwa fünf bis sechs Jahre. Ist Ihre älter, lassen Sie sie vor dem Winter prüfen.",
          },
        ],
      },
      {
        h: "Wenn es nicht klappt",
        blocks: [
          {
            p: "Springt das Auto auch mit Starthilfe nicht an, oder ist die Batterie am nächsten Morgen wieder leer, ist sie oft am Ende. Es kann auch an der Lichtmaschine liegen, oder ein Verbraucher leert die Batterie über Nacht. Dann rufen Sie uns an: Wir geben Starthilfe und sagen Ihnen ehrlich, ob die Batterie noch zu retten ist. Ist mehr kaputt, bringen wir das Auto in die Werkstatt.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Darf ich bei einem Elektroauto Starthilfe geben?",
        a: "Das steht im Handbuch. Viele Hersteller verbieten es, ein Elektro- oder Hybridauto als Spender zu nutzen, weil die Elektronik Schaden nehmen kann. Manche Modelle dürfen dagegen selbst Starthilfe über ihr 12-Volt-Bordnetz bekommen.",
      },
      {
        q: "Wie lange muss ich nach der Starthilfe fahren?",
        a: "Möglichst eine halbe Stunde am Stück, am besten außerhalb der Stadt. Dann hat die Lichtmaschine genug Zeit, die Batterie wieder aufzuladen.",
      },
    ],
    related: ["panne-autobahn", "abschleppkosten"],
    published: DATE,
    updated: DATE,
  },
  {
    slug: "unfall-was-tun",
    title: "Unfall mit dem Auto: Was tun? | HF Abschleppdienst",
    description:
      "Nach einem Autounfall: Unfallstelle sichern, Erste Hilfe, wann die Polizei kommen muss, Beweise sichern und wie es mit dem Fahrzeug weitergeht.",
    h1: "Unfall mit dem Auto: Was jetzt zu tun ist",
    short: "Nach dem Unfall",
    lead: "Nach einem Unfall ist man aufgeregt, und genau dann kommt es auf die richtige Reihenfolge an: zuerst die Sicherheit, dann die Hilfe, dann die Formalitäten.",
    image: { src: "/media/leistung-unfallbergung.webp", alt: "Unfallwagen an der Leitplanke im Regen, davor ein Warndreieck, auf der Straße der gelbe Abschleppwagen mit Warnlicht" },
    sections: [
      {
        h: "Sichern und helfen",
        blocks: [
          {
            steps: [
              "Warnblinker einschalten und, wenn möglich, die Fahrzeuge so stehen lassen, wie sie sind, solange niemand gefährdet ist.",
              "Warnweste anziehen, bevor Sie aussteigen.",
              "Die Unfallstelle mit dem Warndreieck absichern: innerorts etwa 50 Meter, auf der Landstraße etwa 100 Meter, auf der Autobahn mindestens 150 Meter vor der Stelle.",
              "Verletzten helfen. Erste Hilfe zu leisten ist Pflicht, und schon das Ansprechen und Zudecken hilft.",
              "Bei Verletzten sofort den Notruf **112** wählen.",
            ],
          },
        ],
      },
      {
        h: "Polizei rufen: ja oder nein?",
        blocks: [
          {
            p: "Rufen Sie die Polizei unter **110** immer, wenn jemand verletzt ist. Auch in diesen Fällen sollte sie kommen:",
          },
          {
            list: [
              "die Beteiligten sind sich über den Hergang nicht einig,",
              "ein Beteiligter steht möglicherweise unter Alkohol oder Drogen,",
              "jemand will sich ohne Angaben vom Unfallort entfernen,",
              "ein Fahrzeug mit ausländischem Kennzeichen ist beteiligt,",
              "ein Mietwagen oder Firmenwagen ist beteiligt und der Vertrag verlangt eine polizeiliche Aufnahme.",
            ],
          },
          {
            p: "Bei einem kleinen Blechschaden ohne Streit müssen Sie die Polizei nicht rufen.",
          },
        ],
      },
      {
        h: "Beweise sichern",
        blocks: [
          {
            list: [
              "**Fotos:** die ganze Unfallstelle, die Lage der Fahrzeuge, alle Schäden, die Kennzeichen und Verkehrsschilder in der Nähe.",
              "**Angaben:** Name, Anschrift, Kennzeichen und Versicherung aller Beteiligten.",
              "**Zeugen:** Namen und Telefonnummern notieren, bevor sie weiterfahren.",
              "**Europäischer Unfallbericht:** Das Formular füllen beide Seiten gemeinsam aus. Legen Sie am besten jetzt eines ins Handschuhfach.",
            ],
          },
          {
            p: "Unterschreiben Sie kein Schuldanerkenntnis. Wer schuld ist, klären die Versicherungen. Kennen Sie die Versicherung des anderen nicht, hilft der Zentralruf der Autoversicherer unter **0800 250 26 00** mit dem Kennzeichen weiter.",
          },
        ],
      },
      {
        h: "Wenn das Auto nicht mehr fahren kann",
        blocks: [
          {
            p: "Fahren Sie nicht weiter, wenn Flüssigkeit ausläuft, ein Rad oder die Lenkung beschädigt ist, die Beleuchtung fehlt oder Teile lose hängen. Dann muss das Auto geborgen und abgeschleppt werden. Wohin es kommt, entscheiden Sie. Nach einem fremdverschuldeten Unfall dürfen Sie Ihre Werkstatt frei wählen.",
          },
          {
            p: "Wer die Abschleppkosten trägt, hängt davon ab, wer den Unfall verursacht hat. Mehr dazu unter [Abschleppen: Kosten und wer zahlt](/ratgeber/abschleppkosten).",
          },
        ],
      },
      {
        h: "In den Tagen danach",
        blocks: [
          {
            list: [
              "Melden Sie den Unfall Ihrer Versicherung, in der Regel innerhalb einer Woche. Das gilt auch, wenn Sie nicht schuld sind.",
              "Bei einem größeren Schaden können Sie einen unabhängigen Gutachter beauftragen. Hat der andere den Unfall verursacht, zahlt dessen Versicherung in der Regel auch den Gutachter.",
              "Heben Sie alle Rechnungen auf, auch die fürs Abschleppen.",
            ],
          },
          {
            note: "Diese Hinweise geben die Rechtslage vereinfacht wieder und ersetzen keine Rechtsberatung. Bei Streit über die Schuld oder bei Personenschäden lohnt sich ein Gespräch mit einem Anwalt für Verkehrsrecht.",
          },
        ],
      },
    ],
    related: ["abschleppkosten", "panne-autobahn"],
    published: DATE,
    updated: DATE,
  },
];

export const guideBySlug = (slug: string) => {
  const g = guides.find((x) => x.slug === slug);
  if (!g) throw new Error(`unknown guide ${slug}`);
  return g;
};

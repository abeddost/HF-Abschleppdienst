import { site } from "@/lib/site";
import { PLACES, roughKm } from "@/lib/places";
import type { Faq, Section } from "./blocks";

/*
 * The city pages. Every page is written for its own city: its roads, bridges,
 * districts and typical situations. Nothing here promises times or prices that
 * the business has not confirmed.
 */

export type City = {
  slug: string;
  /** official name, as on the place-name sign */
  name: string;
  /** <title>, at most 60 characters */
  title: string;
  /** meta description, about 150 characters */
  description: string;
  h1: string;
  lead: string;
  facts: { label: string; value: string }[];
  sections: Section[];
  faqs: Faq[];
  /** related guides (slugs) */
  guides: string[];
  updated: string;
};

const km = (name: string) => roughKm(PLACES[name].lat, PLACES[name].lon);
const UPDATED = "2026-12-01";

export const cities: City[] = [
  {
    slug: "mainz",
    name: "Mainz",
    title: "Abschleppdienst Mainz – Pannenhilfe | HF Abschleppdienst",
    description:
      "Panne oder Unfall in Mainz? HF Abschleppdienst aus dem Nachbarort Bodenheim schleppt ab, hilft vor Ort und kennt Mainzer Ring, Altstadt und Rheinbrücken.",
    h1: "Abschleppdienst in Mainz",
    lead: `Bodenheim grenzt direkt an Mainz, die Innenstadt liegt ${km("Mainz")} Luftlinie entfernt. Wenn Ihr Auto in Mainz nicht mehr weiterfährt, ob auf dem Mainzer Ring, in der Neustadt oder vor der Haustür in Hechtsheim, sind wir in der Nähe. Wir schleppen ab, helfen vor Ort und bringen Ihr Fahrzeug dorthin, wo Sie es haben möchten.`,
    facts: [
      { label: "Luftlinie ab Bodenheim", value: km("Mainz") },
      { label: "Autobahnen", value: "A60, A63 und A643 (Mainzer Ring)" },
      { label: "Rheinbrücken", value: "Theodor-Heuss-Brücke, Weisenauer Brücke (A60), Schiersteiner Brücke (A643)" },
      { label: "Nächste Stadtteile", value: "Laubenheim, Ebersheim, Hechtsheim, Weisenau" },
    ],
    sections: [
      {
        h: "Die südlichen Stadtteile liegen praktisch nebenan",
        blocks: [
          {
            p: "Laubenheim und Ebersheim grenzen an Bodenheim, Hechtsheim und Weisenau liegen nur wenige Kilometer weiter. In diesen Stadtteilen ist unser Weg zu Ihnen besonders kurz. Oft muss das Auto gar nicht abgeschleppt werden: Eine leere Batterie, ein platter Reifen oder ein gelöster Stecker lassen sich häufig direkt vor Ort beheben. Erst wenn das nicht geht, laden wir Ihr Fahrzeug auf.",
          },
        ],
      },
      {
        h: "Liegen geblieben auf dem Mainzer Ring",
        blocks: [
          {
            p: "A60, A63 und A643 führen als Mainzer Ring um die Stadt und über den Rhein. Morgens und am späten Nachmittag ist hier viel Pendlerverkehr, an Brücken und in Baustellen ist der Platz am Rand oft knapp. Wer hier eine Panne hat, sollte in dieser Reihenfolge handeln:",
          },
          {
            steps: [
              "Warnblinker an und so weit rechts wie möglich auf den Seitenstreifen.",
              "Warnweste anziehen, auf der Beifahrerseite aussteigen und hinter die Leitplanke gehen.",
              "Warndreieck mindestens 150 Meter hinter dem Auto aufstellen.",
              "Erst dann anrufen und den Standort durchgeben: Autobahn, Fahrtrichtung und die Kilometerangabe vom Schild am Rand.",
            ],
          },
          {
            p: "Wichtig: Auf der Autobahn darf ein liegen gebliebenes Auto nur bis zur nächsten Ausfahrt abgeschleppt werden, zum Beispiel mit dem Seil. Für den Weg in die Werkstatt braucht es danach den Abschleppwagen. Ausführlich steht alles im [Ratgeber zur Panne auf der Autobahn](/ratgeber/panne-autobahn).",
          },
        ],
      },
      {
        h: "Altstadt, Neustadt und Parkhäuser",
        blocks: [
          {
            p: "In der Altstadt und in den engen Straßen der Neustadt ist wenig Platz für einen Abschleppwagen. Wir besprechen vorher, wo er halten kann, und laden Ihr Fahrzeug so auf, dass die Straße nur kurz blockiert ist.",
          },
          {
            p: "Steht das Auto in einer Tiefgarage oder einem Parkhaus, passt der Abschleppwagen wegen der Durchfahrtshöhe meist nicht hinein. Das Fahrzeug muss dann zuerst bis zur Ausfahrt gebracht werden, zum Beispiel mit Rangierhilfen unter den Rädern. Sagen Sie uns am Telefon das Parkhaus, das Stockwerk und wenn möglich die Durchfahrtshöhe. Dann wissen wir, worauf wir uns einstellen müssen.",
          },
        ],
      },
      {
        h: "Über den Rhein nach Kastel und Kostheim",
        blocks: [
          {
            p: "Über die Theodor-Heuss-Brücke sind es nur wenige Minuten bis Mainz-Kastel. Kastel, Kostheim und Amöneburg gehören allerdings seit 1945 zu Wiesbaden. Für die Pannenhilfe ändert das nichts: Wir kommen auch dorthin. Mehr dazu auf der Seite zum [Abschleppdienst in Wiesbaden](/abschleppdienst/wiesbaden).",
          },
        ],
      },
      {
        h: "Sie bestimmen, wohin Ihr Auto kommt",
        blocks: [
          {
            p: "Wir bringen Ihr Fahrzeug in die Vertragswerkstatt, zur freien Werkstatt Ihres Vertrauens oder zu Ihnen nach Hause. Ist die Werkstatt nachts oder am Wochenende geschlossen, klären wir mit Ihnen am Telefon, wo das Auto bis zur Öffnung stehen kann.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Holen Sie auch Autos aus Mainzer Parkhäusern?",
        a: "Das hängt vom Parkhaus ab. In die meisten Parkhäuser und Tiefgaragen passt ein Abschleppwagen nicht hinein, das Auto muss also erst zur Ausfahrt. Nennen Sie uns am Telefon Parkhaus, Stockwerk und Durchfahrtshöhe, dann sagen wir Ihnen, wie wir vorgehen.",
      },
      {
        q: "Wie lange brauchen Sie bis nach Mainz?",
        a: `Bis zur Mainzer Innenstadt sind es ${km("Mainz")} Luftlinie. Wie lange die Anfahrt dauert, hängt von der Uhrzeit und vom Verkehr ab, gerade auf dem Mainzer Ring. Am Telefon sagen wir Ihnen ehrlich, wann wir bei Ihnen sind.`,
      },
      {
        q: "Mein Auto springt morgens nicht an. Lohnt sich Starthilfe?",
        a: "Oft ja. Ist die Batterie nur entladen, läuft das Auto nach der Starthilfe wieder. Wie Sie selbst Starthilfe geben, steht im [Ratgeber Starthilfe](/ratgeber/starthilfe). Springt es trotzdem nicht an, kommen wir vorbei.",
      },
    ],
    guides: ["panne-autobahn", "starthilfe"],
    updated: UPDATED,
  },
  {
    slug: "wiesbaden",
    name: "Wiesbaden",
    title: "Abschleppdienst Wiesbaden – Pannenhilfe | HF Abschleppdienst",
    description:
      "Abschleppdienst für Wiesbaden: Pannenhilfe, Abschleppen und Unfallbergung von Biebrich bis Nordenstadt, auf A66 und A3 und an der Schiersteiner Brücke.",
    h1: "Abschleppdienst in Wiesbaden",
    lead: `Zwischen Bodenheim und Wiesbaden liegt der Rhein, die Luftlinie beträgt ${km("Wiesbaden")}. Von der rheinhessischen Seite sind wir über die Mainzer Brücken schnell drüben und helfen in der ganzen Landeshauptstadt: in der Innenstadt, in den Stadtteilen am Rhein, am Taunushang und auf den Autobahnen rund um Wiesbaden.`,
    facts: [
      { label: "Luftlinie ab Bodenheim", value: km("Wiesbaden") },
      { label: "Autobahnen", value: "A66, A3 (Wiesbadener Kreuz), A643" },
      { label: "Über den Rhein", value: "Schiersteiner Brücke (A643), Theodor-Heuss-Brücke" },
      { label: "Stadtteile", value: "Biebrich, Schierstein, Dotzheim, Erbenheim, Nordenstadt, Kastel, Kostheim" },
    ],
    sections: [
      {
        h: "So kommen wir über den Rhein",
        blocks: [
          {
            p: "Von Bodenheim aus führt der Weg über die Mainzer Rheinbrücken: über die Theodor-Heuss-Brücke nach Kastel oder über die Schiersteiner Brücke der A643 nach Schierstein und Biebrich. Welche Strecke wir nehmen, hängt davon ab, wo Sie stehen und wie der Verkehr gerade läuft. Deshalb fragen wir am Telefon genau nach Ihrem Standort.",
          },
        ],
      },
      {
        h: "Kastel, Kostheim und Amöneburg",
        blocks: [
          {
            p: "Viele denken bei Mainz-Kastel an Mainz. Seit 1945 gehören Kastel, Kostheim und Amöneburg aber zu Wiesbaden, auch wenn der Name geblieben ist. Für die Pannenhilfe spielt das keine Rolle, für Ihre Ortsangabe am Telefon manchmal schon: Nennen Sie uns einfach Straße und Hausnummer, oder schicken Sie Ihren Standort per WhatsApp.",
          },
        ],
      },
      {
        h: "Wiesbadener Kreuz und A66",
        blocks: [
          {
            p: "Am Wiesbadener Kreuz treffen sich die A3 und die A66. Die A66 verbindet Wiesbaden mit Frankfurt und ist zu den Hauptverkehrszeiten dicht befahren. Bleibt Ihr Auto hier liegen, gilt: Warnblinker an, auf den Seitenstreifen, Warnweste anziehen und hinter die Leitplanke. Warten Sie nicht im Auto, wenn Sie sicher aussteigen können.",
          },
          {
            p: "Den Weg zur nächsten Notrufsäule zeigen die kleinen schwarzen Pfeile auf den Leitpfosten. Alle Schritte stehen im [Ratgeber zur Panne auf der Autobahn](/ratgeber/panne-autobahn).",
          },
        ],
      },
      {
        h: "Am Taunushang: Steigungen und glatte Straßen",
        blocks: [
          {
            p: "Die nördlichen Stadtteile liegen deutlich höher als die Innenstadt am Rhein. Im Winter sind die Straßen dort öfter glatt, und an steilen Straßen kommt ein liegen gebliebenes Auto schlecht von allein weg. Vor dem Aufladen wird das Fahrzeug deshalb gegen Wegrollen gesichert.",
          },
          {
            p: "Gibt bei Frost nur die Batterie auf, hilft oft schon [Starthilfe](/ratgeber/starthilfe). Kälte macht schwachen Batterien besonders zu schaffen.",
          },
        ],
      },
      {
        h: "Nach einem Unfall in Wiesbaden",
        blocks: [
          {
            p: "Ist Ihr Auto nach einem Unfall nicht mehr fahrbereit, bergen wir es und bringen es in die Werkstatt, die Sie bestimmen. Was Sie an der Unfallstelle tun sollten, steht im Ratgeber [Unfall mit dem Auto](/ratgeber/unfall-was-tun). Wer die Abschleppkosten trägt, hängt davon ab, wer den Unfall verursacht hat. Mehr dazu unter [Abschleppen: Kosten und wer zahlt](/ratgeber/abschleppkosten).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Kommen Sie auch nach Mainz-Kastel und Kostheim?",
        a: "Ja. Kastel, Kostheim und Amöneburg gehören zu Wiesbaden und liegen direkt gegenüber von Mainz. Für uns ist das nur ein kurzer Weg über die Theodor-Heuss-Brücke.",
      },
      {
        q: "Bringen Sie mein Auto in eine Wiesbadener Werkstatt?",
        a: "Ja, das Ziel bestimmen Sie: Vertragswerkstatt, freie Werkstatt oder Ihre Adresse. Ist die Werkstatt gerade geschlossen, besprechen wir am Telefon, wo das Auto bis zur Öffnung bleibt.",
      },
      {
        q: "Was kostet das Abschleppen in Wiesbaden?",
        a: "Das hängt von der Strecke, vom Fahrzeug und von der Uhrzeit ab. Fragen Sie uns am Telefon, dann erfahren Sie den Preis, bevor wir losfahren. Ob Ihr Schutzbrief oder eine Versicherung die Kosten übernimmt, steht im Ratgeber [Abschleppkosten](/ratgeber/abschleppkosten).",
      },
    ],
    guides: ["panne-autobahn", "unfall-was-tun", "abschleppkosten"],
    updated: UPDATED,
  },
  {
    slug: "frankfurt",
    name: "Frankfurt am Main",
    title: "Abschleppdienst Frankfurt am Main | HF Abschleppdienst",
    description: `Panne in Frankfurt? Abschleppen, Pannenhilfe und Fahrzeugtransport auf A3, A5 und A66 und in der Stadt. Ein Anruf genügt: ${site.phoneDisplay}.`,
    h1: "Abschleppdienst in Frankfurt am Main",
    lead: `Frankfurt ist die größte Stadt in unserem Einsatzgebiet und hat die meisten Autobahnen. Wir kommen aus Bodenheim, ${km("Frankfurt am Main")} Luftlinie entfernt, und helfen bei Pannen, nach Unfällen und wenn ein Fahrzeug von A nach B muss. Für Frankfurt brauchen wir für die Anfahrt mehr Zeit als für Mainz. Wie lange es dauert, sagen wir Ihnen am Telefon.`,
    facts: [
      { label: "Luftlinie ab Bodenheim", value: km("Frankfurt am Main") },
      { label: "Autobahnen", value: "A3, A5, A66, A648, A661" },
      { label: "Knotenpunkte", value: "Frankfurter Kreuz (A3/A5), Nordwestkreuz, Westkreuz" },
      { label: "Stadtteile im Westen", value: "Höchst, Griesheim, Schwanheim, Niederrad" },
    ],
    sections: [
      {
        h: "Frankfurter Kreuz, A3 und A5",
        blocks: [
          {
            p: "Am Frankfurter Kreuz kreuzen sich die A3 und die A5. Es gilt als einer der verkehrsreichsten Autobahnknoten Deutschlands. Wer hier liegen bleibt, steht mitten im schnellen, dichten Verkehr. Deshalb zählt die Reihenfolge:",
          },
          {
            steps: [
              "Warnblinker an, auf den Seitenstreifen oder in die nächste Nothaltebucht.",
              "Warnweste anziehen und alle auf der Beifahrerseite aussteigen lassen.",
              "Hinter der Leitplanke warten, nicht neben dem Auto.",
              "Erst dann anrufen: Autobahn, Fahrtrichtung und Kilometerangabe nennen.",
            ],
          },
          {
            p: "Gibt es keinen Seitenstreifen, etwa in einer Baustelle, und können Sie nicht sicher aussteigen, bleiben Sie angeschnallt im Auto und rufen den Notruf 112 an. Mehr dazu im [Ratgeber zur Panne auf der Autobahn](/ratgeber/panne-autobahn).",
          },
        ],
      },
      {
        h: "Westen und Flughafen erreichen wir am schnellsten",
        blocks: [
          {
            p: "Aus Bodenheim kommen wir von Westen: über die A60 und die A67 zum Mönchhof-Dreieck und weiter auf der A3, oder über die A66. Die westlichen Stadtteile wie Höchst, Griesheim und Schwanheim und die Gegend um den Flughafen liegen deshalb näher für uns als der Frankfurter Osten. Das sagen wir so offen, weil es für Ihre Wartezeit einen Unterschied macht.",
          },
        ],
      },
      {
        h: "Abgemeldetes Auto, Kauf oder Werkstattwechsel",
        blocks: [
          {
            p: "Ein Auto ohne Zulassung darf nicht selbst gefahren werden. Wer in Frankfurt ein abgemeldetes Fahrzeug kauft oder verkauft, es zum Gutachter oder in eine andere Werkstatt bringen will, braucht einen Transport. Auf dem Abschleppwagen ist das Auto Ladung und braucht keine Zulassung. Wir holen es ab und liefern es an die Adresse, die Sie uns nennen, auch außerhalb von Frankfurt.",
          },
        ],
      },
      {
        h: "Unfall in Frankfurt: erst sichern, dann telefonieren",
        blocks: [
          {
            p: "Nach einem Unfall gilt: Unfallstelle absichern, Verletzten helfen, bei Verletzten die 112 rufen. Ist Ihr Auto danach nicht mehr fahrbereit, bergen wir es. Wie es danach weitergeht, steht im Ratgeber [Unfall mit dem Auto](/ratgeber/unfall-was-tun).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Fahren Sie wirklich bis nach Frankfurt?",
        a: `Ja. Frankfurt liegt in unserem Einsatzgebiet, das bis ${site.radiusKm} km rund um Bodenheim reicht. Die Anfahrt ist länger als nach Mainz. Wie lange, hängt vom Verkehr auf der A60, der A67 und der A3 ab. Das sagen wir Ihnen, bevor wir losfahren.`,
      },
      {
        q: "Mein Auto ist abgemeldet. Dürfen Sie es transportieren?",
        a: "Ja. Auf der Ladefläche des Abschleppwagens ist Ihr Auto Ladung und braucht keine Zulassung. Selbst fahren dürfen Sie ein abgemeldetes Auto auf öffentlichen Straßen dagegen nicht.",
      },
      {
        q: "Bringen Sie mein Auto von Frankfurt in meine Werkstatt nach Mainz?",
        a: "Ja. Das Ziel bestimmen Sie, auch wenn es in einer anderen Stadt liegt. Den Preis für die Strecke erfahren Sie am Telefon.",
      },
    ],
    guides: ["panne-autobahn", "unfall-was-tun"],
    updated: UPDATED,
  },
  {
    slug: "darmstadt",
    name: "Darmstadt",
    title: "Abschleppdienst Darmstadt – Pannenhilfe | HF Abschleppdienst",
    description:
      "Abschleppdienst und Pannenhilfe für Darmstadt, Weiterstadt, Griesheim und Pfungstadt: am Darmstädter Kreuz, auf A5 und A67 und von Eberstadt bis Wixhausen.",
    h1: "Abschleppdienst in Darmstadt",
    lead: `Darmstadt liegt im Südosten unseres Einsatzgebiets, ${km("Darmstadt")} Luftlinie von Bodenheim entfernt. Über die A60 und die A67 führt eine direkte Autobahnverbindung bis zum Darmstädter Kreuz. Wir helfen bei Pannen und Unfällen in der Stadt, in den Nachbarorten und auf den Autobahnen rundherum.`,
    facts: [
      { label: "Luftlinie ab Bodenheim", value: km("Darmstadt") },
      { label: "Autobahnen", value: "A5, A67, Darmstädter Kreuz" },
      { label: "Bundesstraßen", value: "B3 (Bergstraße), B26" },
      { label: "Nachbarorte", value: "Weiterstadt, Griesheim, Pfungstadt" },
    ],
    sections: [
      {
        h: "Unser Weg: A60, A67 und Darmstädter Kreuz",
        blocks: [
          {
            p: "Die A60 führt von Mainz über den Rhein bis zum Rüsselsheimer Dreieck. Dort geht es auf der A67 weiter nach Süden bis zum Darmstädter Kreuz, wo sie auf die A5 zwischen Frankfurt und Heidelberg trifft. Das ist unsere Hauptroute nach Darmstadt. Läuft der Verkehr auf dieser Strecke schlecht, sagen wir Ihnen das am Telefon gleich mit.",
          },
        ],
      },
      {
        h: "Panne auf der A5 oder A67",
        blocks: [
          {
            p: "Zwischen Darmstadt und Frankfurt pendeln täglich viele Menschen über die A5. Bleiben Sie hier liegen, gilt dasselbe wie auf jeder Autobahn: Warnblinker an, Warnweste an, raus auf der Beifahrerseite und hinter die Leitplanke. Abschleppen mit dem Seil ist auf der Autobahn nur bis zur nächsten Ausfahrt erlaubt. Wo genau Sie stehen, verrät das kleine Kilometerschild am Fahrbahnrand. Diese Angabe hilft uns sehr.",
          },
          {
            p: "Alle Schritte in Ruhe nachlesen: [Panne auf der Autobahn](/ratgeber/panne-autobahn).",
          },
        ],
      },
      {
        h: "Von Eberstadt bis Wixhausen",
        blocks: [
          {
            p: "Darmstadt zieht sich von Eberstadt im Süden bis Wixhausen im Norden über rund 13 Kilometer. Dazwischen liegen Bessungen, die Innenstadt, Arheilgen und Kranichstein. Nennen Sie uns am Telefon den Stadtteil und die Straße, oder schicken Sie Ihren Standort per WhatsApp. Dann finden wir Sie ohne Umwege.",
          },
        ],
      },
      {
        h: "Weiterstadt, Griesheim und Pfungstadt",
        blocks: [
          {
            p: "Auch in den Nachbarorten helfen wir. Weiterstadt und Griesheim liegen an der A5 und A67 und damit direkt an unserer Route. Pfungstadt erreichen wir über die A67 Richtung Süden. Wer dort liegen bleibt, muss also nicht auf einen Dienst aus der Darmstädter Innenstadt warten.",
          },
        ],
      },
      {
        h: "Werkstatt in Darmstadt oder in Rheinhessen",
        blocks: [
          {
            p: "Wohin Ihr Auto kommt, entscheiden Sie: zu einer Werkstatt in Darmstadt, zu Ihrer Werkstatt an einem anderen Ort oder zu Ihnen nach Hause. Gerade wer in Darmstadt arbeitet und in Rheinhessen wohnt, lässt das Auto oft lieber bei der eigenen Werkstatt reparieren. Auch das ist möglich.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Ist Darmstadt für Sie nicht zu weit?",
        a: `Nein. Darmstadt liegt ${km("Darmstadt")} Luftlinie von Bodenheim und damit gut in unserem Einsatzgebiet von ${site.radiusKm} km. Über die A60 und die A67 ist die Strecke direkt.`,
      },
      {
        q: "Helfen Sie auch in Weiterstadt, Griesheim und Pfungstadt?",
        a: "Ja. Weiterstadt und Griesheim liegen direkt an unserer Route, Pfungstadt erreichen wir über die A67 Richtung Süden.",
      },
      {
        q: "Darf ich mein Auto auf der A5 bis zur nächsten Ausfahrt selbst abschleppen?",
        a: "Ja, aber nur bis dorthin. Ein auf der Autobahn liegen gebliebenes Fahrzeug muss an der nächsten Ausfahrt die Autobahn verlassen, beide Autos fahren dabei mit Warnblinker. Für den weiteren Weg braucht es einen Abschleppwagen.",
      },
    ],
    guides: ["panne-autobahn", "abschleppkosten"],
    updated: UPDATED,
  },
  {
    slug: "ruesselsheim",
    name: "Rüsselsheim am Main",
    title: "Abschleppdienst Rüsselsheim am Main | HF Abschleppdienst",
    description:
      "Abschleppdienst für Rüsselsheim, Raunheim, Ginsheim-Gustavsburg und Bischofsheim: Pannenhilfe auf A60 und A67, in Königstädten, Bauschheim und Haßloch.",
    h1: "Abschleppdienst in Rüsselsheim am Main",
    lead: `Auf der Karte ist Rüsselsheim überraschend nah: Nur ${km("Rüsselsheim am Main")} Luftlinie trennen die Stadt von Bodenheim, dazwischen liegt der Rhein. Über die A60 und die Weisenauer Brücke sind wir schnell auf der hessischen Seite.`,
    facts: [
      { label: "Luftlinie ab Bodenheim", value: km("Rüsselsheim am Main") },
      { label: "Autobahnen", value: "A60, A67, Rüsselsheimer Dreieck, Mönchhof-Dreieck (A3/A67)" },
      { label: "Stadtteile", value: "Königstädten, Bauschheim, Haßloch" },
      { label: "Nachbarorte", value: "Raunheim, Ginsheim-Gustavsburg, Bischofsheim, Flörsheim" },
    ],
    sections: [
      {
        h: "Über den Rhein, nicht um ihn herum",
        blocks: [
          {
            p: "Die A60 führt von Mainz über die Weisenauer Brücke direkt an Rüsselsheim vorbei bis zum Rüsselsheimer Dreieck, wo sie in die A67 übergeht. Für uns heißt das: Aus Bodenheim sind wir ohne Umweg über Frankfurt oder Wiesbaden in Rüsselsheim. Staut es sich auf der Brücke, suchen wir die schnellste andere Strecke und sagen Ihnen, wann wir da sind.",
          },
        ],
      },
      {
        h: "Opelstadt mit viel Verkehr",
        blocks: [
          {
            p: "Seit Adam Opel 1862 hier seine Firma gründete, ist Rüsselsheim mit dem Automobil verbunden. Werk und Entwicklungszentrum bringen jeden Tag viel Verkehr auf die A60 und die A67, morgens und abends besonders. Wer im Berufsverkehr liegen bleibt, braucht vor allem eines: einen sicheren Platz. Fahren Sie wenn möglich bis zur nächsten Ausfahrt oder auf einen Parkplatz, bevor Sie anhalten.",
          },
        ],
      },
      {
        h: "Mainspitze: Ginsheim-Gustavsburg und Bischofsheim",
        blocks: [
          {
            p: "Zwischen Rhein und Main liegt die Mainspitze mit Ginsheim-Gustavsburg und Bischofsheim. Hier sind wir besonders schnell, denn die Gemeinden liegen direkt an der A60 und gegenüber von Mainz. Ob leere Batterie vor der Haustür oder Reifenpanne auf dem Weg zur Arbeit: Rufen Sie an, wir helfen auch hier vor Ort.",
          },
        ],
      },
      {
        h: "Raunheim, Mönchhof-Dreieck und Flughafen",
        blocks: [
          {
            p: "Nördlich von Rüsselsheim trifft die A67 am Mönchhof-Dreieck auf die A3. Raunheim und die Gegend um den Frankfurter Flughafen liegen gleich daneben. Auch dort holen wir liegen gebliebene Fahrzeuge ab und bringen sie in die Werkstatt Ihrer Wahl, auf Wunsch zurück über den Rhein nach Rheinhessen.",
          },
          {
            p: "Was bei einer Panne auf der Autobahn zu tun ist, steht Schritt für Schritt im [Ratgeber zur Panne auf der Autobahn](/ratgeber/panne-autobahn).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Wie kommen Sie von Bodenheim nach Rüsselsheim?",
        a: "Über die A60 und die Weisenauer Brücke. Die Strecke führt direkt an Rüsselsheim vorbei. Staut es sich, nehmen wir die schnellste andere Strecke über den Rhein.",
      },
      {
        q: "Bringen Sie mein Auto auf die andere Rheinseite?",
        a: "Ja. Wenn Ihre Werkstatt in Mainz oder Rheinhessen ist, bringen wir das Auto dorthin. Sie bestimmen das Ziel.",
      },
      {
        q: "Helfen Sie auch in Raunheim und Bischofsheim?",
        a: "Ja. Raunheim, Bischofsheim, Ginsheim-Gustavsburg und Flörsheim gehören zu unserem Einsatzgebiet rund um Rüsselsheim.",
      },
    ],
    guides: ["panne-autobahn", "starthilfe"],
    updated: UPDATED,
  },
];

export const cityBySlug = (slug: string) => {
  const c = cities.find((x) => x.slug === slug);
  if (!c) throw new Error(`unknown city ${slug}`);
  return c;
};

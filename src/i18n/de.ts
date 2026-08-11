import type { Strings } from "./en";

/**
 * German copy. Typed as `Strings`, so a key added to en.ts but missed here fails
 * the build. Translations are idiomatic rather than literal — "Split the tab, not
 * the friendship" only works in German as „Teilt die Rechnung, nicht die Freundschaft".
 */
export const de: Strings = {
  meta: {
    title: "TabMates — Teilt die Rechnung, nicht die Freundschaft",
    description:
      "Kostenlose Open-Source-App zum Teilen von Ausgaben in WGs, Freundeskreisen und auf Reisen. Wer hat was bezahlt? Mit möglichst wenigen Überweisungen ausgleichen. Funktioniert offline. Keine Werbung, kein Tracking.",
    ogAlt: "TabMates — geteilte Ausgaben ohne Excel-Tabelle",
  },

  nav: {
    features: "Funktionen",
    howItWorks: "So funktioniert's",
    privacy: "Datenschutz",
    openSource: "Open Source",
    skipToContent: "Zum Inhalt springen",
  },

  theme: {
    toggle: "Zwischen hellem und dunklem Design wechseln",
  },

  lang: {
    label: "Sprache",
    switchTo: "Sprache wechseln",
  },

  cta: {
    webApp: "Web-App öffnen",
    googlePlay: "Bei Google Play laden",
    apk: "APK herunterladen",
  },

  hero: {
    eyebrow: "Kostenlos · Open Source · Kein Tracking",
    headline: ["Teilt die Rechnung,", "nicht die Freundschaft."],
    sub: "Behaltet den Überblick, wer was bezahlt hat — und gleicht am Ende mit möglichst wenigen Überweisungen aus. Kostenlos, offline-fähig, ohne Werbung und ohne Tracking.",
    screenshotAlt:
      "Der Startbildschirm von TabMates mit positivem Saldo und einer Liste von Ausgabengruppen",
  },

  features: {
    heading: "Alles, was geteilte Ausgaben brauchen",
    sub: "Echte Gruppen sind chaotisch: Eine Person legt das Hotel aus, eine andere kauft ein — und die Hälfte der Belege landet nie auf einer Liste.",
    items: [
      {
        title: "Cleverer Ausgleich",
        body: "Gleicht alle Schulden der Gruppe mit so wenigen Überweisungen wie möglich aus. Sechs Personen, zwei Zahlungen — nicht fünfzehn.",
      },
      {
        title: "Funktioniert offline",
        body: "Ausgaben erfassen auf dem Berg, im Flugzeug oder in der Kellerbar ohne Empfang. Sobald ihr wieder online seid, wird alles synchronisiert.",
      },
      {
        title: "Jede Währung",
        body: "In Yen zahlen, in Euro teilen. Jede Ausgabe behält ihre eigene Währung, der Wechselkurs wird am Tag der Buchung festgehalten.",
      },
      {
        title: "Vier Arten zu teilen",
        body: "Gleichmäßig, nach exakten Beträgen, nach Prozent oder nach Anteilen. Denn wer das Einzelzimmer hat, sollte nicht dasselbe zahlen.",
      },
      {
        title: "Platzhalter",
        body: "Legt einen Platz für jemanden an, bevor die Person die App überhaupt installiert hat. Sie übernimmt ihn später per Einladungslink — samt kompletter Historie.",
      },
      {
        title: "Kein Konto nötig",
        body: "Als Gast starten, mit nichts als einem Benutzernamen. Eine E-Mail könnt ihr später ergänzen, wenn ihr die Gruppen auf mehreren Geräten braucht.",
      },
    ],
  },

  showcase: {
    heading: "So sieht's aus",
    sub: "Dieselbe App auf dem Handy, dem Laptop und im Browser.",
    items: [
      {
        title: "Immer wissen, wo ihr steht",
        body: "Ein Saldo pro Gruppe — und eine Zahl über alle hinweg.",
        alt: "Der Salden-Tab einer Gruppe mit Übersicht, wer wie viel ausgelegt hat, und einer Ausgleichen-Schaltfläche",
      },
      {
        title: "Alle Ausgaben an einem Ort",
        body: "Die kompletten Ausgaben der Gruppe in einer Liste, mit Auslage und bisherigen Gesamtkosten.",
        alt: "Die Transaktionsliste einer Gruppe mit Einträgen für Flüge, Unterkunft und Abendessen, darüber Karten für die eigene Auslage und die Gesamtausgaben",
      },
      {
        title: "Einfach — und mehr, wenn nötig",
        body: "Drei Felder ausfüllen, fertig. Am vierten drehen, und dieselbe Ausgabe teilt sich nach Betrag, Prozent oder Anteilen.",
        alt: "Das Formular für einen neuen Eintrag mit Betrag, Beschreibung, Zahler und Aufteilung",
      },
      {
        title: "Sehen, wer was eingetragen hat",
        body: "Jede Buchung, Änderung und Zahlung landet im gemeinsamen Aktivitätsverlauf.",
        alt: "Der Aktivitätsverlauf mit den letzten Änderungen der Gruppenmitglieder",
      },
    ],
  },

  howItWorks: {
    heading: "Drei Schritte — danach vergesst ihr es einfach",
    steps: [
      {
        title: "Gruppe anlegen",
        body: "Name, Symbol und Standardwährung wählen, Einladungslink teilen. WG, Urlaub, Kochabend — egal was.",
      },
      {
        title: "Ausgaben eintragen",
        body: "Jede Person in der Gruppe kann erfassen, was sie bezahlt hat — und wie diese eine Rechnung sinnvoll aufgeteilt wird.",
      },
      {
        title: "Ausgleichen",
        body: "TabMates berechnet die kürzeste Zahlungsfolge, die alle glattstellt. Überweisen, abhaken, fertig.",
      },
    ],
  },

  privacyBlock: {
    heading: "Was eure Gruppe ausgibt, geht niemanden etwas an",
    sub: "Die meisten Apps zum Ausgaben-Teilen verdienen an euch. Diese verdient überhaupt nichts.",
    claims: [
      {
        title: "Keine Werbung",
        body: "In der App steckt kein Werbe-SDK — und es ist auch keines geplant.",
      },
      {
        title: "Keine Analyse",
        body: "Analyse-Datenerfassung fehlt nicht bloß, sie ist im Manifest der App ausdrücklich abgeschaltet. Wir sehen nicht, worauf ihr tippt.",
      },
      {
        title: "Server in Deutschland",
        body: "Das Backend läuft auf Servern in der EU, betrieben von uns. Eure Ausgaben liegen in keinem fremden Data Warehouse.",
      },
      {
        title: "Sofort wieder löschbar",
        body: "Konto direkt in der App löschen — sofort weg, ohne Mail an den Support und ohne Wartefrist.",
      },
    ],
    link: "Vollständige Datenschutzerklärung lesen",
  },

  openSource: {
    heading: "Lest den Code. Betreibt ihn selbst.",
    body: "TabMates steht unter der GPLv3 — App und Server. Prüft nach, was mit euren Daten passiert, meldet ein Problem, schickt einen Patch, oder hostet das Ganze auf eurem eigenen Rechner. Nichts versteckt sich hinter einem Build-Server.",
    appRepo: "Quellcode der App",
    serverRepo: "Quellcode des Servers",
    licence: "GPL-3.0",
  },

  faq: {
    heading: "Fragen",
    items: [
      {
        q: "Ist es wirklich kostenlos?",
        a: "Ja. Kein Abo, keine Premium-Stufe, keine Werbung, keine Upsells. Das ist ein Open-Source-Projekt unter GPLv3, kein Geschäftsmodell.",
      },
      {
        q: "Brauche ich ein Konto?",
        a: "Nein. „Als Gast fortfahren“ gibt euch ein funktionierendes Konto mit nichts als einem Benutzernamen. Der Haken: Ein Gastkonto lebt auf genau einem Gerät — beim Abmelden oder Handywechsel wären die Gruppen weg. Eine E-Mail zu ergänzen löst das jederzeit.",
      },
      {
        q: "Funktioniert es ohne Internet?",
        a: "Ja. Alles wird zuerst auf eurem Gerät gespeichert und danach synchronisiert. Ihr könnt komplett offline Ausgaben erfassen; noch nicht übertragene Einträge sind entsprechend markiert und gehen raus, sobald wieder Verbindung besteht.",
      },
      {
        q: "Können wir verschiedene Währungen nutzen?",
        a: "Ja. Jede Gruppe hat eine Standardwährung, und jede einzelne Ausgabe kann in einer anderen erfasst werden. Der Wechselkurs wird bei der Eingabe festgehalten — eine spätere Kursänderung schreibt also nicht stillschweigend um, wer wem was schuldet.",
      },
      {
        q: "Was passiert mit meinen Daten?",
        a: "Eure Gruppen und Ausgaben bleiben auf eurem Gerät und auf unseren Servern in der EU. Es gibt keine Analyse-Tools, keine Werbenetzwerke und keine Drittanbieter-Anmeldung. Alle Details — auch zu den wenigen Anbietern, die die App für Push-Benachrichtigungen, E-Mails und Bot-Schutz braucht — stehen in der Datenschutzerklärung.",
      },
      {
        q: "Gibt es eine iPhone-Version?",
        a: "Der iOS-Build existiert — TabMates ist eine gemeinsame Codebasis für Android, iOS, Desktop und Web — ist aber noch nicht öffentlich verfügbar. Bis dahin läuft die Web-App auch auf dem iPhone und lässt sich zum Home-Bildschirm hinzufügen.",
      },
    ],
  },

  ctaBand: {
    heading: "Legt eure erste Rechnung an",
    sub: "Web-App im Browser öffnen oder auf Android installieren. Zum Ausprobieren braucht ihr keine Anmeldung.",
  },

  footer: {
    tagline: "Geteilte Ausgaben für WGs, Freundeskreise und Reisegruppen.",
    productHeading: "Produkt",
    legalHeading: "Rechtliches",
    projectHeading: "Projekt",
    webApp: "Web-App",
    privacy: "Datenschutzerklärung",
    imprint: "Impressum",
    accountDeletion: "Konto löschen",
    github: "GitHub",
    releases: "Releases",
    licence: "Lizenziert unter der GPLv3.",
    copyright: "TabMates",
    builtWith:
      "Keine Cookies. Keine Analyse. Keine Anfragen an Dritte auf dieser Seite.",
  },

  legal: {
    privacyTitle: "Datenschutzerklärung",
    imprintTitle: "Impressum",
    lastUpdated: "Zuletzt aktualisiert",
    tocHeading: "Auf dieser Seite",
    backHome: "Zurück zur Startseite",
  },

  notFound: {
    title: "Seite nicht gefunden",
    body: "Dieser Link führt ins Leere. Vielleicht ist die Seite umgezogen — oder es gab sie nie.",
    action: "Zurück zur Startseite",
  },
};

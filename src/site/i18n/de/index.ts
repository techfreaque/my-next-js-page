import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Max Brandstätter: Full-Stack-Entwickler, Macher von next-vibe",
    description:
      "Full-Stack-Entwickler bei pcvisit. Dort mache ich Fernwartungssoftware für KI-Agenten nutzbar. Außerdem baue ich das Open-Source-Framework next-vibe und den unzensierten KI-Chat unbottled.ai.",
  },
  nav: {
    name: "Max Brandstätter",
    skip: "Zum Inhalt springen",
    now: "Aktuell",
    projects: "Projekte",
    path: "Werdegang",
    chat: "Fragen",
    language: "Sprache",
    themeToggle: "Zwischen hellem und dunklem Design wechseln",
  },
  hero: {
    kicker: "Full-Stack-Entwickler",
    title: "Ich mache Software für KI‑Agenten nutzbar.",
    lead: "Seit Juli 2026 arbeite ich bei pcvisit, einem Hersteller von Fernwartungs- und Remote-Support-Software, und baue dort die Werkzeuge, mit denen Agenten echte Arbeit erledigen. Nebenbei entwickle ich das Open-Source-Framework next-vibe und den KI-Chat unbottled.ai.",
    ctaChat: "Meinen Website-Assistenten fragen",
    ctaEmail: "Schreib mir",
    photoAlt: "Max steht auf einem Felsen über einem Bergsee",
    facts: {
      since: "Seit 2012 in der IT",
      place: "Lebt in Deutschland",
      openSource: "next-vibe ist Open Source",
    },
  },
  now: {
    label: "Aktuell",
    title: "Full-Stack-Entwickler bei pcvisit",
    period: "Seit Juli 2026",
    intro:
      "pcvisit entwickelt Software für Fernwartung und Remote-Support. Meine Aufgabe: alles KI-tauglich machen, vom Entwicklungsalltag bis zum Produkt.",
    items: {
      cli: {
        title: "Ein CLI und MCP-Server für das gesamte Dev-Tooling",
        body: "Für pcvisit habe ich die CLI- und MCP-Schicht von next-vibe geforkt. Sie deckt inzwischen fast unser gesamtes Tooling ab: Code-Reviews über Bitbucket, Jira-Abläufe und Confluence. Linter und Typprüfung laufen über den vibe checker, und mit vibe ai-run gibt Claude Aufgaben an Codex weiter.",
      },
      website: {
        title: "Die Firmenwebsite auf next-vibe",
        body: "Die Web-Teile von pcvisit.de habe ich auf next-vibe umgezogen. Damit das Marketing mitzieht, habe ich einen Page-Builder gebaut, der von Grund auf JSX erzeugt. Inzwischen braucht ihn keiner mehr: Das Team baut Seiten direkt per Prompt in der ChatGPT-Desktop-App.",
      },
      dashboard: {
        title: "Ein Dev-Dashboard, das sagt, was als Nächstes dran ist",
        body: "Es holt Jira, Bitbucket und weitere Quellen in eine Ansicht pro Entwickler. Gerade im Bau: Agenten direkt aus einer Aufgabe heraus starten.",
      },
      pipelines: {
        title: "Build-Pipelines und Entwicklungsabläufe",
        body: "Viele Build-Pipelines liegen jetzt bei mir. Jeden Ablauf in der Entwicklung, der uns Zeit kostet, nehme ich mir vor.",
      },
      agents: {
        title: "Als Nächstes: Agenten im Remote-Desktop",
        body: "Zuerst ein MCP-Server, damit Agenten in pcvisit-Sitzungen arbeiten können. Danach sehr wahrscheinlich ein eigener KI-Agent von pcvisit.",
      },
    },
  },
  projects: {
    label: "Eigene Projekte",
    title: "Woran ich in meiner Freizeit baue",
    nextVibe: {
      name: "next-vibe",
      tagline: "Open-Source-Framework für TypeScript",
      body: "Aus einer einzigen Endpoint-Definition entstehen Webseite, CLI-Befehl, MCP-Tool, KI-Tool, native App-Ansicht und Cronjob. Begonnen 2023. Diese Website läuft auf einem schlanken Fork davon.",
      meta: "MIT + GPL-3.0 für den Framework-Kern",
      link: "Quellcode auf GitHub",
    },
    unbottled: {
      name: "unbottled.ai",
      tagline: "Unzensierter KI-Chat",
      body: "Etablierte, offene und unzensierte Modelle in einem Chat. Wie stark gefiltert wird, entscheidet jeder Nutzer selbst. Gebaut auf next-vibe, online seit 2025. Der Assistent auf dieser Seite antwortet über die API von unbottled.ai.",
      meta: "Online seit 2025",
      link: "unbottled.ai öffnen",
    },
    checker: {
      name: "vibe checker",
      tagline: "Strenge Qualitätsprüfung für TypeScript",
      body: "Typprüfung, oxlint und Formatierung in einem Befehl mit einer Zusammenfassung. Verbietet any, unknown und Type-Casts. Erhältlich auf npm als @next-vibe/checker und prüft auch diese Website.",
      meta: "npm: @next-vibe/checker",
      link: "Auf npm ansehen",
    },
    octane: {
      name: "Octane",
      tagline: "Plattform für Trading-Strategien",
      body: "Open-Source-Tradingbot mit Strategie-Designer aus Bausteinen, Backtesting auf allen CPU-Kernen und Live-Handel an vielen Börsen über CCXT. Seine Datenpipelines haben geprägt, wie next-vibe mit Zeitreihen umgeht.",
      meta: "Python, React",
      link: "Quellcode auf GitHub",
    },
  },
  path: {
    label: "Werdegang",
    title: "Von der Supersportwagen-Werkstatt zum KI-Tooling",
    intro:
      "Lehre als Kfz-Mechatroniker, zwei IT-Firmen gegründet und verkauft, Teamleiter bei Samsung und Sovendus, dann Vollzeit am eigenen Framework.",
    jobs: {
      pcvisit: {
        period: "Seit Juli 2026",
        role: "Full-Stack-Entwickler",
        org: "pcvisit",
        body: "KI-Tooling, CLI und MCP, Website-Umzug auf next-vibe, Dev-Dashboard, Build-Pipelines.",
      },
      founder: {
        period: "Okt. 2025 bis Juni 2026",
        role: "Gründer in Vollzeit",
        org: "next-vibe und unbottled.ai",
        body: "Ich gebe Architektur und Muster vor und prüfe jede Änderung. Den Großteil der Umsetzung schreiben KI-Agenten. Beide Projekte laufen weiter.",
      },
      sovendus: {
        period: "Sept. 2023 bis Okt. 2025",
        role: "Teamleiter Integration",
        org: "Sovendus",
        body: "Developer-Hub, ein Integrationstester zur Selbsthilfe und über 20 Plugins (Shopify, Magento, Shopware, Flutter, Swift, Kotlin und weitere) aus einer gemeinsamen Codebasis. Mit dem Tester lösten Partner rund 90 % ihrer Integrationsprobleme selbst.",
      },
      freelance: {
        period: "Seit 2019",
        role: "Freiberuflicher Entwickler",
        org: "a42",
        body: "Kundenprojekte neben dem Job und eigene Produkte: Octane, leadThing.dev (eine API für über 20 Newsletter-Plattformen) und anywhere-widgets (eine Widget-Engine für über 20 Plattformen). Die besten Ideen daraus stecken heute in next-vibe.",
      },
      samsung: {
        period: "Sept. 2018 bis Sept. 2020",
        role: "Business Support Engineer, Teamleiter",
        org: "Samsung Schweiz",
        body: "Leitung des Schweizer Business-Tech-Supports über Subunternehmer und globale Teams hinweg. Ich habe die Eskalationen der Großkunden übernommen und die Abläufe hinter langen Antwortzeiten repariert.",
      },
      netsepp: {
        period: "2016 bis 2019",
        role: "Mitgründer, Leiter Tech-Support",
        org: "netsepp KG, Hallein",
        body: "IT-Dienstleister, vom Reparaturservice für Privatkunden zur IT-Beratung mit fünf Leuten gewachsen. 2019 verkauft, besteht bis heute.",
      },
      expertService: {
        period: "2012 bis 2016",
        role: "Mitgründer, Leiter Tech-Support",
        org: "expert-service.at, Salzburg",
        body: "Meine erste Firma: Reparaturen für Handys, Laptops und Drucker, ein Team aus fünf Leuten, Odoo als ERP- und Kassensystem. 2016 verkauft, heute notebook-repair-corner.at.",
      },
    },
    education: {
      title: "Ausbildung",
      apprenticeship: {
        period: "2007 bis 2011",
        title: "Lehre als Kfz-Mechatroniker",
        org: "Karner & Grossegger, Salzburg",
        body: "Werkstatt für Ferrari, Maserati, Aston Martin und Bentley. Diagnose und Nachrüstung von Elektronik, dazu die IT der Werkstatt.",
      },
      military: {
        period: "2011",
        title: "Grundwehrdienst",
        org: "Salzburg, Österreich",
      },
      school: {
        period: "2006 bis 2007",
        title: "Polytechnische Schule, Fachbereich Elektro",
        org: "Neumarkt",
      },
    },
  },
  chat: {
    label: "Fragen",
    title: "Frag meinen Website-Assistenten",
    intro:
      "Er kennt alles, was auf dieser Seite steht: meine Arbeit bei pcvisit, next-vibe, unbottled.ai und meinen Werdegang. Für alles andere schreib mir eine Mail.",
    privacy:
      "Chats bleiben in diesem Browser. Jede Nachricht geht an die API von unbottled.ai, die die Antwort schreibt. Dieser Server speichert nichts.",
    placeholder:
      "Frag nach meiner Arbeit, meinen Projekten oder meinem Werdegang",
    send: "Senden",
    stop: "Stopp",
    newChat: "Neuer Chat",
    deleteChat: "Diesen Chat löschen",
    chats: "Chats",
    showChats: "Chats anzeigen",
    hideChats: "Chatliste schließen",
    noChats: "Hier landen deine Chats. Sie bleiben in diesem Browser.",
    assistantName: "Website-Assistent",
    greeting: "Hi, ich beantworte Fragen zu Max.",
    greetingBody:
      "Zu seiner Arbeit bei pcvisit, next-vibe, unbottled.ai und seinem Werdegang. Nimm eine Frage oder stell deine eigene.",
    thinking: "Denkt nach",
    thoughtFor: "{{seconds}} s nachgedacht",
    copy: "Kopieren",
    copied: "Kopiert",
    retry: "Nochmal versuchen",
    edit: "Bearbeiten",
    save: "Neu senden",
    cancel: "Abbrechen",
    stopped: "Abgebrochen.",
    stoppedEmpty: "Abgebrochen, bevor die Antwort kam.",
    cutOff:
      "Die Antwort hat das Längenlimit erreicht. Frag einfach nach dem Rest.",
    interrupted:
      "Die Verbindung ist mitten in der Antwort abgerissen. Versuch es noch einmal.",
    composerHint: "Enter sendet, Umschalt+Enter macht eine neue Zeile",
    untitled: "Neuer Chat",
    you: "Du",
    assistant: "Assistent",
    writing: "Schreibt",
    emailInstead: "Lieber per Mail",
    suggestions: {
      pcvisit: "Was machst du bei pcvisit?",
      nextVibe: "Was ist next-vibe?",
      agents: "Wie arbeitest du mit KI-Agenten?",
      start: "Wie kommt ein Kfz-Mechatroniker zur Softwareentwicklung?",
    },
    errors: {
      offline:
        "Der Assistent ist gerade nicht erreichbar. Schreib mir eine Mail, dann antworte ich selbst.",
      rateLimited:
        "Das waren viele Fragen in kurzer Zeit. Versuch es in ein paar Minuten noch einmal.",
      busy: "Gerade fragen sehr viele gleichzeitig. Versuch es in einer Minute noch einmal.",
      upstream: "Diesmal kam keine Antwort zustande. Versuch es noch einmal.",
      stalled: "Die Antwort kommt nicht mehr an. Versuch es noch einmal.",
    },
    endpoint: {
      title: "Website-Assistenten fragen",
      description:
        "Streamt eine Antwort zu Max' Arbeit, Projekten und Werdegang. Der Gesprächsverlauf wird bei jeder Anfrage mitgeschickt, gespeichert wird nichts.",
      tag: "Website",
      fields: {
        messages: "Bisheriger Gesprächsverlauf, älteste Nachricht zuerst",
      },
      success: {
        title: "Antwort wird gestreamt",
        description:
          "Ein JSON-Ereignis pro Zeile: Denkschritte, Antworttext, dann Ende oder Fehler.",
      },
      errorTypes: {
        validation: {
          title: "Ungültiger Gesprächsverlauf",
          description:
            "Nachrichten müssen sich abwechseln, mit einer Frage enden und die Längengrenzen einhalten.",
        },
        network: {
          title: "Netzwerkfehler",
          description: "Die Anfrage hat den Server nicht erreicht.",
        },
        unauthorized: {
          title: "Nicht angemeldet",
          description: "Wird nicht verwendet: Der Assistent ist öffentlich.",
        },
        forbidden: {
          title: "Kein Zugriff",
          description: "Wird nicht verwendet: Der Assistent ist öffentlich.",
        },
        notFound: {
          title: "Nicht gefunden",
          description: "Die Sprache in der URL wird nicht unterstützt.",
        },
        server: {
          title: "Assistent nicht verfügbar",
          description:
            "Kein API-Schlüssel hinterlegt oder unbottled.ai hat einen Fehler gemeldet.",
        },
        unknown: {
          title: "Unbekannter Fehler",
          description: "Etwas Unerwartetes ist schiefgelaufen.",
        },
        unsaved: {
          title: "Ungespeicherte Änderungen",
          description:
            "Wird nicht verwendet: Auf dem Server wird nichts gespeichert.",
        },
        conflict: {
          title: "Zu viele Anfragen",
          description:
            "Das Limit pro Besucher oder für die ganze Website ist erreicht.",
        },
      },
    },
  },
  footer: {
    contact: "Kontakt",
    email: "E-Mail",
    builtWith:
      "Diese Website läuft auf einem schlanken Fork von next-vibe: Next.js, keine Datenbank, Chat über die API von unbottled.ai.",
    rights: "© {{year}} Max Brandstätter",
  },
};

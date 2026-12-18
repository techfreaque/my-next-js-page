import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Max Brandstätter: sviluppatore full stack, creatore di next-vibe",
    description:
      "Sviluppatore full stack in pcvisit, dove rendo il software di assistenza remota utilizzabile dagli agenti IA. Creatore del framework open source next-vibe e della chat IA senza censura unbottled.ai.",
  },
  nav: {
    name: "Max Brandstätter",
    skip: "Vai al contenuto",
    now: "Oggi",
    projects: "Progetti",
    path: "Percorso",
    chat: "Chiedi",
    language: "Lingua",
    themeToggle: "Passa dal tema chiaro a quello scuro",
  },
  hero: {
    kicker: "Sviluppatore full stack",
    title: "Rendo il software utilizzabile dagli agenti IA.",
    lead: "Da luglio 2026 lavoro in pcvisit, un'azienda che produce software per il desktop remoto e l'assistenza a distanza. Lì costruisco gli strumenti che permettono agli agenti di fare lavoro vero. Nel tempo libero sviluppo il framework open source next-vibe e la chat IA unbottled.ai.",
    ctaChat: "Chiedi al mio assistente",
    ctaEmail: "Scrivimi",
    photoAlt: "Max in piedi su una roccia sopra un lago di montagna",
    facts: {
      since: "Nell'informatica dal 2012",
      place: "Vive in Germania",
      openSource: "next-vibe è open source",
    },
  },
  now: {
    label: "Oggi",
    title: "Sviluppatore full stack in pcvisit",
    period: "Da luglio 2026",
    intro:
      "pcvisit sviluppa software per il desktop remoto e l'assistenza a distanza. Il mio compito: preparare tutto all'uso con l'IA, dal lavoro quotidiano degli sviluppatori fino al prodotto.",
    items: {
      cli: {
        title: "Un'unica CLI e un server MCP per gli strumenti di sviluppo",
        body: "Per pcvisit ho fatto un fork del livello CLI e MCP di next-vibe. Oggi copre quasi tutti i nostri strumenti: code review su Bitbucket, flussi Jira e Confluence. Linting e controllo dei tipi passano da vibe checker, e con vibe ai-run Claude può passare il lavoro a Codex.",
      },
      website: {
        title: "Il sito aziendale su next-vibe",
        body: "Ho portato le parti web di pcvisit.de su next-vibe. Per convincere il marketing ho costruito un page builder che scrive JSX da zero. Nel frattempo hanno smesso di usarlo: ora creano le pagine scrivendo prompt a ChatGPT desktop.",
      },
      dashboard: {
        title: "Una dashboard che ti dice cosa fare dopo",
        body: "Riunisce Jira, Bitbucket e altre fonti in un'unica vista per ogni sviluppatore. In lavorazione: avviare un agente direttamente da un task.",
      },
      pipelines: {
        title: "Pipeline di build e flussi di sviluppo",
        body: "Ho preso in mano molte pipeline di build e affronto uno per uno i flussi di sviluppo che ci fanno perdere tempo.",
      },
      agents: {
        title: "Prossimo passo: agenti sul desktop remoto",
        body: "Prima un server MCP, così gli agenti possono lavorare dentro le sessioni pcvisit. Poi, molto probabilmente, un agente IA tutto di pcvisit.",
      },
    },
  },
  projects: {
    label: "Progetti personali",
    title: "Cosa costruisco nel tempo libero",
    nextVibe: {
      name: "next-vibe",
      tagline: "Framework TypeScript open source",
      body: "Una sola definizione di endpoint diventa pagina web, comando CLI, tool MCP, tool per l'IA, schermata nativa e cron job. Nato nel 2023. Questo sito gira su un suo fork alleggerito.",
      meta: "MIT + GPL-3.0 per il core del framework",
      link: "Codice sorgente su GitHub",
    },
    unbottled: {
      name: "unbottled.ai",
      tagline: "Chat IA senza censura",
      body: "Modelli mainstream, aperti e senza censura in un'unica chat, e ogni utente sceglie il proprio livello di filtro. Costruita su next-vibe, online dal 2025. L'assistente di questa pagina risponde tramite la sua API.",
      meta: "Online dal 2025",
      link: "Apri unbottled.ai",
    },
    checker: {
      name: "vibe checker",
      tagline: "Controllo qualità rigoroso per TypeScript",
      body: "Controllo dei tipi, oxlint e formattazione in un solo comando con un solo riepilogo. Vieta any, unknown e i cast di tipo. È su npm come @next-vibe/checker e controlla anche questo sito.",
      meta: "npm: @next-vibe/checker",
      link: "Vedi su npm",
    },
    octane: {
      name: "Octane",
      tagline: "Piattaforma per strategie di trading",
      body: "Bot di trading open source con un editor di strategie a blocchi, backtesting su tutti i core della CPU e trading dal vivo su molti exchange tramite CCXT. Le sue pipeline di dati hanno definito il modo in cui next-vibe gestisce le serie temporali.",
      meta: "Python, React",
      link: "Codice sorgente su GitHub",
    },
  },
  path: {
    label: "Percorso",
    title: "Dall'officina delle supercar agli strumenti per l'IA",
    intro:
      "Apprendistato da meccatronico auto, due aziende informatiche fondate e vendute, team lead in Samsung e Sovendus, poi a tempo pieno sul mio framework.",
    jobs: {
      pcvisit: {
        period: "Da lug. 2026",
        role: "Sviluppatore full stack",
        org: "pcvisit",
        body: "Strumenti IA, CLI e MCP, migrazione del sito su next-vibe, dashboard per sviluppatori, pipeline di build.",
      },
      founder: {
        period: "Da ott. 2025 a giu. 2026",
        role: "Fondatore a tempo pieno",
        org: "next-vibe e unbottled.ai",
        body: "Definisco architettura e pattern e controllo ogni modifica. Gran parte dell'implementazione la scrivono gli agenti IA. Entrambi i progetti sono ancora attivi.",
      },
      sovendus: {
        period: "Da set. 2023 a ott. 2025",
        role: "Team lead integrazioni",
        org: "Sovendus",
        body: "Ho costruito il developer hub, un tester di integrazione self-service e oltre 20 plugin (Shopify, Magento, Shopware, Flutter, Swift, Kotlin e altri) da un'unica codebase. Con il tester i partner risolvevano da soli circa il 90% dei problemi di integrazione.",
      },
      freelance: {
        period: "Dal 2019",
        role: "Sviluppatore freelance",
        org: "a42",
        body: "Progetti per clienti accanto al lavoro dipendente, più prodotti miei: Octane, leadThing.dev (un'unica API per oltre 20 piattaforme di newsletter) e anywhere-widgets (un unico motore di widget per oltre 20 piattaforme). Le idee migliori sono finite in next-vibe.",
      },
      samsung: {
        period: "Da set. 2018 a set. 2020",
        role: "Business support engineer, team lead",
        org: "Samsung Svizzera",
        body: "Ho guidato il supporto tecnico business in Svizzera, tra subappaltatori e team internazionali. Gestivo le escalation dei clienti enterprise e ho sistemato i processi che rallentavano i tempi di risposta.",
      },
      netsepp: {
        period: "Dal 2016 al 2019",
        role: "Co-fondatore, responsabile supporto tecnico",
        org: "netsepp KG, Hallein",
        body: "Azienda di assistenza informatica cresciuta dalle riparazioni a domicilio alla consulenza IT, con un team di cinque persone. Venduta nel 2019, è ancora attiva.",
      },
      expertService: {
        period: "Dal 2012 al 2016",
        role: "Co-fondatore, responsabile supporto tecnico",
        org: "expert-service.at, Salisburgo",
        body: "La mia prima azienda: riparazioni di telefoni, portatili e stampanti, un team di cinque persone, Odoo come ERP e cassa. Venduta nel 2016, oggi continua come notebook-repair-corner.at.",
      },
    },
    education: {
      title: "Formazione",
      apprenticeship: {
        period: "Dal 2007 al 2011",
        title: "Apprendistato da meccatronico auto",
        org: "Karner & Grossegger, Salisburgo",
        body: "Officina per Ferrari, Maserati, Aston Martin e Bentley. Diagnostica e installazione di elettronica aggiuntiva, più l'informatica dell'officina.",
      },
      military: {
        period: "2011",
        title: "Servizio militare",
        org: "Salisburgo, Austria",
      },
      school: {
        period: "Dal 2006 al 2007",
        title: "Scuola politecnica, indirizzo elettrotecnico",
        org: "Neumarkt",
      },
    },
  },
  chat: {
    label: "Chiedi",
    title: "Chiedi al mio assistente",
    intro:
      "Conosce tutto ciò che trovi in questa pagina: il mio lavoro in pcvisit, next-vibe, unbottled.ai e il mio percorso. Per tutto il resto, scrivimi.",
    privacy:
      "Le chat restano in questo browser. Ogni messaggio va all'API di unbottled.ai, che scrive la risposta. Questo server non salva nulla.",
    placeholder: "Chiedi del mio lavoro, dei miei progetti o del mio percorso",
    send: "Invia",
    stop: "Ferma",
    newChat: "Nuova chat",
    deleteChat: "Elimina questa chat",
    chats: "Chat",
    showChats: "Mostra le chat",
    hideChats: "Chiudi l'elenco",
    noChats: "Qui compaiono le tue chat. Restano in questo browser.",
    assistantName: "Assistente del sito",
    greeting: "Ciao, rispondo alle domande su Max.",
    greetingBody:
      "Il suo lavoro in pcvisit, next-vibe, unbottled.ai e il suo percorso. Scegli una domanda o fai la tua.",
    thinking: "Sta pensando",
    thoughtFor: "Ha pensato {{seconds}} s",
    copy: "Copia",
    copied: "Copiato",
    retry: "Riprova",
    edit: "Modifica",
    save: "Invia di nuovo",
    cancel: "Annulla",
    stopped: "Interrotto.",
    stoppedEmpty: "Interrotto prima che arrivasse la risposta.",
    cutOff:
      "La risposta ha raggiunto il limite di lunghezza. Chiedi il resto con un nuovo messaggio.",
    interrupted: "La connessione è caduta a metà risposta. Riprova.",
    composerHint: "Invio per inviare, Maiusc+Invio per andare a capo",
    untitled: "Nuova chat",
    you: "Tu",
    assistant: "Assistente",
    writing: "Sta scrivendo",
    emailInstead: "Meglio via email",
    suggestions: {
      pcvisit: "Di cosa ti occupi in pcvisit?",
      nextVibe: "Cos'è next-vibe?",
      agents: "Come lavori con gli agenti IA?",
      start: "Come finisce un meccanico nel mondo del software?",
    },
    errors: {
      offline:
        "L'assistente al momento non è raggiungibile. Scrivimi una email e ti rispondo io.",
      rateLimited: "Tante domande in poco tempo. Riprova tra qualche minuto.",
      busy: "In questo momento lo stanno usando in tanti. Riprova tra un minuto.",
      upstream: "Stavolta l'assistente non è riuscito a rispondere. Riprova.",
      stalled: "La risposta non arriva più. Riprova.",
    },
    endpoint: {
      title: "Chiedi all'assistente del sito",
      description:
        "Invia in streaming una risposta sul lavoro, sui progetti e sul percorso di Max. La conversazione viene inviata a ogni richiesta e non viene salvato nulla.",
      tag: "Sito",
      fields: {
        messages: "Conversazione finora, dal messaggio più vecchio",
      },
      success: {
        title: "Risposta in streaming",
        description:
          "Un evento JSON per riga: ragionamento, testo della risposta, poi fine o errore.",
      },
      errorTypes: {
        validation: {
          title: "Conversazione non valida",
          description:
            "I messaggi devono alternarsi, finire con una domanda e rispettare i limiti di lunghezza.",
        },
        network: {
          title: "Errore di rete",
          description: "La richiesta non ha raggiunto il server.",
        },
        unauthorized: {
          title: "Non autenticato",
          description: "Non usato: l'assistente è pubblico.",
        },
        forbidden: {
          title: "Accesso negato",
          description: "Non usato: l'assistente è pubblico.",
        },
        notFound: {
          title: "Non trovato",
          description: "La lingua indicata nell'URL non è supportata.",
        },
        server: {
          title: "Assistente non disponibile",
          description:
            "Nessuna chiave API configurata, oppure unbottled.ai ha restituito un errore.",
        },
        unknown: {
          title: "Errore sconosciuto",
          description: "Si è verificato un problema imprevisto.",
        },
        unsaved: {
          title: "Modifiche non salvate",
          description: "Non usato: sul server non viene salvato nulla.",
        },
        conflict: {
          title: "Troppe richieste",
          description:
            "È stato raggiunto il limite per visitatore o quello dell'intero sito.",
        },
      },
    },
  },
  footer: {
    contact: "Contatti",
    email: "Email",
    builtWith:
      "Questo sito gira su un fork alleggerito di next-vibe: Next.js, nessun database, chat tramite l'API di unbottled.ai.",
    rights: "© {{year}} Max Brandstätter",
  },
};

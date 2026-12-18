import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Max Brandstätter: programista full stack, twórca next-vibe",
    description:
      "Programista full stack w pcvisit. Dbam o to, żeby z oprogramowania do zdalnej pomocy technicznej mogli korzystać agenci AI. Po godzinach tworzę open source'owy framework next-vibe i nieocenzurowany czat AI unbottled.ai.",
  },
  nav: {
    name: "Max Brandstätter",
    skip: "Przejdź do treści",
    now: "Teraz",
    projects: "Projekty",
    path: "Droga",
    chat: "Zapytaj",
    language: "Język",
    themeToggle: "Przełącz między jasnym a ciemnym motywem",
  },
  hero: {
    kicker: "Programista full stack",
    title: "Sprawiam, że z oprogramowania mogą korzystać agenci AI.",
    lead: "Od lipca 2026 pracuję w pcvisit, firmie, która tworzy oprogramowanie do zdalnego pulpitu i zdalnej pomocy technicznej. Buduję tam narzędzia, dzięki którym agenci wykonują prawdziwą robotę. Po godzinach rozwijam open source'owy framework next-vibe i czat AI unbottled.ai.",
    ctaChat: "Zapytaj mojego asystenta",
    ctaEmail: "Napisz do mnie",
    photoAlt: "Max stoi na skale nad górskim jeziorem",
    facts: {
      since: "W IT od 2012 roku",
      place: "Mieszka w Niemczech",
      openSource: "next-vibe jest open source",
    },
  },
  now: {
    label: "Teraz",
    title: "Programista full stack w pcvisit",
    period: "Od lipca 2026",
    intro:
      "pcvisit tworzy oprogramowanie do zdalnego pulpitu i zdalnej pomocy technicznej. Moje zadanie: przygotować to wszystko do pracy z AI, od codziennej pracy programistów po sam produkt.",
    items: {
      cli: {
        title: "Jedno CLI i jeden serwer MCP dla narzędzi deweloperskich",
        body: "Dla pcvisit zrobiłem fork warstwy CLI i MCP z next-vibe. Obsługuje dziś prawie wszystkie nasze narzędzia: code review w Bitbucket, procesy w Jira i Confluence. Linting i sprawdzanie typów idą przez vibe checker, a dzięki vibe ai-run Claude może przekazywać zadania do Codex.",
      },
      website: {
        title: "Strona firmowa na next-vibe",
        body: "Webowe części pcvisit.de przeniosłem na next-vibe. Żeby przekonać marketing, zbudowałem page builder, który pisze JSX od zera. Dziś już go nie używają: strony powstają z promptów wpisanych w ChatGPT na desktopie.",
      },
      dashboard: {
        title: "Dashboard, który podpowiada, co robić dalej",
        body: "Zbiera dane z Jira, Bitbucket i innych źródeł w jednym widoku dla każdego programisty. W budowie: uruchamianie agenta prosto z zadania.",
      },
      pipelines: {
        title: "Pipeline'y buildów i procesy deweloperskie",
        body: "Przejąłem wiele pipeline'ów buildów i po kolei biorę na warsztat każdy proces, który zabiera nam czas.",
      },
      agents: {
        title: "Następny krok: agenci na zdalnym pulpicie",
        body: "Najpierw serwer MCP, żeby agenci mogli pracować w sesjach pcvisit. Potem najpewniej własny agent AI od pcvisit.",
      },
    },
  },
  projects: {
    label: "Własne projekty",
    title: "Co buduję po godzinach",
    nextVibe: {
      name: "next-vibe",
      tagline: "Open source'owy framework w TypeScript",
      body: "Z jednej definicji endpointu powstaje strona WWW, komenda CLI, narzędzie MCP, narzędzie dla AI, ekran aplikacji natywnej i zadanie cron. Rozwijany od 2023 roku. Ta strona działa na jego odchudzonym forku.",
      meta: "MIT + GPL-3.0 dla rdzenia frameworka",
      link: "Kod źródłowy na GitHubie",
    },
    unbottled: {
      name: "unbottled.ai",
      tagline: "Nieocenzurowany czat AI",
      body: "Popularne, otwarte i nieocenzurowane modele w jednym czacie. Poziom filtrowania każdy ustawia sam. Zbudowany na next-vibe, działa od 2025 roku. Asystent na tej stronie odpowiada przez jego API.",
      meta: "Działa od 2025 roku",
      link: "Otwórz unbottled.ai",
    },
    checker: {
      name: "vibe checker",
      tagline: "Rygorystyczna kontrola jakości kodu TypeScript",
      body: "Sprawdzanie typów, oxlint i formatowanie w jednej komendzie z jednym podsumowaniem. Zakazuje any, unknown i rzutowania typów. Dostępny w npm jako @next-vibe/checker, sprawdza też tę stronę.",
      meta: "npm: @next-vibe/checker",
      link: "Zobacz w npm",
    },
    octane: {
      name: "Octane",
      tagline: "Platforma do strategii tradingowych",
      body: "Open source'owy bot tradingowy z edytorem strategii składanych z bloków, backtestami na wszystkich rdzeniach procesora i handlem na żywo na wielu giełdach przez CCXT. To na jego potokach danych wzorowałem obsługę szeregów czasowych w next-vibe.",
      meta: "Python, React",
      link: "Kod źródłowy na GitHubie",
    },
  },
  path: {
    label: "Droga",
    title: "Z warsztatu supersamochodów do narzędzi AI",
    intro:
      "Nauka zawodu mechatronika samochodowego, dwie firmy IT założone i sprzedane, prowadzenie zespołów w firmach Samsung i Sovendus, a potem pełny etat przy własnym frameworku.",
    jobs: {
      pcvisit: {
        period: "Od lipca 2026",
        role: "Programista full stack",
        org: "pcvisit",
        body: "Narzędzia AI, CLI i MCP, przeniesienie strony na next-vibe, dashboard dla programistów, pipeline'y buildów.",
      },
      founder: {
        period: "Od października 2025 do czerwca 2026",
        role: "Założyciel na pełen etat",
        org: "next-vibe i unbottled.ai",
        body: "Wyznaczam architekturę i wzorce, sprawdzam każdą zmianę. Większość kodu piszą agenci AI. Oba projekty działają dalej.",
      },
      sovendus: {
        period: "Od września 2023 do października 2025",
        role: "Lider zespołu integracji",
        org: "Sovendus",
        body: "Zbudowałem developer hub, samoobsługowy tester integracji i ponad 20 wtyczek (Shopify, Magento, Shopware, Flutter, Swift, Kotlin i inne) z jednej wspólnej bazy kodu. Dzięki testerowi partnerzy sami rozwiązywali około 90% problemów z integracją.",
      },
      freelance: {
        period: "Od 2019",
        role: "Programista freelancer",
        org: "a42",
        body: "Projekty dla klientów obok etatu i własne produkty: Octane, leadThing.dev (jedno API dla ponad 20 platform newsletterowych) i anywhere-widgets (jeden silnik widżetów na ponad 20 platformach). Najlepsze pomysły z nich trafiły do next-vibe.",
      },
      samsung: {
        period: "Od września 2018 do września 2020",
        role: "Business support engineer, lider zespołu",
        org: "Samsung Szwajcaria",
        body: "Prowadziłem szwajcarski zespół wsparcia technicznego dla firm, razem z podwykonawcami i zespołami z całego świata. Brałem na siebie eskalacje klientów korporacyjnych i naprawiłem procesy, przez które odpowiedzi trwały za długo.",
      },
      netsepp: {
        period: "Od 2016 do 2019",
        role: "Współzałożyciel, szef wsparcia technicznego",
        org: "netsepp KG, Hallein",
        body: "Firma IT, która wyrosła z napraw u klientów w domu na doradztwo IT z pięcioosobowym zespołem. Sprzedana w 2019 roku, działa do dziś.",
      },
      expertService: {
        period: "Od 2012 do 2016",
        role: "Współzałożyciel, szef wsparcia technicznego",
        org: "expert-service.at, Salzburg",
        body: "Moja pierwsza firma: naprawy telefonów, laptopów i drukarek, pięcioosobowy zespół, Odoo jako ERP i system kasowy. Sprzedana w 2016 roku, dziś działa jako notebook-repair-corner.at.",
      },
    },
    education: {
      title: "Wykształcenie",
      apprenticeship: {
        period: "Od 2007 do 2011",
        title: "Nauka zawodu: mechatronik samochodowy",
        org: "Karner & Grossegger, Salzburg",
        body: "Warsztat dla Ferrari, Maserati, Aston Martin i Bentley. Diagnostyka i doposażanie aut w elektronikę, do tego cała informatyka warsztatu.",
      },
      military: {
        period: "2011",
        title: "Służba wojskowa",
        org: "Salzburg, Austria",
      },
      school: {
        period: "Od 2006 do 2007",
        title: "Szkoła politechniczna, profil elektrotechniczny",
        org: "Neumarkt",
      },
    },
  },
  chat: {
    label: "Zapytaj",
    title: "Zapytaj mojego asystenta",
    intro:
      "Zna wszystko, co jest na tej stronie: moją pracę w pcvisit, next-vibe, unbottled.ai i moją dotychczasową drogę. W innych sprawach napisz do mnie maila.",
    privacy:
      "Czaty zostają w tej przeglądarce. Każda wiadomość trafia do API unbottled.ai, które pisze odpowiedź. Ten serwer niczego nie zapisuje.",
    placeholder: "Zapytaj o moją pracę, projekty albo doświadczenie",
    send: "Wyślij",
    stop: "Zatrzymaj",
    newChat: "Nowy czat",
    deleteChat: "Usuń ten czat",
    chats: "Czaty",
    showChats: "Pokaż czaty",
    hideChats: "Zamknij listę czatów",
    noChats: "Tu pojawią się Twoje czaty. Zostają w tej przeglądarce.",
    assistantName: "Asystent strony",
    greeting: "Cześć, odpowiadam na pytania o Maxa.",
    greetingBody:
      "O jego pracy w pcvisit, next-vibe, unbottled.ai i dotychczasowej drodze. Wybierz pytanie albo zadaj własne.",
    thinking: "Myśli",
    thoughtFor: "Myślał {{seconds}} s",
    copy: "Kopiuj",
    copied: "Skopiowano",
    retry: "Spróbuj ponownie",
    edit: "Edytuj",
    save: "Wyślij ponownie",
    cancel: "Anuluj",
    stopped: "Zatrzymano.",
    stoppedEmpty: "Zatrzymano, zanim pojawiła się odpowiedź.",
    cutOff:
      "Odpowiedź doszła do limitu długości. Poproś o resztę w kolejnym pytaniu.",
    interrupted:
      "Połączenie urwało się w trakcie odpowiedzi. Spróbuj jeszcze raz.",
    composerHint: "Enter wysyła, Shift+Enter dodaje nową linię",
    untitled: "Nowy czat",
    you: "Ty",
    assistant: "Asystent",
    writing: "Pisze",
    emailInstead: "Wolę napisać maila",
    suggestions: {
      pcvisit: "Czym zajmujesz się w pcvisit?",
      nextVibe: "Czym jest next-vibe?",
      agents: "Jak pracujesz z agentami AI?",
      start: "Jak mechanik samochodowy trafił do programowania?",
    },
    errors: {
      offline:
        "Asystent jest teraz niedostępny. Napisz do mnie maila, odpowiem osobiście.",
      rateLimited:
        "Sporo pytań w krótkim czasie. Spróbuj ponownie za kilka minut.",
      busy: "Właśnie pyta bardzo dużo osób naraz. Spróbuj za minutę.",
      upstream: "Tym razem nie udało się odpowiedzieć. Spróbuj jeszcze raz.",
      stalled: "Odpowiedź przestała dochodzić. Spróbuj jeszcze raz.",
    },
    endpoint: {
      title: "Zapytaj asystenta strony",
      description:
        "Strumieniuje odpowiedź o pracy, projektach i doświadczeniu Maxa. Cała rozmowa idzie z każdym zapytaniem, nic nie jest zapisywane.",
      tag: "Strona",
      fields: {
        messages: "Dotychczasowa rozmowa, od najstarszej wiadomości",
      },
      success: {
        title: "Odpowiedź w trakcie strumieniowania",
        description:
          "Jedno zdarzenie JSON na linię: rozumowanie, tekst odpowiedzi, potem koniec albo błąd.",
      },
      errorTypes: {
        validation: {
          title: "Nieprawidłowa rozmowa",
          description:
            "Wiadomości muszą się przeplatać, kończyć pytaniem i mieścić w limitach długości.",
        },
        network: {
          title: "Błąd sieci",
          description: "Zapytanie nie dotarło do serwera.",
        },
        unauthorized: {
          title: "Brak autoryzacji",
          description: "Nieużywane: asystent jest publiczny.",
        },
        forbidden: {
          title: "Brak dostępu",
          description: "Nieużywane: asystent jest publiczny.",
        },
        notFound: {
          title: "Nie znaleziono",
          description: "Język podany w adresie URL nie jest obsługiwany.",
        },
        server: {
          title: "Asystent niedostępny",
          description:
            "Brak skonfigurowanego klucza API albo błąd po stronie unbottled.ai.",
        },
        unknown: {
          title: "Nieznany błąd",
          description: "Coś poszło nie tak.",
        },
        unsaved: {
          title: "Niezapisane zmiany",
          description: "Nieużywane: na serwerze nic się nie zapisuje.",
        },
        conflict: {
          title: "Za dużo zapytań",
          description:
            "Osiągnięto limit dla jednego odwiedzającego albo dla całej strony.",
        },
      },
    },
  },
  footer: {
    contact: "Kontakt",
    email: "E-mail",
    builtWith:
      "Ta strona działa na odchudzonym forku next-vibe: Next.js, bez bazy danych, czat przez API unbottled.ai.",
    rights: "© {{year}} Max Brandstätter",
  },
};

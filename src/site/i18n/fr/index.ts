import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Max Brandstätter : développeur full stack, créateur de next-vibe",
    description:
      "Développeur full stack chez pcvisit, où je rends les logiciels d'assistance à distance utilisables par des agents IA. Créateur du framework open source next-vibe et du chat IA non censuré unbottled.ai.",
  },
  nav: {
    name: "Max Brandstätter",
    skip: "Aller au contenu",
    now: "En ce moment",
    projects: "Projets",
    path: "Parcours",
    chat: "Questions",
    language: "Langue",
    themeToggle: "Passer du mode clair au mode sombre",
  },
  hero: {
    kicker: "Développeur full stack",
    title: "Je rends les logiciels utilisables par les agents IA.",
    lead: "Depuis juillet 2026, je travaille chez pcvisit, éditeur de logiciels de bureau à distance et d'assistance à distance. J'y construis les outils qui permettent aux agents d'accomplir un vrai travail. Sur mon temps libre, je développe le framework open source next-vibe et le chat IA unbottled.ai.",
    ctaChat: "Poser une question à mon assistant",
    ctaEmail: "M'écrire",
    photoAlt: "Max debout sur un rocher, au-dessus d'un lac de montagne",
    facts: {
      since: "Dans l'informatique depuis 2012",
      place: "Vit en Allemagne",
      openSource: "next-vibe est open source",
    },
  },
  now: {
    label: "En ce moment",
    title: "Développeur full stack chez pcvisit",
    period: "Depuis juillet 2026",
    intro:
      "pcvisit édite des logiciels de bureau à distance et d'assistance à distance. Mon rôle : tout préparer pour l'IA, du quotidien des développeurs jusqu'au produit.",
    items: {
      cli: {
        title: "Une seule CLI et un seul serveur MCP pour l'outillage dev",
        body: "Pour pcvisit, j'ai forké la couche CLI et MCP de next-vibe. Elle couvre aujourd'hui presque tout notre outillage : revues de code sur Bitbucket, workflows Jira et Confluence. Le lint et la vérification des types passent par vibe checker, et avec vibe ai-run, Claude peut confier du travail à Codex.",
      },
      website: {
        title: "Le site de l'entreprise sur next-vibe",
        body: "J'ai migré les parties web de pcvisit.de vers next-vibe. Pour convaincre le marketing, j'ai construit un page builder qui écrit du JSX de zéro. Ils ne s'en servent plus : ils créent désormais leurs pages en donnant leurs consignes à ChatGPT sur desktop.",
      },
      dashboard: {
        title: "Un tableau de bord qui dit quoi faire ensuite",
        body: "Il réunit Jira, Bitbucket et d'autres sources dans une vue propre à chaque développeur. En cours : lancer un agent directement depuis une tâche.",
      },
      pipelines: {
        title: "Pipelines de build et workflows de développement",
        body: "J'ai repris une bonne partie des pipelines de build, et je m'attaque à chaque workflow qui nous fait perdre du temps.",
      },
      agents: {
        title: "Prochaine étape : des agents sur le bureau à distance",
        body: "D'abord un serveur MCP pour que les agents puissent travailler dans les sessions pcvisit. Ensuite, très probablement, un agent IA maison signé pcvisit.",
      },
    },
  },
  projects: {
    label: "Projets perso",
    title: "Ce que je construis sur mon temps libre",
    nextVibe: {
      name: "next-vibe",
      tagline: "Framework TypeScript open source",
      body: "Une seule définition d'endpoint devient une page web, une commande CLI, un outil MCP, un outil pour l'IA, un écran natif et une tâche cron. Lancé en 2023. Ce site tourne sur un fork allégé du framework.",
      meta: "MIT + GPL-3.0 pour le cœur du framework",
      link: "Code source sur GitHub",
    },
    unbottled: {
      name: "unbottled.ai",
      tagline: "Chat IA non censuré",
      body: "Des modèles grand public, ouverts et non censurés réunis dans un seul chat. Chacun choisit son niveau de filtrage. Construit sur next-vibe, en ligne depuis 2025. L'assistant de cette page répond via son API.",
      meta: "En ligne depuis 2025",
      link: "Ouvrir unbottled.ai",
    },
    checker: {
      name: "vibe checker",
      tagline: "Contrôle qualité strict pour TypeScript",
      body: "Vérification des types, oxlint et formatage en une seule commande, avec un seul récapitulatif. Il interdit any, unknown et les casts de type. Publié sur npm sous le nom @next-vibe/checker, il vérifie aussi ce site.",
      meta: "npm : @next-vibe/checker",
      link: "Voir sur npm",
    },
    octane: {
      name: "Octane",
      tagline: "Plateforme de stratégies de trading",
      body: "Bot de trading open source avec un éditeur de stratégies par blocs, du backtesting sur tous les cœurs du processeur et du trading en direct sur de nombreuses plateformes d'échange via CCXT. Ses pipelines de données ont inspiré la gestion des séries temporelles dans next-vibe.",
      meta: "Python, React",
      link: "Code source sur GitHub",
    },
  },
  path: {
    label: "Parcours",
    title: "De l'atelier de supercars aux outils IA",
    intro:
      "Apprentissage en mécatronique automobile, deux sociétés informatiques créées puis revendues, chef d'équipe chez Samsung et Sovendus, puis à plein temps sur mon propre framework.",
    jobs: {
      pcvisit: {
        period: "Depuis juil. 2026",
        role: "Développeur full stack",
        org: "pcvisit",
        body: "Outillage IA, CLI et MCP, migration du site vers next-vibe, tableau de bord dev, pipelines de build.",
      },
      founder: {
        period: "D'oct. 2025 à juin 2026",
        role: "Fondateur à plein temps",
        org: "next-vibe et unbottled.ai",
        body: "Je définis l'architecture et les conventions, et je relis chaque modification. Les agents IA écrivent l'essentiel du code. Les deux projets continuent de tourner.",
      },
      sovendus: {
        period: "De sept. 2023 à oct. 2025",
        role: "Chef d'équipe intégration",
        org: "Sovendus",
        body: "J'ai construit le developer hub, un testeur d'intégration en libre-service et plus de 20 plugins (Shopify, Magento, Shopware, Flutter, Swift, Kotlin et d'autres) à partir d'une seule base de code. Grâce au testeur, les partenaires réglaient seuls environ 90 % de leurs problèmes d'intégration.",
      },
      freelance: {
        period: "Depuis 2019",
        role: "Développeur freelance",
        org: "a42",
        body: "Des missions clients en parallèle de mes postes, et mes propres produits : Octane, leadThing.dev (une seule API pour plus de 20 plateformes de newsletter) et anywhere-widgets (un moteur de widgets pour plus de 20 plateformes). Leurs meilleures idées ont fini dans next-vibe.",
      },
      samsung: {
        period: "De sept. 2018 à sept. 2020",
        role: "Business support engineer, chef d'équipe",
        org: "Samsung Suisse",
        body: "J'ai dirigé le support technique entreprises en Suisse, avec des sous-traitants et des équipes internationales. Je prenais en charge les escalades des grands comptes et j'ai corrigé les processus qui ralentissaient les réponses.",
      },
      netsepp: {
        period: "De 2016 à 2019",
        role: "Cofondateur, responsable du support technique",
        org: "netsepp KG, Hallein",
        body: "Société de services informatiques, passée du dépannage chez les particuliers au conseil IT avec une équipe de cinq personnes. Revendue en 2019, toujours en activité.",
      },
      expertService: {
        period: "De 2012 à 2016",
        role: "Cofondateur, responsable du support technique",
        org: "expert-service.at, Salzbourg",
        body: "Ma première entreprise : réparation de téléphones, d'ordinateurs portables et d'imprimantes, une équipe de cinq, Odoo pour l'ERP et la caisse. Revendue en 2016, elle existe toujours sous le nom notebook-repair-corner.at.",
      },
    },
    education: {
      title: "Formation",
      apprenticeship: {
        period: "De 2007 à 2011",
        title: "Apprentissage en mécatronique automobile",
        org: "Karner & Grossegger, Salzbourg",
        body: "Atelier Ferrari, Maserati, Aston Martin et Bentley. Diagnostic et ajout d'équipements électroniques, plus l'informatique de l'atelier.",
      },
      military: {
        period: "2011",
        title: "Service militaire",
        org: "Salzbourg, Autriche",
      },
      school: {
        period: "De 2006 à 2007",
        title: "Année d'orientation professionnelle, filière électrotechnique",
        org: "Neumarkt",
      },
    },
  },
  chat: {
    label: "Questions",
    title: "Pose ta question à mon assistant",
    intro:
      "Il connaît tout ce qui figure sur cette page : mon travail chez pcvisit, next-vibe, unbottled.ai et mon parcours. Pour le reste, écris-moi.",
    privacy:
      "Les conversations restent dans ce navigateur. Chaque message part vers l'API d'unbottled.ai, qui rédige la réponse. Ce serveur ne conserve rien.",
    placeholder: "Une question sur mon travail, mes projets ou mon parcours ?",
    send: "Envoyer",
    stop: "Arrêter",
    newChat: "Nouvelle conversation",
    deleteChat: "Supprimer cette conversation",
    chats: "Conversations",
    showChats: "Afficher les conversations",
    hideChats: "Fermer la liste",
    noChats:
      "Tes conversations apparaissent ici. Elles restent dans ce navigateur.",
    assistantName: "Assistant du site",
    greeting: "Salut, je réponds aux questions sur Max.",
    greetingBody:
      "Son travail chez pcvisit, next-vibe, unbottled.ai et son parcours. Choisis une question ou pose la tienne.",
    thinking: "Réflexion",
    thoughtFor: "A réfléchi {{seconds}} s",
    copy: "Copier",
    copied: "Copié",
    retry: "Réessayer",
    edit: "Modifier",
    save: "Renvoyer",
    cancel: "Annuler",
    stopped: "Arrêté.",
    stoppedEmpty: "Arrêté avant le début de la réponse.",
    cutOff:
      "La réponse a atteint la limite de longueur. Demande la suite dans un nouveau message.",
    interrupted: "La connexion a coupé en pleine réponse. Réessaie.",
    composerHint: "Entrée pour envoyer, Maj+Entrée pour aller à la ligne",
    untitled: "Nouvelle conversation",
    you: "Toi",
    assistant: "Assistant",
    writing: "Rédige",
    emailInstead: "Plutôt par e-mail",
    suggestions: {
      pcvisit: "Que fais-tu chez pcvisit ?",
      nextVibe: "C'est quoi, next-vibe ?",
      agents: "Comment travailles-tu avec des agents IA ?",
      start: "Comment passe-t-on de la mécanique auto au logiciel ?",
    },
    errors: {
      offline:
        "L'assistant est hors ligne pour le moment. Écris-moi, je te répondrai moi-même.",
      rateLimited:
        "Ça fait beaucoup de questions en peu de temps. Réessaie dans quelques minutes.",
      busy: "Beaucoup de monde pose des questions en ce moment. Réessaie dans une minute.",
      upstream: "L'assistant n'a pas pu répondre cette fois. Réessaie.",
      stalled: "La réponse n'arrive plus. Réessaie.",
    },
    endpoint: {
      title: "Interroger l'assistant du site",
      description:
        "Renvoie en streaming une réponse sur le travail, les projets et le parcours de Max. La conversation est envoyée à chaque requête, rien n'est conservé.",
      tag: "Site",
      fields: {
        messages:
          "Conversation jusqu'ici, du message le plus ancien au plus récent",
      },
      success: {
        title: "Réponse en streaming",
        description:
          "Un événement JSON par ligne : réflexion, texte de la réponse, puis fin ou erreur.",
      },
      errorTypes: {
        validation: {
          title: "Conversation invalide",
          description:
            "Les messages doivent alterner, se terminer par une question et respecter les limites de longueur.",
        },
        network: {
          title: "Erreur réseau",
          description: "La requête n'a pas atteint le serveur.",
        },
        unauthorized: {
          title: "Non authentifié",
          description: "Non utilisé : l'assistant est public.",
        },
        forbidden: {
          title: "Accès refusé",
          description: "Non utilisé : l'assistant est public.",
        },
        notFound: {
          title: "Introuvable",
          description:
            "La langue indiquée dans l'URL n'est pas prise en charge.",
        },
        server: {
          title: "Assistant indisponible",
          description:
            "Aucune clé API n'est configurée, ou unbottled.ai a renvoyé une erreur.",
        },
        unknown: {
          title: "Erreur inconnue",
          description: "Un problème inattendu est survenu.",
        },
        unsaved: {
          title: "Modifications non enregistrées",
          description: "Non utilisé : rien n'est enregistré sur le serveur.",
        },
        conflict: {
          title: "Trop de requêtes",
          description:
            "La limite par visiteur ou pour l'ensemble du site est atteinte.",
        },
      },
    },
  },
  footer: {
    contact: "Contact",
    email: "E-mail",
    builtWith:
      "Ce site tourne sur un fork allégé de next-vibe : Next.js, pas de base de données, chat via l'API d'unbottled.ai.",
    rights: "© {{year}} Max Brandstätter",
  },
};

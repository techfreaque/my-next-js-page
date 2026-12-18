import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Max Brandstätter: desarrollador full stack, creador de next-vibe",
    description:
      "Desarrollador full stack en pcvisit, donde preparo software de soporte remoto para que lo usen agentes de IA. Creador del framework de código abierto next-vibe y del chat de IA sin censura unbottled.ai.",
  },
  nav: {
    name: "Max Brandstätter",
    skip: "Ir al contenido",
    now: "Ahora",
    projects: "Proyectos",
    path: "Trayectoria",
    chat: "Pregunta",
    language: "Idioma",
    themeToggle: "Cambiar entre modo claro y oscuro",
  },
  hero: {
    kicker: "Desarrollador full stack",
    title: "Preparo el software para que lo usen agentes de IA.",
    lead: "Desde julio de 2026 trabajo en pcvisit, una empresa que desarrolla software de escritorio remoto y soporte a distancia. Allí creo las herramientas con las que los agentes hacen trabajo real. En mi tiempo libre desarrollo el framework de código abierto next-vibe y el chat de IA unbottled.ai.",
    ctaChat: "Pregúntale a mi asistente",
    ctaEmail: "Escríbeme",
    photoAlt: "Max de pie sobre una roca, encima de un lago de montaña",
    facts: {
      since: "En tecnología desde 2012",
      place: "Vive en Alemania",
      openSource: "next-vibe es de código abierto",
    },
  },
  now: {
    label: "Ahora",
    title: "Desarrollador full stack en pcvisit",
    period: "Desde julio de 2026",
    intro:
      "pcvisit desarrolla software de escritorio remoto y soporte a distancia. Mi trabajo: dejarlo todo listo para la IA, desde el día a día de los desarrolladores hasta el producto.",
    items: {
      cli: {
        title:
          "Una sola CLI y un servidor MCP para todas las herramientas de desarrollo",
        body: "Para pcvisit hice un fork de la capa CLI y MCP de next-vibe. Hoy cubre casi todas nuestras herramientas: revisiones de código en Bitbucket, flujos de Jira y Confluence. El linting y la comprobación de tipos pasan por vibe checker, y con vibe ai-run Claude puede pasarle tareas a Codex.",
      },
      website: {
        title: "La web de la empresa, sobre next-vibe",
        body: "Migré las partes web de pcvisit.de a next-vibe. Para convencer a marketing construí un page builder que escribe JSX desde cero. Ya no lo usan: ahora montan las páginas dándole instrucciones a ChatGPT en el escritorio.",
      },
      dashboard: {
        title: "Un panel que te dice qué hacer a continuación",
        body: "Reúne Jira, Bitbucket y otras fuentes en una sola vista para cada desarrollador. En desarrollo: lanzar un agente directamente desde una tarea.",
      },
      pipelines: {
        title: "Pipelines de build y flujos de desarrollo",
        body: "Me encargo de muchas de las pipelines de build y voy resolviendo, uno a uno, los flujos de desarrollo que nos hacen perder tiempo.",
      },
      agents: {
        title: "Lo siguiente: agentes en el escritorio remoto",
        body: "Primero un servidor MCP para que los agentes trabajen dentro de las sesiones de pcvisit. Lo más probable es que después llegue un agente de IA propio de pcvisit.",
      },
    },
  },
  projects: {
    label: "Proyectos propios",
    title: "Lo que construyo en mi tiempo libre",
    nextVibe: {
      name: "next-vibe",
      tagline: "Framework de TypeScript de código abierto",
      body: "Una sola definición de endpoint se convierte en página web, comando de CLI, herramienta MCP, herramienta de IA, pantalla nativa y tarea cron. Lo empecé en 2023. Esta web funciona sobre un fork ligero.",
      meta: "MIT + GPL-3.0 para el núcleo del framework",
      link: "Código fuente en GitHub",
    },
    unbottled: {
      name: "unbottled.ai",
      tagline: "Chat de IA sin censura",
      body: "Modelos convencionales, abiertos y sin censura en un mismo chat. Cada usuario decide cuánto filtrar. Construido sobre next-vibe, en línea desde 2025. El asistente de esta página responde a través de su API.",
      meta: "En línea desde 2025",
      link: "Abrir unbottled.ai",
    },
    checker: {
      name: "vibe checker",
      tagline: "Control de calidad estricto para TypeScript",
      body: "Comprobación de tipos, oxlint y formato en un solo comando con un solo resumen. Prohíbe any, unknown y las conversiones de tipo. Está en npm como @next-vibe/checker y también revisa esta web.",
      meta: "npm: @next-vibe/checker",
      link: "Ver en npm",
    },
    octane: {
      name: "Octane",
      tagline: "Plataforma de estrategias de trading",
      body: "Bot de trading de código abierto con un diseñador de estrategias por bloques, backtesting en todos los núcleos de la CPU y trading en vivo en muchos exchanges a través de CCXT. Sus pipelines de datos marcaron cómo next-vibe trabaja con series temporales.",
      meta: "Python, React",
      link: "Código fuente en GitHub",
    },
  },
  path: {
    label: "Trayectoria",
    title: "Del taller de superdeportivos a las herramientas de IA",
    intro:
      "Formación profesional en mecatrónica del automóvil, dos empresas de informática fundadas y vendidas, jefe de equipo en Samsung y Sovendus y, después, dedicación completa a mi propio framework.",
    jobs: {
      pcvisit: {
        period: "Desde jul. 2026",
        role: "Desarrollador full stack",
        org: "pcvisit",
        body: "Herramientas de IA, CLI y MCP, migración de la web a next-vibe, panel para desarrolladores, pipelines de build.",
      },
      founder: {
        period: "De oct. 2025 a jun. 2026",
        role: "Fundador a tiempo completo",
        org: "next-vibe y unbottled.ai",
        body: "Defino la arquitectura y los patrones y reviso cada cambio. Los agentes de IA escriben la mayor parte del código. Los dos proyectos siguen en marcha.",
      },
      sovendus: {
        period: "De sept. 2023 a oct. 2025",
        role: "Jefe del equipo de integración",
        org: "Sovendus",
        body: "Construí el developer hub, un probador de integraciones de autoservicio y más de 20 plugins (Shopify, Magento, Shopware, Flutter, Swift, Kotlin y otros) a partir de una sola base de código. Con el probador, los partners resolvían por su cuenta cerca del 90% de sus problemas de integración.",
      },
      freelance: {
        period: "Desde 2019",
        role: "Desarrollador freelance",
        org: "a42",
        body: "Proyectos para clientes en paralelo a mis empleos y productos propios: Octane, leadThing.dev (una sola API para más de 20 plataformas de newsletter) y anywhere-widgets (un motor de widgets para más de 20 plataformas). Sus mejores ideas acabaron en next-vibe.",
      },
      samsung: {
        period: "De sept. 2018 a sept. 2020",
        role: "Business support engineer, jefe de equipo",
        org: "Samsung Suiza",
        body: "Dirigí el equipo suizo de soporte técnico para empresas, coordinando subcontratistas y equipos de todo el mundo. Me ocupaba de las escalaciones de los grandes clientes y arreglé los procesos que alargaban los tiempos de respuesta.",
      },
      netsepp: {
        period: "De 2016 a 2019",
        role: "Cofundador, responsable de soporte técnico",
        org: "netsepp KG, Hallein",
        body: "Empresa de soporte informático que pasó de reparaciones a domicilio a consultoría IT con un equipo de cinco personas. Vendida en 2019 y todavía en activo.",
      },
      expertService: {
        period: "De 2012 a 2016",
        role: "Cofundador, responsable de soporte técnico",
        org: "expert-service.at, Salzburgo",
        body: "Mi primera empresa: reparación de teléfonos, computadoras portátiles e impresoras, un equipo de cinco, Odoo como ERP y punto de venta. Vendida en 2016, hoy sigue funcionando como notebook-repair-corner.at.",
      },
    },
    education: {
      title: "Formación",
      apprenticeship: {
        period: "De 2007 a 2011",
        title: "Formación profesional en mecatrónica del automóvil",
        org: "Karner & Grossegger, Salzburgo",
        body: "Taller de Ferrari, Maserati, Aston Martin y Bentley. Diagnóstico e instalación de electrónica adicional, además de la informática del taller.",
      },
      military: {
        period: "2011",
        title: "Servicio militar",
        org: "Salzburgo, Austria",
      },
      school: {
        period: "De 2006 a 2007",
        title: "Escuela politécnica, especialidad de electricidad",
        org: "Neumarkt",
      },
    },
  },
  chat: {
    label: "Pregunta",
    title: "Pregúntale a mi asistente",
    intro:
      "Sabe todo lo que aparece en esta página: mi trabajo en pcvisit, next-vibe, unbottled.ai y mi trayectoria. Para cualquier otra cosa, escríbeme.",
    privacy:
      "Los chats se quedan en este navegador. Cada mensaje va a la API de unbottled.ai, que escribe la respuesta. Este servidor no guarda nada.",
    placeholder: "Pregunta por mi trabajo, mis proyectos o mi trayectoria",
    send: "Enviar",
    stop: "Detener",
    newChat: "Nuevo chat",
    deleteChat: "Borrar este chat",
    chats: "Chats",
    showChats: "Ver chats",
    hideChats: "Cerrar la lista",
    noChats: "Aquí aparecen tus chats. Se quedan en este navegador.",
    assistantName: "Asistente del sitio",
    greeting: "Hola, respondo preguntas sobre Max.",
    greetingBody:
      "Su trabajo en pcvisit, next-vibe, unbottled.ai y su trayectoria. Elige una pregunta o haz la tuya.",
    thinking: "Pensando",
    thoughtFor: "Pensó {{seconds}} s",
    copy: "Copiar",
    copied: "Copiado",
    retry: "Reintentar",
    edit: "Editar",
    save: "Enviar de nuevo",
    cancel: "Cancelar",
    stopped: "Detenido.",
    stoppedEmpty: "Detenido antes de que empezara la respuesta.",
    cutOff:
      "La respuesta llegó al límite de longitud. Pide el resto en otro mensaje.",
    interrupted:
      "La conexión se cortó a mitad de la respuesta. Inténtalo de nuevo.",
    composerHint: "Intro envía, Mayús+Intro añade una línea",
    untitled: "Nuevo chat",
    you: "Tú",
    assistant: "Asistente",
    writing: "Escribiendo",
    emailInstead: "Mejor por correo",
    suggestions: {
      pcvisit: "¿Qué haces en pcvisit?",
      nextVibe: "¿Qué es next-vibe?",
      agents: "¿Cómo trabajas con agentes de IA?",
      start: "¿Cómo termina un mecánico de automóviles programando?",
    },
    errors: {
      offline:
        "El asistente no está disponible ahora mismo. Escríbeme y te respondo yo.",
      rateLimited:
        "Fueron muchas preguntas en poco tiempo. Vuelve a intentarlo en unos minutos.",
      busy: "Ahora mismo pregunta mucha gente a la vez. Vuelve a intentarlo en un minuto.",
      upstream: "Esta vez el asistente no pudo responder. Inténtalo de nuevo.",
      stalled: "La respuesta dejó de llegar. Inténtalo de nuevo.",
    },
    endpoint: {
      title: "Preguntar al asistente del sitio",
      description:
        "Transmite en streaming una respuesta sobre el trabajo, los proyectos y la trayectoria de Max. La conversación se envía en cada solicitud y no se guarda nada.",
      tag: "Sitio",
      fields: {
        messages:
          "Conversación hasta ahora, del mensaje más antiguo al más reciente",
      },
      success: {
        title: "Respuesta en streaming",
        description:
          "Un evento JSON por línea: razonamiento, texto de la respuesta y luego fin o error.",
      },
      errorTypes: {
        validation: {
          title: "Conversación no válida",
          description:
            "Los mensajes deben alternarse, terminar con una pregunta y respetar los límites de longitud.",
        },
        network: {
          title: "Error de red",
          description: "La solicitud no llegó al servidor.",
        },
        unauthorized: {
          title: "No autenticado",
          description: "No se usa: el asistente es público.",
        },
        forbidden: {
          title: "Acceso denegado",
          description: "No se usa: el asistente es público.",
        },
        notFound: {
          title: "No encontrado",
          description: "El idioma de la URL no está disponible.",
        },
        server: {
          title: "Asistente no disponible",
          description:
            "No hay ninguna clave de API configurada o unbottled.ai devolvió un error.",
        },
        unknown: {
          title: "Error desconocido",
          description: "Algo salió mal de forma inesperada.",
        },
        unsaved: {
          title: "Cambios sin guardar",
          description: "No se usa: en el servidor no se guarda nada.",
        },
        conflict: {
          title: "Demasiadas solicitudes",
          description:
            "Se alcanzó el límite por visitante o el límite de todo el sitio.",
        },
      },
    },
  },
  footer: {
    contact: "Contacto",
    email: "Correo",
    builtWith:
      "Esta web funciona sobre un fork ligero de next-vibe: Next.js, sin base de datos, chat a través de la API de unbottled.ai.",
    rights: "© {{year}} Max Brandstätter",
  },
};

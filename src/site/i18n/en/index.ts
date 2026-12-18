export const translations = {
  meta: {
    title: "Max Brandstätter: full stack developer, creator of next-vibe",
    description:
      "Full stack developer at pcvisit, where I make remote support software usable by AI agents. Creator of the open source framework next-vibe and the uncensored AI chat unbottled.ai.",
  },
  nav: {
    name: "Max Brandstätter",
    skip: "Skip to content",
    now: "Now",
    projects: "Projects",
    path: "Path",
    chat: "Ask",
    language: "Language",
    themeToggle: "Switch between light and dark mode",
  },
  hero: {
    kicker: "Full stack developer",
    title: "I make software usable by AI agents.",
    lead: "Since July 2026 I work at pcvisit, a maker of remote desktop and support software, and build the tools that let agents do real work there. In my own time I build the open source framework next-vibe and the AI chat unbottled.ai.",
    ctaChat: "Ask my site assistant",
    ctaEmail: "Email me",
    photoAlt: "Max standing on a rock above a mountain lake",
    facts: {
      since: "In tech since 2012",
      place: "Based in Germany",
      openSource: "next-vibe is open source",
    },
  },
  now: {
    label: "Now",
    title: "Full stack developer at pcvisit",
    period: "Since July 2026",
    intro:
      "pcvisit builds remote desktop and remote support software. My job is to make all of it AI ready, from the dev workflow to the product.",
    items: {
      cli: {
        title: "One CLI and MCP server for the dev tooling",
        body: "I forked the CLI and MCP layer of next-vibe for pcvisit. It now covers almost all of our tooling: code reviews through Bitbucket, Jira flows and Confluence. Linting and type checks run on the vibe checker, and with vibe ai-run Claude can hand work to Codex.",
      },
      website: {
        title: "The company website on next-vibe",
        body: "I moved the web parts of pcvisit.de to next-vibe. To win over marketing I built a page builder that writes JSX from scratch. They have since stopped using it: they build pages by prompting ChatGPT desktop.",
      },
      dashboard: {
        title: "A dev dashboard that says what to do next",
        body: "It pulls Jira, Bitbucket and other sources into one view for each developer. In progress: start an agent straight from a task.",
      },
      pipelines: {
        title: "Build pipelines and dev workflows",
        body: "I took over many of the build pipelines and work through every dev workflow that costs us time.",
      },
      agents: {
        title: "Next: agents on the remote desktop",
        body: "First an MCP server so agents can work inside pcvisit sessions. Most likely followed by pcvisit's own AI agent.",
      },
    },
  },
  projects: {
    label: "Own projects",
    title: "What I build in my own time",
    nextVibe: {
      name: "next-vibe",
      tagline: "Open source TypeScript framework",
      body: "One endpoint definition becomes a web page, a CLI command, an MCP tool, an AI tool, a native screen and a cron job. Started in 2023. This site runs on a slim fork of it.",
      meta: "MIT + GPL-3.0 for the framework core",
      link: "Source on GitHub",
    },
    unbottled: {
      name: "unbottled.ai",
      tagline: "Uncensored AI chat",
      body: "Mainstream, open and uncensored models in one chat, and every user picks their own filtering level. Built on next-vibe, live since 2025. The assistant on this page answers through its API.",
      meta: "Live since 2025",
      link: "Open unbottled.ai",
    },
    checker: {
      name: "vibe checker",
      tagline: "Strict TypeScript quality gate",
      body: "Type checks, oxlint and formatting in one command with one summary. It bans any, unknown and type casts. Ships on npm as @next-vibe/checker and checks this site too.",
      meta: "npm: @next-vibe/checker",
      link: "View on npm",
    },
    octane: {
      name: "Octane",
      tagline: "Trading strategy platform",
      body: "Open source trading bot with a block-based strategy designer, backtesting on every CPU core and live trading on many exchanges through CCXT. Its data pipelines shaped how next-vibe handles time series.",
      meta: "Python, React",
      link: "Source on GitHub",
    },
  },
  path: {
    label: "Path",
    title: "From a supercar workshop to AI tooling",
    intro:
      "Car mechatronics apprenticeship, two IT companies founded and sold, team lead at Samsung and Sovendus, then full time on my own framework.",
    jobs: {
      pcvisit: {
        period: "Since Jul 2026",
        role: "Full stack developer",
        org: "pcvisit",
        body: "AI tooling, CLI and MCP, website migration to next-vibe, dev dashboard, build pipelines.",
      },
      founder: {
        period: "Oct 2025 to Jun 2026",
        role: "Full time founder",
        org: "next-vibe and unbottled.ai",
        body: "I set the architecture and the patterns and review every change. AI agents write most of the implementation. Both projects keep running.",
      },
      sovendus: {
        period: "Sep 2023 to Oct 2025",
        role: "Integration team lead",
        org: "Sovendus",
        body: "Built the developer hub, a self-service integration tester and 20+ plugins (Shopify, Magento, Shopware, Flutter, Swift, Kotlin and more) from one shared codebase. With the tester, partners solved about 90% of their integration issues on their own.",
      },
      freelance: {
        period: "Since 2019",
        role: "Freelance developer",
        org: "a42",
        body: "Client work next to my jobs, plus my own products: Octane, leadThing.dev (one API for 20+ newsletter platforms) and anywhere-widgets (one widget engine on 20+ platforms). Their best ideas went into next-vibe.",
      },
      samsung: {
        period: "Sep 2018 to Sep 2020",
        role: "Business support engineer, team lead",
        org: "Samsung Switzerland",
        body: "Led the Swiss business tech support team across subcontractors and global teams, took the enterprise escalations and fixed the processes behind slow response times.",
      },
      netsepp: {
        period: "2016 to 2019",
        role: "Co-founder, tech support lead",
        org: "netsepp KG, Hallein",
        body: "IT support company that grew from home repairs to IT consulting with a team of five. Sold in 2019 and still running.",
      },
      expertService: {
        period: "2012 to 2016",
        role: "Co-founder, tech support lead",
        org: "expert-service.at, Salzburg",
        body: "My first company: repairs for phones, laptops and printers, a team of five, Odoo for ERP and POS. Sold in 2016, still running as notebook-repair-corner.at.",
      },
    },
    education: {
      title: "Education",
      apprenticeship: {
        period: "2007 to 2011",
        title: "Car mechatronics apprenticeship",
        org: "Karner & Grossegger, Salzburg",
        body: "Workshop for Ferrari, Maserati, Aston Martin and Bentley. Diagnostics and electronics retrofits, plus the workshop IT.",
      },
      military: {
        period: "2011",
        title: "Military service",
        org: "Salzburg, Austria",
      },
      school: {
        period: "2006 to 2007",
        title: "Polytechnic school, electrical engineering",
        org: "Neumarkt",
      },
    },
  },
  chat: {
    label: "Ask",
    title: "Ask my site assistant",
    intro:
      "It knows what is on this page: my work at pcvisit, next-vibe, unbottled.ai and my path so far. For anything else, email me.",
    privacy:
      "Chats stay in this browser. Each message goes to the unbottled.ai API to write the answer. This server stores nothing.",
    placeholder: "Ask about my work, projects or background",
    send: "Send",
    stop: "Stop",
    newChat: "New chat",
    deleteChat: "Delete this chat",
    chats: "Chats",
    showChats: "Show chats",
    hideChats: "Close chat list",
    noChats: "Your chats show up here. They stay in this browser.",
    assistantName: "Site assistant",
    greeting: "Hi, I answer questions about Max.",
    greetingBody:
      "His work at pcvisit, next-vibe, unbottled.ai and his path so far. Pick a question or ask your own.",
    thinking: "Thinking",
    thoughtFor: "Thought for {{seconds}} s",
    copy: "Copy",
    copied: "Copied",
    retry: "Try again",
    edit: "Edit",
    save: "Send again",
    cancel: "Cancel",
    stopped: "Stopped.",
    stoppedEmpty: "Stopped before the answer started.",
    cutOff: "The answer hit the length limit. Ask for the rest in a follow up.",
    interrupted: "The connection dropped mid answer. Try again.",
    composerHint: "Enter sends, Shift+Enter adds a line",
    untitled: "New chat",
    you: "You",
    assistant: "Assistant",
    writing: "Writing",
    emailInstead: "Email me instead",
    suggestions: {
      pcvisit: "What do you do at pcvisit?",
      nextVibe: "What is next-vibe?",
      agents: "How do you work with AI agents?",
      start: "How did a car mechanic end up in software?",
    },
    errors: {
      offline:
        "The assistant is offline right now. Email me and I will answer myself.",
      rateLimited:
        "That was a lot of questions in a short time. Try again in a few minutes.",
      busy: "Many people are asking right now. Try again in a minute.",
      upstream: "The assistant could not answer this time. Try again.",
      stalled: "The answer stopped arriving. Try again.",
    },
    endpoint: {
      title: "Ask the site assistant",
      description:
        "Streams an answer about Max's work, projects and background. The conversation is sent with each request; nothing is stored.",
      tag: "Site",
      fields: {
        messages: "Conversation so far, oldest first",
      },
      success: {
        title: "Answer streaming",
        description:
          "One JSON event per line: reasoning, answer text, then done or error.",
      },
      errorTypes: {
        validation: {
          title: "Invalid conversation",
          description:
            "Messages must alternate, end with a question and stay within the length limits.",
        },
        network: {
          title: "Network error",
          description: "The request did not reach the server.",
        },
        unauthorized: {
          title: "Unauthorized",
          description: "Not used: the assistant is public.",
        },
        forbidden: {
          title: "Forbidden",
          description: "Not used: the assistant is public.",
        },
        notFound: {
          title: "Not found",
          description: "The locale in the URL is not supported.",
        },
        server: {
          title: "Assistant unavailable",
          description: "No API key is configured or unbottled.ai failed.",
        },
        unknown: {
          title: "Unknown error",
          description: "Something unexpected went wrong.",
        },
        unsaved: {
          title: "Unsaved changes",
          description: "Not used: nothing is saved on the server.",
        },
        conflict: {
          title: "Too many requests",
          description: "The per-visitor or site-wide rate limit was reached.",
        },
      },
    },
  },
  footer: {
    contact: "Contact",
    email: "Email",
    builtWith:
      "This site runs on a slim fork of next-vibe: Next.js, no database, chat through the unbottled.ai API.",
    rights: "© {{year}} Max Brandstätter",
  },
};

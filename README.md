# max.a42.ch

Personal site of Max Brandstätter with an AI site assistant. Built on a slim fork of
[next-vibe](https://github.com/techfreaque/next-vibe): Next.js, no database, six languages,
chat answers streamed from the unbottled.ai OpenAI-compatible API.

## Run

```bash
bun install
cp .env.example .env   # add UNBOTTLED_API_KEY; without it the chat shows "offline"
bun run dev            # http://localhost:3000
bun run build && bun run start
bun run check          # vibe checker: types, oxlint, formatting
```

## Layout

| Path        | What                                                                                                                                                                                                                                 |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/vibe/` | Slim next-vibe subset: i18n core, `ResponseType` (`success`/`fail`), endpoint enums, slim endpoint definition + Next handler + browser client, `next-vibe/ui` components                                                             |
| `src/site/` | The site: `i18n/` (en, de, pl, fr, es, it), `components/` (page sections), `chat/` (endpoint: `schema.ts`, `definition.ts`, `repository.ts`, `route.ts`, `widget.tsx`, in-memory rate limit, system prompt built from the page copy) |
| `src/app/`  | Next.js routes: `[locale]` page, `api/[locale]/site/chat` shim, `api/health`                                                                                                                                                         |

Chat threads live in the visitor's `localStorage`; the server stores nothing. Abuse guard:
12 questions per 10 minutes and 60 per day per IP, 400 per hour site-wide, 2 parallel
streams per IP, 2,000 characters per message, 700 answer tokens.

## Deploy

Docker image from `Dockerfile` (Next standalone output on `node:24-alpine`), compose service
`my-next-js-page` on the external `caddy_internal` network, port 3000, health at `/api/health`.
The API key comes from `.env.unbottled` (`UNBOTTLED_API_KEY=...`). The compose file runs a prebuilt
image: build locally (`docker build -t max-site:latest .`), then `docker save max-site:latest | ssh host docker load`
and `docker compose up -d` in the deploy directory. Nothing is built on the server.

License: MIT + GPL-3.0 for the framework core under `src/vibe/` (see `LICENSE*`).

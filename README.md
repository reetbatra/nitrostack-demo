# GitHub Repo Card — a NitroStack MCP demo

A tiny [NitroStack](https://nitrostack.ai) MCP server with **one tool** that
fetches live stats for any public GitHub repo and renders them as a **React
widget** — not a wall of text.

> Built as a 1-hour demo to show the shortest path from `init` to a rich,
> visual MCP tool. No database, no auth, no API keys.

## The whole thing in one tool

```ts
@Tool({
  name: 'get_repo',
  description: 'Fetch live stats for a public GitHub repository and render them as a card.',
  inputSchema: z.object({
    repo: z.string().regex(/^[^/\s]+\/[^/\s]+$/).describe('owner/name, e.g. "facebook/react"'),
  }),
})
@Widget('repo-card')       // <-- this line is the demo
async getRepo(input, ctx) {
  const r = await fetch(`https://api.github.com/repos/${input.repo}`).then(r => r.json());
  return { full_name: r.full_name, stars: r.stargazers_count, /* ... */ };
}
```

One decorated method gives you: the MCP tool definition, Zod input validation,
and a bound React widget (`src/widgets/app/repo-card/page.tsx`). The handler
returns a plain object; NitroStack hands it to the widget.

## Run it

```bash
npm install
npm run dev          # hot-reload dev server (STDIO)
# or
npm run build && npm start   # production: STDIO + HTTP on :3000/mcp
```

Then open the project in [NitroStudio](https://nitrostack.ai/studio) and call
`get_repo` with `{ "repo": "facebook/react" }` to see the card.

## Layout

| Path | What |
|------|------|
| `src/modules/repo/repo.tools.ts` | the `get_repo` tool |
| `src/modules/repo/repo.module.ts` | feature module |
| `src/widgets/app/repo-card/page.tsx` | the React card widget |
| `src/widgets/widget-manifest.json` | widget registration + preview data |
| `src/app.module.ts` | root module / server config |

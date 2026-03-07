# docs.supacode.sh

Documentation site for Supacode, a native macOS app for terminal-first coding workflows across isolated git worktrees.

## Stack

- Next.js 16
- Fumadocs
- MDX docs in `content/docs`

## Development

```sh
bun install
bun run dev
```

The local dev server runs on `http://localhost:3003`.

## Checks

```sh
bun run check-types
bun run build
```

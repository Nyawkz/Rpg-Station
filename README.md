# RPG Station

A local-first AI role-playing workspace. Your story and RPG data stay in your browser; you bring your own model API.

## Features
- One continuous, editable story document (player turns are prefixed with `>`).
- Persistent world prompt and language instruction included with every generation.
- OpenAI-compatible Chat Completions and Anthropic Messages API adapters.
- Weighted random syntax: `{red|blue}`, `{common|rare^5}`, `{1-20}`.
- Persistent key-event directive.
- Custom quick-action buttons with replace / prepend / append / cursor insertion and optional auto-send.
- Editable Info Tracker with manual mode, confirmed AI patches (hybrid), and automatic AI patches.
- Multiple RPG sessions with local autosave in IndexedDB.
- Offline PWA shell and version check.

## API connection
Add a model in **AI-модели** with a display name, API format, base URL, model ID and API key. The key is stored in this browser's IndexedDB. Do not use this on a shared device. Providers may block browser requests through CORS; a private proxy/backend is the next step if that happens.

## Local development
Requires Node.js 22+.

```bash
npm ci
npm run build
```

The static site is generated in `dist/`.

## Deployment
GitHub Actions builds and publishes the static site to GitHub Pages on pushes to `main`.

https://nyawkz.github.io/Rpg-Station/

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Conventions du projet Festival Tonkpi Nihidaley

- Lire `README.md` (architecture, règles, chronologie des éditions) avant toute modification.
- Les composants ne contiennent jamais de données. Les pages les obtiennent via `src/services`
  (jamais `src/data` en direct) et les passent en props. `npm run check:data` doit passer.
- Icônes : `@iconify/react` avec le jeu **Solar** uniquement ; jamais `lucide-react`. Après ajout
  d'un composant shadcn, remplacer ses imports Lucide par `<Icon icon="solar:..." />`.
- `cacheComponents` est activé : pas de `Date.now()` / `new Date()` au rendu d'un composant client
  sans `<Suspense>` ; calculer l'heure dans un `useEffect` (ex. compte à rebours).
- Ne jamais inventer un thème, un chiffre ou un nom : une donnée non vérifiée est marquée « à documenter ».
- Vérifier visuellement en 375 px et en desktop ; `npm run build` doit passer.

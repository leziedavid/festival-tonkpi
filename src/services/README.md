# Services : point de branchement des données

Les pages (`src/app`) n'importent **jamais** `src/data` directement : elles appellent ces
fonctions asynchrones, puis passent les résultats aux composants par props.

Aujourd'hui, chaque service lit les fichiers TypeScript de `src/data`. Pour brancher une API
(NestJS, Spring Boot...), on remplace uniquement le corps des fonctions, par exemple :

```ts
export async function getEditions(): Promise<Edition[]> {
  return apiFetch<Edition[]>("/editions");
}
```

Les signatures et les types (`src/types`) restent identiques : aucun composant n'est modifié.

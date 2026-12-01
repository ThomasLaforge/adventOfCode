# Advent of Code

Solutions en TypeScript, rangées par année dans `src/`. Le numéro du fichier correspond au jour.

## Installation

Avec Node.js et npm installés, ouvre un terminal à la racine du dépôt.

```sh
npm ci
```

## Lancer un exercice

```sh
npm start
```

Cette commande compile puis exécute [src/index.ts](src/index.ts). Le programme affiche actuellement le résultat de la deuxième partie du jour 1 de 2026.

Pour lancer un autre exercice, change l'import et l'appel dans `src/index.ts`. Utilise l'extension `.js` dans les imports relatifs, car Node.js exécute les fichiers compilés dans `dist/`.

Pendant le développement, `npm run dev` relance le programme quand un fichier importé change.

## Lancer les tests

```sh
npm test
```

Pour relancer les tests automatiquement à chaque modification, utilise `npx vitest watch`.

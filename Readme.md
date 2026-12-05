# Advent of Code

Solutions en TypeScript, rangées par année dans `src/`. Le numéro du fichier correspond au jour.

## Installation

Avec Node.js 20 ou plus et npm installés, ouvre un terminal à la racine du dépôt.
Si tu utilises nvm, lance nvm install puis nvm use depuis la racine du projet.

```sh
npm ci
```

## Lancer un exercice

```sh
npm start
```

Cette commande compile puis exécute [src/index.ts](src/index.ts).

Pour lancer un autre exercice, change l'import et l'appel dans `src/index.ts`. Utilise l'extension `.js` dans les imports relatifs, car Node.js exécute les fichiers compilés dans `dist/`.

Pendant le développement, `npm run dev` relance le programme quand un fichier importé change.

## Lancer les tests

```sh
npm test
```

Pour relancer les tests automatiquement à chaque modification, utilise `npx vitest watch`.

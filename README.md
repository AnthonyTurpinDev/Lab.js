# Lab.JS

Laboratoire personnel pour apprendre a raisonner sur le Web avec JavaScript.

## Philosophie

Lab.JS distingue le langage JavaScript de son environnement d'execution : navigateur ou Node.js. Chaque dossier correspond a une competence a demontrer, et chaque projet doit produire du code qui fonctionne, se maintient et se comprend.

Les dossiers numerotes forment la progression. Les tests, le debugging, la securite et la performance s'activent au fil des projets, des que le contexte le justifie.

## Arborescence

```text
00-fondations/       JavaScript profond : scope, closures, this, prototypes
01-fonctionnel-donnees  Manipulation de donnees et programmation fonctionnelle
02-asynchrone/       Callbacks, Promises, async/await, event loop
03-navigateur/       DOM, evenements, formulaires, stockage, Fetch
04-interfaces/       Interfaces frontend vanilla et etat d'UI
05-typescript/       Typage de projets JavaScript existants
06-node/             Runtime Node.js, modules, fichiers, CLI
07-backend/          API, routing, authentification et base de donnees
08-frontend-framework/ Framework, uniquement quand le vanilla devient limite
09-tests/             Tests unitaires et d'integration
10-debugging/        Diagnostic et resolution de bugs
11-securite/          XSS, CSRF et validation
12-performance/       Mesure et optimisation
projets/             Projets frontend, backend, fullstack et personnels
fiches/              Notes de concepts et erreurs frequentes
```

## Suivi

- [ROADMAP.md](ROADMAP.md) : competences a travailler.
- [JOURNAL.md](JOURNAL.md) : historique court des sessions.
- `fiches/` : fiches de concepts difficiles ou importants.

## Regles

- Nommer les dossiers en kebab-case et les exercices selon la competence testee.
- Un commit correspond a une competence ou un exercice termine.
- Ne jamais commiter de secret ; utiliser `.env` localement.
- Chaque projet possede un README minimal : objectif, competences testees et apprentissages.
- Une logique conditionnelle non triviale merite un test.
- Ne pas recreer ici les exercices generiques deja couverts par les autres labs.

## Premier entrainement

Dans `00-fondations/02-scope-hoisting-closures/`, ecrire un generateur de compteurs independants sans classe. Expliquer ensuite dans [fiches/concepts/closures.md](fiches/concepts/closures.md) pourquoi chaque compteur conserve son propre etat.
/*Objectif :

Savoir parcourir une liste chaînée pour rechercher une valeur et retourner le résultat.

Énoncé :

Écris une fonction findNode qui reçoit :
- head : le premier nœud de la liste.
- target : la valeur recherchée.
La fonction doit retourner true si la valeur existe dans la liste et false dans le cas contraire.

Exemple 1 :
Entrée :
10 → 25 → 15 → 40 → null

findNode(head, 15)

Sortie :
true


Exemple 2 :
Entrée :
10 → 25 → 15 → 40 → null

findNode(head, 50)

Sortie :
false


Exemple 3 :
Entrée :
null

findNode(head, 10)

Sortie :
false


Contraintes :
1. Utilise TypeScript.
2. Utilise while.
3. Utilise une variable current.
4. Ne crée pas de tableau.
5. Ne modifie pas la liste.
6. La fonction doit retourner un booléen.
7. Arrête le parcours dès que tu trouves la valeur.
Compétences testées :
- Recherche séquentielle.
- Parcours conditionnel.
- Gestion de null.
- Conditions d'arrêt.
- Typage des fonctions.
🎯 À toi
Implémente findNode.

Explique ensuite pourquoi il est inutile de continuer le parcours lorsque la valeur recherchée est trouvée.*/

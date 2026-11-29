/*Objectif : construire plusieurs fonctions génériques et comprendre leur complémentarité.

Énoncé :

Tu dois créer deux fonctions :
1. wrapValue : reçoit une valeur et la place dans un tableau.
2. unwrapValue : reçoit un tableau et retourne son premier élément.
Les deux fonctions doivent fonctionner avec différents types.

Contraintes :
- Utiliser des Generics dans les deux fonctions.
- Interdiction d'utiliser any.
- Ne pas dupliquer le code selon les types.
- Conserver le typage entre les deux opérations.
Exemple :
const numbers = wrapValue(42);
const text = wrapValue("Hello");

unwrapValue(numbers); // number
unwrapValue(text);    // string


Question supplémentaire :

Explique pourquoi unwrapValue doit elle aussi utiliser un Generic, même si wrapValue en utilise déjà un.

Compétences testées :
- Réutilisation des génériques.
- Composition de fonctions.
- Inférence des types.
- Architecture de petites fonctions.*/

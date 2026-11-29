/*Difficulté : ⭐⭐⭐⭐☆

Objectif : comprendre comment un même Generic conserve une relation de type entre plusieurs paramètres.

Énoncé :

Créer une fonction createPair qui reçoit deux valeurs du même type et retourne un tableau contenant ces deux valeurs.

Contraintes :
- Utiliser un seul Generic.
- Les deux paramètres doivent avoir le même type.
- Le retour doit être correctement typé.
- Interdiction d'utiliser any.
Exemple :
createPair(10, 20);
// [10, 20] ou number[]

createPair("Alice", "Bob");
// string[]

createPair(true, false);
// boolean[]


Question supplémentaire :

Pourquoi cette fonction ne devrait-elle pas accepter directement createPair(10, "Alice") ?

Compétences testées :
- Plusieurs paramètres utilisant le même Generic.
- Cohérence des types.
- Types de retour.*/

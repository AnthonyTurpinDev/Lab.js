/*Objectif : vérifier que tu sais utiliser les Generics dans un problème nouveau, sans suivre un exemple.

Contexte :

Tu développes un petit système de stockage de données.

Ce système doit pouvoir stocker différents types de valeurs sans devoir créer une fonction spécifique pour chaque type.

Énoncé :

Créer deux fonctions :

1. saveData
- Accepte une donnée de n'importe quel type.
- Stocke cette donnée dans une variable ou une structure adaptée.
- Retourne la donnée stockée.
2. getData
- Récupère une donnée stockée.
- Retourne cette donnée en conservant son type.
Contraintes :
- Utiliser les Generics.
- Interdiction d'utiliser any.
- Ne pas créer de fonction spécifique pour les nombres, chaînes ou booléens.
- Les types doivent rester cohérents.
- Le code doit être réutilisable.
Exemple d'utilisation attendu :
const user = saveData({
    name: "Alice",
    age: 25
});

const score = saveData(150);
const message = saveData("Bienvenue");

getData(user);
getData(score);
getData(message);


Questions d'examen :
1. Pourquoi les Generics sont-ils utiles dans ce système ?
2. Quelle différence fais-tu entre T et any ?
3. Comment TypeScript déduit-il le type de la donnée ?
4. Comment éviter de perdre le type d'une donnée entre deux fonctions ?
Compétences testées :
- Maîtrise de <T>.
- Conception de fonctions génériques.
- Inférence.
- Réutilisabilité.
- Raisonnement autonome.*/

/*Objectif :

Développer ton autonomie dans l'analyse et la correction d'erreurs.

Énoncé :

Un développeur a écrit cette fonction pour rechercher une valeur dans une liste chaînée.

Cependant, elle contient plusieurs erreurs.
interface Node {
    value: number;
    next: Node | null;
}

function findNode(head: Node | null, target: number): boolean {
    let current = head;

    while (current !== null) {
        if (current.value === target) {
            return false;
        }

        current = current;
    }

    return true;
}


Résultat attendu :
Liste :
10 → 20 → 30 → null

findNode(head, 20)
Résultat attendu : true

findNode(head, 50)
Résultat attendu : false


Contraintes :
1. Identifie les erreurs avant de modifier le code.
2. Explique pourquoi chaque erreur pose problème.
3. Corrige la fonction.
4. Ne change pas son objectif.
5. Vérifie les cas où la liste est vide.
6. Explique comment tu as vérifié ta correction.
Compétences testées :
- Lecture de code.
- Débogage.
- Raisonnement logique.
- Compréhension des boucles.
- Autocorrection.
🎯 À toi
Commence par identifier les erreurs sans réécrire immédiatement la fonction.

📘 JOUR 7 — Examen final
Évaluation
 2 épreuves


Objectif : vérifier que tu peux résoudre un problème complet sans assistance.
🧪 Exercice 1 — Implémentation complète d'une liste chaînée
Examen
 ⭐⭐⭐⭐⭐

Énoncé :

Tu dois développer une liste simplement chaînée en TypeScript.

Elle doit permettre de :
1. Ajouter un élément à la fin.
2. Ajouter un élément au début.
3. Rechercher une valeur.
4. Supprimer une valeur.
5. Compter les éléments.
6. Afficher tous les éléments.
7. Inverser la liste.
Contraintes :
- Utilise une interface Node.
- Utilise TypeScript strict.
- N'utilise pas de tableau pour stocker les éléments.
- Utilise des fonctions correctement typées.
- Gère les listes vides.
- Gère les doublons.
- Chaque fonction doit avoir une responsabilité précise.
Exemple de scénario :
Création :
10 → 20 → 30 → null

Ajout au début :
5 → 10 → 20 → 30 → null

Ajout à la fin :
5 → 10 → 20 → 30 → 40 → null

Suppression de 20 :
5 → 10 → 30 → 40 → null

Inversion :
40 → 30 → 10 → 5 → null


🎯 À toi
Construis ton implémentation complète. Tu peux organiser ton code dans plusieurs fichiers si nécessaire.

🧪 Exercice 2 — Problème inédit : détecter un cycle
Examen avancé
 ⭐⭐⭐⭐⭐

Objectif :

Résoudre un problème que tu n'as pas directement étudié pendant la semaine.

Énoncé :

Une liste chaînée peut normalement se terminer par null.

Mais imagine que le dernier nœud pointe vers un nœud précédent.

Tu obtiens alors un cycle :
10 → 20 → 30 → 40
     ↑         |
     └─────────┘


Écris une fonction hasCycle qui détermine si une liste contient un cycle.

Résultat attendu :
Liste sans cycle :
10 → 20 → 30 → null

Résultat :
false


Liste avec cycle :
10 → 20 → 30 → 40
     ↑         |
     └─────────┘

Résultat :
true


Contraintes :
1. Utilise TypeScript.
2. Ne crée pas de tableau.
3. Ne modifie pas la liste.
4. N'utilise pas de structure supplémentaire pour mémoriser les nœuds visités.
5. Vise une complexité temporelle de O(n).
6. Explique ton raisonnement.
Compétences testées :
- Résolution de problèmes inédits.
- Manipulation de références.
- Algorithmique.
- Complexité.
- Autonomie.*/

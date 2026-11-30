// Jour 1 — Exercice 6 : Calcul du prix TTC (⭐⭐⭐☆☆)
// Données : HT = 100 €, TVA = 8.5 %, Réduction = 10 % sur le TTC.
// Contraintes : variables distinctes pour chaque étape, pas de formule unique.

// TODO : montant TVA, prix TTC, montant réduction, prix final

const HT = 100 ;
const TVA = 0.085 ;
const Réduction = 0.9 ;

console.log(HT - TVA);
console.log(HT *(1 + TVA));
console.log(HT - Réduction);


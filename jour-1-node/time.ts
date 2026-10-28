// Exercice 3 — Fonction pour calculer le total d'heures travaillées
function calculerTotalHeures(heuresParJour: number, nombreDeJours: number): number {
    return heuresParJour * nombreDeJours;
}

// Appel de la fonction (ex: 7 heures par jour pendant 5 jours)
const totalHeures = calculerTotalHeures(7, 5);

console.log(`Total d'heures travaillées : ${totalHeures} heures`);

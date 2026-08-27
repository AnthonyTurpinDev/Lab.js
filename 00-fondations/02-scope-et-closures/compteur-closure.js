function creerCompteur() {
  let valeur = 0;

  return {
    incrementer() {
      valeur += 1;
      return valeur;
    },
    lire() {
      return valeur;
    },
  };
}

const premierCompteur = creerCompteur();
const deuxiemeCompteur = creerCompteur();

console.assert(premierCompteur.incrementer() === 1);
console.assert(premierCompteur.incrementer() === 2);
console.assert(deuxiemeCompteur.incrementer() === 1);
console.assert(premierCompteur.lire() === 2);
console.assert(deuxiemeCompteur.lire() === 1);

console.log('Compteurs independants : OK');
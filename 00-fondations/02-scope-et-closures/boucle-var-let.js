// Avec var, les callbacks partagent une seule liaison de boucle.
// Quand ils s'executent, la boucle est terminee et la valeur vaut 3.
for (var indexAvecVar = 0; indexAvecVar < 3; indexAvecVar += 1) {
  setTimeout(() => console.log(`var: ${indexAvecVar}`), 0);
}

// Avec let, chaque iteration possede une liaison distincte.
for (let indexAvecLet = 0; indexAvecLet < 3; indexAvecLet += 1) {
  setTimeout(() => console.log(`let: ${indexAvecLet}`), 0);
}

setTimeout(() => console.log('Boucle var/let : voir les commentaires'), 0);
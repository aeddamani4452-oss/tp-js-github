let notes = [12, 8, 15, 10, 7];

// 1. Calcul de la moyenne
let somme = 0;
for (let i = 0; i < notes.length; i++) {
    somme += notes[i];
}
let moyenne = somme / notes.length;

// 2. Meilleure note
let meilleureNote = Math.max(...notes);

// 3. Nombre de notes ≥ 10
let nbAdmis = notes.filter(note => note >= 10).length;

// Résumé
console.log("Résumé des notes :");
console.log("Moyenne = " + moyenne);
console.log("Meilleure note = " + meilleureNote);
console.log("Nombre de notes ≥ 10 = " + nbAdmis);

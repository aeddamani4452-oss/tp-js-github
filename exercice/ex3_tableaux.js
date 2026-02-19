let notes = [12, 8, 15, 10, 7];

let somme = 0;
for (let i = 0; i < notes.length; i++) {
    somme += notes[i];
}
let moyenne = somme / notes.length;

let meilleureNote = Math.max(...notes);

let nbAdmis = notes.filter(note => note >= 10).length;

console.log("Résumé des notes :");
console.log("Moyenne = " + moyenne);
console.log("Meilleure note = " + meilleureNote);
console.log("Nombre de notes ≥ 10 = " + nbAdmis);

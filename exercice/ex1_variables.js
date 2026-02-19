function infosEtudiant(nom, note) {
    if (note >= 10) {
        return nom + " : " + note + "/20 → Admis";
    } else {
        return nom + " : " + note + "/20 → Ajourné";
    }
}

// Test
console.log(infosEtudiant("Hiba", 14)); // Hiba : 14/20 → Admis
console.log(infosEtudiant("Youssef", 8)); // Youssef : 8/20 → Ajourné

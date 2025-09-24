let baliseZoneProposition = document.getElementById("zoneProposition");
console.log(baliseZoneProposition);

function choisirPhrasesOuMots (){
    let choix = prompt('Entrez "Mots" ou "Phrases" selon l\'exercice souhaité:' );
    while ( choix !=="Mots" && choix !=="Phrases"){
        choix = prompt('Entrez "Mots" ou "Phrases" selon l\'exercice souhaité:' );
    };
    return choix;
}

function lancerBoucleDeJeu (listePropositions){

 let score = 0;

        for (let i = 0 ;i < listePropositions.length; i++){

            let motUtilisateur = prompt("Entrez le mot : " + listePropositions[i]);
            console.log(motUtilisateur);

            if (motUtilisateur === listePropositions[i]) {
                score++;
                console.log("Bravo, vous avez correctement tapé le mot. Votre score est de " + score);
            } else {
                console.log("Oups, vous avez fait une erreur de frappe. Votre score est de " + score);
            }
        }
    return score;
}

function afficherResultat(score, totalPropositions){
    console.log(" Votre score est de " + score + " sur " + totalPropositions);
}

function lancerJeu(){
    let choix= choisirPhrasesOuMots();
    let score = 0;
    let totalPropositions = 0;

    if (choix === "Mots"){
        score = lancerBoucleDeJeu(listeMots);
        totalPropositions = listeMots.length;

    } else {
        score = lancerBoucleDeJeu(listePhrases);
        totalPropositions =listePhrases.length;
    }
    afficherResultat(score, totalPropositions);
}
/*********************************************************************************
 *
 * Point d'entrée, c'est lui qui intialise le jeu et lance la boucle de jeu.
 *
 *********************************************************************************/

// Ici, j'ai mis la fonction lancerJeu() en commentaire pour ne pas être dérangé par l'affichage des popups.
//lancerJeu()

let inputEcriture= document.getElementById("inputEcriture");
let btnValiderMot= document.getElementById("btnValiderMot");

let zoneProposition = document.querySelector(".zoneProposition");
let spanScore = document.querySelector(".zoneScore span");

let listeBtnRadio = document.querySelectorAll(".optionSource input");
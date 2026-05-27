// === Exercice 1 – Télécommande de lampe ===

// On récupère le bouton et l'ampoule dans le HTML
var btnLampe = document.getElementById("btnLampe");
var ampoule = document.getElementById("ampoule");

// Au clic, on ajoute ou retire la classe "on"
btnLampe.addEventListener("click", function() {
    ampoule.classList.toggle("on");
});


// === Exercice 2 – Afficheur de mot mystère ===

var motSecret = document.getElementById("motSecret");
var btnAfficher = document.getElementById("btnAfficher");
var resultatMot = document.getElementById("resultatMot");

// Au clic, on lit la valeur de l'input et on l'affiche dans le paragraphe
btnAfficher.addEventListener("click", function() {
    resultatMot.textContent = motSecret.value;
});


// === Exercice 3 – Simulateur d'humeur ===

var boutons = document.querySelectorAll(".btn-humeur");
var texteHumeur = document.getElementById("texteHumeur");

// Les messages pour chaque humeur
var messages = {
    heureux: "Tu es de bonne humeur, c'est cool ! 😄",
    triste: "Courage, ça va aller... 😢",
    enerve: "Respire un grand coup ! 😤",
};

// Pour chaque bouton d'humeur, on écoute le clic
boutons.forEach(function(btn) {
    btn.addEventListener("click", function() {
        // On lit l'humeur stockée dans data-humeur
        var humeur = btn.dataset.humeur;
        texteHumeur.textContent = messages[humeur];
    });
});


// === Exercice 4 – Contrôle de volume ===

var volume = document.getElementById("volume");
var affichageVolume = document.getElementById("affichageVolume");

// À chaque mouvement du curseur, on met à jour le texte
volume.addEventListener("input", function() {
    affichageVolume.textContent = "Volume : " + volume.value + "%";
});


// === Exercice 5 – Nom d'utilisateur en direct ===

var pseudo = document.getElementById("pseudo");
var nomAffiche = document.getElementById("nomAffiche");

// À chaque frappe dans le champ, on met à jour le nom affiché
pseudo.addEventListener("input", function() {
    // Si le champ est vide on remet les points de suspension
    if (pseudo.value === "") {
        nomAffiche.textContent = "...";
    } else {
        nomAffiche.textContent = pseudo.value;
    }
});
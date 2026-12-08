import { chercherfilmsursite } from "./api.js";

let url = window.location.search;
let parametre = new URLSearchParams(url);
let id = parametre.get("id");

let donnees = await chercherfilmsursite("i=" + id + "&plot=full");

let affiche = document.getElementById("filmaffiche");
let titre = document.getElementById("filmtitre");
let resume = document.getElementById("filmresume");
let genre = document.getElementById("filmgenre");
let note = document.getElementById("filmnote");
let date = document.getElementById("filmdate");
let acteur = document.getElementById("filmacteur");

affiche.src = donnees.Poster;
titre.textContent = donnees.Title;
resume.textContent = donnees.Plot;
genre.textContent = donnees.Genre;
note.textContent = donnees.imdbRating;
date.textContent = donnees.Released;
acteur.textContent = donnees.Actors;

console.log("URL : ", url);

//notebonus
let lesnotes = "";
for (let i = 0; i < donnees.Ratings.length; i++) {
  lesnotes =
    lesnotes +
    donnees.Ratings[i].Source +
    " :" +
    donnees.Ratings[i].Value +
    ":";
}
note.textContent = lesnotes;

let dvd = donnees.DVD;
if ((dvd = "N/A")) {
  date.textContent = "Pas de date DVD";
} else {
  let morceaux = dvd.split(" ");
  let jour = morceaux[0];
  let mois = morceaux[1];
  let annee = morceaux[2];
  if (mois == "jan") {
    mois = "01";
  }
  if (mois == "Feb") {
    mois = "02";
  }
  if (mois == "Mar") {
    mois = "03";
  }
  if (mois == "Apr") {
    mois = "04";
  }
  if (mois == "May") {
    mois = "05";
  }

  if (mois == "Jun") {
    mois = "06";
  }
  if (mois == "Jul") {
    mois = "07";
  }
  if (mois == "Aug") {
    mois = "08";
  }
  if (mois == "Sep") {
    mois = "09";
  }
  if (mois == "Oct") {
    mois = "10";
  }
  if (mois == "Nov") {
    mois = "11";
  }
  if (mois == "dec") {
    mois = "12";
  }
  date.textContent = jour + "/" + mois + "" + annee;
}

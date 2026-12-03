import { chercherfilmsursite } from "./api.js";

let url = window.location.search;
let parametre = new URLSearchParams(url);
let id = parametre.get("id");

let donnees = await chercherfilmsursite("i=tt0816692");

let affiche = document.getElementById("filmaffiche");
let titre = document.getElementById("filmtitre");
let resume = document.getElementById("filmresume");
let genre = document.getElementById("filmgenre");
let note = document.getElementById("filmnote");
let date = document.getElementById("filmdate");

affiche.src = donnees.Poster;
titre.textContent = donnees.Title;
resume.textContent = donnees.Plot;
genre.textContent = donnees.Genre;
note.textContent = donnees.imdbRating;
date.textContent = donnees.Released;

console.log("donnees recues:", donnees);

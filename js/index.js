import { chercherfilmsursite } from "./api.js";

let page = 1;

async function chargerFilms() {
  let resultat = await chercherfilmsursite("s=batman&page=" + page);
  if (resultat.Search) {
    afficherFilms(resultat.Search);
    page++;
  }
}

async function afficherFilms(films) {
  let grille = document.getElementById("grillefilms");
  for (let film of films) {
    let details = await chercherfilmsursite("i=" + film.imdbID);
    let carte = document.createElement("div");
    carte.className = "cartefilm";
    let image = document.createElement("img");
    image.src = film.Poster;
    let titre = document.createElement("h3");
    titre.textContent = film.Title;
    let description = document.createElement("p");
    description.textContent = details.Plot;
    let lien = document.createElement("a");
    lien.href = "../html/movie.html?id=" + film.imdbID;
    lien.textContent = "Voir les détails";
    carte.appendChild(image);
    carte.appendChild(titre);
    carte.appendChild(description);
    carte.appendChild(lien);
    grille.appendChild(carte);
  }
}

document.getElementById("voirplus").addEventListener("click", chargerFilms);
chargerFilms();

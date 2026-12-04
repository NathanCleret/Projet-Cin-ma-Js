import { chercherfilmsursite } from "./api.js";

let page = 1;

async function chargerFilms() {
  let films = [
    "Avatar: The Way of Water",
    "Inception",
    "Interstellar",
    "Oppenheimer",
    "Tenet",
    "Spiderman: No Way Home",
    "The Dark Knight",
    "The Matrix",
    "The Godfather",
    "Pulp Fiction",
  ];
  let grille = document.getElementById("grillefilms");
  for (let film of films) {
    let resultat = await chercherfilmsursite("t=" + film);
    if (resultat.Response === "True") {
      grille.innerHTML += `
        <div class="cartefilm">
          <img src="${resultat.Poster}" alt="Affiche du film ${resultat.Title}" />
          <h3>${resultat.Title}</h3>
        </div>
      `;
    }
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

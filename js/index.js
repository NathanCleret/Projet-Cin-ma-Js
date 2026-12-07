import { chercherfilmsursite } from "./api.js";

let position = 0;

async function chargerFilms() {
  let films = [
    "Avatar: The Way of Water",
    "Inception",
    "Interstellar",
    "Oppenheimer",
    "Tenet",
    "Spider-man: No Way Home",
    "The Dark Knight",
    "The Matrix",
    "The Godfather",
    "Pulp Fiction",
    "The Shawshank Redemption",
    "The Lord of the Rings: The Return of the King",
    "The Avengers",
    "The Justice League",
    "The Lion King",
    "Frozen II",
    "Coco",
    "Moana",
    "The Incredibles",
    "Finding Nemo",
    "Toy Story",
  ];
  let grille = document.getElementById("grillefilms");
  for (let i = position; i < position + 10 && i < films.length; i++) {
    let film = films[i];
    let resultat = await chercherfilmsursite("t=" + film);
    if (resultat.Response === "True") {
      let carte = document.createElement("div");
      carte.className = "cartefilm";
      let image = document.createElement("img");
      image.src = resultat.Poster;
      let titre = document.createElement("h3");
      titre.textContent = resultat.Title;
      let resume = document.createElement("p");
      resume.textContent = resultat.Plot;
      let lien = document.createElement("a");
      lien.href = "../html/movie.html?id=" + resultat.imdbID;
      lien.textContent = "en savoir plus";
      carte.appendChild(image);
      carte.appendChild(titre);
      carte.appendChild(resume);
      carte.appendChild(lien);
      grille.appendChild(carte);
    }
  }
  position += 10;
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

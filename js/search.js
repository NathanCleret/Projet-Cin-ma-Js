import { chercherfilmsursite } from "./api.js";

let barre = document.getElementById("barre_recherche");
let grille = document.getElementById("grillefilms");
let page = 1;

barre.addEventListener("input", nouvelleRecherche);
document.getElementById("voirplus").addEventListener("click", voirPlus);

async function nouvelleRecherche() {
  page = 1;
  grille.innerHTML = "";
  rechercheFilms();
}
function voirPlus() {
  page += 1;
  rechercheFilms();
  console.log("clique sur voir plus", page);
}

async function rechercheFilms() {
  let texte = barre.value;
  if (texte.length < 3) {
    return;
  }

  let resultat = await chercherfilmsursite("s=" + texte + "&page=" + page);
  if (resultat.Response === "False") return;
  for (let film of resultat.Search) {
    let details = await chercherfilmsursite("i=" + film.imdbID);

    if (film.Poster === "N/A") {
      continue;
    }
    if (barre.value !== texte) {
      return;
    }

    let carte = document.createElement("div");
    carte.className = "cartefilm";
    let image = document.createElement("img");
    image.src = film.Poster;
    let titre = document.createElement("h3");
    titre.textContent = film.Title;
    let resume = document.createElement("p");
    resume.textContent = details.Plot;
    let lien = document.createElement("a");
    lien.href = "../html/movie.html?id=" + film.imdbID;
    lien.textContent = "en savoir plus";
    carte.appendChild(image);
    carte.appendChild(titre);
    carte.appendChild(resume);
    carte.appendChild(lien);
    grille.appendChild(carte);
  }
}

const cle = "9e978080";
const api_url = "https://www.omdbapi.com/?apikey=";

export async function chercherfilmsursite(demande) {
  let adresse = api_url + cle + "&" + demande;
  let reponse = await fetch(adresse);
  let donnees = await reponse.json();
  return donnees;
}

import { obtenirFilm } from './api.js';
import { afficheIndisponible, texteOuDefaut, afficherStatut } from './ui.js';

const conteneurDetails = document.querySelector('#details-film');
const zoneEtat = document.querySelector('#etat-film');
const identifiantFilm = new URLSearchParams(window.location.search).get('id');

function formaterDateDVD(valeur) {
  if (!valeur || valeur === 'N/A') return 'Non renseignée';
  const date = new Date(`${valeur} 12:00:00 GMT`);
  if (Number.isNaN(date.getTime())) return 'Non renseignée';
  return new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }).format(date);
}

function creerDetail(libelle, valeur) {
  const blocDetail = document.createElement('div');
  blocDetail.className = 'element-detail';
  const terme = document.createElement('dt');
  terme.textContent = libelle;
  const description = document.createElement('dd');
  description.textContent = texteOuDefaut(valeur);
  blocDetail.append(terme, description);
  return blocDetail;
}

function afficherFilm(movie) {
  document.title = `${movie.Title} · MoviesVibe`;
  const miseEnPage = document.createElement('div');
  miseEnPage.className = 'row g-4 g-lg-5 align-items-start';
  const colonneAffiche = document.createElement('div');
  colonneAffiche.className = 'col-12 col-md-4';
  const imageAffiche = document.createElement('img');
  imageAffiche.className = 'affiche-detail';
  imageAffiche.src = texteOuDefaut(movie.Poster, afficheIndisponible);
  imageAffiche.alt = `Affiche du film ${movie.Title}`;
  imageAffiche.addEventListener('error', () => { if (!imageAffiche.src.endsWith('afficheindisponible.svg')) imageAffiche.src = afficheIndisponible; });
  colonneAffiche.append(imageAffiche);
  const colonneInformations = document.createElement('div');
  colonneInformations.className = 'col-12 col-md-8';
  const texteBanniere = document.createElement('p');
  texteBanniere.className = 'texte-banniere';
  texteBanniere.textContent = `${texteOuDefaut(movie.Year, 'Année inconnue')} · ${texteOuDefaut(movie.Runtime)}`;
  const titreFilm = document.createElement('h1');
  titreFilm.className = 'display-5 fw-bold mb-3';
  titreFilm.textContent = movie.Title;
  const titreDescription = document.createElement('h2');
  titreDescription.className = 'h4 mt-4';
  titreDescription.textContent = 'Synopsis';
  const paragrapheSynopsis = document.createElement('p');
  paragrapheSynopsis.className = 'synopsis-detail';
  paragrapheSynopsis.textContent = texteOuDefaut(movie.Plot, 'Résumé non disponible.');
  const informationsFilm = document.createElement('dl');
  informationsFilm.className = 'liste-details';
  informationsFilm.append(
    creerDetail('Genre', movie.Genre),
    creerDetail('Acteurs', movie.Actors),
    creerDetail('Réalisateur', movie.Director),
    creerDetail('Sortie DVD', formaterDateDVD(movie.DVD))
  );
  const ratingsTitle = document.createElement('h2');
  ratingsTitle.className = 'h4 mt-4';
  ratingsTitle.textContent = 'Notes';
  const ratings = document.createElement('ul');
  ratings.className = 'ratings-list';
  const validRatings = Array.isArray(movie.Ratings) ? movie.Ratings : [];
  if (validRatings.length) {
    validRatings.forEach(rating => {
      const item = document.createElement('li');
      item.textContent = `${rating.Source} : ${rating.Value}`;
      ratings.append(item);
    });
  } else {
    const item = document.createElement('li');
    item.textContent = 'Aucune note disponible.';
    ratings.append(item);
  }
  colonneInformations.append(texteBanniere, titreFilm, titreDescription, paragrapheSynopsis, informationsFilm, ratingsTitle, ratings);
  miseEnPage.append(colonneAffiche, colonneInformations);
  conteneurDetails.replaceChildren(miseEnPage);
}

async function initialiser() {
  if (!identifiantFilm || !/^tt\d+$/.test(identifiantFilm)) {
    afficherStatut(zoneEtat, 'Identifiant du film absent ou invalide.', 'error');
    return;
  }
  afficherStatut(zoneEtat, 'Chargement du film…');
  try {
    const movie = await obtenirFilm(identifiantFilm);
    afficherFilm(movie);
    afficherStatut(zoneEtat);
  } catch (error) {
    afficherStatut(zoneEtat, error.message, 'error');
  }
}
initialiser();

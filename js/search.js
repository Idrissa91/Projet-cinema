import { rechercherFilms, obtenirFilm } from './api.js';
import { creerCarteFilm, indiquerChargement, afficherStatut, afficheIndisponible } from './ui.js';

const champRecherche = document.querySelector('#recherche-film');
const formulaire = document.querySelector('#formulaire-recherche');
const resultats = document.querySelector('#resultats-recherche');
const zoneEtat = document.querySelector('#etat-recherche');
const compteur = document.querySelector('#nombre-resultats');
const boutonPlus = document.querySelector('#plus-resultats');
const suggestions = document.querySelector('#suggestions-films');
let recherche = '';
let numeroPage = 0;
let totalFilms = 0;
let controleurRequete = null;
let temporisation = null;
let jeton = 0;
let enCours = false;

function reinitialiser() {
  resultats.replaceChildren();
  numeroPage = 0;
  totalFilms = 0;
  compteur.textContent = '';
  boutonPlus.hidden = true;
}

async function chargerPage(pageSuivante, jetonCourant) {
  if (enCours) return;
  enCours = true;
  indiquerChargement(boutonPlus, true, 'Charger plus de résultats');
  afficherStatut(zoneEtat, 'Recherche en cours…');
  const controleur = new AbortController();
  controleurRequete = controleur;
  try {
    const donnees = await rechercherFilms(recherche, pageSuivante, { signal: controleur.signal });
    if (jetonCourant !== jeton) return;
    donnees.Search.forEach(movie => resultats.append(creerCarteFilm(movie)));
    numeroPage = pageSuivante;
    totalFilms = Number(donnees.totalResults) || donnees.Search.length;
    compteur.textContent = `${resultats.childElementCount} film(s) affiché(s) sur ${totalFilms}`;
    boutonPlus.hidden = resultats.childElementCount >= totalFilms;
    afficherStatut(zoneEtat);
  } catch (error) {
    if (jetonCourant !== jeton || error.name === 'AbortError') return;
    const aucunResultat = /not found/i.test(error.message);
    afficherStatut(zoneEtat, aucunResultat ? 'Aucun film trouvé. Essayez un titre en anglais.' : error.message, aucunResultat ? 'info' : 'error');
    boutonPlus.hidden = true;
  } finally {
    if (jetonCourant === jeton) {
      enCours = false;
      indiquerChargement(boutonPlus, false, 'Charger plus de résultats');
    }
  }
}

function lancerRecherche(value) {
  clearTimeout(temporisation);
  jeton += 1;
  controleurRequete?.abort();
  enCours = false;
  recherche = value.trim();
  reinitialiser();
  if (!recherche) {
    afficherStatut(zoneEtat, 'Saisissez un titre pour commencer votre recherche.');
    return;
  }
  if (recherche.length < 2) {
    afficherStatut(zoneEtat, 'Saisissez au moins deux caractères.');
    return;
  }
  const jetonCourant = jeton;
  temporisation = setTimeout(() => chargerPage(1, jetonCourant), 350);
}

champRecherche.addEventListener('input', event => lancerRecherche(event.target.value));
formulaire.addEventListener('submit', event => {
  event.preventDefault();
  clearTimeout(temporisation);
  lancerRecherche(champRecherche.value);
});
function chargerAffichesUne() {
  suggestions.querySelectorAll('a[data-id-film]').forEach(carte => {
    const image = carte.querySelector('img');
    image.addEventListener('error', () => {
      if (image.src !== afficheIndisponible) image.src = afficheIndisponible;
    });
    obtenirFilm(carte.dataset.idFilm)
      .then(film => {
        if (film.Poster && film.Poster !== 'N/A') image.src = film.Poster;
      })
      .catch(() => {});
  });
}

chargerAffichesUne();
boutonPlus.addEventListener('click', () => {
  if (!enCours && recherche && resultats.childElementCount < totalFilms) chargerPage(numeroPage + 1, jeton);
});

const rechercheInitiale = new URLSearchParams(window.location.search).get('q');
if (rechercheInitiale) {
  champRecherche.value = rechercheInitiale;
  lancerRecherche(rechercheInitiale);
} else afficherStatut(zoneEtat, 'Saisissez un titre pour commencer votre recherche.');

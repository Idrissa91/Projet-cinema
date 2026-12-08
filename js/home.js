import { obtenirFilm } from './api.js';
import { creerCarteFilm, indiquerChargement, afficherStatut } from './ui.js';

const IDENTIFIANTS_SELECTION = [
  'tt1375666',
  'tt0816692',
  'tt0133093',
  'tt4154796',
  'tt0468569',
  'tt1160419',
  'tt15398776',
  'tt1517268',
  'tt9362722',
  'tt1745960',
  'tt6710474',
  'tt0120737'
];
const NOMBRE_FILMS = 4;
const listeFilms = document.querySelector('#liste-selection');
const zoneEtat = document.querySelector('#etat-selection');
const boutonPlus = document.querySelector('#plus-selection');
let position = 0;
let chargement = false;

async function chargerPlus() {
  if (chargement || position >= IDENTIFIANTS_SELECTION.length) return;
  chargement = true;
  indiquerChargement(boutonPlus, true);
  afficherStatut(zoneEtat, 'Chargement de la sélection…');
  const identifiants = IDENTIFIANTS_SELECTION.slice(position, position + NOMBRE_FILMS);
  const resultats = await Promise.allSettled(identifiants.map(id => obtenirFilm(id)));
  let ajoutes = 0;
  resultats.forEach(result => {
    if (result.status === 'fulfilled') {
      const movie = result.value;
      listeFilms.append(creerCarteFilm(movie, { synopsis: movie.Plot }));
      ajoutes++;
    }
  });
  if (ajoutes) position += identifiants.length;
  const error = resultats.find(result => result.status === 'rejected');
  if (error) afficherStatut(zoneEtat, error.reason.message || 'Certains films sont indisponibles.', 'error');
  else afficherStatut(zoneEtat);
  if (!ajoutes && !error) afficherStatut(zoneEtat, 'Aucun film disponible.', 'error');
  boutonPlus.hidden = position >= IDENTIFIANTS_SELECTION.length;
  indiquerChargement(boutonPlus, false);
  chargement = false;
}

boutonPlus.addEventListener('click', chargerPlus);
chargerPlus();

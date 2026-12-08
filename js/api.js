import { OMDB_API_KEY } from './config.js';

const ADRESSE_API = 'https://www.omdbapi.com/';

export class ErreurAPI extends Error {
  constructor(message) { super(message); this.name = 'ErreurAPI'; }
}

export function cleApiConfiguree() {
  return Boolean(OMDB_API_KEY.trim());
}

async function effectuerRequete(parametres, { signal } = {}) {
  if (!cleApiConfiguree()) {
    throw new ErreurAPI('Clé OMDb manquante. Ajoutez votre clé dans js/config.js.');
  }
  const url = new URL(ADRESSE_API);
  url.search = new URLSearchParams({ apikey: OMDB_API_KEY, ...parametres }).toString();
  let reponse;
  try { reponse = await fetch(url, { signal }); }
  catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ErreurAPI('Connexion impossible. Vérifiez votre réseau et réessayez.');
  }
  if (!reponse.ok) throw new ErreurAPI(`Erreur HTTP ${reponse.status}.`);
  let donnees;
  try { donnees = await reponse.json(); }
  catch { throw new ErreurAPI('Réponse du serveur invalide.'); }
  if (donnees.Response === 'False') throw new ErreurAPI(donnees.Error || 'Aucun résultat trouvé.');
  return donnees;
}

export function rechercherFilms(recherche, numeroPage = 1, options = {}) {
  return effectuerRequete({ s: recherche, type: 'movie', page: String(numeroPage) }, options);
}
export function obtenirFilm(imdbId, options = {}) {
  return effectuerRequete({ i: imdbId, plot: 'full' }, options);
}

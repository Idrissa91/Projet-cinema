export const afficheIndisponible = new URL('../assets/afficheindisponible.svg', import.meta.url).href;

export function texteOuDefaut(valeur, valeurDefaut = 'Non renseigné') {
  return valeur && valeur !== 'N/A' ? String(valeur) : valeurDefaut;
}

export function afficherStatut(element, message = '', type = 'info') {
  if (!element) return;
  element.textContent = message;
  element.className = `message-etat ${type === 'error' ? 'message-erreur' : ''}`;
  element.hidden = !message;
}

export function indiquerChargement(bouton, chargement, libelleInitial = 'Charger plus de films') {
  if (!bouton) return;
  bouton.disabled = chargement;
  bouton.textContent = chargement ? 'Chargement…' : libelleInitial;
}

export function creerCarteFilm(movie, { synopsis = '' } = {}) {
  const colonneFilm = document.createElement('article');
  colonneFilm.className = 'col';
  const carte = document.createElement('div');
  carte.className = 'carte-film h-100';
  const image = document.createElement('img');
  image.className = 'affiche-film';
  image.src = texteOuDefaut(movie.Poster, afficheIndisponible);
  image.alt = `Affiche du film ${texteOuDefaut(movie.Title)}`;
  image.loading = 'lazy';
  image.addEventListener('error', () => { if (!image.src.endsWith('afficheindisponible.svg')) image.src = afficheIndisponible; });
  const contenu = document.createElement('div');
  contenu.className = 'contenu-carte-film';
  const annee = document.createElement('p');
  annee.className = 'annee-film';
  annee.textContent = texteOuDefaut(movie.Year, 'Année inconnue');
  const titre = document.createElement('h3');
  titre.className = 'titre-film';
  titre.textContent = texteOuDefaut(movie.Title);
  contenu.append(annee, titre);
  if (synopsis && synopsis !== 'N/A') {
    const resume = document.createElement('p');
    resume.className = 'resume-film';
    resume.textContent = synopsis;
    contenu.append(resume);
  }
  const lien = document.createElement('a');
  lien.className = 'lien-film';
  lien.href = `./movie.html?id=${encodeURIComponent(movie.imdbID)}`;
  lien.textContent = 'Voir la fiche du film';
  lien.setAttribute('aria-label', `Voir les détails de ${texteOuDefaut(movie.Title)}`);
  contenu.append(lien);
  carte.append(image, contenu);
  colonneFilm.append(carte);
  return colonneFilm;
}

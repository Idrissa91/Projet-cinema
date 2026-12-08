# MoviesVibe - Projet de site de cinéma

MoviesVibe est un site web qui permet de découvrir des films, de rechercher un film par son titre et de consulter ses informations grâce à l’API OMDb.

Le site possède un design noir et rouge et fonctionne sur ordinateur, tablette et téléphone.

## Technologies utilisées

- HTML5 : création des pages du site
- CSS3 : personnalisation du design
- Bootstrap 5 : adaptation du site aux différents écrans
- JavaScript : gestion des fonctionnalités
- API OMDb : récupération des informations des films
- Vite : lancement du projet
- Web3Forms : envoi des messages du formulaire
- Git et GitHub : suivi des modifications du projet

## Fonctionnalités

### Page Accueil - index.html

La page Accueil présente une sélection de films avec leurs affiches, leurs titres et leurs résumés.

Le bouton Charger plus permet de découvrir davantage de films. Chaque film possède un lien vers sa fiche détaillée.

### Page Recherche - search.html

Cette page permet de rechercher des films en saisissant leur titre.

Les résultats apparaissent automatiquement sans rechargement de la page.

Le bouton Charger plus permet de voir davantage de résultats.

La section Films à la une présente six films avec leurs affiches. En cliquant sur une affiche, on accède directement aux détails du film.

### Page Détails - movie.html

Cette page présente les informations du film sélectionné :

- Le titre et laffiche
- La date de sortie
- Le résumé complet
- Le genre, le réalisateur et les acteurs
- Les notes et la date de sortie DVD si disponibles

### Page Contact - contact.html

La page Contact permet aux visiteurs de transmettre un message en renseignant leur nom, leur adresse e-mail, un sujet et leur message.

Le formulaire utilise Web3Forms pour envoyer les messages directement par e-mail.

Une page de confirmation apparaît après chaque envoi.

## Installation et lancement

Le projet fonctionne avec Node.js et Vite.

Pour installer les dépendances :

npm install

Pour lancer le site :

npm run dev

Pour préparer la version finale :

npm run build

Le site est accessible avec cette adresse :

http://localhost:5173/

Une connexion Internet est nécessaire pour récupérer les informations des films.

## Organisation du projet

- index.html : page Accueil
- search.html : page Recherche
- movie.html : détails des films
- contact.html : formulaire de contact
- css/style.css : design du site
- js : fichiers JavaScript
- assets : images et ressources
- package.json : configuration du projet
- vite.config.js : configuration de Vite
- .gitignore : fichiers ignorés par Git
- README.md : présentation du projet

## Design et affichage

MoviesVibe utilise un thème noir et rouge inspiré du cinéma.

Le site possède un menu permettant de naviguer entre les différentes pages.

Les cartes des films et les affiches sont adaptées aux différentes tailles des écrans grâce à Bootstrap et au CSS.

Le pied de page contient une présentation du site, les liens de navigation et les icônes des réseaux sociaux.

## Gestion du projet avec Git

Git permet de suivre les modifications du projet.

GitHub permet de conserver le code source et de consulter les différentes versions du projet.

## Source des données

Les informations des films proviennent de API OMDb.

https://www.omdbapi.com/

## Dépôt GitHub

https://github.com/Idrissa91/Projet-cinema

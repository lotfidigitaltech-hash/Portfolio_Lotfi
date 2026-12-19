# Portfolio web — Lotfi

Portfolio personnel responsive réalisé en HTML, CSS et JavaScript natifs.

## Lancer le site
1. Décompresser le dossier.
2. Ouvrir `index.html` dans un navigateur.
3. Pour le développement, ouvrir le dossier dans VS Code et utiliser l'extension Live Server (facultatif).

## Fonctionnalités
- Design responsive ordinateur / tablette / mobile.
- Menu mobile latéral/compact.
- Navigation avec section active et barre de progression.
- Mode clair / sombre mémorisé dans le navigateur.
- Animations d'apparition au défilement.
- Filtrage des projets et fenêtre de détails.
- Liens e-mail, LinkedIn et GitHub.
- Aucun framework ni dépendance JavaScript externe.

## Personnalisation
- Contenu : `index.html`
- Couleurs, typographies et mise en page : `styles.css`
- Interactions : `script.js`

Les informations et descriptions de projets sont basées sur le CV PDF fourni. Les projets sont présentés comme concepts/prototypes lorsque le CV le précise.


## Version PWA
Le portfolio peut être installé comme une application :
- `manifest.webmanifest` décrit l'application et son affichage autonome.
- `service-worker.js` met en cache les fichiers principaux pour une utilisation hors connexion après le premier chargement.
- `icons/` contient les icônes d'installation.
- Le bouton **Installer** déclenche l'invite native quand le navigateur la prend en charge. Sur iPhone/iPad, il affiche les étapes d'ajout à l'écran d'accueil.

### Installation / publication
Pour tester sur le PC, lance le site via `http://localhost` (par exemple avec Live Server). Pour le rendre installable sur un téléphone, publie-le sur un hébergement HTTPS, par exemple GitHub Pages. L'ouverture directe du fichier `index.html` avec `file://` ne permet pas l'installation PWA.

- Le CV PDF fourni est disponible via le bouton « Télécharger mon CV » et mis en cache pour consultation hors connexion après installation/chargement.


## Version 6 — correction du drawer mobile
- Suppression des déplacements animés appliqués au texte du menu, qui pouvaient provoquer un rendu flou sur certains écrans mobiles.
- Animations d’apparition conservées uniquement avec l’opacité.
- Suppression des translations horizontales au survol/à l’activation des liens.
- Cache PWA renouvelé pour forcer le chargement des styles corrigés.

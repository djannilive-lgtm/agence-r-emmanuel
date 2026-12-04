# Agence R-Emmanuel — site web

Site vitrine statique de l'Agence R-Emmanuel SARL (Cocody Angré, Abidjan).

- Racine du dépôt : le site prêt à publier (`index.html`, pages, `assets/`). Vercel ou Netlify le servent tel quel, sans réglage ni build.
- `src/build.mjs` : le générateur des pages (`node src/build.mjs`), avec les textes, services, catégories et biens.

Le site est masqué des moteurs de recherche (balise `noindex` et `robots.txt`) tant qu'il est en présentation.
Les biens et leurs prix sont des exemples à remplacer par les vrais biens de l'agence.

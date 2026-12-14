# Agence R-Emmanuel — site web : accès, sauvegardes et restauration

Fiche établie le 4 décembre 2026. Aucun mot de passe n'est noté ici : garde-les dans ton gestionnaire de mots de passe.

## 1. Où se trouve le site

| Quoi | Où | Remarque |
|---|---|---|
| Site en ligne (GitHub Pages) | https://djannilive-lgtm.github.io/agence-r-emmanuel/ | Public, mis à jour à chaque modification du dépôt |
| Lien de présentation (Claude) | https://claude.ai/artifact/EjTb3qUSxQbyG84qxRUGm5 | Privé : à partager avec le bouton « Partager » de la page |
| Dépôt GitHub (code + site) | https://github.com/djannilive-lgtm/agence-r-emmanuel | Public, branche `main` |
| Compte GitHub propriétaire | `djannilive-lgtm` | L'appli « Claude » y est installée (accès : tous les dépôts) |
| Hébergement Vercel | pas encore en ligne | Compte Vercel relié à Claude : `anonymus8167-6547` (à confirmer) |

Autres comptes GitHub vus pendant le travail : `generationhybrideci-lang` (compte principal Génération Hybride) et `eraprodci-pixel` (ERA-PROD, connecté dans le navigateur de Claude).

## 2. Contenu des sauvegardes

- `agence-r-emmanuel-projet-complet.zip` : tout le projet.
  - `dist/` : le site prêt à publier (c'est ce dossier qu'on met en ligne).
  - `src/build.mjs` : le générateur des pages (textes, services, catégories, biens, photos).
  - `assets/` : styles, scripts, logos, toutes les images (dont `assets/img/real/` = photos réelles des chantiers).
  - les pages `.html` générées, `vercel.json`, `README.md`.
  - `docs/` : le cahier des charges du client.
- `agence-r-emmanuel.bundle` : copie complète du dépôt Git (tout l'historique), utilisable sans GitHub.
- `agence-r-emmanuel-photos-chantiers-hd.zip` : les 51 photos des chantiers en haute définition (2400 px), rangées par chantier. Les RAW d'origine (.dng) restent dans tes Téléchargements (dossiers `wetransfer_img_…`).

## 3. Remettre le site en ligne sans GitHub (le plus rapide)

1. Décompresse `agence-r-emmanuel-projet-complet.zip`.
2. Ouvre https://app.netlify.com/drop et glisse le dossier `dist`.
3. Netlify donne une adresse `xxxx.netlify.app` immédiatement.

Le dossier `dist` marche aussi chez n'importe quel hébergeur (o2switch, Hostinger, cPanel…) : on copie son contenu à la racine du site.

## 4. Recréer le dépôt GitHub si le compte est bloqué

1. Crée un dépôt vide sur un autre compte GitHub (sans README).
2. Dans un terminal :

```
git clone agence-r-emmanuel.bundle agence-r-emmanuel
cd agence-r-emmanuel
git remote set-url origin https://github.com/NOUVEAU-COMPTE/agence-r-emmanuel.git
git push -u origin main
```

Ou plus simple : donne le fichier `.bundle` (ou le zip) à Claude dans une nouvelle conversation et demande-lui de le pousser sur le nouveau dépôt.

## 5. Mettre sur Vercel

Sur vercel.com : « Add New… → Project », importer le dépôt GitHub. Aucun réglage à changer : le site est à la racine du dépôt (Framework : « Other », pas de commande de build, pas de dossier de sortie).

## 6. Modifier le site

- Textes, services, biens, prix, photos : dans `src/build.mjs`.
- Couleurs, mise en page, animations : `assets/site.css` et `assets/anim.js`.
- Regénérer les pages : `node src/build.mjs` (Node 22+), puis recopier les `.html`, `assets/site.css`, `assets/anim.js` et les nouvelles images dans `dist/`.

## 7. Informations du client utilisées sur le site

- Agence R-Emmanuel SARL, Cocody Angré, Abidjan
- Téléphone / WhatsApp principal : +225 01 51 70 93 25
- Autres numéros : +225 07 12 58 42 04, +225 01 70 89 45 25, +225 01 52 56 90 57
- E-mail : remmanuelagence@gmail.com
- Visite : 70 000 FCFA (Cocody), 100 000 FCFA (Abidjan), 150 000 FCFA (Grand Abidjan), 200 000 à 400 000 FCFA (intérieur du pays) ; avance sur les travaux si le chantier est attribué
- Plans 2D et 3D : 300 000 à 500 000 FCFA ; vidéo 3D : 450 000 FCFA ; expertise : 400 000 à 2 000 000 FCFA (grille complète sur la page Visite et devis)

## 8. À valider avec le client avant la mise en ligne définitive

- Ajouter les vrais biens de l’agence (les exemples ont été retirés le 14/12/2026).
- Textes des 3 chantiers (page Réalisations) et prestation « Faux plafonds et éclairage » ajoutée d'après les photos.
- Les photos d’illustration ont été retirées : le site n’utilise plus que les photos de la cliente (et la photo de fond mobile fournie par Yannick).
- Engagements « visites accompagnées » et « un seul interlocuteur ».
- Adresse exacte (7e ou 8e tranche).
- Le site est masqué de Google (noindex) : à retirer pour la vraie mise en ligne (balise `robots` dans `src/build.mjs`, `dist/robots.txt`, en-tête dans `vercel.json`).

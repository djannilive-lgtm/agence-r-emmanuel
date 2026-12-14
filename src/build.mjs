// Générateur du site Agence R-Emmanuel : écrit toutes les pages HTML dans le dossier parent.
import { writeFileSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..');
// numéro de version des fichiers CSS/JS : change dès que le fichier change, pour éviter les vieilles copies en cache
const ver = f => createHash('sha1').update(readFileSync(join(OUT, f))).digest('hex').slice(0, 8);
const N = ' ';
const NAME = 'Agence R-Emmanuel';
const MAIN = 'Demander un devis';
const TEL = '+225 01 51 70 93 25';
const TEL_HREF = 'tel:+2250151709325';
const WA = 'https://wa.me/2250151709325';
const MAIL = 'remmanuelagence@gmail.com';
const PHONES = ['+225 01 51 70 93 25', '+225 07 12 58 42 04', '+225 01 70 89 45 25', '+225 01 52 56 90 57', '+225 01 41 62 00 00', '+225 05 95 27 51 73'];
const fcfa = n => n.toLocaleString('fr-FR').replace(/[   ]/g, N) + N + 'FCFA';
const wa = text => WA + '?text=' + encodeURIComponent(text);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';

// Icônes au trait (charte : « icônes au trait dans un cercle »)
const IC = {
  transactions: '<path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10v9h11v-9"/><circle cx="12" cy="13" r="1.6"/><path d="M12 14.6V17"/>',
  gestion: '<path d="M6 3.5h9l3 3v14H6z"/><path d="M15 3.5v3h3"/><path d="M9 11h6M9 14h6M9 17h3"/>',
  architecture: '<path d="M12 4v3"/><circle cx="12" cy="8.5" r="1.5"/><path d="M11 9.8 6 20M13 9.8 18 20"/><path d="M8 16.5c2.6 1.3 5.4 1.3 8 0"/>',
  travaux: '<path d="M5 6.5h10v3H5z"/><path d="M15 8h3v4h-6v3"/><path d="M11 15h2v5h-2z"/>',
  nettoyage: '<path d="M12 3.5 5 6v5.5c0 4 2.8 7.3 7 9 4.2-1.7 7-5 7-9V6z"/><path d="m9 12 2.2 2.2L15 10.4"/>',
  devis: '<path d="M5 4.5h14v15H5z"/><path d="M8 9h8M8 12.5h8M8 16h4"/>',
  villa: '<path d="M3.5 11.5 12 5l8.5 6.5"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/>',
  appartement: '<path d="M6 20V4.5h12V20"/><path d="M4 20h16"/><path d="M9.5 8h1M13.5 8h1M9.5 11.5h1M13.5 11.5h1M9.5 15h1M13.5 15h1"/>',
  terrain: '<path d="M4 17.5 8 7l8 2 4 8.5z"/><path d="M8 7v-3M16 9V6"/>',
  cle: '<circle cx="8" cy="15.5" r="3.8"/><path d="m10.8 12.7 8.2-8.2"/><path d="m15.8 7.7 2.2 2.2M13.6 9.9l1.6 1.6"/>',
  duplex: '<path d="M3.5 12 9 7.5l3 2.4"/><path d="M5 11v8h14v-8"/><path d="M11 10.5 15.5 7l5 4"/><path d="M12 19v-4h3v4"/>',
};
const icon = (k, cls = 'ic') => `<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 24 24">${IC[k]}</svg></span>`;

const POLES = [
  { slug: 'architecture', nav: 'Architecture', title: 'Architecture et construction', img: 'real/z002.jpg', alt: 'Rendu 3D d’une villa de plain-pied conçue par l’agence : toitures vertes, garage et jardin', ic: 'architecture',
    h1: 'Plans, construction et suivi de chantier',
    lead: `L’agence conçoit vos plans en 2D et en 3D de 300${N}000 à 500${N}000${N}FCFA, construit villas et bâtiments, coordonne le chantier et réhabilite les constructions existantes.`,
    cta: ['Écrire sur WhatsApp', wa('Bonjour, je souhaite un devis pour des plans ou une construction.')],
    facts: [['Plans 2D et 3D', `De 300${N}000 à 500${N}000${N}FCFA`], ['Construction', 'Villas et bâtiments'], ['Chantier', 'Suivi et coordination']],
    h2: 'De la première esquisse à la remise des clés', sub: 'Le prix des plans et des travaux varie selon le projet. Il est fixé après la visite.',
    rows: [['Conception de plans 2D et 3D', 'Plans, images de présentation, devis estimatif et cotes des aménagements.', `300${N}000 à 500${N}000${N}FCFA`], ['Construction de villas et bâtiments', 'Du gros œuvre à la finition.'], ['Suivi et coordination de chantiers', 'Un suivi des travaux et des corps de métier jusqu’à la livraison.'], ['Réhabilitation et rénovation', 'Remise en état et modernisation de constructions existantes.']] },
  { slug: 'immobilier', nav: 'Immobilier', title: 'Immobilier', img: 'remise-cles.jpg', alt: 'Remise d’une clé de maison, suivie d’une poignée de main', ic: 'transactions',
    h1: 'Vente, achat, location et gestion de biens',
    lead: `L’agence vend, achète et loue des biens, gère votre patrimoine immobilier et propose des séjours courts et des locations meublées.`,
    cta: ['Voir les biens', 'biens.html'],
    facts: [['Transactions', 'Vente et achat de biens'], ['Location', 'Location et gestion locative'], ['Meublés', 'Séjours courts et au mois']],
    h2: 'Les services immobiliers', sub: 'Chaque bien du catalogue porte une référence. Donnez-la au téléphone ou sur WhatsApp, l’agence retrouve le bien tout de suite.',
    rows: [['Vente et achat de biens immobiliers', 'Terrains, villas, duplex et appartements.'], ['Location et gestion locative', 'Recherche de locataires, suivi de la location et des loyers.'], ['Gestion de patrimoine immobilier', 'Votre patrimoine suivi et valorisé dans la durée.'], ['Séjours courts et locations meublées', 'Logements meublés à la nuit ou au mois.']] },
  { slug: 'amenagement-decoration', nav: 'Décoration', title: 'Aménagement et décoration', img: 'real/pole-deco.jpg', alt: 'Espace pédicure d’un institut de beauté aménagé par l’agence : mur texturé rétroéclairé, fauteuils blancs et plantes', ic: 'travaux',
    h1: 'Architecture d’intérieur, aménagement et décoration',
    lead: `L’agence conçoit et aménage vos espaces, les décore, installe vos cuisines et fabrique sur mesure vos dressings et votre mobilier.`,
    cta: ['Écrire sur WhatsApp', wa('Bonjour, je souhaite un devis d’aménagement.')],
    facts: [['Intérieur', 'Architecture et décoration'], ['Cuisines', 'Conception et installation'], ['Sur mesure', 'Dressings et mobilier']],
    h2: 'L’excellence dans chaque détail', sub: 'Chaque aménagement est chiffré sur devis, après une visite des lieux.',
    rows: [['Architecture d’intérieur', 'Distribution et conception de vos espaces intérieurs.'], ['Aménagement d’espaces', 'Agencement des pièces, des bureaux et des commerces.'], ['Décoration intérieure', 'Choix des matières, des couleurs, de la lumière et du mobilier.'], ['Conception et installation de cuisines', 'Votre cuisine dessinée, fabriquée et posée.'], ['Dressing et mobilier sur mesure', 'Dressings, lits, rangements et meubles faits pour votre espace.']] },
  { slug: 'procedures-foncieres', nav: 'Procédures', title: 'Procédures administratives et foncières', img: 'plan.jpg', alt: 'Plans d’architecte d’un logement posés sur une table', ic: 'devis',
    h1: 'Permis de construire, ACD et sécurisation foncière',
    lead: `L’agence suit vos démarches administratives et foncières${N}: obtention du permis de construire, Arrêté de Concession Définitive (ACD), régularisation et sécurisation de vos biens.`,
    cta: ['Écrire sur WhatsApp', wa('Bonjour, je souhaite être accompagné pour une procédure foncière.')],
    facts: [['Permis', 'Suivi jusqu’à l’obtention'], ['ACD', 'Accompagnement des démarches'], ['Foncier', 'Régularisation et sécurisation']],
    h2: 'Vos démarches, suivies jusqu’au bout', sub: 'Chaque dossier est étudié avant de vous indiquer les pièces à réunir et les délais.',
    rows: [['Suivi des procédures jusqu’à l’obtention du permis de construire', 'Le dossier est monté et suivi jusqu’à la délivrance du permis.'], ['Accompagnement dans les démarches d’obtention de l’Arrêté de Concession Définitive (ACD)', 'L’agence vous accompagne à chaque étape de la procédure.'], ['Assistance dans la régularisation et la sécurisation foncière des biens immobiliers', 'Pour un bien aux papiers en règle et protégé.']] },
];
const sid = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const SERVICES = POLES.map(p => ({ titre: p.title, ic: p.ic, lien: `${p.slug}.html`, items: p.rows.map(r => r[0]) }));

const CATS = [
  { id: 'sejours', img: 'real/cat-sejours.jpg', alt: 'Salon d’un appartement meublé : canapés orange, tables basses rondes et tapis', nom: 'Séjours courts', sous: 'Meublés à la nuit, façon Airbnb', ic: 'appartement' },
  { id: 'meubles', img: 'real/cat-meubles.jpg', alt: 'Table à manger dressée pour six dans un appartement meublé', nom: 'Appartements meublés', sous: 'Location au mois, prêts à vivre', ic: 'appartement' },
  { id: 'appartements', img: 'immeuble.jpg', alt: 'Façade d’un immeuble résidentiel beige aux balcons arrondis', nom: 'Appartements à louer', sous: 'Logements vides, du studio au 4 pièces', ic: 'appartement' },
  { id: 'maisons-louer', img: 'villa-blanche.jpg', alt: 'Villa blanche à étage avec piscine, derrière des cocotiers', nom: 'Maisons à louer', sous: 'Villas et duplex en location', ic: 'villa' },
  { id: 'maisons-vendre', img: 'duplex-facade.jpg', alt: 'Maison contemporaine en bois et pierre, palmiers devant l’entrée', nom: 'Maisons en vente', sous: 'Villas et duplex à acheter', ic: 'duplex' },
  { id: 'terrains', img: 'terrain-parcelles.jpg', alt: 'Vue aérienne de parcelles délimitées en bordure de ville', nom: 'Terrains en vente', sous: 'Parcelles à Abidjan et à l’intérieur', ic: 'terrain' },
];

const BIENS = [
  { ref: 'REM-001', cat: 'maisons-vendre', type: 'Villa', ic: 'duplex', tx: 'Vente', ville: 'Abidjan', quartier: 'Cocody Angré', titre: 'Villa duplex 5 pièces', prix: 185000000, unite: '', ch: 4, surf: 320, meuble: false, statut: 'Disponible', equip: ['Jardin', 'Garage 2 voitures', 'Cuisine équipée', 'Dépendance'] },
  { ref: 'REM-002', cat: 'meubles', type: 'Appartement', ic: 'appartement', tx: 'Location', ville: 'Abidjan', quartier: 'Cocody Riviera', titre: 'Appartement meublé 3 pièces', prix: 900000, unite: 'par mois', ch: 2, surf: 110, meuble: true, statut: 'Disponible', equip: ['Climatisation', 'Wifi', 'Parking', 'Gardien'] },
  { ref: 'REM-003', cat: 'terrains', type: 'Terrain', ic: 'terrain', tx: 'Vente', ville: 'Bingerville', quartier: 'Bingerville', titre: 'Terrain de 500 m²', prix: 25000000, unite: '', ch: 0, surf: 500, meuble: false, statut: 'Disponible', equip: ['Lotissement approuvé', 'Accès par voie bitumée'] },
  { ref: 'REM-004', cat: 'maisons-vendre', type: 'Villa', ic: 'villa', tx: 'Vente', ville: 'Grand-Bassam', quartier: 'Grand-Bassam', titre: 'Villa basse 4 pièces', prix: 95000000, unite: '', ch: 3, surf: 240, meuble: false, statut: 'Réservé', equip: ['Terrasse', 'Jardin', 'Garage'] },
  { ref: 'REM-005', cat: 'appartements', type: 'Appartement', ic: 'appartement', tx: 'Location', ville: 'Abidjan', quartier: 'Marcory', titre: 'Appartement 2 pièces', prix: 250000, unite: 'par mois', ch: 1, surf: 55, meuble: false, statut: 'Disponible', equip: ['Balcon', 'Placards', 'Gardien'] },
  { ref: 'REM-006', cat: 'sejours', type: 'Appartement', ic: 'appartement', tx: 'Location', ville: 'Dakar', quartier: 'Dakar', titre: 'Appartement meublé 2 pièces', prix: 45000, unite: 'par nuit', ch: 1, surf: 60, meuble: true, statut: 'Disponible', equip: ['Climatisation', 'Wifi', 'Cuisine équipée'] },
  { ref: 'REM-007', cat: 'sejours', type: 'Appartement', ic: 'appartement', tx: 'Location', ville: 'Praia', quartier: 'Praia', titre: 'Appartement meublé 3 pièces', prix: 40000, unite: 'par nuit', ch: 2, surf: 85, meuble: true, statut: 'Disponible', equip: ['Wifi', 'Terrasse', 'Cuisine équipée'] },
  { ref: 'REM-008', cat: 'maisons-louer', type: 'Duplex', ic: 'duplex', tx: 'Location', ville: 'Abidjan', quartier: 'Cocody Angré', titre: 'Duplex 6 pièces', prix: 1200000, unite: 'par mois', ch: 5, surf: 380, meuble: false, statut: 'Loué', equip: ['Jardin', 'Garage', 'Dépendance', 'Groupe électrogène'] },
  { ref: 'REM-009', cat: 'terrains', type: 'Terrain', ic: 'terrain', tx: 'Vente', ville: 'Yamoussoukro', quartier: 'Yamoussoukro', titre: 'Terrain de 1 000 m²', prix: 12000000, unite: '', ch: 0, surf: 1000, meuble: false, statut: 'Disponible', equip: ['Lotissement approuvé'] },
  { ref: 'REM-010', cat: 'maisons-louer', type: 'Villa', ic: 'villa', tx: 'Location', ville: 'Abidjan', quartier: 'Cocody Riviera', titre: 'Villa 4 pièces', prix: 800000, unite: 'par mois', ch: 3, surf: 220, meuble: false, statut: 'Disponible', equip: ['Jardin', 'Garage', 'Gardien'] },
  { ref: 'REM-011', cat: 'sejours', type: 'Appartement', ic: 'appartement', tx: 'Location', ville: 'Abidjan', quartier: 'Cocody Angré', titre: 'Studio meublé', prix: 30000, unite: 'par nuit', ch: 1, surf: 35, meuble: true, statut: 'Disponible', equip: ['Climatisation', 'Wifi', 'Cuisine équipée', 'Parking'] },
  { ref: 'REM-012', cat: 'meubles', type: 'Appartement', ic: 'appartement', tx: 'Location', ville: 'Abidjan', quartier: 'Marcory', titre: 'Appartement meublé 2 pièces', prix: 450000, unite: 'par mois', ch: 1, surf: 60, meuble: true, statut: 'Disponible', equip: ['Climatisation', 'Wifi', 'Gardien'] },
];
const PHOTOS = { 'REM-001': 'duplex-facade.jpg', 'REM-002': 'salon-meuble.jpg', 'REM-003': 'terrain-parcelles.jpg', 'REM-004': 'villa-jardin.jpg', 'REM-005': 'immeuble-soir.jpg', 'REM-006': 'salon.jpg', 'REM-007': 'chambre-coloree.jpg', 'REM-008': 'villa-blanche.jpg', 'REM-009': 'terrain-parcelles.jpg', 'REM-010': 'salon-jardin.jpg', 'REM-011': 'studio-meuble.jpg', 'REM-012': 'cuisine-blanche.jpg' };
BIENS.forEach(b => { b.photo = PHOTOS[b.ref]; });
const TYPES = [...new Set(BIENS.map(b => b.type))];
const VILLES = [...new Set(BIENS.map(b => b.ville))];
const PRIX = [50000, 300000, 1000000, 30000000, 100000000, 200000000];
const bienFile = b => `bien-${b.ref.toLowerCase()}.html`;
const prix = b => `<span data-assumed>${fcfa(b.prix)}</span>${b.unite ? ` <span class="muted">${b.unite}</span>` : ''}`;
const bienMeta = b => [b.surf + N + 'm²', b.ch ? b.ch + N + (b.ch > 1 ? 'chambres' : 'chambre') : null, b.ch ? (b.meuble ? 'Meublé' : 'Non meublé') : null].filter(Boolean).join(' · ');
const bienCard = (b, span = 'span-4') => `<a class="card bien ${span}" href="${bienFile(b)}" data-cat="${b.cat}" data-tx="${b.tx}" data-type="${b.type}" data-ville="${b.ville}" data-ch="${b.ch}" data-meuble="${b.meuble ? 'oui' : 'non'}" data-prix="${b.prix}">
            <div class="bien__panel">${b.photo ? `<img src="assets/img/${b.photo}" alt="Photo d’illustration d’un intérieur" loading="lazy">` : icon(b.ic, 'bien__ic')}<span class="bien__tags"><span class="tagx">${b.tx}</span><span class="tagx tagx--${b.statut === 'Disponible' ? 'ok' : 'off'}">${b.statut}</span></span></div>
            <p class="t-label muted">${b.ref} · ${esc(b.quartier)}</p>
            <h3>${esc(b.titre)}</h3>
            <p class="bien__meta">${bienMeta(b)}</p>
            <p class="bien__prix">${prix(b)}</p>
          </a>`;

const head = ({ title, desc, moment }) => `<!doctype html>
<html lang="fr" data-type="service" data-radius="soft" data-buttons="block" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${title}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.png" type="image/png">
<meta name="theme-color" content="#fdf8ee">
<!-- <link rel="canonical" href="https://www.remmanuelagence.com/"> : à activer une fois le domaine confirmé -->
<meta name="site-kind" content="other">
<meta name="page-type" content="service">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/system.css">
<link rel="stylesheet" href="assets/ui/cards.css">
<link rel="stylesheet" href="assets/motion/motion.css">
<link rel="stylesheet" href="assets/layout/layout.css">
<style>
:root {
  --p-bg: #fdf8ee; --p-surface: #ffffff; --p-ink: #0a2046; --p-muted: #6d6456;
  --p-accent: #c9962e; --p-accent-ink: #0a2046; --p-action: #c9962e; --p-action-ink: #0a2046;
  --p-inv-bg: #f7ead2; --p-inv-surface: #ffffff; --p-inv-ink: #0a2046; --p-inv-muted: #6d6456;
  --p-inv-accent: #a56a12; --p-inv-accent-ink: #ffffff; --p-inv-action: #c9962e; --p-inv-action-ink: #0a2046;
  --font-display: "Playfair Display", Georgia, serif;
  --font-text: "Manrope", system-ui, sans-serif;
  --display-weight: 500;
  --display-tracking: -0.022em;
  --display-tracking-xl: -0.028em;
  --ly-scale: 1.12;
}
</style>
<link rel="stylesheet" href="assets/site.css?v=${ver('assets/site.css')}">
<script>try{if(sessionStorage.getItem('rem-ecran'))document.documentElement.classList.add('ecran-vu')}catch(e){}</script>
<script>document.documentElement.classList.add('js-anim');setTimeout(()=>{if(!window.__anim)document.documentElement.classList.remove('js-anim')},2500)</script>
</head>
<body>
<!-- style : sombre et haut de gamme (référence fournie par le client), couleurs du logo : nuit, or, crème -->`;

const nav = cur => `
<header class="nav nav--centre">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">Aller au contenu</a>
    <a class="nav__logo" href="index.html"><img class="logo" src="assets/logo.png" width="888" height="361" alt="Agence R-Emmanuel SARL"></a>
    <nav class="nav__links" aria-label="Navigation principale">
      <div class="nav__item"><a class="nav__link" href="index.html"${cur === 'accueil' ? ' aria-current="page"' : ''}>Accueil</a></div>
      <div class="nav__item"><a class="nav__link" href="agence.html"${cur === 'agence' ? ' aria-current="page"' : ''}>À propos</a></div>
      <div class="nav__item">
        <a class="nav__link" href="index.html#services"${cur === 'services' ? ' aria-current="page"' : ''}>Nos services <svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <div class="nav__menu nav__menu--services">
          <div class="wrap mega">
            ${POLES.map(p => `<div class="menu-col">
              <a class="mega__titre" href="${p.slug}.html">${icon(p.ic)}${p.title}</a>
              ${p.rows.map(r => `<a href="${p.slug}.html#${sid(r[0])}">${r[0]}</a>`).join('')}
            </div>`).join('')}
          </div>
        </div>
      </div>
      <div class="nav__item"><a class="nav__link" href="realisations.html"${cur === 'realisations' ? ' aria-current="page"' : ''}>Réalisations</a></div>
      <div class="nav__item">
        <a class="nav__link" href="biens.html"${cur === 'biens' ? ' aria-current="page"' : ''}>Biens immobiliers <svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <div class="nav__menu nav__menu--biens">
          <div class="wrap mega mega--biens">
            ${CATS.map(c => `<a class="mega__cat" href="biens.html#${c.id}"><img class="mega__vig" src="assets/img/${c.img}" alt="" loading="lazy"><span><strong>${c.nom}</strong><small>${c.sous}</small></span></a>`).join('')}
            <a class="mega__tous" href="biens.html">Voir tous les biens</a>
          </div>
        </div>
      </div>
      <div class="nav__item"><a class="nav__link" href="chantiers-en-cours.html"${cur === 'chantiers' ? ' aria-current="page"' : ''}>Chantiers en cours</a></div>
      <div class="nav__item"><a class="nav__link" href="cuisines-dressings.html"${cur === 'cuisines' ? ' aria-current="page"' : ''}>Cuisines &amp; dressings</a></div>
    </nav>
    <div class="nav__actions">
      <a class="btn btn--primary" href="contact.html"${cur === 'contact' ? ' aria-current="page"' : ''}>Contact / Devis</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>
</header>
`;

const footer = ({ h2 = 'Parlons de votre projet', line = `La visite coûte 70${N}000${N}FCFA à Cocody et 100${N}000${N}FCFA à Abidjan. Elle est comptée comme une avance sur les travaux si le chantier est confié à l’agence.` } = {}, cur = '') => `
<footer class="pied" id="contact" aria-labelledby="close-h">
  <div class="wrap pied__grid">
    <div class="pied__cta">
      <h2 id="close-h">${h2}</h2>
      <p>${line}</p>
      <a class="btn btn--primary" href="visite-devis.html">${MAIN}${arrow}</a>
    </div>
    <ul class="pied__contact">
      <li><span class="pic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 6.5h16v11H4z"/><path d="m4 7 8 6 8-6"/></svg></span><a href="mailto:${MAIL}">${MAIL}</a></li>
      <li><span class="pic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 4h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.500-2 4 1.500v3a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 2-2z"/></svg></span><span><a href="${TEL_HREF}">${TEL}</a><br><a href="tel:+2250712584204">+225 07 12 58 42 04</a><br><a href="tel:+2250170894525">+225 01 70 89 45 25</a><br><a href="tel:+2250152569057">+225 01 52 56 90 57</a></span></li>
      <li><span class="pic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/></svg></span><span>Cocody Angré, Abidjan<br>Côte d’Ivoire</span></li>
      <li><span class="pic" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.500"/><path d="M13 20.500v-7h2.500l.5-3H13V9c0-1 .500-1.500 1.500-1.500H16V5h-2.200C11.800 5 10.500 6.300 10.500 8.500v2H8.500v3h2v7"/></svg></span><span>Facebook : Agence R-Emmanuel Immobilier</span></li>
    </ul>
    <div class="pied__marque">
      <a class="nav__logo" href="index.html"><img class="logo" src="assets/logo-sombre.png" width="888" height="360" alt="Agence R-Emmanuel SARL"></a>
      <p>Construire, aménager, architecture d’intérieur, rénover, vendre, louer et gérer : une seule agence pour tout le parcours de votre logement.</p>
      <p class="pied__liens"><a href="realisations.html">Réalisations</a> · <a href="agence.html">L’agence</a> · <a href="contact.html">Contact</a> · <a href="visite-devis.html">Visite et devis</a></p>
    </div>
  </div>
  <div class="wrap pied__plan">
    <div><h3>Nos services</h3><ul>${POLES.map(p => `<li><a href="${p.slug}.html">${p.title}</a></li>`).join('')}</ul></div>
    <div><h3>Nos biens</h3><ul>${CATS.map(c => `<li><a href="biens.html#${c.id}">${c.nom}</a></li>`).join('')}</ul></div>
  </div>
  <div class="wrap pied__legal">
    <span>&copy; 2026 Agence R-Emmanuel SARL. Tous droits réservés.</span>
    <span>R-Emmanuel Immobilier, votre logement on le voit comme vous${N}!</span>
  </div>
</footer>

<nav class="tabbar" aria-label="Navigation rapide">
  ${[
    ['index.html', 'Accueil', '<path d="M3.5 11.5 12 5l8.5 6.5"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/>', ['accueil']],
    ['biens.html', 'Biens', IC.cle, ['biens']],
    [WA, 'WhatsApp', '<path d="M12 3.5a8.5 8.5 0 0 0-7.4 12.7L3.5 20.5l4.4-1.1A8.5 8.5 0 1 0 12 3.5z"/><path d="M9 8.6c.3-.6.8-.6 1-.1l.6 1.4c.1.3 0 .6-.2.8l-.5.5c.5 1.1 1.4 2 2.5 2.5l.5-.5c.2-.2.5-.3.8-.2l1.4.6c.5.2.5.7-.1 1-.9.6-2.3.6-4-.6-1.4-1-2.3-2.3-2.5-3.4-.1-.8.1-1.5.5-2z"/>', [], true],
    ['index.html#services', 'Services', IC.travaux, ['services', 'cuisines', 'chantiers', 'realisations']],
    ['contact.html', 'Contact', '<path d="M6 4h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 2-2z"/>', ['contact', 'devis']],
  ].map(([href, label, svg, curs, centre]) => `<a class="tabbar__item${centre ? ' tabbar__item--centre' : ''}" href="${href}"${curs.includes(cur) ? ' aria-current="page"' : ''}><span class="tabbar__ic"><svg viewBox="0 0 24 24" aria-hidden="true">${svg}</svg></span><span class="tabbar__txt">${label}</span></a>`).join('\n  ')}
</nav>

<script type="module" src="assets/system.js"></script>
<script type="module" src="assets/motion/motion.js"></script>
<script type="module" src="assets/anim.js?v=${ver('assets/anim.js')}"></script>
</body>
</html>
`;

const page = (file, opts, cur, body, foot = {}) => writeFileSync(join(OUT, file), head(opts) + nav(cur) + body + footer(foot, cur));

const heroStatement = ({ h1, lead, btns, facts, img, alt = '', eyebrow = 'Agence R-Emmanuel' }) => `
  <section class="ph${img ? ' ph--img' : ''}" aria-labelledby="hero-h">
    <div class="wrap ph__in">
      <div class="ph__txt">
        <p class="eyebrow">${eyebrow}</p>
        <h1 id="hero-h">${h1}</h1>
        <p class="ph__lead">${lead}</p>
        <div class="btn-row">${btns}</div>
      </div>
      ${img ? `<div class="ph__img"><img src="assets/img/${img}" alt="${alt}"></div>` : ''}
    </div>
    <div class="wrap"><dl class="faits">
      ${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('\n      ')}
    </dl></div>
  </section>`;

/* ------------------------------------------------------------------ accueil */
page('index.html', {
  title: `${NAME} : agence immobilière à Cocody Angré, Abidjan`,
  desc: `Architecture et construction, immobilier, aménagement et décoration, procédures foncières : l’Agence R-Emmanuel SARL, un partenaire unique pour vos projets immobiliers à Abidjan.`,
}, 'accueil', `
<div class="ecran" id="ecran" role="dialog" aria-modal="true" aria-labelledby="ecran-h">
  <img class="ecran__fond" src="assets/img/accueil-mobile.jpg" alt="" aria-hidden="true">
  <div class="ecran__haut">
    <img class="ecran__logo" src="assets/logo-sombre.png" width="888" height="360" alt="Agence R-Emmanuel SARL">
    <p class="ecran__titre" id="ecran-h">Agence immobilière à Cocody Angré, Abidjan</p>
  </div>
  <div class="ecran__bas">
    <ul class="ecran__trio">
      <li><a href="biens.html#r-v-0-0-0" data-ecran-ok>${icon('villa', 'ecran__ic')}<strong>Acheter</strong><small>Maisons et terrains</small></a></li>
      <li><a href="biens.html#r-l-0-0-0" data-ecran-ok>${icon('cle', 'ecran__ic')}<strong>Louer</strong><small>Meublés et logements</small></a></li>
      <li><a href="amenagement-decoration.html" data-ecran-ok>${icon('travaux', 'ecran__ic')}<strong>Aménager</strong><small>Construction et déco</small></a></li>
    </ul>
    <button class="ecran__entrer" type="button" id="ecran-entrer">Entrer sur le site${arrow}</button>
  </div>
</div>
<script>
(() => {
  const e = document.getElementById('ecran'), html = document.documentElement;
  const vu = () => { try { sessionStorage.setItem('rem-ecran', '1'); } catch (x) {} };
  document.getElementById('ecran-entrer').addEventListener('click', () => { vu(); e.classList.add('ecran--sort'); setTimeout(() => { html.classList.add('ecran-vu'); scrollTo(0, 0); }, 450); });
  e.querySelectorAll('[data-ecran-ok]').forEach(a => a.addEventListener('click', vu));
})();
</script>
<main id="top">
  <section class="hx" aria-labelledby="hero-h">
    <div class="hx__fond">
      <img class="hx__bg" src="assets/img/real/accueil-villa.jpg" alt="Salon d’une villa aménagée par l’agence : canapés, meuble TV éclairé et sol en marbre" fetchpriority="high">
    </div>
    <div class="wrap hx__in">
      <p class="eyebrow">R-Emmanuel Immobilier, votre logement on le voit comme vous${N}!</p>
      <h1 id="hero-h">Agence immobilière à <em>Cocody Angré</em>, Abidjan</h1>
      <p class="hx__lead">Un partenaire unique pour tous vos projets immobiliers${N}: nous vous accompagnons à chaque étape pour concevoir, réaliser et valoriser votre patrimoine.</p>
      <div class="btn-row"><a class="btn btn--primary" href="visite-devis.html">${MAIN}${arrow}</a><a class="btn btn--secondary" href="#services">Découvrir nos services${arrow}</a></div>
      <ul class="gages">
        <li>Construire</li>
        <li>Aménager</li>
        <li>Architecture d’intérieur</li>
        <li>Rénover</li>
        <li>Vendre</li>
        <li>Louer</li>
        <li>Gérer</li>
      </ul>
    </div>
    <div class="wrap">
      <form class="recherche" id="recherche" aria-label="Rechercher un bien">
        <div class="recherche__tx" role="group" aria-label="Type de transaction">
          <button type="button" data-tx="t" aria-pressed="true">Tout</button>
          <button type="button" data-tx="v" aria-pressed="false">Acheter</button>
          <button type="button" data-tx="l" aria-pressed="false">Louer</button>
        </div>
        <div class="field"><label for="r-type">Type de bien</label><select id="r-type">${['Tous les types', ...TYPES].map((t, i) => `<option value="${i}">${t}</option>`).join('')}</select></div>
        <div class="field"><label for="r-ville">Ville</label><select id="r-ville">${['Toutes les villes', ...VILLES].map((t, i) => `<option value="${i}">${t}</option>`).join('')}</select></div>
        <div class="field"><label for="r-prix">Budget maximum</label><select id="r-prix">${[[0, 'Sans limite'], ...PRIX.map(v => [v, fcfa(v)])].map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></div>
        <a class="btn btn--primary recherche__go" id="r-go" href="biens.html">Rechercher${arrow}</a>
        <p class="recherche__n" id="r-n" role="status">${BIENS.length} biens d’exemple au catalogue</p>
      </form>
    </div>
  </section>

  <section class="bande" id="biens" aria-labelledby="biens-h">
    <div class="wrap">
      <div class="tete tete--large">
        <p class="eyebrow">Nos biens</p>
        <h2 id="biens-h">Trouvez le bien qu’il vous faut</h2>
        <p>Choisissez une catégorie pour voir les biens correspondants. Les fiches et leurs photos sont des exemples.</p>
      </div>
      <div class="cats">
        ${CATS.map(c => `<a class="cat" href="biens.html#${c.id}"><span class="cat__img"><img src="assets/img/${c.img}" alt="${c.alt}" loading="lazy"><em>${BIENS.filter(b => b.cat === c.id).length} ${BIENS.filter(b => b.cat === c.id).length > 1 ? 'biens' : 'bien'}</em></span><span class="cat__txt"><strong>${c.nom}</strong><small>${c.sous}</small></span></a>`).join('\n        ')}
      </div>
      <div class="section-head--split biens__une">
        <div><h3>À la une</h3></div>
        <a class="link" href="biens.html">Voir tous les biens</a>
      </div>
      <div class="trio">
        ${[BIENS[0], BIENS[10], BIENS[2]].map(b => bienCard(b, '')).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="bande ground-inverse" id="meubles-residences" aria-labelledby="meubles-h">
    <div class="wrap">
      <div class="tete tete--large">
        <p class="eyebrow">Résidences meublées</p>
        <h2 id="meubles-h">Toutes nos résidences meublées</h2>
        <p>Studios, 2 pièces, 3 pièces et villas, meublés et prêts à vivre, pour un séjour court ou une location au mois.</p>
      </div>
      <div class="cats cats--4">
        ${[['Studios meublés', 'real/a5.jpg', 'Chambre meublée : lit, armoire en bois et télévision murale'], ['2 pièces meublés', 'real/a1.jpg', 'Salon et salle à manger ouverts d’un appartement meublé'], ['3 pièces meublés', 'real/a2.jpg', 'Table à manger dressée pour six dans un appartement meublé'], ['Villas meublées', 'real/v1.jpg', 'Salon de villa : canapé d’angle, meuble TV et faux plafond à caissons']].map(([n, img, alt]) => `<a class="cat" href="biens.html#meubles"><span class="cat__img"><img src="assets/img/${img}" alt="${alt}" loading="lazy"></span><span class="cat__txt"><strong>${n}</strong><small>Meublés et prêts à vivre</small></span></a>`).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="bande ground-inverse" id="confiance" aria-labelledby="confiance-h">
    <div class="wrap">
      <div class="tete tete--large">
        <p class="eyebrow">Pourquoi l’agence</p>
        <h2 id="confiance-h">Une agence établie, des engagements clairs</h2>
        <p>L’Agence R-Emmanuel est une SARL installée à Cocody Angré. Ses prix de visite sont publics et vous savez à qui parler, du premier appel à la remise des clés.</p>
      </div>
      <dl class="stats">
        <div>${icon('nettoyage', 'sic')}<p class="stats__label">Services</p><dt>4 pôles</dt><dd>De la recherche foncière à la gestion du patrimoine</dd></div>
        <div>${icon('devis', 'sic')}<p class="stats__label">Visite et devis</p><dt><small>dès</small> 70${N}000 <small>FCFA</small></dt><dd>À Cocody, une avance sur les travaux</dd></div>
        <div>${icon('architecture', 'sic')}<p class="stats__label">Plans 2D et 3D</p><dt><small>dès</small> 300${N}000 <small>FCFA</small></dt><dd>Plans, images et devis estimatif</dd></div>
        <div>${icon('villa', 'sic')}<p class="stats__label">Présence</p><dt>3 pays</dt><dd>Côte d’Ivoire, Sénégal, Cap-Vert</dd></div>
      </dl>
      <ul class="engagements">
        <li><strong>Des prix annoncés avant la visite</strong><span>De 70${N}000${N}FCFA à Cocody à 150${N}000${N}FCFA dans le Grand Abidjan, comptés comme une avance sur les travaux si vous confiez le chantier.</span></li>
        <li><strong>Un seul interlocuteur</strong><span>Foncier, plans, chantier, décoration, vente et gestion sont suivis par la même agence.</span></li>
        <li><strong>Des visites accompagnées</strong><span>Chaque bien se visite sur rendez-vous, avec un membre de l’agence.</span></li>
        <li><strong>Une équipe sur le terrain</strong><span>L’agence est présente sur ses chantiers, du gros œuvre à la finition.</span></li>
      </ul>
    </div>
  </section>

  <section class="bande" id="services" aria-labelledby="services-h">
    <div class="wrap">
      <div class="tete tete--large">
        <p class="eyebrow">Nos services</p>
        <h2 id="services-h">Tous les services de l’agence</h2>
        <p>De la recherche foncière à la gestion de votre patrimoine${N}: ${SERVICES.reduce((n, g) => n + g.items.length, 0)} prestations, une seule agence.</p>
      </div>
      <div class="services">
        ${SERVICES.map(g => `<article class="service">
          <header>${icon(g.ic)}<h3>${g.titre}</h3></header>
          <ul>${g.items.map(i => `<li>${i}</li>`).join('')}</ul>
          <a class="link" href="${g.lien}">En savoir plus</a>
        </article>`).join('\n        ')}
        <article class="service service--devis">
          <header>${icon('devis')}<h3>Visite et devis</h3></header>
          <ul><li>70${N}000${N}FCFA à Cocody, 100${N}000${N}FCFA à Abidjan</li><li>150${N}000${N}FCFA dans le Grand Abidjan</li><li>Une avance sur les travaux si le chantier est confié à l’agence</li></ul>
          <a class="link" href="visite-devis.html#grille">Voir la grille tarifaire</a>
          <a class="btn btn--primary" href="visite-devis.html">${MAIN}${arrow}</a>
        </article>
      </div>
    </div>
  </section>

  <section class="bande ground-inverse" id="savoir-faire" aria-labelledby="sf-h">
    <div class="wrap duo">
      <div class="tete">
        <p class="eyebrow">Nos réalisations</p>
        <h2 id="sf-h">Nos chantiers, du gros œuvre à l’aménagement</h2>
        <p>Faux plafonds lumineux, dressings éclairés, salons et cuisines${N}: des chantiers récents de l’agence, photographiés sur place.</p>
        <a class="btn btn--secondary" href="realisations.html">Voir nos réalisations${arrow}</a>
      </div>
      <div class="mosaique">
        <a class="vignette vignette--a" href="realisations.html#villa"><img src="assets/img/real/mos-salon.jpg" alt="Salon de villa : canapé d’angle, meuble TV noir éclairé, faux plafond à caissons" loading="lazy"><span><strong>Salon de villa</strong><small>Meuble TV et faux plafond</small></span></a>
        <a class="vignette vignette--b" href="realisations.html#villa"><img src="assets/img/real/mos-dressing.jpg" alt="Dressing sur mesure en bois sombre, portes vitrées éclairées par LED" loading="lazy"><span><strong>Dressings éclairés</strong><small>Ébénisterie sur mesure</small></span></a>
        <a class="vignette vignette--c" href="realisations.html#institut"><img src="assets/img/real/mos-plafond.jpg" alt="Mur en vagues rétroéclairées au-dessus de tables de soin, dans un institut de beauté" loading="lazy"><span><strong>Murs lumineux</strong><small>Institut de beauté</small></span></a>
        <a class="vignette vignette--d" href="architecture.html"><img src="assets/img/terrain.jpg" alt="Une membre de l’équipe en casque et gilet de l’agence, devant une caisse à outils" loading="lazy"><span><strong>Suivi de chantier</strong><small>L’équipe sur le terrain</small></span></a>
      </div>
    </div>
  </section>

  <section class="bande" id="tarifs" aria-labelledby="tarifs-h">
    <div class="wrap duo">
      <div class="tete">
        <p class="eyebrow">Visite et devis</p>
        <h2 id="tarifs-h">Du premier appel à la remise des clés</h2>
        <p>La visite est comptée comme une avance sur les travaux si le chantier est confié à l’agence.</p>
        <a class="btn btn--secondary" href="visite-devis.html">${MAIN}${arrow}</a>
      </div>
      <ol class="parcours">
        <li><span class="num">01</span><h3>Demande</h3><p>Vous décrivez le besoin, le lieu, le budget et la date souhaitée.</p></li>
        <li><span class="num">02</span><h3>Visite</h3><p>De 70${N}000${N}FCFA à Cocody à 150${N}000${N}FCFA dans le Grand Abidjan.</p></li>
        <li><span class="num">03</span><h3>Devis</h3><p>Un devis détaillé avant tout engagement. Plans 2D et 3D${N}: 300${N}000 à 500${N}000${N}FCFA.</p></li>
        <li><span class="num">04</span><h3>Chantier</h3><p>Le suivi va du gros œuvre à la finition.</p></li>
      </ol>
    </div>
  </section>
</main>
<script>
(() => {
  const B = ${JSON.stringify(BIENS.map(b => [b.tx === 'Vente' ? 'v' : 'l', TYPES.indexOf(b.type) + 1, VILLES.indexOf(b.ville) + 1, b.prix]))};
  const f = document.getElementById('recherche'), go = document.getElementById('r-go'), n = document.getElementById('r-n');
  const tabs = [...f.querySelectorAll('.recherche__tx button')]; let tx = 't';
  const v = id => +document.getElementById(id).value;
  const maj = () => {
    const ty = v('r-type'), vi = v('r-ville'), px = v('r-prix');
    const k = B.filter(b => (tx === 't' || b[0] === tx) && (!ty || b[1] === ty) && (!vi || b[2] === vi) && (!px || b[3] <= px)).length;
    go.href = 'biens.html#r-' + tx + '-' + ty + '-' + vi + '-' + px;
    n.textContent = k === 0 ? 'Aucun bien d’exemple ne correspond pour l’instant' : k + (k > 1 ? ' biens correspondent' : ' bien correspond');
  };
  tabs.forEach(b => b.addEventListener('click', () => { tx = b.dataset.tx; tabs.forEach(o => o.setAttribute('aria-pressed', o === b ? 'true' : 'false')); maj(); }));
  f.addEventListener('change', maj);
  f.addEventListener('submit', e => e.preventDefault());
  maj();
})();
</script>
`);

/* ------------------------------------------------------------------ pôles */
for (const p of POLES) {
  const ext = /^https?:/.test(p.cta[1]);
  page(`${p.slug}.html`, {
    title: `${p.title} : ${NAME}, Abidjan`,
    desc: p.lead,
  }, 'services', `
<main id="top">
${heroStatement({
  h1: p.h1, lead: p.lead, img: p.img, alt: p.alt, eyebrow: 'Nos services',
  btns: `<a class="btn btn--primary" href="visite-devis.html">${MAIN}${arrow}</a><a class="btn btn--secondary" href="${p.cta[1]}">${p.cta[0]}</a>`,
  facts: p.facts,
})}

  <section class="bande ground-inverse" id="prestations" aria-labelledby="prestations-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5 stack-5">
          ${icon(p.ic)}
          <h2 id="prestations-h">${p.h2}</h2>
          <p class="t-lead">${p.sub}</p>
        </div>
        <ul class="rows span-6 start-7">
          ${p.rows.map(([n, l, v]) => `<li id="${sid(n)}"><span class="rows__name">${n}</span><p>${l}</p>${v ? `<span class="rows__value">${v}</span>` : ''}</li>`).join('\n          ')}
        </ul>
      </div>
    </div>
  </section>${p.slug === 'amenagement-decoration' ? `
  <section class="bande" id="realisations" aria-labelledby="real-h">
    <div class="wrap">
      <div class="chantier__tete">
        <div><p class="eyebrow">Sur nos chantiers</p><h2 id="real-h">Quelques réalisations</h2></div>
        <div class="stack-4"><p class="t-lead">Faux plafonds lumineux, dressings éclairés, meubles TV${N}: des photos prises chez nos clients.</p><a class="btn btn--secondary" href="realisations.html">Voir toutes les réalisations${arrow}</a></div>
      </div>
      <ul class="galerie galerie--lien">
        ${[['i1', 'institut', 'Tables de soin sous un mur en vagues rétroéclairées'], ['v2', 'villa', 'Dressing en bois sombre, portes vitrées éclairées'], ['i6', 'institut', 'Arche et faux plafond aux formes courbes, éclairage LED'], ['v5', 'villa', 'Meuble TV mural noir, niches éclairées']].map(([f, id, a]) => `<li><a class="galerie__item" href="realisations.html#${id}"><img src="assets/img/real/${f}.jpg" alt="${a}" loading="lazy" width="900" height="1200"></a></li>`).join('')}
      </ul>
    </div>
  </section>` : ''}
</main>
`);
}

/* ------------------------------------------------------------------ catalogue */
const uniq = k => [...new Set(BIENS.map(b => b[k]))];
const sel = (id, label, opts) => `<div class="field"><label for="${id}">${label}</label><select id="${id}" name="${id}">${opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></div>`;
page('biens.html', {
  title: `Biens à vendre et à louer : ${NAME}, Abidjan`,
  desc: `Villas, duplex, appartements et terrains à vendre ou à louer à Abidjan, en Côte d’Ivoire, à Dakar et au Cap-Vert, avec l’Agence R-Emmanuel.`,
}, 'biens', `
<main id="top">
  <section class="bande page-top" id="catalogue" aria-labelledby="hero-h">
    <div class="wrap">
      <div class="section-head">
        <h1 id="hero-h" class="h1-page">Biens à vendre et à louer</h1>
        <p>Villas, duplex, appartements et terrains à Abidjan, à l’intérieur du pays, à Dakar et au Cap-Vert. <strong>Les ${BIENS.length} fiches ci-dessous sont des exemples</strong>, en attendant les biens de l’agence.</p>
      </div>
      <div class="onglets" id="onglets" role="group" aria-label="Catégories de biens">
        <button type="button" class="onglet" data-cat="" aria-pressed="true">Tous les biens</button>
        ${CATS.map(c => `<button type="button" class="onglet" data-cat="${c.id}" aria-pressed="false">${c.nom}</button>`).join('')}
      </div>
      <form class="filtres" id="filtres" aria-label="Filtrer les biens">
        ${sel('f-tx', 'Transaction', [['', 'Vente et location'], ['Vente', 'Vente'], ['Location', 'Location']])}
        ${sel('f-type', 'Type de bien', [['', 'Tous les types'], ...uniq('type').map(t => [t, t])])}
        ${sel('f-ville', 'Ville', [['', 'Toutes les villes'], ...uniq('ville').map(t => [t, t])])}
        ${sel('f-ch', 'Chambres', [['', 'Indifférent'], ['1', '1 et plus'], ['2', '2 et plus'], ['3', '3 et plus'], ['4', '4 et plus']])}
        ${sel('f-meuble', 'Meublé', [['', 'Indifférent'], ['oui', 'Meublé'], ['non', 'Non meublé']])}
        ${sel('f-prix', 'Budget maximum', [['', 'Sans limite'], ['50000', fcfa(50000)], ['300000', fcfa(300000)], ['1000000', fcfa(1000000)], ['30000000', fcfa(30000000)], ['100000000', fcfa(100000000)], ['200000000', fcfa(200000000)]])}
      </form>
      <p class="filtres__etat" id="etat" role="status">${BIENS.length} biens affichés</p>
      <div class="grid biens" id="liste">
        ${BIENS.map(b => bienCard(b)).join('\n        ')}
      </div>
      <p class="filtres__vide" id="vide" hidden>Aucun bien ne correspond à ces critères. <button class="link" type="button" id="raz">Effacer les filtres</button></p>
    </div>
  </section>
</main>
<script>
(() => {
  const f = document.getElementById('filtres'), cards = [...document.querySelectorAll('#liste .bien')];
  const etat = document.getElementById('etat'), vide = document.getElementById('vide');
  const v = id => document.getElementById(id).value;
  const onglets = [...document.querySelectorAll('.onglet')]; let cat = '';
  const setCat = c => { cat = onglets.some(o => o.dataset.cat === c) ? c : ''; onglets.forEach(o => o.setAttribute('aria-pressed', o.dataset.cat === cat ? 'true' : 'false')); run(); };
  const run = () => {
    let n = 0;
    for (const c of cards) {
      const d = c.dataset;
      const ok = (!cat || d.cat === cat) && (!v('f-tx') || d.tx === v('f-tx')) && (!v('f-type') || d.type === v('f-type')) && (!v('f-ville') || d.ville === v('f-ville'))
        && (!v('f-ch') || +d.ch >= +v('f-ch')) && (!v('f-meuble') || d.meuble === v('f-meuble')) && (!v('f-prix') || +d.prix <= +v('f-prix'));
      c.hidden = !ok; if (ok) n++;
    }
    etat.textContent = n + (n > 1 ? ' biens affichés' : ' bien affiché');
    vide.hidden = n > 0;
  };
  f.addEventListener('change', run);
  f.addEventListener('submit', e => e.preventDefault());
  document.getElementById('raz').addEventListener('click', () => { f.reset(); setCat(''); });
  onglets.forEach(o => o.addEventListener('click', () => setCat(o.dataset.cat)));
  const TYPES = ${JSON.stringify(TYPES)}, VILLES = ${JSON.stringify(VILLES)};
  const fromHash = () => {
    const h = location.hash.slice(1), r = h.match(/^r-([tvl])-(\\d+)-(\\d+)-(\\d+)$/);
    if (!r) return setCat(h);
    document.getElementById('f-tx').value = r[1] === 'v' ? 'Vente' : r[1] === 'l' ? 'Location' : '';
    document.getElementById('f-type').value = TYPES[+r[2] - 1] || '';
    document.getElementById('f-ville').value = VILLES[+r[3] - 1] || '';
    const px = document.getElementById('f-prix'); px.value = [...px.options].some(o => o.value === r[4]) ? r[4] : '';
    setCat('');
  };
  addEventListener('hashchange', fromHash); fromHash();
})();
</script>
`, { h2: 'Un bien vous intéresse', line: 'Donnez sa référence à l’agence. La visite se fait sur rendez-vous.' });

/* ------------------------------------------------------------------ fiches */
for (const b of BIENS) {
  const msg = `Bonjour, je souhaite visiter le bien ${b.ref} (${b.titre}, ${b.quartier}).`;
  const autres = BIENS.filter(x => x.ref !== b.ref && (x.tx === b.tx || x.type === b.type)).slice(0, 3);
  page(bienFile(b), {
    title: `${b.titre} à ${b.quartier}, ${b.tx.toLowerCase()} : ${NAME}`,
    desc: `${b.titre} à ${b.quartier}, en ${b.tx.toLowerCase()} avec l’Agence R-Emmanuel. Référence ${b.ref}, ${b.surf} m².`,
  }, 'biens', `
<main id="top">
  <section class="bande page-top" id="fiche" aria-labelledby="hero-h">
    <div class="wrap">
      <p class="fil"><a class="link link--back" href="biens.html">Tous les biens</a></p>
      <div class="grid grid--top">
        <div class="span-6">
          <div class="bien__panel bien__panel--xl">${b.photo ? `<img src="assets/img/${b.photo}" alt="Photo d’illustration d’un intérieur" loading="lazy">` : icon(b.ic, 'bien__ic')}<span class="bien__tags"><span class="tagx">${b.tx}</span><span class="tagx tagx--${b.statut === 'Disponible' ? 'ok' : 'off'}">${b.statut}</span><span class="tagx">Bien d’exemple</span></span></div>
        </div>
        <div class="span-5 start-8 stack-5">
          <p class="t-label muted">Référence ${b.ref}</p>
          <h1 id="hero-h" class="h1-page">${esc(b.titre)} à ${esc(b.quartier)}</h1>
          <p class="fiche__prix">${prix(b)}</p>
          <ul class="rows rows--spec">
            <li><span class="rows__name">Transaction</span><span class="rows__value">${b.tx}</span></li>
            <li><span class="rows__name">Surface</span><span class="rows__value">${b.surf}${N}m²</span></li>
            ${b.ch ? `<li><span class="rows__name">Chambres</span><span class="rows__value">${b.ch}</span></li>
            <li><span class="rows__name">Ameublement</span><span class="rows__value">${b.meuble ? 'Meublé' : 'Non meublé'}</span></li>` : ''}
            <li><span class="rows__name">Secteur</span><span class="rows__value">${esc(b.quartier)}</span></li>
            <li><span class="rows__name">Équipements</span><span class="rows__value rows__value--wrap">${b.equip.join(', ')}</span></li>
          </ul>
          <div class="btn-row">
            <a class="btn btn--primary" href="${wa(msg)}">Écrire sur WhatsApp${arrow}</a>
            <a class="btn btn--secondary" href="visite-devis.html">Programmer une visite</a>
          </div>
          <p class="t-small muted">L’adresse exacte est donnée lors de la visite.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="bande ground-inverse" id="similaires" aria-labelledby="similaires-h">
    <div class="wrap">
      <div class="section-head--split">
        <div><h2 id="similaires-h">Des biens similaires</h2></div>
        <a class="link" href="biens.html">Voir tous les biens</a>
      </div>
      <div class="grid">
        ${autres.map(x => bienCard(x)).join('\n        ')}
      </div>
    </div>
  </section>
</main>
`, { h2: 'Un bien vous intéresse', line: `Donnez la référence ${b.ref} à l’agence. La visite se fait sur rendez-vous.` });
}

/* ------------------------------------------------------------------ visite et devis */
page('visite-devis.html', {
  title: `Visite et devis : ${NAME}, Abidjan`,
  desc: `Demandez une visite et un devis à l’Agence R-Emmanuel : 70 000 FCFA à Cocody, 100 000 FCFA à Abidjan, 150 000 FCFA dans le Grand Abidjan. Grille tarifaire complète.`,
}, 'devis', `
<main id="top">
  <section class="bande page-top" id="demande" aria-labelledby="hero-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5 stack-5">
          <h1 id="hero-h" class="h1-page">Demander une visite et un devis</h1>
          <p class="t-lead">Trois étapes, deux minutes. Votre demande part ensuite sur WhatsApp ou par e-mail, depuis votre téléphone.</p>
          <ul class="rows">
            <li><span class="rows__name">Commune de Cocody</span><span class="rows__value">70${N}000${N}FCFA</span></li>
            <li><span class="rows__name">Abidjan</span><span class="rows__value">100${N}000${N}FCFA</span></li>
            <li><span class="rows__name">Grand Abidjan</span><span class="rows__value">150${N}000${N}FCFA</span></li>
            <li><span class="rows__name">Intérieur du pays</span><span class="rows__value">200${N}000 à 400${N}000${N}FCFA</span></li>
          </ul>
          <p>Les frais de déplacement et de visite comptent comme une avance sur les travaux si le chantier est confié à l’agence. <a class="link" href="#grille">Voir la grille tarifaire complète</a></p>
        </div>
        <form class="devis span-6 start-7" id="devis" novalidate>
          <ol class="devis__pas" aria-label="Étapes de la demande">
            <li data-pas="1" aria-current="step">Votre besoin</li><li data-pas="2">Lieu et budget</li><li data-pas="3">Vos coordonnées</li>
          </ol>
          <fieldset data-etape="1">
            <legend>Votre besoin</legend>
            <div class="field"><label for="d-service">Service</label>
              <select id="d-service" name="service" required aria-describedby="d-service-err">
                <option value="">Choisir un service</option>
                ${POLES.map(p => `<option>${p.title}</option>`).join('')}
              </select>
              <p class="field__error" id="d-service-err" hidden>Choisissez le service qui vous intéresse.</p></div>
            <div class="field"><label for="d-projet">Votre projet en quelques mots</label>
              <textarea id="d-projet" name="projet" rows="4" required aria-describedby="d-projet-err"></textarea>
              <p class="field__error" id="d-projet-err" hidden>Décrivez votre projet en une phrase ou deux.</p></div>
          </fieldset>
          <fieldset data-etape="2" hidden>
            <legend>Lieu et budget</legend>
            <div class="field"><label for="d-zone">Zone</label>
              <select id="d-zone" name="zone" required aria-describedby="d-zone-err">
                <option value="">Choisir une zone</option>
                <option value="Commune de Cocody">Commune de Cocody (visite à 70${N}000${N}FCFA)</option>
                <option value="Abidjan">Abidjan (visite à 100${N}000${N}FCFA)</option>
                <option value="Grand Abidjan">Grand Abidjan (visite à 150${N}000${N}FCFA)</option>
                <option value="Intérieur du pays">Intérieur du pays (visite de 200${N}000 à 400${N}000${N}FCFA)</option>
              </select>
              <p class="field__error" id="d-zone-err" hidden>Choisissez la zone du projet.</p></div>
            <div class="field"><label for="d-lieu">Commune ou ville</label>
              <input id="d-lieu" name="lieu" type="text" autocomplete="address-level2" required aria-describedby="d-lieu-err">
              <p class="field__error" id="d-lieu-err" hidden>Écrivez la commune ou la ville du projet.</p></div>
            <div class="field"><label for="d-budget">Budget prévu, en FCFA (facultatif)</label>
              <input id="d-budget" name="budget" type="text" inputmode="numeric" autocomplete="off"></div>
            <div class="field"><label for="d-date">Date souhaitée pour la visite</label>
              <input id="d-date" name="date" type="text" autocomplete="off" required aria-describedby="d-date-err">
              <p class="field__error" id="d-date-err" hidden>Écrivez le jour qui vous convient, par exemple «${N}samedi 5 décembre${N}».</p></div>
          </fieldset>
          <fieldset data-etape="3" hidden>
            <legend>Vos coordonnées</legend>
            <div class="field"><label for="d-nom">Nom et prénom</label>
              <input id="d-nom" name="nom" type="text" autocomplete="name" required aria-describedby="d-nom-err">
              <p class="field__error" id="d-nom-err" hidden>Écrivez votre nom et votre prénom.</p></div>
            <div class="field"><label for="d-tel">Téléphone</label>
              <input id="d-tel" name="tel" type="tel" autocomplete="tel" inputmode="tel" required aria-describedby="d-tel-err">
              <p class="field__error" id="d-tel-err" hidden>Écrivez un numéro où l’agence peut vous rappeler.</p></div>
            <label class="coche"><input type="checkbox" id="d-ok" name="ok" required aria-describedby="d-ok-err"> <span>J’accepte que l’Agence R-Emmanuel utilise ces informations pour répondre à ma demande.</span></label>
            <p class="field__error" id="d-ok-err" hidden>Cochez la case pour envoyer votre demande.</p>
          </fieldset>
          <div class="btn-row devis__nav">
            <button class="btn btn--secondary" type="button" id="d-prec" hidden>Revenir en arrière</button>
            <button class="btn btn--primary" type="button" id="d-suiv">Continuer</button>
          </div>
          <div class="devis__envoi" id="d-envoi" hidden>
            <p class="t-label muted">Votre demande est prête</p>
            <pre class="devis__recap" id="d-recap"></pre>
            <div class="btn-row">
              <a class="btn btn--primary" id="d-wa" href="${WA}">Envoyer sur WhatsApp${arrow}</a>
              <a class="btn btn--secondary" id="d-mail" href="mailto:${MAIL}">Envoyer par e-mail</a>
            </div>
            <p class="t-small muted">Rien n’est envoyé depuis cette page${N}: le bouton ouvre WhatsApp ou votre messagerie avec le texte ci-dessus. Vous pouvez aussi appeler le ${TEL}.</p>
            <p><button class="link" type="button" id="d-modif">Modifier ma demande</button></p>
          </div>
          <p class="form__status" role="status" id="d-status"></p>
        </form>
      </div>
    </div>
  </section>
  <section class="bande ground-inverse" id="grille" aria-labelledby="grille-h">
    <div class="wrap">
      <div class="tete tete--large">
        <p class="eyebrow">Expertise · Architecture · Construction · Rénovation · Aménagement</p>
        <h2 id="grille-h">Grille tarifaire des prestations</h2>
      </div>
      <div class="tarifs">
        <article class="tarif">
          <h3>1. Déplacement, expertise et visite de chantier</h3>
          <ul class="rows"><li><span class="rows__name">Commune de Cocody</span><span class="rows__value">70${N}000${N}FCFA</span></li><li><span class="rows__name">Abidjan</span><span class="rows__value">100${N}000${N}FCFA</span></li><li><span class="rows__name">Grand Abidjan</span><span class="rows__value">150${N}000${N}FCFA</span></li><li><span class="rows__name">Intérieur du pays</span><span class="rows__value">200${N}000 à 400${N}000${N}FCFA</span></li></ul>
          <p class="tarif__nb">Les frais de déplacement et de visite sont considérés comme une avance sur les travaux lorsque le chantier est attribué à l’Agence R-Emmanuel SARL. Si le chantier ne lui est pas attribué, ils restent acquis au titre des frais de déplacement et de transport. Pour les interventions à l’intérieur du pays, le logement est à la charge du client.</p>
        </article>
        <article class="tarif">
          <h3>2. Prestations à la demande du client</h3>
          <p>Conception de plans 2D et 3D${N}: plans d’aménagement 2D et 3D, images de présentation, devis estimatif ainsi que détails et cotations des dimensions des différents aménagements.</p>
          <ul class="rows"><li><span class="rows__name">Plans 2D et 3D avec images, devis et détails des dimensions</span><span class="rows__value">300${N}000 à 500${N}000${N}FCFA</span></li><li><span class="rows__name">Vidéo de présentation du plan 3D</span><span class="rows__value">450${N}000${N}FCFA</span></li></ul>
          <p class="tarif__nb">Les prestations de conception et la vidéo 3D sont facturées séparément. Elles ne sont pas incluses dans le coût total des travaux.</p>
        </article>
        <article class="tarif">
          <h3>3. Expertise, conseils et rapport écrit</h3>
          <p>Visite et inspection du bien, analyse de son état général, identification des anomalies et éventuelles malfaçons, conseils et recommandations techniques, et rapport écrit.</p>
          <ul class="rows"><li><span class="rows__name">Villa basse</span><span class="rows__value">400${N}000${N}FCFA</span></li><li><span class="rows__name">Duplex</span><span class="rows__value">600${N}000${N}FCFA</span></li><li><span class="rows__name">Projet immobilier</span><span class="rows__value">2${N}000${N}000${N}FCFA</span></li></ul>
        </article>
        <article class="tarif tarif--conditions">
          <h3>Conditions générales</h3>
          <ul class="tarif__liste">
            <li>Les tarifs sont établis selon la nature et l’importance des prestations.</li>
            <li>Toute prestation supplémentaire fera l’objet d’une facturation distincte.</li>
            <li>Les honoraires de conception et d’expertise sont indépendants du coût des travaux.</li>
            <li>Un devis détaillé sera établi avant tout engagement contractuel.</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</main>
<script>
(() => {
  const form = document.getElementById('devis'), sets = [...form.querySelectorAll('fieldset')], pas = [...form.querySelectorAll('.devis__pas li')];
  const prec = document.getElementById('d-prec'), suiv = document.getElementById('d-suiv'), envoi = document.getElementById('d-envoi');
  const navRow = form.querySelector('.devis__nav'), status = document.getElementById('d-status');
  let i = 0;
  const show = () => {
    sets.forEach((s, k) => { s.hidden = k !== i; });
    pas.forEach((p, k) => { if (k === i) p.setAttribute('aria-current', 'step'); else p.removeAttribute('aria-current'); p.classList.toggle('est-fait', k < i); });
    prec.hidden = i === 0; suiv.textContent = i === sets.length - 1 ? 'Préparer ma demande' : 'Continuer';
    navRow.hidden = false; envoi.hidden = true; status.textContent = '';
  };
  const check = set => {
    let first = null, n = 0;
    for (const el of set.querySelectorAll('[required]')) {
      const bad = el.type === 'checkbox' ? !el.checked : !el.value.trim();
      const err = document.getElementById(el.getAttribute('aria-describedby'));
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (err) err.hidden = !bad;
      if (bad) { n++; first = first || el; }
    }
    if (first) { first.focus(); status.textContent = n > 1 ? n + ' champs sont à compléter.' : 'Un champ est à compléter.'; }
    return !first;
  };
  const val = n => form.elements[n].value.trim();
  suiv.addEventListener('click', () => {
    if (!check(sets[i])) return;
    if (i < sets.length - 1) { i++; show(); sets[i].querySelector('input, select, textarea').focus(); return; }
    const lines = ['Bonjour, je souhaite une visite et un devis.', 'Service : ' + val('service'), 'Projet : ' + val('projet'), 'Zone : ' + val('zone') + ', ' + val('lieu')];
    if (val('budget')) lines.push('Budget : ' + val('budget') + ' FCFA');
    lines.push('Date souhaitée : ' + val('date'), 'Nom : ' + val('nom'), 'Téléphone : ' + val('tel'));
    const text = lines.join('\\n');
    document.getElementById('d-recap').textContent = text;
    document.getElementById('d-wa').href = '${WA}?text=' + encodeURIComponent(text);
    document.getElementById('d-mail').href = 'mailto:${MAIL}?subject=' + encodeURIComponent('Demande de visite et de devis') + '&body=' + encodeURIComponent(text);
    sets.forEach(s => { s.hidden = true; }); navRow.hidden = true; envoi.hidden = false;
    pas.forEach(p => { p.classList.add('est-fait'); p.removeAttribute('aria-current'); });
    status.textContent = 'Votre demande est prête à être envoyée.';
    document.getElementById('d-wa').focus();
  });
  prec.addEventListener('click', () => { if (i > 0) { i--; show(); } });
  document.getElementById('d-modif').addEventListener('click', () => { i = 0; show(); });
  form.addEventListener('submit', e => e.preventDefault());
  show();
})();
</script>
`, { h2: 'L’agence répond aussi au téléphone', line: `Appelez le ${TEL} ou écrivez sur WhatsApp au même numéro.` });

/* ------------------------------------------------------------------ agence */
page('agence.html', {
  title: `L’agence : ${NAME} SARL, Cocody Angré`,
  desc: `L’Agence R-Emmanuel SARL est une agence immobilière ivoirienne de Cocody Angré, dirigée par une femme, active en Côte d’Ivoire, au Sénégal et au Cap-Vert.`,
}, 'agence', `
<main id="top">
${heroStatement({
  h1: 'Une agence immobilière ivoirienne, à Cocody Angré', img: 'terrain.jpg', alt: 'Une membre de l’équipe en casque et gilet de l’agence, sur un chantier', eyebrow: 'L’agence',
  lead: `Un partenaire unique pour tous vos projets immobiliers. De la recherche foncière à la sécurisation de vos biens, de la conception architecturale à la construction, de l’aménagement à la décoration, jusqu’à la vente, la location et la gestion immobilière${N}: l’agence vous accompagne à chaque étape pour concevoir, réaliser et valoriser votre patrimoine.`,
  btns: `<a class="btn btn--primary" href="visite-devis.html">${MAIN}${arrow}</a><a class="btn btn--secondary" href="contact.html">Contacter l’agence</a>`,
  facts: [['Raison sociale', 'Agence R-Emmanuel SARL'], ['Siège', 'Cocody Angré, Abidjan'], ['Services', '4 pôles'], ['Pays', 'Côte d’Ivoire, Sénégal, Cap-Vert']],
})}

  <section class="bande ground-inverse" id="valeurs" aria-labelledby="valeurs-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5 stack-5">
          <h2 id="valeurs-h">Les valeurs de l’agence</h2>
          <p class="t-lead">«${N}Nous voyons votre projet comme le nôtre.${N}» C’est la phrase que l’agence écrit sur ses affiches, et la façon dont elle travaille.</p>
        </div>
        <ul class="rows span-6 start-7">
          <li><span class="rows__name">Confiance</span><p>Les prix de visite sont publics et comptent comme une avance sur les travaux.</p></li>
          <li><span class="rows__name">Proximité</span><p>Une agence à Cocody Angré, des équipes sur vos chantiers.</p></li>
          <li><span class="rows__name">Exigence du détail</span><p>Du gros œuvre à la dernière finition.</p></li>
          <li><span class="rows__name">Présence féminine sur les chantiers</span><p>Une directrice à la tête de l’agence et sur le terrain.</p></li>
          <li><span class="rows__name">Foi</span><p>Une valeur que l’agence exprime dans ses messages de fêtes.</p></li>
        </ul>
      </div>
    </div>
  </section>

  <section class="bande" id="zones" aria-labelledby="zones-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="zones-h">Les zones d’intervention</h2>
      </div>
      <ul class="zones">
        <li><span class="zones__nom">Grand Abidjan</span><span class="zones__quoi">Les quatre pôles, depuis l’agence de Cocody Angré</span></li>
        <li><span class="zones__nom">Intérieur de la Côte d’Ivoire</span><span class="zones__quoi">Transactions, plans, chantiers et travaux</span></li>
        <li><span class="zones__nom">Dakar, Sénégal</span><span class="zones__quoi">Appartements et villas meublés</span></li>
        <li><span class="zones__nom">Praia et Sal, Cap-Vert</span><span class="zones__quoi">Appartements et villas meublés</span></li>
      </ul>
    </div>
  </section>
</main>
`);


/* ------------------------------------------------------------------ réalisations */
const CHANTIERS = [
  { id: 'appartements-decores', k: 'z', nom: 'Appartements aménagés et décorés', an: '', couv: 'z001.jpg',
    files: ['z001.jpg', 'z004.jpg', 'z003.jpg', 'z006.jpg', 'z005.jpg', 'z007.jpg', 'z008.jpg', 'z009.jpg', 'z010.jpg', 'z011.jpg', 'z012.jpg', 'z013.jpg'],
    quoi: 'Aménagement, mobilier et décoration',
    txt: `Salons, chambres et coins repas${N}: mobilier, éclairage LED intégré, tasseaux muraux, miroirs et décoration, jusqu’aux derniers détails.`,
    tags: ['Décoration', 'Mobilier', 'Éclairage LED', 'Tasseaux muraux'],
    ph: ['Grand salon blanc, poufs galets et mur TV', 'Salon au canapé orange, plafond lumineux et claustra en bois', 'Chambre au lit éclairé par en dessous, tableau abstrait', 'La même chambre, vue de face', 'Console en bois, lampe trépied et tableau abstrait', 'Salon : tasseaux noirs, meuble TV éclairé, table basse ronde', 'Miroirs ovales, buffet noir et bois, coin bar', 'Fauteuil bleu canard et meuble TV suspendu', 'Tasseaux muraux et branche décorative', 'Salon et coin repas : canapés gris et miroirs ovales', 'Salon lumineux, coussins verts et grande baie', 'Table basse noire et décoration'] },
  { id: 'institut', k: 'i', nom: 'Institut de beauté', an: '2026', couv: 'proj-institut.jpg',
    quoi: 'Décoration, faux plafonds et éclairage',
    txt: `Murs sculptés en vagues, arches et faux plafonds aux formes courbes, éclairage LED intégré, niches de présentation, cabines de soin et espace pédicure.`,
    tags: ['Faux plafonds', 'Éclairage LED', 'Niches sur mesure', 'Décoration'],
    ph: ['Tables de soin sous un mur en vagues rétroéclairées', 'Espace pédicure : mur texturé rétroéclairé, fauteuils et vasques', 'Mur de niches en arches pour présenter les perruques', 'Arche lumineuse en relief sur un mur blanc', 'Boutique : étagères en niches éclairées sous un faux plafond rond', 'Arche et faux plafond aux formes courbes, éclairage LED', 'Cabine de soin : faux plafond en vague et niches éclairées', 'Mur sculpté en courbes, éclairage indirect'] },
  { id: 'villa', k: 'v', nom: 'Villa', an: '2026', couv: 'proj-villa.jpg',
    quoi: 'Ébénisterie sur mesure et décoration',
    txt: `Dressings aux portes vitrées éclairées, meuble TV mural, tête de lit capitonnée, salle à manger, cuisine équipée et faux plafonds à caissons.`,
    tags: ['Dressings', 'Meuble TV', 'Têtes de lit', 'Faux plafonds'],
    ph: ['Salon : canapé d’angle, meuble TV et faux plafond à caissons', 'Dressing en bois sombre, portes vitrées éclairées', 'Tête de lit capitonnée entre deux panneaux en lames de bois', 'Salle à manger, mur rose poudré et suspension', 'Meuble TV mural noir, niches éclairées et lames de bois', 'Cuisine équipée aux façades claires', 'Escalier habillé, main courante noire', 'Chambre d’enfants, deux lits blancs'] },
  { id: 'appartement', k: 'a', nom: 'Appartement meublé', an: '2026', couv: 'proj-appart.jpg',
    quoi: 'Ameublement et décoration, prêt à vivre',
    txt: `Salon et salle à manger ouverts, chambres équipées, cuisine et salle d’eau${N}: un appartement meublé prêt pour la location.`,
    tags: ['Ameublement', 'Décoration', 'Location meublée'],
    ph: ['Salon et salle à manger ouverts', 'Table dressée pour six', 'Coin salon : canapés orange et tables basses rondes', 'Chambre : lit double, TV murale et rideaux bleus', 'Chambre : armoire en bois et TV murale', 'Cuisine équipée, crédence en pierre', 'Salle d’eau avec douche à l’italienne', 'Fauteuil arrondi en velours orange'] },
];
const phFile = (c, i) => c.files ? c.files[i] : `${c.k}${i + 1}.jpg`;
const vignettePh = (c, i, n = c.ph[i]) => `<li><button class="galerie__item" type="button" data-src="assets/img/real/${phFile(c, i)}" data-cap="${esc(c.nom + ' · ' + n)}"><img src="assets/img/real/${phFile(c, i)}" alt="${esc(n)}" loading="lazy" width="900" height="1200"></button></li>`;
const visionneuse = `
<dialog class="visionneuse" aria-label="Photo agrandie">
  <figure><img alt=""><figcaption></figcaption></figure>
  <button class="visionneuse__btn visionneuse__prec" type="button" aria-label="Photo précédente">‹</button>
  <button class="visionneuse__btn visionneuse__suiv" type="button" aria-label="Photo suivante">›</button>
  <button class="visionneuse__btn visionneuse__fermer" type="button" aria-label="Fermer">×</button>
</dialog>
<script type="module">
const d = document.querySelector('.visionneuse'); if (d) {
  const items = [...document.querySelectorAll('.galerie__item')]; let i = 0;
  const img = d.querySelector('img'), cap = d.querySelector('figcaption');
  const show = n => { i = (n + items.length) % items.length; img.src = items[i].dataset.src; img.alt = items[i].querySelector('img').alt; cap.textContent = items[i].dataset.cap; };
  items.forEach((b, n) => b.addEventListener('click', () => { show(n); d.showModal(); }));
  d.querySelector('.visionneuse__prec').onclick = () => show(i - 1);
  d.querySelector('.visionneuse__suiv').onclick = () => show(i + 1);
  d.querySelector('.visionneuse__fermer').onclick = () => d.close();
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
}
</script>`;

page('realisations.html', {
  title: `Nos réalisations : ${NAME}, Abidjan`,
  desc: `Chantiers récents de l’Agence R-Emmanuel : décoration et faux plafonds lumineux d’un institut de beauté, ébénisterie d’une villa, ameublement d’un appartement.`,
}, 'realisations', `
<main id="top">
${heroStatement({
  h1: 'Nos chantiers, du gros œuvre à l’aménagement', img: 'real/proj-villa.jpg', alt: 'Salon d’une villa aménagée par l’agence : fauteuil, canapé d’angle et meuble TV éclairé', eyebrow: 'Réalisations',
  lead: `Des chantiers récents de l’agence${N}: des appartements aménagés et décorés, un institut de beauté, une villa et un appartement meublé. Toutes les photos ont été prises chez nos clients.`,
  btns: `<a class="btn btn--primary" href="visite-devis.html">${MAIN}${arrow}</a><a class="btn btn--secondary" href="${wa('Bonjour, j’ai vu vos réalisations et je souhaite un devis.')}">Écrire sur WhatsApp</a>`,
  facts: CHANTIERS.map(c => [c.nom, c.quoi]),
})}
${CHANTIERS.map((c, n) => `
  <section class="bande${n % 2 ? '' : ' ground-inverse'} chantier" id="${c.id}" aria-labelledby="${c.id}-h">
    <div class="wrap">
      <div class="chantier__tete">
        <div>
          <p class="eyebrow">Chantier ${n + 1}${c.an ? ` · ${c.an}` : ''}</p>
          <h2 id="${c.id}-h">${c.nom}</h2>
        </div>
        <div class="stack-4">
          <p class="t-lead">${c.txt}</p>
          <ul class="chantier__tags">${c.tags.map(t => `<li>${t}</li>`).join('')}</ul>
        </div>
      </div>
      <ul class="galerie">
        ${c.ph.map((_, i) => vignettePh(c, i)).join('\n        ')}
      </ul>
    </div>
  </section>`).join('')}
</main>
${visionneuse}
`, { h2: 'Un projet similaire ?', line: `Décrivez-nous votre espace${N}: l’agence vient le voir et vous remet un devis détaillé avant tout engagement.` });


/* ------------------------------------------------------------------ cuisines et dressings */
const CUIS = [
  ['z078', 'Cuisine', 'Cuisine anthracite, plan de travail blanc et vitrines éclairées'],
  ['z103', 'Cuisine', 'Cuisine avec îlot, façades bois et beige, terminée'],
  ['z102', 'Chantier', 'La même cuisine avec îlot, pendant la pose'],
  ['v2', 'Villa', 'Dressing en bois sombre, portes vitrées éclairées'],
  ['z104', 'Cuisine', 'Cuisine bois et noir mat, plan de travail noir'],
  ['v6', 'Villa', 'Cuisine équipée aux façades claires'],
  ['z079', 'Cuisine', 'Plaque de cuisson et four encastré, cuisine anthracite'],
  ['a6', 'Appartement meublé', 'Cuisine équipée, crédence en pierre'],
  ['z105', 'Cuisine', 'Cuisine bois et noir mat, linéaire d’évier'],
  ['v3', 'Villa', 'Tête de lit capitonnée entre deux panneaux en lames de bois'],
  ['z080', 'Cuisine', 'Hotte et crédence, cuisine anthracite'],
  ['v5', 'Villa', 'Meuble TV mural noir, niches éclairées et lames de bois'],
];
page('cuisines-dressings.html', {
  title: `Cuisines équipées et dressings sur mesure : ${NAME}, Abidjan`,
  desc: `L’Agence R-Emmanuel conçoit et installe des cuisines équipées et fabrique des dressings et du mobilier sur mesure à Abidjan.`,
}, 'cuisines', `
<main id="top">
${heroStatement({
  h1: 'Cuisines équipées et dressings sur mesure', img: 'real/mos-dressing.jpg', alt: 'Dressing sur mesure en bois sombre, portes vitrées éclairées par LED', eyebrow: 'Aménagement et décoration',
  lead: `L’agence dessine votre cuisine et votre dressing selon votre espace, les fabrique et les installe${N}: rangements, plans de travail, éclairage intégré et finitions.`,
  btns: `<a class="btn btn--primary" href="visite-devis.html">${MAIN}${arrow}</a><a class="btn btn--secondary" href="${wa('Bonjour, je souhaite un devis pour une cuisine ou un dressing sur mesure.')}">Écrire sur WhatsApp</a>`,
  facts: [['Cuisines', 'Conception et installation'], ['Dressings', 'Fabriqués sur mesure'], ['Mobilier', 'Fait pour votre espace']],
})}
  <section class="bande" id="realisations" aria-labelledby="cd-h">
    <div class="wrap">
      <div class="chantier__tete">
        <div><p class="eyebrow">Sur nos chantiers</p><h2 id="cd-h">Nos cuisines, dressings et meubles sur mesure</h2></div>
        <div class="stack-4"><p class="t-lead">Des cuisines, dressings et meubles réalisés par l’agence chez ses clients.</p><a class="btn btn--secondary" href="realisations.html">Voir toutes les réalisations${arrow}</a></div>
      </div>
      <ul class="galerie galerie--lien galerie--3">
        ${CUIS.map(([f, ou, a]) => `<li><button class="galerie__item" type="button" data-src="assets/img/real/${f}.jpg" data-cap="${esc(ou + ' · ' + a)}"><img src="assets/img/real/${f}.jpg" alt="${esc(a)}" loading="lazy" width="900" height="1200"></button></li>`).join('\n        ')}
      </ul>
    </div>
  </section>
  <section class="bande ground-inverse" id="prestations" aria-labelledby="pr-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5 stack-5"><h2 id="pr-h">Du dessin à la pose</h2><p class="t-lead">Chaque projet commence par une visite, comptée comme une avance sur les travaux si le chantier est confié à l’agence.</p></div>
        <ul class="rows span-6 start-7">
          <li><span class="rows__name">Conception et installation de cuisines</span><p>Votre cuisine dessinée selon la pièce, fabriquée puis posée.</p></li>
          <li><span class="rows__name">Dressing et mobilier sur mesure</span><p>Dressings, lits, rangements et meubles faits pour votre espace.</p></li>
          <li><span class="rows__name">Éclairage intégré</span><p>Niches et rangements éclairés, comme sur nos chantiers.</p></li>
        </ul>
      </div>
    </div>
  </section>
</main>
${visionneuse}
`, { h2: 'Un projet de cuisine ou de dressing ?', line: `Décrivez-nous votre espace${N}: l’agence vient le voir et vous remet un devis détaillé avant tout engagement.` });

/* ------------------------------------------------------------------ chantiers en cours */
page('chantiers-en-cours.html', {
  title: `Nos chantiers en cours : ${NAME}, Abidjan`,
  desc: `Les chantiers que l’Agence R-Emmanuel mène en ce moment, du gros œuvre à l’aménagement.`,
}, 'chantiers', `
<main id="top">
${heroStatement({
  h1: 'Nos chantiers en cours', img: 'terrain.jpg', alt: 'Une membre de l’équipe en casque et gilet de l’agence, sur un chantier', eyebrow: 'Sur le terrain',
  lead: `Les chantiers que l’agence mène en ce moment, du gros œuvre à l’aménagement. L’équipe est présente sur chaque chantier, jusqu’à la remise des clés.`,
  btns: `<a class="btn btn--primary" href="visite-devis.html">${MAIN}${arrow}</a><a class="btn btn--secondary" href="realisations.html">Voir nos réalisations</a>`,
  facts: [['Suivi', 'Du gros œuvre à la finition'], ['Équipe', 'Présente sur le chantier'], ['Zone', 'Abidjan et intérieur du pays']],
})}
  <section class="bande" id="en-cours" aria-labelledby="ec-h">
    <div class="wrap">
      <div class="chantier__tete">
        <div><p class="eyebrow">En ce moment</p><h2 id="ec-h">L’avancement de nos chantiers</h2></div>
        <div class="stack-4"><p class="t-lead" data-assumed>Les photos des chantiers en cours seront publiées ici au fil de leur avancement.</p><a class="btn btn--secondary" href="${wa('Bonjour, je souhaite en savoir plus sur vos chantiers en cours.')}">Demander des nouvelles sur WhatsApp${arrow}</a></div>
      </div>
    </div>
  </section>
</main>
`, { h2: 'Votre chantier pourrait être le prochain' });

/* ------------------------------------------------------------------ contact */
page('contact.html', {
  title: `Contact : ${NAME}, Cocody Angré, Abidjan`,
  desc: `Téléphones, WhatsApp, e-mail et adresse de l’Agence R-Emmanuel SARL à Cocody Angré, Abidjan.`,
}, 'contact', `
<main id="top">
  <section class="bande page-top" id="coordonnees" aria-labelledby="hero-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5 stack-5">
          <h1 id="hero-h" class="h1-page">Contacter l’agence à Cocody Angré</h1>
          <p class="t-lead">Le plus rapide est d’appeler ou d’écrire sur WhatsApp. Pour une visite et un devis, le formulaire prépare votre demande en trois étapes.</p>
          <div class="btn-row">
            <a class="btn btn--primary" href="${WA}">Écrire sur WhatsApp${arrow}</a>
            <a class="btn btn--secondary" href="${TEL_HREF}">Appeler l’agence</a>
          </div>
        </div>
        <ul class="rows span-6 start-7">
          <li><span class="rows__name">Téléphones</span><p>${PHONES.map(p => `<a href="tel:${p.replace(/\s/g, '')}">${p.replace(/ /g, N)}</a>`).join('<br>')}</p></li>
          <li><span class="rows__name">WhatsApp</span><p><a href="${WA}">${TEL.replace(/ /g, N)}</a></p></li>
          <li><span class="rows__name">E-mail</span><p><a href="mailto:${MAIL}">${MAIL}</a></p></li>
          <li><span class="rows__name">Adresse</span><p>Cocody Angré, Abidjan, Côte d’Ivoire</p></li>
          <li><span class="rows__name">Facebook</span><p>Agence R-Emmanuel Immobilier</p></li>
        </ul>
      </div>
    </div>
  </section>
</main>
`);

writeFileSync(join(OUT, 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="#0b2244" stroke-width="3"/><circle cx="12" cy="12" r="2.6" fill="#c68d1c"/></svg>`);
console.log('pages écrites :', 6 + POLES.length + BIENS.length);

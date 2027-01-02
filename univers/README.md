# Page marketing « Univers »

En ligne depuis le 16/11/2026 : `marketing.html` (structure et styles). L'ancienne page est `marketing-cv.html`.

- `univers.js` et `univers.en.js` : contenu des galaxies en français et en anglais (mêmes identifiants, même ordre ; modifier les deux ensemble)
- `planches.js` : chapitre Portfolio, textes courts des huit projets, FR et EN ensemble (présentation, chiffre, titre et phrase de chaque image, loupe du résultat), dans l'ordre de `univers.js` ; les images sont les originaux de `assets/`
- `planisphere.js` et `planisphere.css` : la roue de cartes, les planches, l'image agrandie et l'étude complète
- `planisphere/` : ciel du disque, des cartes et du papier, dessinés à partir de d3-celestial (Olaf Frohn, BSD 3 clauses, `LICENCE-d3-celestial.txt` à garder)
- `aube.js` : moteur (ciel en désordre, galaxies, chapitres, fiches, adresses, changement de langue) ; textes d'interface FR / EN dans la table `TXT`
- `aube.css` : styles de la page
- `expos.js` et `expos.en.js` : contenu des projets, extrait de `portfolio-marketing.html` par `tools/build-expos.js` (ne pas modifier à la main)
- `ville-nuit.webp`, `ville-jour.webp` : la même vue de Paris, ciel détouré (photo de Boris Dzhingarov, CC BY 2.0, retouchée, crédit sur la page Contact)
- `voie.webp` : Voie lactée
- `portrait.webp` : photo de profil sur fond gris chaud, pour la page Contact
- `descente/` : paysages des chapitres, de l'orbite aux toits de Paris (crédits sur la page Contact)

## Page Data (`data.html`), en ligne depuis le 02/01/2027

Même moteur (`aube.js`, `planisphere.js` et leurs styles), réglé par `window.PAGE` ; l'ancienne page est `data-cv.html`, archive dans `archive/data-celadon-2027-01/`.

- `data/page.js` : ordre des galaxies, paliers, lumières, phrases d'ouverture ; `data/page.css` : couleurs du crépuscule
- `data/univers.js`, `data/univers.en.js`, `data/planches.js` : contenu, FR et EN
- `data/expos.js`, `data/expos.en.js` : extraits de `portfolio-data.html` par `tools/build-expos.js data`
- `data/ville-nuit.webp`, `data/voie.webp`, `data/descente/` : images du soir, par `tools/build-data-soir.py`

Après chaque modification d'un de ces fichiers, changer la date `?v=` dans `marketing.html` et `data.html`, et vérifier les deux pages.

La version du 02/01/2027 (portfolio en grille claire de huit couvertures) est dans `archive/marketing-portfolio-2027-01/`.

La version du 01/01/2027 (points reliés par un trait, sans descente) est dans `archive/marketing-aube-2027-01/`.

La version de 01/2027 (constellations de verre) est dans `archive/marketing-verre-2027-01/`.

La version de 11/2026 (constellations en fils) est dans `archive/marketing-univers-2026-11/`.

## Retrouver la version d'origine de marketing.html

La page « revue », en ligne avant toute bascule, est conservée de deux façons :

1. **Copie complète du code** dans `archive/marketing-revue-2026-11/` (`marketing.html`, `style.css`, `main.js`, `guzheng.js`, `ink-cursor.js`, tels qu'ils étaient le 16/11/2026). C'est une archive de code : pour la revoir, copier ces fichiers à la racine du site.
2. **Historique git** : commit `3638eb7817359a4dc28aa4186000ef2be1a34875` (dernière modification de `marketing.html`).
   https://github.com/yu-ting-alice-tseng/portfolio/blob/3638eb7817359a4dc28aa4186000ef2be1a34875/marketing.html

       git checkout 3638eb7 -- marketing.html style.css main.js

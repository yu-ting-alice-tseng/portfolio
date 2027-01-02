# Page marketing « Univers »

En ligne depuis le 16/11/2026 : `marketing.html` (structure et styles). L'ancienne page est `marketing-cv.html`.

- `univers.js` et `univers.en.js` : contenu des galaxies en français et en anglais (mêmes identifiants, même ordre ; modifier les deux ensemble)
- `courts.js` : textes courts des pages projet, FR et EN (titre et phrase de chaque image, recommandations)
- `constellations.js` : graphiques du portfolio dessinés par les étoiles (figures, repères FR / EN) ; `etoiles.js` : leurs données, écrites par `tools/build-etoiles.py`.
- `aube.js` : moteur (ciel en désordre, galaxies, chapitres, fiches, adresses, changement de langue) ; textes d'interface FR / EN dans la table `TXT`
- `aube.css` : styles de la page
- `expos.js` et `expos.en.js` : contenu des projets, extrait de `portfolio-marketing.html` par `tools/build-expos.js` (ne pas modifier à la main)
- `ville-nuit.webp`, `ville-jour.webp` : la même vue de Paris, ciel détouré (photo de Boris Dzhingarov, CC BY 2.0, retouchée, crédit sur la page Contact)
- `voie.webp` : Voie lactée
- `portrait.webp` : photo de profil sur fond gris chaud, pour la page Contact
- `descente/` : paysages des chapitres, de l'orbite aux toits de Paris (crédits sur la page Contact)

Après chaque modification d'un de ces fichiers, changer la date `?v=` dans `marketing.html`.

La version du 01/01/2027 (points reliés par un trait, sans descente) est dans `archive/marketing-aube-2027-01/`.

La version de 01/2027 (constellations de verre) est dans `archive/marketing-verre-2027-01/`.

La version de 11/2026 (constellations en fils) est dans `archive/marketing-univers-2026-11/`.

## Retrouver la version d'origine de marketing.html

La page « revue », en ligne avant toute bascule, est conservée de deux façons :

1. **Copie complète du code** dans `archive/marketing-revue-2026-11/` (`marketing.html`, `style.css`, `main.js`, `guzheng.js`, `ink-cursor.js`, tels qu'ils étaient le 16/11/2026). C'est une archive de code : pour la revoir, copier ces fichiers à la racine du site.
2. **Historique git** : commit `3638eb7817359a4dc28aa4186000ef2be1a34875` (dernière modification de `marketing.html`).
   https://github.com/yu-ting-alice-tseng/portfolio/blob/3638eb7817359a4dc28aa4186000ef2be1a34875/marketing.html

       git checkout 3638eb7 -- marketing.html style.css main.js

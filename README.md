# Atelier Code

Une appli d'apprentissage sur téléphone, crée avec claude pour apprendre à créer des **applis de gestion** (bureau, web, mobile) : des leçons courtes, des exercices interactifs, des révisions espacées et une console JavaScript. **Elle fonctionne sans Internet** une fois installée.

- **Modules actuels** : JavaScript moderne (8 leçons), TypeScript (6 leçons). Au total, 85 exercices et 33 cartes mémoire.
- **Aucune compilation** : du HTML, du CSS et du JavaScript simples, servis tels quels.
- **Aucune donnée envoyée** : la progression reste dans le téléphone. On peut l'exporter et l'importer pour changer d'appareil.

---

<<<<<<< HEAD
## 1. Mettre l'appli en ligne (GitHub Pages, gratuit)

Une PWA doit être servie en **HTTPS**. GitHub Pages le fait gratuitement.

1. Sur github.com, créer un dépôt **public** nommé `atelier-code`. Le dépôt doit être public : Pages n'est gratuit que sur les dépôts publics. Le contenu n'a rien de privé.
2. Envoyer les fichiers de ce dossier, sans `node_modules/`. Deux façons de faire :
   - avec git, depuis le PC :
     ```bash
     git init
     git add .
     git commit -m "Atelier Code 1.0.0"
     git branch -M main
     git remote add origin https://github.com/<votre-compte>/atelier-code.git
     git push -u origin main
     ```
   - ou sur le site : *Add file → Upload files*, puis glisser tout le contenu du dossier.
3. Dans le dépôt, aller dans **Settings → Pages**. Choisir *Source : Deploy from a branch*, puis la branche `main` et le dossier `/ (root)`, et cliquer sur **Save**.
4. Après une minute, l'appli est en ligne à l'adresse `https://<votre-compte>.github.io/atelier-code/`.

## 2. L'installer sur le téléphone

1. Ouvrir l'adresse ci-dessus **une fois avec Internet**. L'appli se copie dans le téléphone.
2. L'ajouter à l'écran d'accueil :
   - **Android (Chrome)** : menu ⋮, puis **Ajouter à l'écran d'accueil**, ou **Installer l'application** ;
   - **iPhone (Safari)** : bouton Partager, puis **Sur l'écran d'accueil**.
3. C'est tout : l'icône lance l'appli en plein écran, même en mode avion.

## 3. Mettre à jour le contenu

1. Modifier ou ajouter les fichiers.
2. Dans `sw.js`, **augmenter `VERSION`** (par exemple de `'v1'` à `'v2'`). Sans cette étape, les téléphones gardent l'ancienne copie.
3. Lancer le vérificateur (voir § 5), puis envoyer sur GitHub.
4. Au prochain lancement avec Internet, l'appli affiche **« Nouveau contenu disponible — Mettre à jour »**.

## 4. Tester sur l'ordinateur

```bash
node outils/serveur.mjs
```

Puis ouvrir <http://localhost:8080>. Dans Chrome, F12 puis l'icône téléphone donne la vue mobile.

Ouvrir `index.html` par un double-clic ne marche pas : les navigateurs bloquent les modules JavaScript en `file://`.

## 5. Vérifier le contenu (à faire après chaque modification)

```bash
npm install
```

```bash
npm run verifier
```

`npm install` n'est à faire qu'une fois : il installe TypeScript, utilisé seulement par le vérificateur. Le vérificateur contrôle :

- la structure de chaque leçon et exercice (champs obligatoires, identifiants uniques) ;
- les exercices **« Que va afficher ce code ? »** : le code est **réellement exécuté**, et la sortie doit être exactement la bonne réponse, et aucune des mauvaises ;
- les exercices **« TypeScript accepte-t-il ce code ? »** : chaque extrait passe par `tsc --strict` ;
- que chaque fichier de l'appli figure dans `sw.js`, sinon il manquerait hors ligne ;
- qu'aucun fichier ne contient d'emoji ni de référence à un autre langage que JavaScript et TypeScript.

---
=======
>>>>>>> 17565ec71f75d6a6bd3353784659fbc125a33278

## Organisation des fichiers

```
index.html              page unique + barre d'onglets
manifest.webmanifest    nom, icônes, couleurs (installation)
sw.js                   service worker : mode hors ligne
css/app.css             toute la mise en page (thème clair / sombre)
js/app.js               navigation (#/accueil, #/lecon/js-3…) et écrans
js/exercices.js         affichage et correction des exercices et des cartes
js/etat.js              progression (localStorage), export / import
js/srs.js               répétition espacée (boîtes de Leitner)
js/console.js           console JavaScript isolée (worker, arrêt après 2 s)
js/format.js            affichage des valeurs (partagé avec le vérificateur)
js/surlignage.js        coloration du code
js/texte.js             mise en forme des fiches (**gras**, `code`, listes)
js/dom.js               petit utilitaire pour créer des éléments
js/contenu/             les modules (une leçon = un objet JavaScript)
outils/                 vérificateur de contenu, serveur local
```

## Comment l'appli fait apprendre

- **Leçon** : 2 à 4 fiches courtes, illustrées par des exemples tirés d'applis de gestion, puis 5 à 7 exercices corrigés immédiatement. Un exercice raté **revient une fois** en fin de leçon. La leçon se termine par les cartes « À retenir ».
- **Révisions** (boîtes de Leitner) : une bonne réponse fait revenir l'élément après 1, 3, 7, 14 puis 30 jours. Une erreur le fait revenir dès le lendemain. Une session de révision compte au plus 15 éléments.
- **Console** : pour essayer un exemple ou vérifier une intuition. Les boutons « Essayer » des fiches et des corrections y envoient le code.

<<<<<<< HEAD
## Écrire du contenu

Un module est un fichier `js/contenu/mN-sujet.js` :

```js
export default {
  id: 'react',                 // court, unique
  titre: 'React',
  sousTitre: 'Composants, état, effets',
  icone: 'R',                  // 1 à 3 lettres, sans emoji
  lecons: [
    {
      id: 'react-1',           // unique dans toute l'appli
      titre: 'Premier composant',
      duree: 6,                // minutes (indicatif)
      fiches: [
        { titre: '…', texte: 'Texte avec **gras**, `code`,\n\n- une liste', code: '…' },
      ],
      exercices: [ /* voir ci-dessous */ ],
      cartes: [{ recto: 'Question ?', verso: 'Réponse.' }],
    },
  ],
};
```

Les 6 types d'exercices. Chacun a un `id` unique et une `explication`, affichée après la réponse.

| Type | Champs | Remarque |
|---|---|---|
| `qcm` | `question`, `options`, `reponse` (indice) | les options sont mélangées à l'affichage |
| `predire` | `code`, `options`, `reponse` | sortie vérifiée par exécution ; plusieurs lignes : `'A\nC\nB'` ; une option qui commence par « Erreur » est juste si le code plante |
| `trou` | `consigne`, `code` contenant `____`, `options`, `reponse` | le choix s'affiche dans le trou |
| `compile` | `question`, `code`, `compile` (true/false) | vérifié par `tsc --strict` |
| `bug` | `consigne`, `code` (tableau de lignes), `bug` (indices acceptés) | on touche la ligne fautive |
| `ordre` | `consigne`, `lignes` (dans le bon ordre) | lignes toutes différentes |

Pour ajouter un module :

1. créer le fichier en copiant un module existant ;
2. l'ajouter dans `js/contenu/index.js` et dans la liste `FICHIERS` de `sw.js` ;
3. augmenter `VERSION` ;
4. lancer `npm run verifier`.
=======
>>>>>>> 17565ec71f75d6a6bd3353784659fbc125a33278

Conseils de rédaction :

- une notion par fiche ;
- des exemples concrets d'applis de gestion (stock, commandes, caisse, rendez-vous) ;
- au moins un exercice « piège » par leçon, avec une explication qui dit **pourquoi** ;
- des phrases complètes et grammaticalement correctes, y compris dans les cartes et les explications ;
- aucun emoji, et aucune référence à d'autres langages que JavaScript et TypeScript. Le vérificateur refuse les deux.

Les identifiants des cartes sont calculés d'après leur position dans la leçon (`js-1-c1`, `js-1-c2`…). Pour ne pas perdre la progression déjà enregistrée, on ne supprime pas une carte et on ne change pas leur ordre : on modifie son texte sur place, et on ajoute les nouvelles cartes à la fin. De même, on ne change jamais l'`id` d'un exercice existant.

# Atelier Code

Une appli d'apprentissage sur téléphone, crée avec claude pour apprendre à créer des **applis de gestion** (bureau, web, mobile) : des leçons courtes, des exercices interactifs, des révisions espacées et une console JavaScript. **Elle fonctionne sans Internet** une fois installée.

- **Modules actuels** : JavaScript moderne (8 leçons), TypeScript (6 leçons). Au total, 85 exercices et 33 cartes mémoire.
- **Aucune compilation** : du HTML, du CSS et du JavaScript simples, servis tels quels.
- **Aucune donnée envoyée** : la progression reste dans le téléphone. On peut l'exporter et l'importer pour changer d'appareil.

---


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

- **Leçon** : 2 à 4 fiches courtes avec une comparaison Python ↔ JavaScript, puis 5 à 7 exercices corrigés tout de suite. Un exercice raté **revient une fois** en fin de leçon. La leçon se termine par les cartes « À retenir ».
- **Révisions** (boîtes de Leitner) : une bonne réponse fait revenir l'élément après 1, 3, 7, 14 puis 30 jours. Une erreur le fait revenir dès le lendemain. Une session de révision compte au plus 15 éléments.
- **Console** : pour essayer un exemple ou vérifier une intuition. Les boutons « ▶ Essayer » des fiches et des corrections y envoient le code.


Conseils de rédaction :

- une notion par fiche ;
- des exemples concrets d'applis de gestion (stock, commandes, caisse, rendez-vous) ;
- au moins un exercice « piège » par leçon, avec une explication qui dit **pourquoi**.

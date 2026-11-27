// Service worker : rend l'appli utilisable sans Internet.
//
// Au premier chargement, tous les fichiers de la liste sont copiés dans le cache du téléphone.
// Ensuite, l'appli est servie depuis ce cache (même en mode avion).
//
// IMPORTANT : à chaque modification D'UN FICHIER : augmenter VERSION, sinon les téléphones
// garderont l'ancienne copie. L'appli proposera alors « Mettre à jour ».

const VERSION = 'v2';
const CACHE = `atelier-code-${VERSION}`;

const FICHIERS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './js/app.js',
  './js/console.js',
  './js/dom.js',
  './js/etat.js',
  './js/exercices.js',
  './js/format.js',
  './js/srs.js',
  './js/surlignage.js',
  './js/texte.js',
  './js/contenu/index.js',
  './js/contenu/m1-javascript.js',
  './js/contenu/m2-typescript.js',
  './icones/icone-180.png',
  './icones/icone-192.png',
  './icones/icone-512.png',
  './icones/icone-masquable-512.png',
];

self.addEventListener('install', (e) => {
  // cache: 'reload' : on prend la version du serveur, pas celle du cache HTTP du navigateur.
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })))));
});

self.addEventListener('activate', (e) => {
  // Supprime les caches des anciennes versions.
  e.waitUntil(
    caches
      .keys()
      .then((cles) => Promise.all(cles.filter((c) => c.startsWith('atelier-code-') && c !== CACHE).map((c) => caches.delete(c))))
      .then(() => self.clients.claim()),
  );
});

// L'appli demande d'activer la nouvelle version (bouton « Mettre à jour »).
self.addEventListener('message', (e) => {
  if (e.data === 'activer') self.skipWaiting();
});

// Cache d'abord, réseau ensuite.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches
      .match(e.request, { ignoreSearch: true })
      .then((reponse) => reponse ?? fetch(e.request))
      .catch(() => caches.match('./index.html')),
  );
});

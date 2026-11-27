// Petit serveur local pour tester l'appli sur l'ordinateur :
//
//   node outils/serveur.mjs        puis ouvrir http://localhost:8080
//
// (Ouvrir index.html directement en double-cliquant ne marche pas :
//  les navigateurs bloquent les modules JavaScript et le service worker en « file:// ».)

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const port = Number(process.env.PORT ?? 8080);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

http
  .createServer((req, res) => {
    const chemin = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let fichier = path.normalize(path.join(racine, chemin));
    if (!fichier.startsWith(racine)) {
      res.writeHead(403).end();
      return;
    }
    if (fs.existsSync(fichier) && fs.statSync(fichier).isDirectory()) fichier = path.join(fichier, 'index.html');
    fs.readFile(fichier, (err, contenu) => {
      if (err) {
        res.writeHead(404).end('Introuvable');
        return;
      }
      res.writeHead(200, { 'Content-Type': types[path.extname(fichier)] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' });
      res.end(contenu);
    });
  })
  .listen(port, () => console.log(`Atelier Code : http://localhost:${port}`));

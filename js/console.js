// Console JavaScript : exécute du code dans un « worker » (un fil d'exécution séparé).
// - le code ne peut pas casser l'appli (pas d'accès à la page) ;
// - une boucle infinie est arrêtée au bout de 2 secondes.

import { formaterValeurs } from './format.js';

const DELAI_MAX_MS = 2000;

// Code du worker. formaterValeurs y est recopiée telle quelle (elle est autonome).
const CODE_WORKER = `
${formaterValeurs.toString()}
const sortie = (genre, valeurs) => postMessage({ genre, texte: formaterValeurs(valeurs) });
console.log = (...v) => sortie('log', v);
console.info = console.log;
console.warn = (...v) => sortie('warn', v);
console.error = (...v) => sortie('erreur', v);
self.onmessage = async (e) => {
  try {
    // AsyncFunction : permet d'utiliser await directement dans la console.
    const AsyncFunction = (async () => {}).constructor;
    await new AsyncFunction(e.data)();
    // Laisse le temps aux setTimeout courts de s'exécuter.
    setTimeout(() => postMessage({ genre: 'fin' }), 300);
  } catch (err) {
    sortie('erreur', [err]);
    postMessage({ genre: 'fin' });
  }
};
`;

let urlWorker = null;

/**
 * Exécute du code et appelle surLigne({genre, texte}) pour chaque ligne affichée.
 * Renvoie une promesse résolue quand l'exécution est terminée (ou arrêtée).
 */
export function executer(code, surLigne) {
  urlWorker ??= URL.createObjectURL(new Blob([CODE_WORKER], { type: 'text/javascript' }));
  const worker = new Worker(urlWorker);
  return new Promise((resolve) => {
    const terminer = () => {
      clearTimeout(minuterie);
      worker.terminate();
      resolve();
    };
    const minuterie = setTimeout(() => {
      surLigne({ genre: 'erreur', texte: `Arrêté : le code tournait depuis plus de ${DELAI_MAX_MS / 1000} s (boucle infinie ?)` });
      terminer();
    }, DELAI_MAX_MS);
    worker.onmessage = (e) => (e.data.genre === 'fin' ? terminer() : surLigne(e.data));
    worker.onerror = (e) => {
      e.preventDefault();
      surLigne({ genre: 'erreur', texte: e.message || 'Erreur de syntaxe' });
      terminer();
    };
    worker.postMessage(code);
  });
}

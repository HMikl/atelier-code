// Liste des modules de l'appli. Pour ajouter un module :
// 1. créer js/contenu/mN-sujet.js (copier un module existant comme modèle) ;
// 2. l'importer et l'ajouter au tableau ci-dessous ;
// 3. ajouter le fichier dans la liste FICHIERS de sw.js et augmenter VERSION ;
// 4. lancer : node outils/verifier-contenu.mjs

import javascript from './m1-javascript.js';
import typescript from './m2-typescript.js';

export const MODULES = [javascript, typescript];

/** Modules annoncés, pas encore écrits (affichés grisés dans le parcours). */
export const A_VENIR = [
  { titre: 'React', sousTitre: 'Composants, état, effets, formulaires' },
  { titre: 'Node.js et Electron', sousTitre: 'Processus principal, IPC, fichiers' },
  { titre: 'SQL et SQLite', sousTitre: 'Requêtes, transactions, migrations' },
  { titre: 'Tests avec Vitest', sousTitre: 'Tester la logique métier' },
  { titre: 'Git au quotidien', sousTitre: 'Commits, branches, retour arrière' },
];

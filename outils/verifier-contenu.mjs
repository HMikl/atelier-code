// Vérificateur de contenu : à lancer après chaque modification d'un module.
//
//   node outils/verifier-contenu.mjs
//
// Il vérifie :
// - la structure de chaque leçon et exercice (champs obligatoires, identifiants uniques) ;
// - les exercices « predire » : le code est réellement exécuté, et la sortie doit être
//   exactement l'option marquée comme bonne réponse (et aucune autre option) ;
// - les exercices « compile » : chaque extrait est passé à TypeScript (tsc --strict),
//   et le résultat doit correspondre à la réponse attendue.
//   (Nécessite TypeScript : « npm install » dans ce dossier, ou variable TSC=chemin/vers/tsc.)
// - que chaque fichier de l'appli figure dans la liste FICHIERS de sw.js ;
// - qu'aucun fichier ne contient d'emoji, ni de référence à un autre langage que
//   JavaScript et TypeScript (règle de rédaction du projet).

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { formaterValeurs } from '../js/format.js';
import { MODULES } from '../js/contenu/index.js';

const racine = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const erreurs = [];
const signaler = (ou, message) => erreurs.push(`${ou} : ${message}`);

// ---------------------------------------------------------------- structure
const idsVus = new Set();
function idUnique(id, ou) {
  if (!id) return signaler(ou, 'identifiant manquant');
  if (idsVus.has(id)) signaler(ou, `identifiant en double « ${id} »`);
  idsVus.add(id);
}

function verifierOptions(ex, ou) {
  if (!Array.isArray(ex.options) || ex.options.length < 2) return signaler(ou, 'au moins 2 options');
  if (new Set(ex.options).size !== ex.options.length) signaler(ou, 'options en double');
  if (!Number.isInteger(ex.reponse) || ex.reponse < 0 || ex.reponse >= ex.options.length) {
    signaler(ou, 'reponse doit être l’indice d’une option');
  }
}

const exercicesPredire = [];
const exercicesCompile = [];

for (const module of MODULES) {
  idUnique(module.id, `module ${module.titre}`);
  for (const lecon of module.lecons) {
    const ouL = `${lecon.id}`;
    idUnique(lecon.id, ouL);
    if (!lecon.titre) signaler(ouL, 'titre manquant');
    if (!lecon.fiches?.length) signaler(ouL, 'aucune fiche');
    if (!lecon.exercices?.length) signaler(ouL, 'aucun exercice');
    for (const f of lecon.fiches ?? []) if (!f.titre || !f.texte) signaler(ouL, 'fiche sans titre ou sans texte');
    (lecon.cartes ?? []).forEach((c, i) => {
      if (!c.recto || !c.verso) signaler(`${ouL} carte ${i + 1}`, 'recto ou verso manquant');
    });

    for (const ex of lecon.exercices ?? []) {
      const ou = ex.id ?? `${ouL} (exercice sans id)`;
      idUnique(ex.id, ou);
      if (!ex.explication) signaler(ou, 'explication manquante');
      switch (ex.type) {
        case 'qcm':
          if (!ex.question) signaler(ou, 'question manquante');
          verifierOptions(ex, ou);
          break;
        case 'predire':
          if (!ex.code) signaler(ou, 'code manquant');
          verifierOptions(ex, ou);
          exercicesPredire.push(ex);
          break;
        case 'trou':
          if ((ex.code ?? '').split('____').length !== 2) signaler(ou, 'le code doit contenir exactement un « ____ »');
          verifierOptions(ex, ou);
          break;
        case 'bug':
          if (!Array.isArray(ex.code) || ex.code.length < 2) signaler(ou, 'code doit être un tableau de lignes');
          if (!ex.bug?.length || ex.bug.some((i) => !Number.isInteger(i) || i < 0 || i >= ex.code.length)) {
            signaler(ou, 'bug doit lister des indices de lignes existantes');
          }
          break;
        case 'ordre':
          if (!Array.isArray(ex.lignes) || ex.lignes.length < 3) signaler(ou, 'au moins 3 lignes');
          else if (new Set(ex.lignes).size !== ex.lignes.length) signaler(ou, 'lignes en double (ordre ambigu)');
          break;
        case 'compile':
          if (!ex.code || typeof ex.compile !== 'boolean') signaler(ou, 'code et compile (true/false) obligatoires');
          exercicesCompile.push(ex);
          break;
        default:
          signaler(ou, `type inconnu « ${ex.type} »`);
      }
    }
  }
}

// ---------------------------------------------------------------- predire
async function executer(code) {
  const lignes = [];
  const contexte = vm.createContext({
    console: { log: (...v) => lignes.push(formaterValeurs(v)) },
    setTimeout,
  });
  try {
    vm.runInContext(code, contexte, { timeout: 1000 });
  } catch (e) {
    lignes.push(`Erreur : ${e.message}`);
  }
  await new Promise((r) => setTimeout(r, 30)); // laisse passer les setTimeout et promesses
  return lignes.join('\n');
}

for (const ex of exercicesPredire) {
  const sortie = await executer(ex.code);
  const attendue = ex.options[ex.reponse];
  const commenceParErreur = attendue.startsWith('Erreur');
  const ok = commenceParErreur ? sortie.startsWith('Erreur') : sortie === attendue;
  if (!ok) signaler(ex.id, `sortie réelle « ${sortie} » ≠ réponse attendue « ${attendue} »`);
  ex.options.forEach((o, i) => {
    if (i !== ex.reponse && o === sortie) signaler(ex.id, `une mauvaise option (« ${o} ») est la vraie sortie`);
  });
}

// ---------------------------------------------------------------- compile
function trouverTsc() {
  if (process.env.TSC) return process.env.TSC;
  const local = path.join(racine, 'node_modules', '.bin', process.platform === 'win32' ? 'tsc.cmd' : 'tsc');
  return fs.existsSync(local) ? local : null;
}

const tsc = trouverTsc();
if (!tsc) {
  console.warn(`Attention : TypeScript introuvable : ${exercicesCompile.length} exercices « compile » NON vérifiés (faire « npm install »).`);
} else if (exercicesCompile.length) {
  const dossier = fs.mkdtempSync(path.join(os.tmpdir(), 'verif-ts-'));
  for (const ex of exercicesCompile) {
    // « export {} » fait de chaque extrait un module isolé (pas de conflits de noms entre extraits).
    // Les identifiants déclarés mais inutilisés ne sont pas des erreurs en mode strict.
    fs.writeFileSync(path.join(dossier, `${ex.id}.ts`), `export {};\n${ex.code}\n`);
  }
  let sortie = '';
  try {
    execFileSync(tsc, ['--strict', '--noEmit', '--target', 'es2022', '--lib', 'es2022,dom', '--skipLibCheck', ...exercicesCompile.map((ex) => path.join(dossier, `${ex.id}.ts`))], {
      encoding: 'utf8',
      shell: process.platform === 'win32',
    });
  } catch (e) {
    sortie = `${e.stdout ?? ''}${e.stderr ?? ''}`;
  }
  for (const ex of exercicesCompile) {
    const enErreur = sortie.includes(`${ex.id}.ts`);
    if (enErreur === ex.compile) {
      signaler(ex.id, ex.compile ? `devrait compiler, mais tsc dit :\n${sortie.split('\n').filter((l) => l.includes(`${ex.id}.ts`)).join('\n')}` : 'devrait être refusé, mais tsc l’accepte');
    }
  }
  fs.rmSync(dossier, { recursive: true, force: true });
}

// ---------------------------------------------------------------- hors ligne
// Chaque fichier de l'appli doit être dans la liste FICHIERS de sw.js,
// sinon il manquera quand le téléphone est hors ligne.
const sw = fs.readFileSync(path.join(racine, 'sw.js'), 'utf8');
function fichiersDe(dossier) {
  return fs.readdirSync(path.join(racine, dossier), { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? fichiersDe(`${dossier}/${e.name}`) : [`${dossier}/${e.name}`],
  );
}
for (const f of [...fichiersDe('js'), ...fichiersDe('css'), ...fichiersDe('icones'), 'index.html', 'manifest.webmanifest']) {
  if (!sw.includes(`'./${f}'`)) signaler('sw.js', `le fichier ${f} manque dans la liste FICHIERS (il ne marchera pas hors ligne)`);
}

// ---------------------------------------------------------------- règles de rédaction
// \p{Extended_Pictographic} désigne les caractères qui peuvent s'afficher comme des emoji
// (y compris certains triangles et panneaux). Les symboles typographiques simples (✓ ✗ → ‹ ×) restent permis.
const EMOJI = /\p{Extended_Pictographic}/u;
const AUTRE_LANGAGE = /python/i;
const fichiersTexte = [...fichiersDe('js'), ...fichiersDe('css'), ...fichiersDe('outils'), 'index.html', 'manifest.webmanifest', 'sw.js', 'README.md'];
for (const f of fichiersTexte) {
  const lignes = fs.readFileSync(path.join(racine, f), 'utf8').split('\n');
  lignes.forEach((ligne, i) => {
    const emoji = ligne.match(EMOJI);
    if (emoji) signaler(`${f}:${i + 1}`, `emoji interdit « ${emoji[0]} »`);
    // Le vérificateur contient forcément le mot qu'il cherche : on l'exclut de ce contrôle.
    if (!f.startsWith('outils/') && AUTRE_LANGAGE.test(ligne)) signaler(`${f}:${i + 1}`, 'référence à Python interdite');
  });
}

// ---------------------------------------------------------------- bilan
const nbLecons = MODULES.reduce((n, m) => n + m.lecons.length, 0);
const nbExercices = MODULES.reduce((n, m) => n + m.lecons.reduce((k, l) => k + l.exercices.length, 0), 0);
console.log(`${MODULES.length} modules, ${nbLecons} leçons, ${nbExercices} exercices (${exercicesPredire.length} exécutés, ${tsc ? exercicesCompile.length : 0} compilés).`);
if (erreurs.length) {
  console.error(`\nÉchec : ${erreurs.length} problème(s) :\n- ${erreurs.join('\n- ')}`);
  process.exit(1);
}
console.log('Contenu valide.');

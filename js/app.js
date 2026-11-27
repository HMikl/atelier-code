// Point d'entrée : navigation entre les écrans et affichage des vues.
//
// La navigation utilise l'adresse après le « # » (ex. #/lecon/js-3) :
// le bouton « retour » du téléphone fonctionne, et il n'y a pas besoin de serveur spécial.

import { A_VENIR, MODULES } from './contenu/index.js';
import { executer } from './console.js';
import { el, melanger } from './dom.js';
import * as etat from './etat.js';
import { afficherExercice } from './exercices.js';
import { surligner } from './surlignage.js';
import { texteEnHtml } from './texte.js';

const VERSION_APPLI = '1.1.0';
const MAX_REVISIONS = 15;
const ecran = document.getElementById('ecran');
const barreOnglets = document.getElementById('onglets');

// ------------------------------------------------------------ index du contenu
const lecons = new Map(); // id -> { lecon, module }
const items = new Map(); // id d'exercice ou de carte -> { item, lecon }
for (const module of MODULES) {
  for (const lecon of module.lecons) {
    lecons.set(lecon.id, { lecon, module });
    lecon.exercices.forEach((ex) => items.set(ex.id, { item: ex, lecon }));
    cartesDe(lecon).forEach((c) => items.set(c.id, { item: c, lecon }));
  }
}

function cartesDe(lecon) {
  return (lecon.cartes ?? []).map((c, i) => ({ ...c, id: `${lecon.id}-c${i + 1}`, type: 'carte' }));
}

function prochaineLecon() {
  for (const module of MODULES) {
    for (const lecon of module.lecons) if (!etat.lire().lecons[lecon.id]?.terminee) return { lecon, module };
  }
  return null;
}

function progressionModule(module) {
  const faites = module.lecons.filter((l) => etat.lire().lecons[l.id]?.terminee).length;
  return { faites, total: module.lecons.length, pourcent: Math.round((faites / module.lecons.length) * 100) };
}

// ------------------------------------------------------------ navigation
const routes = [
  [/^\/accueil$/, vueAccueil],
  [/^\/parcours$/, vueParcours],
  [/^\/module\/([\w-]+)$/, vueModule],
  [/^\/lecon\/([\w-]+)$/, vueLecon],
  [/^\/revisions$/, vueRevisions],
  [/^\/console$/, vueConsole],
  [/^\/profil$/, vueProfil],
];

let codeConsoleEnAttente = null;

function aller(chemin) {
  location.hash = `#${chemin}`;
}

function router() {
  const chemin = location.hash.slice(1) || '/accueil';
  for (const [motif, vue] of routes) {
    const m = chemin.match(motif);
    if (m) {
      const onglet = chemin.split('/')[1];
      const enLecon = onglet === 'lecon' || (onglet === 'revisions' && sessionEnCours);
      document.body.classList.toggle('plein-ecran', enLecon);
      barreOnglets.querySelectorAll('a').forEach((a) => {
        const cible = a.getAttribute('href').slice(2);
        a.classList.toggle('actif', cible === onglet || (cible === 'parcours' && onglet === 'module'));
      });
      ecran.replaceChildren(vue(...m.slice(1)));
      window.scrollTo(0, 0);
      majBadge();
      return;
    }
  }
  aller('/accueil');
}

function majBadge() {
  const n = etat.elementsDus().filter((id) => items.has(id)).length;
  const badge = barreOnglets.querySelector('.badge');
  badge.textContent = n > 99 ? '99+' : String(n);
  badge.hidden = n === 0;
}

const entete = (titre, sousTitre, retour) =>
  el(
    'header',
    { class: 'entete' },
    retour ? el('a', { class: 'retour', href: `#${retour}`, 'aria-label': 'Retour' }, '‹') : null,
    el('div', {}, el('h1', {}, titre), sousTitre ? el('p', { class: 'sous-titre' }, sousTitre) : null),
  );

// Pictogrammes des écrans de bilan, dessinés comme les icônes de la barre d'onglets.
const PICTOGRAMMES = {
  etoile: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />',
  coche: '<path d="M5 12.5l4.5 4.5L19 7.5" />',
  recommencer: '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5" />',
};

const iconeBilan = (nom) =>
  el('div', { class: 'bilan-icone', 'aria-hidden': 'true', html: `<svg viewBox="0 0 24 24">${PICTOGRAMMES[nom]}</svg>` });

const barre = (pourcent) => el('div', { class: 'barre' }, el('div', { style: `width:${pourcent}%` }));

// ------------------------------------------------------------ accueil
function vueAccueil() {
  const dus = etat.elementsDus().filter((id) => items.has(id)).length;
  const suite = prochaineLecon();
  const nbSerie = etat.serie();
  const heure = new Date().getHours();
  const salut = heure < 5 ? 'Bonsoir' : heure < 18 ? 'Bonjour' : 'Bonsoir';

  return el(
    'div',
    { class: 'vue' },
    el(
      'header',
      { class: 'entete entete-accueil' },
      el('div', {}, el('h1', {}, salut), el('p', { class: 'sous-titre' }, 'Quelques minutes par jour suffisent.')),
      el('div', { class: 'serie', title: 'Jours consécutifs de pratique' }, el('strong', {}, String(nbSerie)), el('span', {}, nbSerie > 1 ? 'jours' : 'jour')),
    ),
    dus > 0
      ? el(
          'a',
          { class: 'carte-action carte-revision', href: '#/revisions' },
          el('span', { class: 'carte-action-titre' }, `${Math.min(dus, MAX_REVISIONS)} élément${dus > 1 ? 's' : ''} à réviser`),
          el('span', { class: 'carte-action-texte' }, 'La révision au bon moment fixe les notions dans la mémoire.'),
          el('span', { class: 'carte-action-bouton' }, 'Réviser →'),
        )
      : null,
    suite
      ? el(
          'a',
          { class: 'carte-action', href: `#/lecon/${suite.lecon.id}` },
          el('span', { class: 'etiquette' }, `${suite.module.titre} · ${suite.module.lecons.indexOf(suite.lecon) + 1}/${suite.module.lecons.length}`),
          el('span', { class: 'carte-action-titre' }, suite.lecon.titre),
          el('span', { class: 'carte-action-texte' }, `Environ ${suite.lecon.duree} minutes`),
          el('span', { class: 'carte-action-bouton' }, Object.keys(etat.lire().lecons).length ? 'Continuer →' : 'Commencer →'),
        )
      : el('div', { class: 'carte-action' }, el('span', { class: 'carte-action-titre' }, 'Tous les modules sont terminés'), el('span', { class: 'carte-action-texte' }, 'Les révisions continuent chaque jour.')),
    el('h2', { class: 'titre-section' }, 'Vos modules'),
    MODULES.map(tuileModule),
  );
}

function tuileModule(module) {
  const p = progressionModule(module);
  return el(
    'a',
    { class: 'tuile', href: `#/module/${module.id}` },
    el('span', { class: `pastille pastille-${module.id}` }, module.icone),
    el('span', { class: 'tuile-corps' }, el('strong', {}, module.titre), el('span', { class: 'tuile-texte' }, `${p.faites}/${p.total} leçons`), barre(p.pourcent)),
  );
}

// ------------------------------------------------------------ parcours et module
function vueParcours() {
  return el(
    'div',
    { class: 'vue' },
    entete('Parcours', 'Pensé pour les applis de gestion : bureau, web, mobile.'),
    MODULES.map(tuileModule),
    el('h2', { class: 'titre-section' }, 'Bientôt'),
    A_VENIR.map((m) =>
      el('div', { class: 'tuile tuile-grise' }, el('span', { class: 'pastille' }, '…'), el('span', { class: 'tuile-corps' }, el('strong', {}, m.titre), el('span', { class: 'tuile-texte' }, m.sousTitre))),
    ),
  );
}

function vueModule(id) {
  const module = MODULES.find((m) => m.id === id);
  if (!module) return vueIntrouvable();
  const suite = prochaineLecon();
  return el(
    'div',
    { class: 'vue' },
    entete(module.titre, module.sousTitre, '/parcours'),
    el(
      'ol',
      { class: 'liste-lecons' },
      module.lecons.map((lecon, i) => {
        const fait = etat.lire().lecons[lecon.id];
        const estSuivante = suite?.lecon === lecon;
        return el(
          'li',
          {},
          el(
            'a',
            { class: `lecon${fait ? ' faite' : ''}${estSuivante ? ' suivante' : ''}`, href: `#/lecon/${lecon.id}` },
            el('span', { class: 'lecon-num' }, fait ? '✓' : String(i + 1)),
            el(
              'span',
              { class: 'lecon-corps' },
              el('strong', {}, lecon.titre),
              el('span', { class: 'tuile-texte' }, fait ? `Meilleur score : ${fait.score}/${fait.total}` : `${lecon.duree} min · ${lecon.exercices.length} exercices`),
            ),
          ),
        );
      }),
    ),
  );
}

// ------------------------------------------------------------ leçon
let sessionEnCours = false;

function vueLecon(id) {
  const trouve = lecons.get(id);
  if (!trouve) return vueIntrouvable();
  const { lecon, module } = trouve;
  const retour = `/module/${module.id}`;

  // Étapes : fiches, puis exercices (ceux ratés reviennent une fois à la fin), puis cartes.
  const etapes = [
    ...lecon.fiches.map((f) => ({ genre: 'fiche', fiche: f })),
    ...lecon.exercices.map((ex) => ({ genre: 'exo', ex })),
  ];
  const cartes = cartesDe(lecon);
  const nbPremiers = etapes.length;
  let position = 0;
  let score = 0;
  const dejaRates = new Set();

  const progression = el('div', { class: 'barre barre-lecon' }, el('div'));
  const zone = el('div', { class: 'zone-lecon' });
  const vue = el(
    'div',
    { class: 'vue vue-lecon' },
    el(
      'div',
      { class: 'haut-lecon' },
      el('button', { class: 'fermer', 'aria-label': 'Quitter la leçon', onclick: () => quitter() }, '×'),
      progression,
    ),
    zone,
  );

  function quitter() {
    if (position === 0 || position >= etapes.length || confirm('Quitter la leçon ? La progression de cette leçon sera perdue.')) aller(retour);
  }

  function afficher() {
    const total = etapes.length + cartes.length;
    progression.firstChild.style.width = `${Math.round((position / Math.max(total, 1)) * 100)}%`;
    window.scrollTo(0, 0);

    if (position < etapes.length) {
      const etape = etapes[position];
      zone.replaceChildren(etape.genre === 'fiche' ? afficherFiche(etape.fiche, position === lecon.fiches.length - 1) : afficherExo(etape.ex));
    } else if (position < total) {
      const c = cartes[position - etapes.length];
      zone.replaceChildren(afficherExercice(c, { surReponse: (ok) => etat.repondre(c.id, ok), surSuite: suivant }));
    } else {
      afficherBilan();
    }
  }

  function suivant() {
    position += 1;
    afficher();
  }

  function afficherFiche(fiche, derniere) {
    return el(
      'article',
      { class: 'fiche' },
      el('p', { class: 'exo-type' }, `${lecon.titre}`),
      el('h2', {}, fiche.titre),
      el('div', { class: 'fiche-texte', html: texteEnHtml(fiche.texte) }),
      fiche.code
        ? el(
            'div',
            { class: 'comparaison' },
            el('span', { class: 'etiquette-code' }, module.id === 'ts' ? 'TypeScript' : 'JavaScript'),
            el('pre', { class: 'code' }, el('code', { html: surligner(fiche.code) })),
            module.id === 'js' && !fiche.code.includes('…') ? el('button', { class: 'btn btn-discret btn-petit', onclick: () => ouvrirConsole(fiche.code) }, 'Essayer dans la console') : null,
          )
        : null,
      el('div', { class: 'pied-exo' }, el('button', { class: 'btn btn-principal', onclick: suivant }, derniere ? 'Passer aux exercices' : 'Suivant')),
    );
  }

  function afficherExo(ex) {
    return afficherExercice(ex, {
      surReponse: (reussi) => {
        const premierPassage = position < nbPremiers;
        if (premierPassage) {
          etat.repondre(ex.id, reussi);
          if (reussi) score += 1;
        }
        if (!reussi && !dejaRates.has(ex.id)) {
          dejaRates.add(ex.id);
          etapes.push({ genre: 'exo', ex }); // revient une fois à la fin de la leçon
        }
      },
      surSuite: suivant,
      ouvrirConsole,
    });
  }

  function afficherBilan() {
    const total = lecon.exercices.length;
    etat.terminerLecon(lecon.id, score, total);
    const indice = module.lecons.indexOf(lecon);
    const suivante = module.lecons[indice + 1];
    const parfait = score === total;
    zone.replaceChildren(
      el(
        'div',
        { class: 'bilan' },
        iconeBilan(parfait ? 'etoile' : score / total >= 0.6 ? 'coche' : 'recommencer'),
        el('h2', {}, 'Leçon terminée'),
        el('p', { class: 'bilan-score' }, el('strong', {}, `${score}/${total}`), ' du premier coup'),
        el('p', { class: 'aide' }, parfait ? 'Parfait ! Ces notions reviendront en révision pour s’ancrer.' : 'Les exercices ratés reviendront en révision dès demain.'),
        el(
          'div',
          { class: 'pied-exo pied-bilan' },
          suivante
            ? el('a', { class: 'btn btn-principal', href: `#/lecon/${suivante.id}` }, `Leçon suivante : ${suivante.titre}`)
            : el('a', { class: 'btn btn-principal', href: '#/parcours' }, 'Module terminé ! Retour au parcours'),
          el('a', { class: 'btn btn-discret', href: '#/accueil' }, 'Accueil'),
        ),
      ),
    );
  }

  afficher();
  return vue;
}

// ------------------------------------------------------------ révisions
function vueRevisions() {
  const dus = etat.elementsDus().filter((id) => items.has(id));
  if (!sessionEnCours && dus.length === 0) return vueRienAReviser();
  return sessionRevision(dus.slice(0, MAX_REVISIONS).map((id) => items.get(id).item), 'Révisions');
}

function vueRienAReviser() {
  const faites = [...items.values()].filter(({ lecon }) => etat.lire().lecons[lecon.id]?.terminee);
  return el(
    'div',
    { class: 'vue' },
    entete('Révisions'),
    el(
      'div',
      { class: 'vide' },
      iconeBilan('coche'),
      el('p', {}, 'Rien à réviser aujourd’hui.'),
      el('p', { class: 'aide' }, 'Chaque exercice revient après 1, 3, 7, 14 puis 30 jours si vous répondez juste, et dès le lendemain si vous vous trompez.'),
      faites.length
        ? el(
            'button',
            {
              class: 'btn btn-principal',
              onclick: () => {
                const tirage = melanger(faites).slice(0, 10).map(({ item }) => item);
                ecran.replaceChildren(sessionRevision(tirage, 'Entraînement libre'));
              },
            },
            'Entraînement libre (10 questions)',
          )
        : el('a', { class: 'btn btn-principal', href: '#/parcours' }, 'Commencer une leçon'),
    ),
  );
}

function sessionRevision(liste, titre) {
  sessionEnCours = true;
  document.body.classList.add('plein-ecran');
  let position = 0;
  let reussis = 0;
  const progression = el('div', { class: 'barre barre-lecon' }, el('div'));
  const zone = el('div', { class: 'zone-lecon' });
  const finir = () => {
    sessionEnCours = false;
    aller('/accueil');
  };

  function afficher() {
    progression.firstChild.style.width = `${Math.round((position / liste.length) * 100)}%`;
    window.scrollTo(0, 0);
    if (position >= liste.length) {
      sessionEnCours = false;
      zone.replaceChildren(
        el(
          'div',
          { class: 'bilan' },
          iconeBilan('coche'),
          el('h2', {}, `${titre} terminé${titre === 'Révisions' ? 'es' : ''}`),
          el('p', { class: 'bilan-score' }, el('strong', {}, `${reussis}/${liste.length}`)),
          el('div', { class: 'pied-exo pied-bilan' }, el('button', { class: 'btn btn-principal', onclick: finir }, 'Retour à l’accueil')),
        ),
      );
      return;
    }
    const item = liste[position];
    const origine = items.get(item.id)?.lecon;
    zone.replaceChildren(
      origine ? el('p', { class: 'origine' }, origine.titre) : '',
      afficherExercice(item, {
        surReponse: (ok) => {
          etat.repondre(item.id, ok);
          if (ok) reussis += 1;
        },
        surSuite: () => {
          position += 1;
          afficher();
        },
        ouvrirConsole,
      }),
    );
  }

  const vue = el(
    'div',
    { class: 'vue vue-lecon' },
    el('div', { class: 'haut-lecon' }, el('button', { class: 'fermer', 'aria-label': 'Quitter', onclick: finir }, '×'), progression),
    zone,
  );
  afficher();
  return vue;
}

// ------------------------------------------------------------ console
const EXEMPLES = [
  ['Tableaux', "const prix = [1200, 300, 4500];\nconsole.log(prix.map((p) => p * 2));\nconsole.log([...prix].sort((a, b) => a - b));"],
  ['Objets', "const article = { nom: 'Carnet', stock: 0 };\nconst copie = { ...article, stock: 5 };\nconsole.log(article, copie);\nconsole.log(article.stock ?? 10, article.stock || 10);"],
  ['async', "const attendre = (ms) => new Promise((r) => setTimeout(r, ms));\nconsole.log('début');\nawait attendre(500);\nconsole.log('après 0,5 s');"],
  ['Dates', "const d = new Date(2026, 0, 15);\nconsole.log(d.getMonth(), d.getDate());\nconsole.log(d.toLocaleDateString('fr-FR'));"],
];

function ouvrirConsole(code) {
  codeConsoleEnAttente = code;
  sessionEnCours = false;
  aller('/console');
}

function vueConsole() {
  const memo = 'atelier-code-console';
  let initial = codeConsoleEnAttente;
  codeConsoleEnAttente = null;
  if (initial === null) {
    try {
      initial = localStorage.getItem(memo);
    } catch {
      initial = null;
    }
  }
  const editeur = el('textarea', {
    class: 'editeur',
    spellcheck: 'false',
    autocapitalize: 'off',
    autocomplete: 'off',
    autocorrect: 'off',
    'aria-label': 'Code JavaScript',
  });
  editeur.value = initial ?? "// Écrivez du JavaScript, puis « Exécuter ».\nconst nom = 'monde';\nconsole.log(`Bonjour ${nom} !`);";
  const sortie = el('div', { class: 'sortie', 'aria-live': 'polite' });
  const lancer = el('button', { class: 'btn btn-principal' }, 'Exécuter');

  // La touche Tab insère deux espaces (clavier physique).
  editeur.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      editeur.setRangeText('  ', editeur.selectionStart, editeur.selectionEnd, 'end');
    }
  });

  lancer.addEventListener('click', async () => {
    try {
      localStorage.setItem(memo, editeur.value);
    } catch {
      // ignoré
    }
    sortie.replaceChildren();
    lancer.disabled = true;
    let lignes = 0;
    await executer(editeur.value, ({ genre, texte }) => {
      lignes += 1;
      sortie.append(el('pre', { class: `ligne-sortie ${genre}` }, texte));
    });
    if (lignes === 0) sortie.append(el('p', { class: 'aide' }, 'Aucun affichage. Utilisez console.log(…) pour voir une valeur.'));
    lancer.disabled = false;
  });

  return el(
    'div',
    { class: 'vue vue-console' },
    entete('Console', 'Testez du JavaScript, même hors ligne.'),
    el(
      'div',
      { class: 'puces' },
      EXEMPLES.map(([nom, code]) => el('button', { class: 'puce', onclick: () => (editeur.value = code) }, nom)),
      el('button', { class: 'puce', onclick: () => (editeur.value = '') }, 'Effacer'),
    ),
    editeur,
    el('div', { class: 'ligne-boutons' }, lancer),
    sortie,
    el('p', { class: 'aide' }, 'La console exécute du JavaScript. Les types TypeScript ne sont pas acceptés ici.'),
  );
}

// ------------------------------------------------------------ profil
function vueProfil() {
  const e = etat.lire();
  const nbLecons = Object.values(e.lecons).filter((l) => l.terminee).length;
  const suivis = Object.values(e.items);
  const maitrises = suivis.filter((s) => s.boite >= 4).length;
  const reponses = suivis.reduce((n, s) => n + s.reussites + s.echecs, 0);
  const justes = suivis.reduce((n, s) => n + s.reussites, 0);

  const choixTheme = el(
    'div',
    { class: 'segment', role: 'radiogroup', 'aria-label': 'Thème' },
    [
      ['auto', 'Auto'],
      ['clair', 'Clair'],
      ['sombre', 'Sombre'],
    ].map(([valeur, texte]) =>
      el(
        'button',
        {
          role: 'radio',
          'aria-checked': String(e.reglages.theme === valeur),
          class: e.reglages.theme === valeur ? 'actif' : '',
          onclick: () => {
            etat.changerTheme(valeur);
            appliquerTheme();
            router();
          },
        },
        texte,
      ),
    ),
  );

  const fichier = el('input', { type: 'file', accept: '.json,application/json', hidden: true });
  fichier.addEventListener('change', async () => {
    const f = fichier.files[0];
    if (!f) return;
    try {
      etat.importer(await f.text());
      alert('Progression importée.');
      router();
    } catch (err) {
      alert(err instanceof SyntaxError ? 'Fichier illisible.' : err.message);
    }
  });

  return el(
    'div',
    { class: 'vue' },
    entete('Profil'),
    el(
      'div',
      { class: 'stats' },
      stat(etat.serie(), 'jours de suite'),
      stat(nbLecons, 'leçons terminées'),
      stat(maitrises, 'notions maîtrisées'),
      stat(reponses ? `${Math.round((justes / reponses) * 100)} %` : '–', 'de bonnes réponses'),
    ),
    el('h2', { class: 'titre-section' }, 'Affichage'),
    choixTheme,
    el('h2', { class: 'titre-section' }, 'Changer de téléphone'),
    el('p', { class: 'aide' }, 'La progression est enregistrée uniquement sur cet appareil. Exportez-la pour la transférer.'),
    el(
      'div',
      { class: 'ligne-boutons' },
      el('button', { class: 'btn btn-discret', onclick: telechargerProgression }, 'Exporter'),
      el('button', { class: 'btn btn-discret', onclick: () => fichier.click() }, 'Importer'),
      fichier,
    ),
    el('h2', { class: 'titre-section' }, 'Installer l’appli'),
    el('p', { class: 'aide' }, 'Android (Chrome) : menu ⋮ → « Ajouter à l’écran d’accueil ». iPhone (Safari) : bouton Partager → « Sur l’écran d’accueil ». L’appli fonctionne ensuite sans Internet.'),
    el('h2', { class: 'titre-section' }, 'Zone sensible'),
    el(
      'button',
      {
        class: 'btn btn-danger',
        onclick: () => {
          if (confirm('Effacer toute la progression ? Cette action est définitive.')) {
            etat.reinitialiser();
            router();
          }
        },
      },
      'Effacer la progression',
    ),
    el('p', { class: 'version' }, `Atelier Code ${VERSION_APPLI}`),
  );
}

const stat = (valeur, libelle) => el('div', { class: 'stat' }, el('strong', {}, String(valeur)), el('span', {}, libelle));

function telechargerProgression() {
  const blob = new Blob([etat.exporter()], { type: 'application/json' });
  const a = el('a', { href: URL.createObjectURL(blob), download: `atelier-code-progression-${new Date().toISOString().slice(0, 10)}.json` });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function vueIntrouvable() {
  return el('div', { class: 'vue' }, entete('Page introuvable', null, '/accueil'), el('a', { class: 'btn btn-principal', href: '#/accueil' }, 'Retour à l’accueil'));
}

// ------------------------------------------------------------ thème et démarrage
function appliquerTheme() {
  const theme = etat.lire().reglages.theme;
  if (theme === 'auto') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.dataset.theme = theme === 'sombre' ? 'dark' : 'light';
}

let miseAJourDemandee = false;

function enregistrerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.register('./sw.js').then((reg) => {
    const proposer = (worker) => {
      const toast = el(
        'div',
        { class: 'toast', role: 'status' },
        el('span', {}, 'Nouveau contenu disponible.'),
        el(
          'button',
          {
            class: 'btn btn-petit btn-principal',
            onclick: () => {
              miseAJourDemandee = true;
              worker.postMessage('activer');
            },
          },
          'Mettre à jour',
        ),
      );
      document.body.append(toast);
    };
    if (reg.waiting && navigator.serviceWorker.controller) proposer(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const nouveau = reg.installing;
      nouveau?.addEventListener('statechange', () => {
        if (nouveau.state === 'installed' && navigator.serviceWorker.controller) proposer(nouveau);
      });
    });
  });
  // Recharge seulement après « Mettre à jour » (pas lors de la toute première installation).
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (miseAJourDemandee) location.reload();
  });
}

window.addEventListener('hashchange', () => {
  if (!location.hash.startsWith('#/revisions')) sessionEnCours = false;
  router();
});
appliquerTheme();
router();
enregistrerServiceWorker();

// Affichage et correction des exercices.
//
// afficherExercice(ex, actions) renvoie un élément HTML.
//   actions.surReponse(reussi) : appelé une fois, quand la réponse est vérifiée ;
//   actions.surSuite()         : appelé quand on appuie sur « Continuer » ;
//   actions.ouvrirConsole(code): (facultatif) ouvre le code dans la console.
//
// Types : qcm, predire, trou, compile, bug, ordre, carte (voir README.md).

import { el, melanger, vibrer } from './dom.js';
import { surligner, echapper } from './surlignage.js';
import { enLigne, texteEnHtml } from './texte.js';

const TITRES = {
  qcm: 'Question',
  predire: 'Que va afficher ce code ?',
  trou: 'Complétez le code',
  compile: 'TypeScript accepte-t-il ce code ?',
  bug: 'Trouvez le bug',
  ordre: 'Remettez dans l’ordre',
  carte: 'À retenir',
};

const blocCode = (code) => el('pre', { class: 'code' }, el('code', { html: surligner(code) }));

export function afficherExercice(ex, actions) {
  const fabrique = { qcm: choix, predire: choix, trou: choix, compile: compile, bug: bug, ordre: ordre, carte: carte }[ex.type];
  return fabrique(ex, actions);
}

// ------------------------------------------------------------ cadre commun
/**
 * Construit l'écran d'un exercice : titre, consigne, contenu, bouton « Vérifier »
 * puis panneau de correction.
 * corriger() renvoie true / false et met en évidence la bonne réponse.
 */
function cadre(ex, actions, contenu, { corriger, bonneReponseTexte }) {
  const bouton = el('button', { class: 'btn btn-principal', disabled: true }, 'Vérifier');
  const pied = el('div', { class: 'pied-exo' }, bouton);
  const racine = el(
    'div',
    { class: 'exo', 'data-id': ex.id },
    el('p', { class: 'exo-type' }, TITRES[ex.type]),
    ex.question || ex.consigne ? el('h2', { class: 'exo-question', html: enLigne(ex.question ?? ex.consigne) }) : null,
    contenu,
    pied,
  );

  bouton.addEventListener('click', () => {
    const reussi = corriger();
    racine.classList.add('corrige');
    vibrer(reussi ? 15 : [40, 60, 40]);
    actions.surReponse(reussi);
    pied.replaceChildren(panneauCorrection(ex, actions, reussi, bonneReponseTexte?.()));
  });

  return { racine, activer: (oui = true) => (bouton.disabled = !oui) };
}

function panneauCorrection(ex, actions, reussi, bonneReponse) {
  const suite = el('button', { class: 'btn btn-principal', onclick: actions.surSuite }, 'Continuer');
  setTimeout(() => suite.focus({ preventScroll: true }), 50);
  return el(
    'div',
    { class: `correction ${reussi ? 'ok' : 'ko'}`, role: 'status' },
    el('p', { class: 'correction-titre' }, reussi ? '✓ Bien vu !' : '✗ Pas tout à fait'),
    !reussi && bonneReponse ? el('p', { class: 'correction-reponse', html: `Réponse : ${bonneReponse}` }) : null,
    ex.explication ? el('div', { class: 'correction-texte', html: texteEnHtml(ex.explication) }) : null,
    el(
      'div',
      { class: 'correction-actions' },
      ex.type === 'predire' && actions.ouvrirConsole
        ? el('button', { class: 'btn btn-discret', onclick: () => actions.ouvrirConsole(ex.code) }, '▶ Essayer')
        : null,
      suite,
    ),
  );
}

// ------------------------------------------------------------ qcm, predire, trou
function choix(ex, actions) {
  const ordre = melanger(ex.options.map((texte, i) => ({ texte, i })));
  let choisi = null;
  const estCode = ex.type !== 'qcm';

  // Pour « trou », le code affiche le choix en cours à la place de ____.
  const codeTrou = ex.type === 'trou' ? el('pre', { class: 'code' }, el('code')) : null;
  const majTrou = () => {
    if (!codeTrou) return;
    const [avant, apres] = ex.code.split('____');
    const rempli = choisi === null ? '<span class="trou">____</span>' : `<span class="trou rempli">${echapper(ex.options[choisi])}</span>`;
    codeTrou.firstChild.innerHTML = surligner(avant) + rempli + surligner(apres);
  };
  majTrou();

  const boutons = ordre.map(({ texte, i }) =>
    el(
      'button',
      {
        class: `option${estCode ? ' option-code' : ''}`,
        'data-indice': i,
        onclick: (e) => {
          if (racine.classList.contains('corrige')) return;
          choisi = i;
          boutons.forEach((b) => b.classList.toggle('choisie', b === e.currentTarget));
          majTrou();
          activer();
        },
      },
      estCode ? el('span', { html: echapper(texte).replace(/\n/g, '<br>') }) : el('span', { html: enLigne(texte) }),
    ),
  );

  const contenu = [
    ex.type === 'predire' ? blocCode(ex.code) : codeTrou,
    el('div', { class: 'options' }, boutons),
  ];
  const { racine, activer } = cadre(ex, actions, contenu, {
    corriger: () => {
      boutons.forEach((b) => {
        const i = Number(b.dataset.indice);
        if (i === ex.reponse) b.classList.add('bonne');
        else if (i === choisi) b.classList.add('fausse');
      });
      return choisi === ex.reponse;
    },
    bonneReponseTexte: () => (estCode ? `<code>${echapper(ex.options[ex.reponse]).replace(/\n/g, ' ')}</code>` : enLigne(ex.options[ex.reponse])),
  });
  return racine;
}

// ------------------------------------------------------------ compile
function compile(ex, actions) {
  let choisi = null;
  const boutons = [
    { valeur: true, texte: '✓ Accepté' },
    { valeur: false, texte: '✗ Erreur de type' },
  ].map(({ valeur, texte }) =>
    el(
      'button',
      {
        class: 'option option-binaire',
        onclick: (e) => {
          if (racine.classList.contains('corrige')) return;
          choisi = valeur;
          boutons.forEach((b) => b.classList.toggle('choisie', b === e.currentTarget));
          activer();
        },
      },
      texte,
    ),
  );
  const { racine, activer } = cadre(ex, actions, [blocCode(ex.code), el('div', { class: 'options options-2' }, boutons)], {
    corriger: () => {
      boutons.forEach((b, k) => {
        const valeur = k === 0;
        if (valeur === ex.compile) b.classList.add('bonne');
        else if (valeur === choisi) b.classList.add('fausse');
      });
      return choisi === ex.compile;
    },
    bonneReponseTexte: () => (ex.compile ? 'accepté' : 'erreur de type'),
  });
  return racine;
}

// ------------------------------------------------------------ bug
function bug(ex, actions) {
  let choisie = null;
  const lignes = ex.code.map((texte, i) =>
    el(
      'button',
      {
        class: 'ligne-code',
        onclick: (e) => {
          if (racine.classList.contains('corrige')) return;
          choisie = i;
          lignes.forEach((l) => l.classList.toggle('choisie', l === e.currentTarget));
          activer();
        },
      },
      el('span', { class: 'num' }, String(i + 1)),
      el('code', { html: surligner(texte) || ' ' }),
    ),
  );
  const { racine, activer } = cadre(ex, actions, el('div', { class: 'code code-lignes' }, lignes), {
    corriger: () => {
      ex.bug.forEach((i) => lignes[i].classList.add('bonne'));
      if (!ex.bug.includes(choisie)) lignes[choisie].classList.add('fausse');
      return ex.bug.includes(choisie);
    },
    bonneReponseTexte: () => `ligne ${ex.bug.map((i) => i + 1).join(' ou ')}`,
  });
  return racine;
}

// ------------------------------------------------------------ ordre
function ordre(ex, actions) {
  // On mélange jusqu'à obtenir un ordre différent de la solution.
  let melange = melanger(ex.lignes.map((texte, i) => ({ texte, i })));
  while (melange.every((l, k) => l.i === k)) melange = melanger(melange);

  const reponse = []; // indices choisis, dans l'ordre
  const zoneReponse = el('div', { class: 'code code-lignes zone-ordre' });
  const zoneChoix = el('div', { class: 'reserve-ordre' });

  const ligneBouton = (l, dansReponse) =>
    el(
      'button',
      {
        class: 'ligne-code',
        onclick: () => {
          if (racine.classList.contains('corrige')) return;
          if (dansReponse) reponse.splice(reponse.indexOf(l.i), 1);
          else reponse.push(l.i);
          dessiner();
        },
      },
      el('code', { html: surligner(l.texte) }),
    );

  function dessiner() {
    zoneReponse.replaceChildren(
      ...(reponse.length
        ? reponse.map((i) => ligneBouton({ texte: ex.lignes[i], i }, true))
        : [el('p', { class: 'aide' }, 'Touchez les lignes ci-dessous dans le bon ordre.')]),
    );
    zoneChoix.replaceChildren(...melange.filter((l) => !reponse.includes(l.i)).map((l) => ligneBouton(l, false)));
    activer(reponse.length === ex.lignes.length);
  }

  const { racine, activer } = cadre(ex, actions, [zoneReponse, zoneChoix], {
    corriger: () => {
      const reussi = reponse.every((i, k) => i === k);
      [...zoneReponse.children].forEach((b, k) => b.classList.add(reponse[k] === k ? 'bonne' : 'fausse'));
      if (!reussi) {
        zoneChoix.replaceChildren(
          el('p', { class: 'aide' }, 'Le bon ordre :'),
          el('pre', { class: 'code' }, el('code', { html: surligner(ex.lignes.join('\n')) })),
        );
      }
      return reussi;
    },
  });
  dessiner();
  return racine;
}

// ------------------------------------------------------------ carte (auto-évaluation)
function carte(ex, actions) {
  const verso = el('div', { class: 'carte-verso', html: texteEnHtml(ex.verso), hidden: true });
  const pied = el('div', { class: 'pied-exo' });

  const repondre = (reussi) => {
    actions.surReponse(reussi);
    actions.surSuite();
  };
  const voir = el(
    'button',
    {
      class: 'btn btn-principal',
      onclick: () => {
        verso.hidden = false;
        pied.replaceChildren(
          el(
            'div',
            { class: 'options options-2' },
            el('button', { class: 'btn btn-ko', onclick: () => repondre(false) }, 'À revoir'),
            el('button', { class: 'btn btn-ok', onclick: () => repondre(true) }, 'Je savais'),
          ),
        );
      },
    },
    'Voir la réponse',
  );
  pied.append(voir);

  return el(
    'div',
    { class: 'exo', 'data-id': ex.id },
    el('p', { class: 'exo-type' }, TITRES.carte),
    el('div', { class: 'carte' }, el('div', { class: 'carte-recto', html: texteEnHtml(ex.recto) }), verso),
    el('p', { class: 'aide' }, 'Répondez dans votre tête, puis vérifiez.'),
    pied,
  );
}

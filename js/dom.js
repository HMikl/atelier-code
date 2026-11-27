// Petit utilitaire pour créer des éléments HTML sans bibliothèque.
//
//   el('button', { class: 'btn', onclick: f }, 'Valider')
//
// - les attributs « on… » deviennent des écouteurs d'événements ;
// - « html » insère du HTML déjà échappé (code surligné, texte des fiches) ;
// - les enfants peuvent être du texte, des éléments, ou des tableaux.

export function el(tag, attributs = {}, ...enfants) {
  const e = document.createElement(tag);
  for (const [cle, valeur] of Object.entries(attributs)) {
    if (valeur === undefined || valeur === null || valeur === false) continue;
    if (cle.startsWith('on')) e.addEventListener(cle.slice(2), valeur);
    else if (cle === 'html') e.innerHTML = valeur;
    else e.setAttribute(cle, valeur === true ? '' : valeur);
  }
  for (const enfant of enfants.flat()) {
    if (enfant === null || enfant === undefined || enfant === false) continue;
    e.append(enfant instanceof Node ? enfant : String(enfant));
  }
  return e;
}

/** Mélange une copie du tableau (algorithme de Fisher-Yates). */
export function melanger(tableau) {
  const t = [...tableau];
  for (let i = t.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [t[i], t[j]] = [t[j], t[i]];
  }
  return t;
}

/** Vibration courte (si le téléphone le permet). */
export function vibrer(ms) {
  try {
    navigator.vibrate?.(ms);
  } catch {
    // ignoré
  }
}

// Coloration syntaxique minimale pour JavaScript / TypeScript.
// Volontairement simple : un découpage en « jetons » par expressions régulières.

const MOTS_CLES = new Set(
  ('const let var function return if else for of in while do break continue switch case default ' +
    'new class extends import export from as async await try catch finally throw typeof instanceof ' +
    'interface type readonly void null undefined true false this keyof')
    .split(' '),
);
const TYPES = new Set('string number boolean unknown any never Promise Record Partial Omit Pick Array Error Date Math Number String Boolean Object JSON console'.split(' '));

const JETON = /(\/\/[^\n]*)|(`(?:\\.|[^`\\])*`|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)|([\s\S])/g;

function echapper(t) {
  return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Renvoie le code sous forme de HTML coloré (le texte est échappé). */
export function surligner(code) {
  let html = '';
  for (const m of code.matchAll(JETON)) {
    const [tout, commentaire, chaine, nombre, mot] = m;
    if (commentaire) html += `<span class="c-com">${echapper(tout)}</span>`;
    else if (chaine) html += `<span class="c-str">${echapper(tout)}</span>`;
    else if (nombre) html += `<span class="c-num">${tout}</span>`;
    else if (mot && MOTS_CLES.has(mot)) html += `<span class="c-mot">${mot}</span>`;
    else if (mot && TYPES.has(mot)) html += `<span class="c-typ">${mot}</span>`;
    else html += echapper(tout);
  }
  return html;
}

/** Surlignage pour Python (fiches de comparaison) : seulement commentaires, chaînes et mots-clés. */
const MOTS_PY = new Set('def return if else elif for in while import from as class try except raise with lambda not and or None True False'.split(' '));
const JETON_PY = /(#[^\n]*)|([fF]?'(?:\\.|[^'\\\n])*'|[fF]?"(?:\\.|[^"\\\n])*")|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][\w]*)|([\s\S])/g;

export function surlignerPython(code) {
  let html = '';
  for (const m of code.matchAll(JETON_PY)) {
    const [tout, commentaire, chaine, nombre, mot] = m;
    if (commentaire) html += `<span class="c-com">${echapper(tout)}</span>`;
    else if (chaine) html += `<span class="c-str">${echapper(tout)}</span>`;
    else if (nombre) html += `<span class="c-num">${tout}</span>`;
    else if (mot && MOTS_PY.has(mot)) html += `<span class="c-mot">${mot}</span>`;
    else html += echapper(tout);
  }
  return html;
}

export { echapper };

// Mise en forme des valeurs affichées par console.log, dans la console de l'appli.
// La même fonction sert au vérificateur de contenu (outils/verifier-contenu.mjs) :
// les réponses des exercices « Que va afficher ce code ? » sont donc exactement
// ce que la console de l'appli affiche.
//
// IMPORTANT : cette fonction doit rester autonome (aucune variable extérieure),
// car son code source est recopié dans le « worker » de la console.

export function formaterValeurs(valeurs) {
  function formater(v, imbrique) {
    if (typeof v === 'string') return imbrique ? `'${v}'` : v;
    if (typeof v === 'number' || typeof v === 'boolean' || typeof v === 'undefined') return String(v);
    if (typeof v === 'bigint') return `${v}n`;
    if (typeof v === 'symbol') return v.toString();
    if (typeof v === 'function') return `[Function ${v.name || 'anonyme'}]`;
    if (v === null) return 'null';
    // toString plutôt que instanceof : fonctionne aussi pour du code exécuté dans un autre contexte.
    const genre = Object.prototype.toString.call(v);
    if (genre === '[object Promise]') return 'Promise {…}';
    if (genre === '[object Error]') return `${v.name}: ${v.message}`;
    if (genre === '[object Date]') return `Date(${isNaN(v) ? 'invalide' : v.toISOString()})`;
    if (Array.isArray(v)) return `[${v.map((x) => formater(x, true)).join(', ')}]`;
    const cles = Object.keys(v);
    if (cles.length === 0) return '{}';
    return `{ ${cles.map((c) => `${c}: ${formater(v[c], true)}`).join(', ')} }`;
  }
  return valeurs.map((v) => formater(v, false)).join(' ');
}

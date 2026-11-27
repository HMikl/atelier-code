// Répétition espacée (méthode des « boîtes de Leitner »).
//
// Chaque exercice ou carte est dans une boîte de 1 à 5.
// - Bonne réponse : il monte d'une boîte et revient plus tard.
// - Mauvaise réponse : il retourne en boîte 1 et revient dès demain.
// Délai avant de revoir un élément, selon sa boîte (en jours) :
const DELAIS_JOURS = { 1: 1, 2: 3, 3: 7, 4: 14, 5: 30 };

/** Date du jour au format AAAA-MM-JJ, en heure locale. */
export function aujourdhui(date = new Date()) {
  const a = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const j = String(date.getDate()).padStart(2, '0');
  return `${a}-${m}-${j}`;
}

function ajouterJours(jourTexte, nb) {
  const [a, m, j] = jourTexte.split('-').map(Number);
  return aujourdhui(new Date(a, m - 1, j + nb));
}

/** Met à jour le suivi d'un élément après une réponse. Renvoie le nouveau suivi. */
export function enregistrerReponse(suivi, reussi, jour = aujourdhui()) {
  const precedent = suivi ?? { boite: 0, reussites: 0, echecs: 0 };
  const boite = reussi ? Math.min(5, Math.max(1, precedent.boite + 1)) : 1;
  return {
    boite,
    prochaine: ajouterJours(jour, DELAIS_JOURS[boite]),
    reussites: precedent.reussites + (reussi ? 1 : 0),
    echecs: precedent.echecs + (reussi ? 0 : 1),
    derniere: jour,
  };
}

/** Vrai si l'élément doit être révisé aujourd'hui (ou était en retard). */
export function estDu(suivi, jour = aujourdhui()) {
  return Boolean(suivi && suivi.prochaine <= jour);
}

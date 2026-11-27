// État de l'appli (progression), enregistré dans le téléphone (localStorage).
// Rien n'est envoyé sur Internet. L'export / import permet de changer d'appareil.

import { aujourdhui, enregistrerReponse, estDu } from './srs.js';

const CLE = 'atelier-code-v1';

function etatVide() {
  return {
    items: {}, // id d'exercice ou de carte -> suivi de répétition espacée
    lecons: {}, // id de leçon -> { terminee, score, total, date }
    jours: [], // jours (AAAA-MM-JJ) où l'on a pratiqué, pour la série
    reglages: { theme: 'auto' },
  };
}

let etat = charger();

function charger() {
  try {
    const brut = localStorage.getItem(CLE);
    return brut ? { ...etatVide(), ...JSON.parse(brut) } : etatVide();
  } catch {
    return etatVide();
  }
}

function sauver() {
  try {
    localStorage.setItem(CLE, JSON.stringify(etat));
  } catch {
    // Stockage plein ou interdit (navigation privée) : la progression ne sera pas gardée.
  }
}

export const lire = () => etat;

function marquerJour() {
  const j = aujourdhui();
  if (!etat.jours.includes(j)) etat.jours.push(j);
}

/** Enregistre une réponse à un exercice ou une carte. */
export function repondre(id, reussi) {
  etat.items[id] = enregistrerReponse(etat.items[id], reussi);
  marquerJour();
  sauver();
}

export function terminerLecon(idLecon, score, total) {
  const avant = etat.lecons[idLecon];
  etat.lecons[idLecon] = {
    terminee: true,
    score: Math.max(score, avant?.score ?? 0), // on garde le meilleur score
    total,
    date: aujourdhui(),
  };
  marquerJour();
  sauver();
}

/** Identifiants des éléments à réviser aujourd'hui, les plus en retard d'abord. */
export function elementsDus() {
  const j = aujourdhui();
  return Object.entries(etat.items)
    .filter(([, s]) => estDu(s, j))
    .sort(([, a], [, b]) => a.prochaine.localeCompare(b.prochaine) || a.boite - b.boite)
    .map(([id]) => id);
}

/** Nombre de jours consécutifs de pratique, jusqu'à aujourd'hui (ou hier). */
export function serie() {
  const jours = new Set(etat.jours);
  const d = new Date();
  if (!jours.has(aujourdhui(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (jours.has(aujourdhui(d))) {
    n += 1;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function changerTheme(theme) {
  etat.reglages.theme = theme;
  sauver();
}

export function exporter() {
  return JSON.stringify({ appli: 'atelier-code', version: 1, ...etat }, null, 1);
}

export function importer(texte) {
  const donnees = JSON.parse(texte);
  if (donnees.appli !== 'atelier-code' || typeof donnees.items !== 'object') {
    throw new Error('Ce fichier n’est pas une sauvegarde Atelier Code.');
  }
  const { appli, version, ...reste } = donnees;
  etat = { ...etatVide(), ...reste };
  sauver();
}

export function reinitialiser() {
  etat = etatVide();
  sauver();
}

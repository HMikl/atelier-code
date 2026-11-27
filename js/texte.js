// Mise en forme du texte des fiches (un petit sous-ensemble de Markdown) :
// paragraphes séparés par une ligne vide, listes « - », **gras**, `code`.

import { echapper } from './surlignage.js';

function enLigne(t) {
  return echapper(t)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

export function texteEnHtml(texte) {
  return texte
    .split(/\n\s*\n/)
    .map((bloc) => {
      const lignes = bloc.split('\n');
      if (lignes.every((l) => l.startsWith('- '))) {
        return `<ul>${lignes.map((l) => `<li>${enLigne(l.slice(2))}</li>`).join('')}</ul>`;
      }
      return `<p>${lignes.map(enLigne).join('<br>')}</p>`;
    })
    .join('');
}

export { enLigne };

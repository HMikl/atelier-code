// Module 1 — JavaScript moderne, pour quelqu'un qui connaît Python.
//
// Format d'une leçon : voir README.md (« Écrire du contenu »).
// Les exercices « predire » sont vérifiés automatiquement (outils/verifier-contenu.mjs).

export default {
  id: 'js',
  titre: 'JavaScript moderne',
  sousTitre: 'Depuis Python, l’essentiel pour lire et écrire le code d’une appli',
  icone: 'JS',
  lecons: [
    // ------------------------------------------------------------------ 1
    {
      id: 'js-1',
      titre: 'Variables : const et let',
      duree: 5,
      fiches: [
        {
          titre: 'Deux mots pour déclarer',
          texte:
            'En Python, on écrit simplement `x = 3`. En JavaScript, on **déclare** chaque variable :\n\n- `const` : la variable ne sera **jamais réaffectée** (à utiliser par défaut) ;\n- `let` : la variable **changera** de valeur (compteur, total en cours…).\n\nOublier la déclaration est une erreur.',
          code: "const tva = 0.2;\nlet total = 0;\ntotal = total + 1500;",
          python: 'tva = 0.2\ntotal = 0\ntotal = total + 1500',
        },
        {
          titre: 'const n’est pas « figé »',
          texte:
            '`const` interdit de **réaffecter** la variable, pas de **modifier** l’objet qu’elle désigne. Un tableau déclaré avec `const` peut recevoir de nouveaux éléments.\n\nC’est comme en Python : la variable est une étiquette collée sur une valeur.',
          code: "const panier = ['savon'];\npanier.push('thé');   // autorisé : on modifie le tableau\n// panier = [];       // interdit : réaffectation",
        },
        {
          titre: 'Et var ?',
          texte:
            'Vous croiserez `var` dans du vieux code. **Ne l’utilisez pas** : sa portée est surprenante (elle ignore les blocs `{ }`). `let` et `const` sont limités au bloc où ils sont déclarés.',
        },
      ],
      exercices: [
        {
          id: 'js-1-1',
          type: 'qcm',
          question: 'Quelle déclaration utiliser pour une valeur qui ne sera jamais réaffectée ?',
          options: ['const', 'let', 'var', 'Aucune, comme en Python'],
          reponse: 0,
          explication: '`const` par défaut ; `let` seulement si la variable doit changer de valeur.',
        },
        {
          id: 'js-1-2',
          type: 'predire',
          code: "const panier = ['savon'];\npanier.push('thé');\nconsole.log(panier.length);",
          options: ['1', '2', 'Erreur : panier est const'],
          reponse: 1,
          explication: '`const` empêche la réaffectation de `panier`, pas la modification du tableau.',
        },
        {
          id: 'js-1-3',
          type: 'bug',
          consigne: 'Ce calcul de total plante. Touchez la ligne en cause.',
          code: ['const total = 0;', 'for (const prix of [1000, 2500]) {', '  total = total + prix;', '}', 'console.log(total);'],
          bug: [0, 2],
          explication:
            '`total` est réaffecté dans la boucle : il faut `let total = 0;`. (Ici, `const prix` est correct : une nouvelle variable est créée à chaque tour.)',
        },
        {
          id: 'js-1-4',
          type: 'trou',
          consigne: 'Complétez pour un compteur qui augmente.',
          code: '____ compteur = 0;\ncompteur += 1;',
          options: ['let', 'const', 'int'],
          reponse: 0,
          explication: 'La variable est réaffectée (`+= 1`) : `let`.',
        },
        {
          id: 'js-1-5',
          type: 'predire',
          code: 'let x = 1;\n{\n  let x = 2;\n}\nconsole.log(x);',
          options: ['1', '2', 'Erreur'],
          reponse: 0,
          explication: 'Le `x` du bloc `{ }` est une autre variable, qui disparaît à la fin du bloc.',
        },
        {
          id: 'js-1-6',
          type: 'qcm',
          question: 'Pourquoi éviter `var` ?',
          options: [
            'Sa portée ignore les blocs { }, source de bugs',
            'Il est plus lent',
            'Il ne marche pas dans Electron',
          ],
          reponse: 0,
          explication: '`var` est limité à la fonction, pas au bloc : une variable « fuit » hors d’un `if` ou d’une boucle.',
        },
      ],
      cartes: [
        { recto: 'const ou let ?', verso: '`const` par défaut. `let` uniquement si la variable est réaffectée.' },
        { recto: 'Peut-on faire `push` sur un tableau déclaré avec const ?', verso: 'Oui : const interdit la réaffectation, pas la modification du contenu.' },
      ],
    },

    // ------------------------------------------------------------------ 2
    {
      id: 'js-2',
      titre: 'Types, égalité et valeurs « vides »',
      duree: 7,
      fiches: [
        {
          titre: 'Un seul type de nombre',
          texte:
            'JavaScript n’a pas de `int` et `float` séparés : tout est `number`. Les chaînes sont `string`, les booléens `boolean` (`true` / `false` en minuscules).',
        },
        {
          titre: 'Toujours ===',
          texte:
            '`==` convertit les types avant de comparer (`\'5\' == 5` est vrai !). **Utilisez toujours `===`** (et `!==`), qui compare aussi le type, comme `==` en Python.',
          code: "'5' == 5    // true  (piège)\n'5' === 5   // false (correct)",
        },
        {
          titre: 'null et undefined',
          texte:
            'Python a `None`. JavaScript en a deux :\n\n- `undefined` : « jamais défini » (variable sans valeur, propriété absente, fonction sans `return`) ;\n- `null` : « vide » mis volontairement (ex. pas de lieu de livraison).',
        },
        {
          titre: 'Vrai ou faux dans un if',
          texte:
            'Valeurs considérées comme fausses : `false`, `0`, `\'\'`, `null`, `undefined`, `NaN`.\n\n**Différence avec Python** : un tableau vide `[]` et un objet vide `{}` sont **vrais** en JavaScript. Pour tester une liste vide : `liste.length === 0`.',
          python: 'if not liste:   # vrai si la liste est vide en Python',
          code: 'if (liste.length === 0) {  // équivalent JavaScript\n}',
        },
      ],
      exercices: [
        {
          id: 'js-2-1',
          type: 'predire',
          code: "console.log('5' == 5, '5' === 5);",
          options: ['true true', 'true false', 'false false'],
          reponse: 1,
          explication: '`==` convertit la chaîne en nombre avant de comparer ; `===` compare aussi le type.',
        },
        {
          id: 'js-2-2',
          type: 'predire',
          code: "console.log(Boolean([]), Boolean(''));",
          options: ['false false', 'true false', 'true true'],
          reponse: 1,
          explication: 'Un tableau vide est « vrai » en JavaScript (contrairement à Python). La chaîne vide est « fausse ».',
        },
        {
          id: 'js-2-3',
          type: 'bug',
          consigne: 'Cette fonction doit dire si une liste de commandes est vide. Où est le bug ?',
          code: ['function estVide(liste) {', '  if (!liste) {', '    return true;', '  }', '  return false;', '}'],
          bug: [1],
          explication: '`[]` est vrai : `!liste` est faux même pour une liste vide. Il faut `if (liste.length === 0)`.',
        },
        {
          id: 'js-2-4',
          type: 'qcm',
          question: 'Que vaut une variable déclarée avec `let x;` sans valeur ?',
          options: ['undefined', 'null', '0', 'Erreur'],
          reponse: 0,
          explication: '« Jamais défini » : `undefined`. `null` est une valeur vide que l’on met volontairement.',
        },
        {
          id: 'js-2-5',
          type: 'predire',
          code: 'console.log(typeof null);',
          options: ['null', 'object', 'undefined'],
          reponse: 1,
          explication: 'Une erreur historique de JavaScript, jamais corrigée : `typeof null` vaut `\'object\'`. Pour tester null : `x === null`.',
        },
        {
          id: 'js-2-6',
          type: 'predire',
          code: 'console.log(NaN === NaN);',
          options: ['true', 'false'],
          reponse: 1,
          explication: '`NaN` (« pas un nombre ») n’est égal à rien, pas même à lui-même. On le teste avec `Number.isNaN(x)`.',
        },
        {
          id: 'js-2-7',
          type: 'trou',
          consigne: 'Complétez la comparaison stricte.',
          code: 'if (stock ____ 0) {\n  afficherRupture();\n}',
          options: ['===', '==', '='],
          reponse: 0,
          explication: 'Toujours `===`. Un seul `=` serait une affectation, pas une comparaison !',
        },
      ],
      cartes: [
        { recto: '== ou === ?', verso: 'Toujours `===` (compare valeur ET type).' },
        { recto: '[] est-il vrai ou faux dans un if ?', verso: 'Vrai ! Tester une liste vide avec `liste.length === 0`.' },
        { recto: 'null ou undefined ?', verso: '`undefined` = jamais défini ; `null` = vide volontairement.' },
      ],
    },

    // ------------------------------------------------------------------ 3
    {
      id: 'js-3',
      titre: 'Chaînes de caractères',
      duree: 5,
      fiches: [
        {
          titre: 'Les gabarits `${}`',
          texte:
            'L’équivalent des f-strings de Python : des **accents graves** (backticks) et `${expression}`.',
          python: "f'Total : {total} Ar'",
          code: '`Total : ${total} Ar`',
        },
        {
          titre: 'Méthodes utiles',
          texte:
            '- `t.trim()` : enlève les espaces au début et à la fin (`strip`) ;\n- `t.toUpperCase()` / `toLowerCase()` ;\n- `t.includes(\'x\')` : contient ? (`\'x\' in t`) ;\n- `t.slice(début, fin)` : un morceau (`t[début:fin]`) ;\n- `String(7).padStart(4, \'0\')` : `\'0007\'` (`zfill`).',
        },
        {
          titre: 'Les chaînes ne changent jamais',
          texte:
            'Comme en Python, une chaîne est **immuable** : `trim()` ne modifie pas la chaîne, il en **renvoie une nouvelle**. Il faut récupérer le résultat.',
          code: "const propre = saisie.trim();",
        },
      ],
      exercices: [
        {
          id: 'js-3-1',
          type: 'predire',
          code: "const nom = 'Rasoa';\nconsole.log(`Bonjour ${nom} !`);",
          options: ['Bonjour Rasoa !', 'Bonjour ${nom} !', 'Bonjour nom !'],
          reponse: 0,
          explication: 'Entre accents graves, `${…}` est remplacé par la valeur.',
        },
        {
          id: 'js-3-2',
          type: 'predire',
          code: "console.log(String(7).padStart(4, '0'));",
          options: ['7000', '0007', '   7'],
          reponse: 1,
          explication: '`padStart(4, \'0\')` complète à gauche jusqu’à 4 caractères. Pratique pour des numéros comme CMD-2026-0007.',
        },
        {
          id: 'js-3-3',
          type: 'predire',
          code: "console.log('CMD-2026-0014'.slice(9));",
          options: ['2026-0014', '0014', '-0014'],
          reponse: 1,
          explication: '`slice(9)` garde tout à partir de l’indice 9 (on compte à partir de 0) : `\'0014\'`.',
        },
        {
          id: 'js-3-4',
          type: 'bug',
          consigne: 'Le téléphone devrait faire 14 caractères une fois nettoyé. Où est l’erreur ?',
          code: ["let tel = '  034 12 345 67 ';", 'tel.trim();', 'console.log(tel.length);'],
          bug: [1],
          explication: '`trim()` renvoie une nouvelle chaîne sans modifier `tel`. Il faut `tel = tel.trim();`.',
        },
        {
          id: 'js-3-5',
          type: 'trou',
          consigne: 'Complétez le gabarit.',
          code: 'const texte = `Total : ${____} Ar`;',
          options: ['total', "'total'", '$total'],
          reponse: 0,
          explication: 'Entre `${` et `}`, on met une expression JavaScript : ici la variable `total`.',
        },
        {
          id: 'js-3-6',
          type: 'qcm',
          question: "Quel est l'équivalent JavaScript de `'b' in mot` ?",
          options: ["mot.includes('b')", "mot.has('b')", "'b' in mot"],
          reponse: 0,
          explication: '`includes` existe sur les chaînes et les tableaux. En JavaScript, `in` sert aux propriétés des objets.',
        },
      ],
      cartes: [
        { recto: 'f-string Python en JavaScript ?', verso: 'Gabarit : `` `Total : ${total} Ar` `` (accents graves).' },
        { recto: 'Pourquoi `t.trim();` seul ne sert à rien ?', verso: 'Les chaînes sont immuables : il faut récupérer le résultat (`t = t.trim()`).' },
      ],
    },

    // ------------------------------------------------------------------ 4
    {
      id: 'js-4',
      titre: 'Fonctions et fonctions fléchées',
      duree: 6,
      fiches: [
        {
          titre: 'Deux façons d’écrire une fonction',
          texte: 'La forme classique ressemble à `def`. La forme **fléchée** est très utilisée, surtout dans React.',
          python: 'def double(x):\n    return x * 2',
          code: 'function double(x) {\n  return x * 2;\n}\n\nconst double2 = (x) => x * 2;',
        },
        {
          titre: 'Le piège des accolades',
          texte:
            'Sans accolades, la flèche **renvoie** l’expression : `(x) => x * 2`.\n\n**Avec** accolades, c’est un bloc : il faut écrire `return`, sinon la fonction renvoie `undefined`.',
          code: 'const a = (x) => x * 2;          // renvoie x * 2\nconst b = (x) => { x * 2; };     // renvoie undefined !\nconst c = (x) => { return x * 2; };',
        },
        {
          titre: 'Valeurs par défaut',
          texte: 'Comme en Python : `function saluer(nom = \'cliente\') { … }`.',
        },
      ],
      exercices: [
        {
          id: 'js-4-1',
          type: 'predire',
          code: 'const double = (x) => x * 2;\nconsole.log(double(21));',
          options: ['42', 'undefined', '21'],
          reponse: 0,
          explication: 'Sans accolades, la flèche renvoie l’expression.',
        },
        {
          id: 'js-4-2',
          type: 'predire',
          code: 'const carre = (x) => { x * x; };\nconsole.log(carre(3));',
          options: ['9', 'undefined', 'Erreur'],
          reponse: 1,
          explication: 'Avec accolades, il faut un `return`. Sans lui, la fonction renvoie `undefined`.',
        },
        {
          id: 'js-4-3',
          type: 'bug',
          consigne: 'Cette fonction affiche `undefined`. Où est le problème ?',
          code: ['function prixVente(prixAchat, marge = 30) {', '  const prix = prixAchat * (100 + marge) / 100;', '}', 'console.log(prixVente(1000));'],
          bug: [1],
          explication: 'Le résultat est calculé mais jamais renvoyé : il faut `return prixAchat * (100 + marge) / 100;`.',
        },
        {
          id: 'js-4-4',
          type: 'ordre',
          consigne: 'Remettez les lignes dans l’ordre pour calculer le total d’une commande.',
          lignes: ['function total(lignes) {', '  let somme = 0;', '  for (const l of lignes) {', '    somme += l.prix * l.quantite;', '  }', '  return somme;', '}'],
          explication: 'On initialise la somme, on parcourt les lignes, puis on renvoie la somme **après** la boucle.',
        },
        {
          id: 'js-4-5',
          type: 'predire',
          code: "function saluer(nom = 'cliente') {\n  return `Bonjour ${nom}`;\n}\nconsole.log(saluer());",
          options: ['Bonjour undefined', 'Bonjour cliente', 'Bonjour '],
          reponse: 1,
          explication: 'Sans argument, le paramètre prend sa valeur par défaut.',
        },
        {
          id: 'js-4-6',
          type: 'qcm',
          question: 'À quoi correspond `(x) => x + 1` en Python ?',
          options: ['lambda x: x + 1', 'def x(): return 1', 'x += 1'],
          reponse: 0,
          explication: 'Une fonction fléchée courte est l’équivalent d’une `lambda` (mais elle peut aussi contenir un bloc).',
        },
      ],
      cartes: [
        { recto: '`(x) => { x * 2; }` renvoie quoi ?', verso: '`undefined` : avec accolades, il faut `return`.' },
        { recto: 'Fonction fléchée courte en Python ?', verso: 'Une `lambda`.' },
      ],
    },

    // ------------------------------------------------------------------ 5
    {
      id: 'js-5',
      titre: 'Objets, ?. ?? et déstructuration',
      duree: 7,
      fiches: [
        {
          titre: 'Les objets ≈ les dictionnaires',
          texte: 'Les clés s’écrivent sans guillemets et on y accède avec un point.',
          python: "article = {'nom': 'Carnet', 'stock': 0}\narticle['nom']",
          code: "const article = { nom: 'Carnet', stock: 0 };\narticle.nom",
        },
        {
          titre: '?. et ??',
          texte:
            '- `a?.b` : « b de a, ou `undefined` si a est vide » (évite une erreur) ;\n- `x ?? 10` : « x, ou 10 si x est `null` ou `undefined` » (comme `d.get(\'x\', 10)`).\n\n**Attention** : `x || 10` remplace aussi `0` et `\'\'` par 10. Pour un stock à 0, c’est faux !',
        },
        {
          titre: 'La déstructuration',
          texte: 'Extraire plusieurs propriétés d’un coup, avec des valeurs par défaut si besoin.',
          code: "const { nom, prix = 500 } = article;",
        },
        {
          titre: 'Copier avec ...',
          texte:
            '`{ ...a, stock: 5 }` crée un **nouvel** objet : une copie de `a` avec `stock` remplacé. C’est une copie **superficielle** : les tableaux et objets à l’intérieur restent **partagés**.',
        },
      ],
      exercices: [
        {
          id: 'js-5-1',
          type: 'predire',
          code: "const a = { nom: 'Carnet', stock: 0 };\nconsole.log(a.stock ?? 10, a.stock || 10);",
          options: ['0 10', '10 10', '0 0'],
          reponse: 0,
          explication: '`??` ne remplace que `null`/`undefined` ; `||` remplace aussi `0`. Pour un stock, `??` est le bon choix.',
        },
        {
          id: 'js-5-2',
          type: 'predire',
          code: "const c = { client: { tel: null } };\nconsole.log(c.client?.adresse?.ville);",
          options: ['undefined', 'null', 'Erreur'],
          reponse: 0,
          explication: '`adresse` est absente : `?.` s’arrête et renvoie `undefined` au lieu de planter.',
        },
        {
          id: 'js-5-3',
          type: 'predire',
          code: "const { nom, prix = 500 } = { nom: 'Thé' };\nconsole.log(nom, prix);",
          options: ['Thé undefined', 'Thé 500', 'undefined 500'],
          reponse: 1,
          explication: '`prix` est absent de l’objet : il prend sa valeur par défaut.',
        },
        {
          id: 'js-5-4',
          type: 'bug',
          consigne: 'On voulait modifier la copie sans toucher l’original… qui affiche 2. Où est le piège ?',
          code: ["const original = { nom: 'Carnet', tags: ['papeterie'] };", 'const copie = { ...original };', "copie.tags.push('promo');", 'console.log(original.tags.length);'],
          bug: [1, 2],
          explication: '`...` fait une copie superficielle : `copie.tags` et `original.tags` sont le même tableau. Il faut copier aussi le tableau : `{ ...original, tags: [...original.tags] }`.',
        },
        {
          id: 'js-5-5',
          type: 'trou',
          consigne: 'Créez une copie de l’article avec un stock de 5.',
          code: 'const maj = { ...article, ____ };',
          options: ['stock: 5', 'stock = 5', 'stock => 5'],
          reponse: 0,
          explication: 'Dans un objet, on écrit `clé: valeur`.',
        },
        {
          id: 'js-5-6',
          type: 'predire',
          code: 'const o = { a: 1 };\nconst p = o;\np.a = 2;\nconsole.log(o.a);',
          options: ['1', '2'],
          reponse: 1,
          explication: '`p` et `o` désignent le même objet (comme en Python). Pour une copie : `{ ...o }`.',
        },
      ],
      cartes: [
        { recto: '`stock ?? 10` ou `stock || 10` ?', verso: '`??` : ne remplace que null/undefined. `||` remplacerait aussi un stock à 0.' },
        { recto: '`{ ...a }` copie-t-il les tableaux internes ?', verso: 'Non : copie superficielle, les tableaux internes sont partagés.' },
      ],
    },

    // ------------------------------------------------------------------ 6
    {
      id: 'js-6',
      titre: 'Tableaux : map, filter, reduce',
      duree: 8,
      fiches: [
        {
          titre: 'Les compréhensions de liste version JavaScript',
          texte: '- `map` : transformer chaque élément ;\n- `filter` : garder certains éléments ;\n- `find` : le **premier** qui correspond (ou `undefined`) ;\n- `reduce` : tout combiner en une valeur (une somme…).',
          python: '[x * 2 for x in prix]\n[c for c in commandes if c.livree]\nsum(c.total for c in commandes)',
          code: 'prix.map((x) => x * 2)\ncommandes.filter((c) => c.livree)\ncommandes.reduce((somme, c) => somme + c.total, 0)',
        },
        {
          titre: 'Le piège de sort()',
          texte:
            'Sans argument, `sort()` trie **comme du texte** : `[10, 9, 1].sort()` donne `[1, 10, 9]`. Pour des nombres : `sort((a, b) => a - b)`.\n\nAttention aussi : `sort()` **modifie** le tableau, alors que `map` et `filter` en créent un nouveau.',
        },
      ],
      exercices: [
        {
          id: 'js-6-1',
          type: 'predire',
          code: 'console.log([3, 1, 2].map((n) => n * 10));',
          options: ['[30, 10, 20]', '[10, 20, 30]', '60'],
          reponse: 0,
          explication: '`map` transforme chaque élément et garde l’ordre.',
        },
        {
          id: 'js-6-2',
          type: 'predire',
          code: 'console.log([10, 9, 1].sort());',
          options: ['[1, 9, 10]', '[1, 10, 9]', '[10, 9, 1]'],
          reponse: 1,
          explication: 'Sans fonction de comparaison, les éléments sont comparés comme du texte : « 10 » vient avant « 9 ».',
        },
        {
          id: 'js-6-3',
          type: 'predire',
          code: "const cmd = [\n  { statut: 'LIVRE', total: 100 },\n  { statut: 'ANNULE', total: 50 },\n  { statut: 'LIVRE', total: 30 },\n];\nconst ca = cmd\n  .filter((c) => c.statut === 'LIVRE')\n  .reduce((somme, c) => somme + c.total, 0);\nconsole.log(ca);",
          options: ['180', '130', '100'],
          reponse: 1,
          explication: 'On garde les 2 commandes livrées (100 + 30), l’annulée est exclue.',
        },
        {
          id: 'js-6-4',
          type: 'bug',
          consigne: 'On veut afficher le plus petit prix (300). Ça affiche 1200. Pourquoi ?',
          code: ['const prix = [1200, 300, 4500];', 'prix.sort();', 'console.log(prix[0]);'],
          bug: [1],
          explication: 'Tri « texte » : « 1200 » < « 300 ». Il faut `prix.sort((a, b) => a - b);`.',
        },
        {
          id: 'js-6-5',
          type: 'trou',
          consigne: 'Trouvez le premier article en rupture.',
          code: 'const rupture = articles.____((a) => a.stock === 0);',
          options: ['find', 'filter', 'map'],
          reponse: 0,
          explication: '`find` renvoie le premier élément trouvé (`filter` renverrait un tableau de tous les éléments).',
        },
        {
          id: 'js-6-6',
          type: 'ordre',
          consigne: 'Reconstituez le calcul du chiffre d’affaires des commandes livrées.',
          lignes: ['const total = commandes', "  .filter((c) => c.statut === 'LIVRE')", '  .map((c) => c.total)', '  .reduce((somme, t) => somme + t, 0);'],
          explication: 'Filtrer d’abord (il faut encore le statut), puis ne garder que les totaux, puis les additionner.',
        },
        {
          id: 'js-6-7',
          type: 'qcm',
          question: 'Quel est l’équivalent de `[x for x in l if x > 0]` ?',
          options: ['l.filter((x) => x > 0)', 'l.map((x) => x > 0)', 'l.find((x) => x > 0)'],
          reponse: 0,
          explication: '`map` donnerait un tableau de booléens ; `find` un seul élément.',
        },
      ],
      cartes: [
        { recto: '[10, 9, 1].sort() donne ?', verso: '[1, 10, 9] (tri texte). Nombres : `sort((a, b) => a - b)`.' },
        { recto: 'find ou filter ?', verso: '`find` : le premier élément (ou undefined). `filter` : un tableau de tous.' },
        { recto: 'Somme avec reduce ?', verso: '`liste.reduce((somme, x) => somme + x, 0)` — ne pas oublier le 0 de départ.' },
      ],
    },

    // ------------------------------------------------------------------ 7
    {
      id: 'js-7',
      titre: 'Erreurs, promesses et async/await',
      duree: 8,
      fiches: [
        {
          titre: 'try / catch / throw',
          texte: 'Comme `try` / `except` / `raise`.',
          python: "raise ValueError('Stock insuffisant')",
          code: "throw new Error('Stock insuffisant');\n\ntry {\n  creerCommande();\n} catch (e) {\n  afficher(e.message);\n}",
        },
        {
          titre: 'Les promesses',
          texte:
            'Une opération longue (lire la base, attendre le processus principal) ne bloque pas l’appli : elle renvoie une **promesse** (`Promise`) de résultat. Comme `asyncio` en Python.',
        },
        {
          titre: 'async / await',
          texte:
            '- une fonction `async` renvoie **toujours** une promesse ;\n- `await` attend le résultat.\n\n**Bug classique** : oublier `await`. On obtient la promesse elle-même, pas la valeur.',
          code: "async function charger() {\n  const articles = await api.lister();  // la valeur\n  return articles;\n}",
        },
      ],
      exercices: [
        {
          id: 'js-7-1',
          type: 'predire',
          code: "try {\n  throw new Error('Stock insuffisant');\n} catch (e) {\n  console.log(e.message);\n}",
          options: ['Stock insuffisant', 'Error', 'Rien'],
          reponse: 0,
          explication: 'Le `catch` reçoit l’erreur ; son texte est dans `e.message`.',
        },
        {
          id: 'js-7-2',
          type: 'predire',
          code: 'async function lire() {\n  return 42;\n}\nconsole.log(lire());',
          options: ['42', 'Promise {…}', 'undefined'],
          reponse: 1,
          explication: 'Une fonction `async` renvoie toujours une promesse. Il faudrait `await lire()`.',
        },
        {
          id: 'js-7-3',
          type: 'predire',
          question: 'Dans quel ordre s’affichent les lettres ?',
          code: "console.log('A');\nsetTimeout(() => console.log('B'), 0);\nconsole.log('C');",
          options: ['A\nB\nC', 'A\nC\nB', 'B\nA\nC'],
          reponse: 1,
          explication: '`setTimeout` programme la fonction pour plus tard, même avec 0 ms : le code en cours (C) se termine d’abord.',
        },
        {
          id: 'js-7-4',
          type: 'bug',
          consigne: 'La liste des articles reste vide. Touchez la ligne fautive.',
          code: ['async function chargerArticles() {', '  const reponse = api.lister();', '  return reponse.data;', '}'],
          bug: [1],
          explication: 'Il manque `await` : `reponse` est une promesse, et `reponse.data` vaut `undefined`.',
        },
        {
          id: 'js-7-5',
          type: 'trou',
          consigne: 'Complétez pour obtenir la valeur, pas la promesse.',
          code: 'const articles = ____ api.lister();',
          options: ['await', 'async', 'yield'],
          reponse: 0,
          explication: '`await` attend la promesse (à utiliser dans une fonction `async`).',
        },
        {
          id: 'js-7-6',
          type: 'qcm',
          question: 'Que renvoie toujours une fonction déclarée `async` ?',
          options: ['Une promesse', 'La valeur du return', 'undefined'],
          reponse: 0,
          explication: 'Même avec `return 42`, l’appelant reçoit une promesse de 42.',
        },
      ],
      cartes: [
        { recto: 'raise en JavaScript ?', verso: "`throw new Error('message')`" },
        { recto: 'Symptôme d’un await oublié ?', verso: 'On manipule une promesse au lieu de la valeur : propriétés `undefined`, « [object Promise] » affiché…' },
      ],
    },

    // ------------------------------------------------------------------ 8
    {
      id: 'js-8',
      titre: 'Nombres, argent, dates et modules',
      duree: 8,
      fiches: [
        {
          titre: 'Les décimaux sont approximatifs',
          texte:
            '`0.1 + 0.2` ne vaut pas exactement `0.3` (c’est pareil en Python). **Règle des applis de gestion** : stocker l’argent en **entiers** (ariary, centimes), jamais en décimaux.',
        },
        {
          titre: 'Convertir et arrondir',
          texte:
            '- `Number(\'12\')` : 12 ; `Number(\'12abc\')` : `NaN` ;\n- `parseInt(\'12abc\')` : 12 (s’arrête au premier caractère non chiffre) ;\n- `Math.round`, `Math.floor`, `Math.ceil`.\n\n**Différence avec Python** : `Math.round(2.5)` vaut 3 (Python `round(2.5)` vaut 2).',
        },
        {
          titre: 'Les dates : deux pièges',
          texte:
            '- dans `new Date(année, mois, jour)`, les **mois vont de 0 à 11** (janvier = 0) ;\n- `toISOString()` donne l’heure **UTC**, pas l’heure locale (à Madagascar : 3 h de décalage).',
        },
        {
          titre: 'Les modules',
          texte: 'Comme les imports Python, mais il faut **exporter** explicitement.',
          python: 'from prix import calculer_prix',
          code: "// prix.js\nexport function calculerPrix(pa) { … }\n\n// ailleurs\nimport { calculerPrix } from './prix.js';",
        },
      ],
      exercices: [
        {
          id: 'js-8-1',
          type: 'predire',
          code: 'console.log(0.1 + 0.2);',
          options: ['0.3', '0.30000000000000004', '0.30'],
          reponse: 1,
          explication: 'Les décimaux sont stockés en binaire, de façon approchée. D’où les montants en entiers.',
        },
        {
          id: 'js-8-2',
          type: 'predire',
          code: "console.log(parseInt('12abc'), Number('12abc'));",
          options: ['12 12', '12 NaN', 'NaN NaN'],
          reponse: 1,
          explication: '`parseInt` lit les chiffres du début ; `Number` exige une chaîne entièrement numérique.',
        },
        {
          id: 'js-8-3',
          type: 'predire',
          code: 'console.log(new Date(2026, 0, 15).getMonth());',
          options: ['1', '0', '15'],
          reponse: 1,
          explication: 'Janvier = 0. Pour afficher le mois « humain », il faut ajouter 1.',
        },
        {
          id: 'js-8-4',
          type: 'bug',
          consigne: 'On voulait le 1er décembre 2026, mais l’année affichée est 2027. Où est le bug ?',
          code: ['// Le 1er décembre 2026', 'const debut = new Date(2026, 12, 1);', 'console.log(debut.getFullYear());'],
          bug: [1],
          explication: 'Décembre est le mois 11. Le mois 12 « déborde » sur janvier de l’année suivante.',
        },
        {
          id: 'js-8-5',
          type: 'predire',
          code: 'console.log(Math.round(2.5), Math.round(-2.5));',
          options: ['3 -3', '3 -2', '2 -2'],
          reponse: 1,
          explication: '`Math.round` arrondit les « .5 » vers le haut (vers +∞), y compris pour les négatifs. Python arrondit au pair.',
        },
        {
          id: 'js-8-6',
          type: 'qcm',
          question: 'Pourquoi stocker les montants en entiers (ariary, centimes) ?',
          options: [
            'Les décimaux sont approximatifs : les totaux finiraient faux',
            'Les entiers prennent moins de place',
            'SQLite ne connaît pas les décimaux',
          ],
          reponse: 0,
          explication: '0.1 + 0.2 ≠ 0.3 : sur des milliers d’opérations, les erreurs s’accumulent.',
        },
        {
          id: 'js-8-7',
          type: 'trou',
          consigne: 'Complétez l’import.',
          code: "import { calculerPrix } ____ './prix.js';",
          options: ['from', 'of', 'in'],
          reponse: 0,
          explication: 'On importe des noms `from` un fichier, qui doit les avoir exportés (`export`).',
        },
      ],
      cartes: [
        { recto: 'Janvier dans new Date(a, m, j) ?', verso: 'm = 0. Les mois vont de 0 à 11.' },
        { recto: 'Pourquoi l’argent en entiers ?', verso: 'Les décimaux sont approximatifs (0.1 + 0.2 ≠ 0.3).' },
        { recto: 'toISOString() est en heure… ?', verso: 'UTC (pas l’heure locale).' },
      ],
    },
  ],
};

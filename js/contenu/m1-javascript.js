// Module 1 — JavaScript moderne : les bases pour lire et écrire le code d'une appli de gestion.
//
// Format d'une leçon : voir README.md (« Écrire du contenu »).
// Les exercices « predire » sont vérifiés automatiquement (outils/verifier-contenu.mjs).
//
// Attention : les identifiants des cartes dépendent de leur position dans la leçon
// (js-1-c1, js-1-c2…). Pour ne pas perdre la progression enregistrée, on ne supprime
// pas une carte et on ne change pas leur ordre : on modifie son texte sur place.

export default {
  id: 'js',
  titre: 'JavaScript moderne',
  sousTitre: 'L’essentiel pour lire et écrire le code d’une appli de gestion',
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
            'En JavaScript, chaque variable doit être **déclarée** avant d’être utilisée. Deux mots-clés servent à cela :\n\n- `const` : la variable ne sera **jamais réaffectée**. C’est le choix par défaut ;\n- `let` : la variable **changera** de valeur, comme un compteur ou un total en cours de calcul.\n\nUtiliser une variable sans l’avoir déclarée provoque une erreur.',
          code: 'const tva = 0.2;\nlet total = 0;\ntotal = total + 1500;',
        },
        {
          titre: 'const ne fige pas la valeur',
          texte:
            '`const` interdit de **réaffecter** la variable, mais pas de **modifier** l’objet qu’elle désigne. On peut donc ajouter des éléments à un tableau déclaré avec `const`.\n\nUne variable est comme une étiquette collée sur une valeur : `const` empêche de décoller l’étiquette, pas de changer le contenu de la boîte.',
          code: "const panier = ['savon'];\npanier.push('thé');   // autorisé : on modifie le tableau\n// panier = [];       // interdit : c’est une réaffectation",
        },
        {
          titre: 'Et var ?',
          texte:
            'Vous rencontrerez `var` dans du code ancien. **Ne l’utilisez pas** : sa portée ignore les blocs `{ }`, ce qui crée des bugs difficiles à comprendre. À l’inverse, `let` et `const` n’existent que dans le bloc où ils sont déclarés.',
        },
      ],
      exercices: [
        {
          id: 'js-1-1',
          type: 'qcm',
          question: 'Quel mot-clé utiliser pour une variable qui ne sera jamais réaffectée ?',
          options: ['const', 'let', 'var', 'Aucun, la déclaration est facultative'],
          reponse: 0,
          explication: 'On utilise `const` par défaut, et `let` seulement si la variable doit changer de valeur. Déclarer une variable n’est jamais facultatif.',
        },
        {
          id: 'js-1-2',
          type: 'predire',
          code: "const panier = ['savon'];\npanier.push('thé');\nconsole.log(panier.length);",
          options: ['1', '2', 'Erreur : panier est const'],
          reponse: 1,
          explication: '`const` empêche de réaffecter `panier`, mais pas de modifier le tableau qu’il désigne.',
        },
        {
          id: 'js-1-3',
          type: 'bug',
          consigne: 'Ce calcul de total provoque une erreur. Touchez la ligne en cause.',
          code: ['const total = 0;', 'for (const prix of [1000, 2500]) {', '  total = total + prix;', '}', 'console.log(total);'],
          bug: [0, 2],
          explication:
            '`total` est réaffecté dans la boucle : il faut le déclarer avec `let total = 0;`. En revanche, `const prix` est correct, car une nouvelle variable est créée à chaque tour de boucle.',
        },
        {
          id: 'js-1-4',
          type: 'trou',
          consigne: 'Complétez la déclaration de ce compteur, qui augmente.',
          code: '____ compteur = 0;\ncompteur += 1;',
          options: ['let', 'const', 'int'],
          reponse: 0,
          explication: 'La variable est réaffectée par `+= 1` : il faut donc `let`.',
        },
        {
          id: 'js-1-5',
          type: 'predire',
          code: 'let x = 1;\n{\n  let x = 2;\n}\nconsole.log(x);',
          options: ['1', '2', 'Erreur'],
          reponse: 0,
          explication: 'Le `x` déclaré dans le bloc `{ }` est une autre variable, qui disparaît à la fin du bloc.',
        },
        {
          id: 'js-1-6',
          type: 'qcm',
          question: 'Pourquoi faut-il éviter `var` ?',
          options: [
            'Sa portée ignore les blocs { }, ce qui crée des bugs',
            'Il est plus lent',
            'Il ne fonctionne pas dans Electron',
          ],
          reponse: 0,
          explication: 'Une variable déclarée avec `var` est visible dans toute la fonction, et pas seulement dans son bloc : elle « fuit » hors d’un `if` ou d’une boucle.',
        },
      ],
      cartes: [
        { recto: 'Faut-il choisir const ou let ?', verso: '`const` par défaut, et `let` uniquement si la variable doit être réaffectée.' },
        { recto: 'Peut-on utiliser `push` sur un tableau déclaré avec const ?', verso: 'Oui. `const` interdit la réaffectation, pas la modification du contenu.' },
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
            'JavaScript ne distingue pas les entiers des nombres à virgule : tous les nombres sont de type `number`. Les chaînes de caractères sont de type `string`, et les booléens de type `boolean`. Ces derniers s’écrivent `true` et `false`, en minuscules.',
        },
        {
          titre: 'Toujours utiliser ===',
          texte:
            '`==` convertit les valeurs avant de les comparer : ainsi, `\'5\' == 5` est vrai. **Utilisez toujours `===`** (et `!==`), qui compare à la fois la valeur et le type.',
          code: "'5' == 5    // true  (piège)\n'5' === 5   // false (correct)",
        },
        {
          titre: 'null et undefined',
          texte:
            'JavaScript possède deux valeurs pour représenter l’absence de valeur :\n\n- `undefined` signifie « jamais défini » : une variable sans valeur, une propriété absente ou une fonction sans `return` ;\n- `null` signifie « vide », et c’est le programmeur qui le met volontairement, par exemple quand une commande n’a pas de lieu de livraison.',
        },
        {
          titre: 'Vrai ou faux dans un if',
          texte:
            'Dans un `if`, les valeurs suivantes sont considérées comme fausses : `false`, `0`, `\'\'` (la chaîne vide), `null`, `undefined` et `NaN`. Toutes les autres sont considérées comme vraies.\n\n**Attention** : un tableau vide `[]` et un objet vide `{}` sont considérés comme **vrais**. Pour savoir si une liste est vide, il faut tester sa longueur.',
          code: 'if (liste.length === 0) {\n  // la liste est vide\n}',
        },
      ],
      exercices: [
        {
          id: 'js-2-1',
          type: 'predire',
          code: "console.log('5' == 5, '5' === 5);",
          options: ['true true', 'true false', 'false false'],
          reponse: 1,
          explication: '`==` convertit la chaîne en nombre avant de comparer, alors que `===` compare aussi le type.',
        },
        {
          id: 'js-2-2',
          type: 'predire',
          code: "console.log(Boolean([]), Boolean(''));",
          options: ['false false', 'true false', 'true true'],
          reponse: 1,
          explication: 'Un tableau vide est considéré comme vrai, même s’il ne contient rien. La chaîne vide, elle, est considérée comme fausse.',
        },
        {
          id: 'js-2-3',
          type: 'bug',
          consigne: 'Cette fonction doit indiquer si une liste de commandes est vide. Où est le bug ?',
          code: ['function estVide(liste) {', '  if (!liste) {', '    return true;', '  }', '  return false;', '}'],
          bug: [1],
          explication: 'Un tableau vide est considéré comme vrai : `!liste` est donc faux, même pour une liste vide. Il faut écrire `if (liste.length === 0)`.',
        },
        {
          id: 'js-2-4',
          type: 'qcm',
          question: 'Que vaut une variable déclarée avec `let x;`, sans valeur ?',
          options: ['undefined', 'null', '0', 'Erreur'],
          reponse: 0,
          explication: 'La variable n’a jamais reçu de valeur : elle vaut `undefined`. `null`, au contraire, est une valeur vide que l’on attribue volontairement.',
        },
        {
          id: 'js-2-5',
          type: 'predire',
          code: 'console.log(typeof null);',
          options: ['null', 'object', 'undefined'],
          reponse: 1,
          explication: '`typeof null` vaut `\'object\'` : c’est une erreur ancienne de JavaScript, qui n’a jamais été corrigée. Pour tester si une valeur est nulle, on écrit `x === null`.',
        },
        {
          id: 'js-2-6',
          type: 'predire',
          code: 'console.log(NaN === NaN);',
          options: ['true', 'false'],
          reponse: 1,
          explication: '`NaN` (« pas un nombre ») n’est égal à rien, pas même à lui-même. On le détecte avec `Number.isNaN(x)`.',
        },
        {
          id: 'js-2-7',
          type: 'trou',
          consigne: 'Complétez la comparaison stricte.',
          code: 'if (stock ____ 0) {\n  afficherRupture();\n}',
          options: ['===', '==', '='],
          reponse: 0,
          explication: 'On utilise toujours `===`. Un seul `=` serait une affectation, et non une comparaison.',
        },
      ],
      cartes: [
        { recto: 'Faut-il utiliser == ou === ?', verso: 'Toujours `===`, qui compare la valeur et le type.' },
        { recto: 'Un tableau vide est-il vrai ou faux dans un if ?', verso: 'Il est vrai. Pour tester si une liste est vide, on écrit `liste.length === 0`.' },
        { recto: 'Quelle est la différence entre null et undefined ?', verso: '`undefined` signifie « jamais défini », et `null` signifie « vide volontairement ».' },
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
            'Pour insérer une valeur dans une chaîne, on utilise un **gabarit** : la chaîne s’écrit entre **accents graves** (backticks), et chaque `${expression}` est remplacé par sa valeur.',
          code: '`Total : ${total} Ar`',
        },
        {
          titre: 'Méthodes utiles',
          texte:
            '- `t.trim()` enlève les espaces au début et à la fin ;\n- `t.toUpperCase()` et `t.toLowerCase()` mettent le texte en majuscules ou en minuscules ;\n- `t.includes(\'x\')` indique si la chaîne contient `\'x\'` ;\n- `t.slice(début, fin)` extrait un morceau de la chaîne ;\n- `String(7).padStart(4, \'0\')` donne `\'0007\'`.',
        },
        {
          titre: 'Une chaîne ne change jamais',
          texte:
            'Une chaîne est **immuable** : `trim()` ne modifie pas la chaîne d’origine, mais en **renvoie une nouvelle**. Il faut donc récupérer le résultat.',
          code: 'const propre = saisie.trim();',
        },
      ],
      exercices: [
        {
          id: 'js-3-1',
          type: 'predire',
          code: "const nom = 'Rasoa';\nconsole.log(`Bonjour ${nom} !`);",
          options: ['Bonjour Rasoa !', 'Bonjour ${nom} !', 'Bonjour nom !'],
          reponse: 0,
          explication: 'Dans une chaîne écrite entre accents graves, `${…}` est remplacé par la valeur de l’expression.',
        },
        {
          id: 'js-3-2',
          type: 'predire',
          code: "console.log(String(7).padStart(4, '0'));",
          options: ['7000', '0007', '   7'],
          reponse: 1,
          explication: '`padStart(4, \'0\')` ajoute des zéros à gauche jusqu’à obtenir 4 caractères. C’est pratique pour des numéros comme CMD-2026-0007.',
        },
        {
          id: 'js-3-3',
          type: 'predire',
          code: "console.log('CMD-2026-0014'.slice(9));",
          options: ['2026-0014', '0014', '-0014'],
          reponse: 1,
          explication: '`slice(9)` garde tout à partir de l’indice 9, sachant que l’on compte à partir de 0. Le résultat est `\'0014\'`.',
        },
        {
          id: 'js-3-4',
          type: 'bug',
          consigne: 'Une fois nettoyé, le numéro de téléphone devrait compter 13 caractères. Quelle ligne est en cause ?',
          code: ["let tel = '  034 12 345 67 ';", 'tel.trim();', 'console.log(tel.length);'],
          bug: [1],
          explication: '`trim()` renvoie une nouvelle chaîne sans modifier `tel`. Il faut écrire `tel = tel.trim();`.',
        },
        {
          id: 'js-3-5',
          type: 'trou',
          consigne: 'Complétez le gabarit.',
          code: 'const texte = `Total : ${____} Ar`;',
          options: ['total', "'total'", '$total'],
          reponse: 0,
          explication: 'Entre `${` et `}`, on écrit une expression JavaScript : ici, la variable `total`.',
        },
        {
          id: 'js-3-6',
          type: 'qcm',
          question: 'Comment savoir si la chaîne `mot` contient la lettre « b » ?',
          options: ["mot.includes('b')", "mot.has('b')", "'b' in mot"],
          reponse: 0,
          explication: '`includes` existe sur les chaînes et sur les tableaux. L’opérateur `in`, lui, sert à tester les propriétés d’un objet.',
        },
      ],
      cartes: [
        { recto: 'Comment insérer la valeur d’une variable dans une chaîne ?', verso: 'Avec un gabarit, écrit entre accents graves : `${total}` y est remplacé par la valeur de `total`.' },
        { recto: 'Pourquoi `t.trim();` seul ne sert-il à rien ?', verso: 'Les chaînes sont immuables : il faut récupérer le résultat, par exemple avec `t = t.trim()`.' },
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
          texte: 'La forme classique utilise le mot-clé `function`. La forme **fléchée**, plus courte, est très utilisée, en particulier avec React.',
          code: 'function double(x) {\n  return x * 2;\n}\n\nconst double2 = (x) => x * 2;',
        },
        {
          titre: 'Le piège des accolades',
          texte:
            'Sans accolades, la fonction fléchée **renvoie** directement l’expression : `(x) => x * 2`.\n\n**Avec** des accolades, le corps devient un bloc : il faut écrire `return`, sinon la fonction renvoie `undefined`.',
          code: 'const a = (x) => x * 2;          // renvoie x * 2\nconst b = (x) => { x * 2; };     // renvoie undefined !\nconst c = (x) => { return x * 2; };',
        },
        {
          titre: 'Valeurs par défaut',
          texte: 'Un paramètre peut avoir une valeur par défaut, utilisée quand l’argument n’est pas fourni : `function saluer(nom = \'cliente\') { … }`.',
        },
      ],
      exercices: [
        {
          id: 'js-4-1',
          type: 'predire',
          code: 'const double = (x) => x * 2;\nconsole.log(double(21));',
          options: ['42', 'undefined', '21'],
          reponse: 0,
          explication: 'Sans accolades, la fonction fléchée renvoie l’expression.',
        },
        {
          id: 'js-4-2',
          type: 'predire',
          code: 'const carre = (x) => { x * x; };\nconsole.log(carre(3));',
          options: ['9', 'undefined', 'Erreur'],
          reponse: 1,
          explication: 'Avec des accolades, il faut un `return`. Sans lui, la fonction renvoie `undefined`.',
        },
        {
          id: 'js-4-3',
          type: 'bug',
          consigne: 'Ce programme affiche `undefined`. Où est le problème ?',
          code: ['function prixVente(prixAchat, marge = 30) {', '  const prix = prixAchat * (100 + marge) / 100;', '}', 'console.log(prixVente(1000));'],
          bug: [1],
          explication: 'Le résultat est calculé, mais il n’est jamais renvoyé. Il faut écrire `return prixAchat * (100 + marge) / 100;`.',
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
          explication: 'Comme aucun argument n’est fourni, le paramètre prend sa valeur par défaut.',
        },
        {
          id: 'js-4-6',
          type: 'predire',
          code: 'const remise = (prix, taux = 10) =>\n  prix - (prix * taux) / 100;\nconsole.log(remise(5000));',
          options: ['4500', '5000', 'undefined'],
          reponse: 0,
          explication: 'La fonction n’a pas d’accolades : elle renvoie directement le calcul. Comme `taux` n’est pas fourni, il vaut 10, et 5000 − 500 donne 4500.',
        },
      ],
      cartes: [
        { recto: 'Que renvoie `(x) => { x * 2; }` ?', verso: '`undefined` : avec des accolades, il faut écrire `return`.' },
        { recto: 'Quand une fonction fléchée renvoie-t-elle sa valeur sans `return` ?', verso: 'Quand son corps est une simple expression, écrite sans accolades : `(x) => x * 2`.' },
      ],
    },

    // ------------------------------------------------------------------ 5
    {
      id: 'js-5',
      titre: 'Objets, ?. ?? et déstructuration',
      duree: 7,
      fiches: [
        {
          titre: 'Les objets',
          texte: 'Un objet regroupe des paires « clé : valeur ». Les clés s’écrivent sans guillemets, et l’on accède à une valeur avec un point.',
          code: "const article = { nom: 'Carnet', stock: 0 };\narticle.nom   // 'Carnet'",
        },
        {
          titre: '?. et ??',
          texte:
            '- `a?.b` donne la propriété `b` de `a`, ou `undefined` si `a` est vide, au lieu de provoquer une erreur ;\n- `x ?? 10` donne `x`, ou 10 si `x` vaut `null` ou `undefined`.\n\n**Attention** : `x || 10` remplace aussi `0` et `\'\'` par 10. Pour un stock égal à 0, le résultat serait faux.',
        },
        {
          titre: 'La déstructuration',
          texte: 'La déstructuration permet d’extraire plusieurs propriétés d’un objet en une seule ligne, avec des valeurs par défaut si nécessaire.',
          code: 'const { nom, prix = 500 } = article;',
        },
        {
          titre: 'Copier avec ...',
          texte:
            '`{ ...a, stock: 5 }` crée un **nouvel** objet : une copie de `a` dans laquelle `stock` est remplacé. Cette copie est **superficielle** : les tableaux et les objets qu’elle contient restent **partagés** avec l’original.',
        },
      ],
      exercices: [
        {
          id: 'js-5-1',
          type: 'predire',
          code: "const a = { nom: 'Carnet', stock: 0 };\nconsole.log(a.stock ?? 10, a.stock || 10);",
          options: ['0 10', '10 10', '0 0'],
          reponse: 0,
          explication: '`??` ne remplace que `null` et `undefined`, alors que `||` remplace aussi `0`. Pour un stock, `??` est donc le bon choix.',
        },
        {
          id: 'js-5-2',
          type: 'predire',
          code: "const c = { client: { tel: null } };\nconsole.log(c.client?.adresse?.ville);",
          options: ['undefined', 'null', 'Erreur'],
          reponse: 0,
          explication: 'La propriété `adresse` est absente : `?.` s’arrête et renvoie `undefined` au lieu de provoquer une erreur.',
        },
        {
          id: 'js-5-3',
          type: 'predire',
          code: "const { nom, prix = 500 } = { nom: 'Thé' };\nconsole.log(nom, prix);",
          options: ['Thé undefined', 'Thé 500', 'undefined 500'],
          reponse: 1,
          explication: 'La propriété `prix` est absente de l’objet : la variable prend sa valeur par défaut.',
        },
        {
          id: 'js-5-4',
          type: 'bug',
          consigne: 'On voulait modifier la copie sans toucher à l’original, mais le programme affiche 2. Où est le piège ?',
          code: ["const original = { nom: 'Carnet', tags: ['papeterie'] };", 'const copie = { ...original };', "copie.tags.push('promo');", 'console.log(original.tags.length);'],
          bug: [1, 2],
          explication: '`...` fait une copie superficielle : `copie.tags` et `original.tags` désignent le même tableau. Il faut aussi copier le tableau : `{ ...original, tags: [...original.tags] }`.',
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
          explication: '`p` et `o` désignent le même objet : `const p = o` ne crée pas de copie. Pour copier l’objet, on écrit `{ ...o }`.',
        },
      ],
      cartes: [
        { recto: 'Faut-il écrire `stock ?? 10` ou `stock || 10` ?', verso: '`stock ?? 10`, car `??` ne remplace que null et undefined. `||` remplacerait aussi un stock égal à 0.' },
        { recto: '`{ ...a }` copie-t-il les tableaux contenus dans `a` ?', verso: 'Non. La copie est superficielle : les tableaux internes restent partagés.' },
      ],
    },

    // ------------------------------------------------------------------ 6
    {
      id: 'js-6',
      titre: 'Tableaux : map, filter, reduce',
      duree: 8,
      fiches: [
        {
          titre: 'Transformer un tableau',
          texte:
            'Ces méthodes évitent d’écrire une boucle à la main :\n\n- `map` transforme chaque élément ;\n- `filter` garde les éléments qui respectent une condition ;\n- `find` renvoie le **premier** élément qui correspond, ou `undefined` ;\n- `reduce` combine tous les éléments en une seule valeur, comme une somme.',
          code: 'prix.map((x) => x * 2)\ncommandes.filter((c) => c.livree)\ncommandes.reduce((somme, c) => somme + c.total, 0)',
        },
        {
          titre: 'Le piège de sort()',
          texte:
            'Sans argument, `sort()` trie les éléments **comme du texte** : `[10, 9, 1].sort()` donne `[1, 10, 9]`. Pour trier des nombres, on écrit `sort((a, b) => a - b)`.\n\nDe plus, `sort()` **modifie** le tableau, alors que `map` et `filter` en créent un nouveau.',
        },
      ],
      exercices: [
        {
          id: 'js-6-1',
          type: 'predire',
          code: 'console.log([3, 1, 2].map((n) => n * 10));',
          options: ['[30, 10, 20]', '[10, 20, 30]', '60'],
          reponse: 0,
          explication: '`map` transforme chaque élément et conserve l’ordre.',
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
          explication: 'On garde les deux commandes livrées (100 + 30) ; la commande annulée est exclue.',
        },
        {
          id: 'js-6-4',
          type: 'bug',
          consigne: 'On veut afficher le plus petit prix (300), mais le programme affiche 1200. Quelle ligne est en cause ?',
          code: ['const prix = [1200, 300, 4500];', 'prix.sort();', 'console.log(prix[0]);'],
          bug: [1],
          explication: 'Le tri se fait comme du texte, et « 1200 » vient avant « 300 ». Il faut écrire `prix.sort((a, b) => a - b);`.',
        },
        {
          id: 'js-6-5',
          type: 'trou',
          consigne: 'Trouvez le premier article en rupture de stock.',
          code: 'const rupture = articles.____((a) => a.stock === 0);',
          options: ['find', 'filter', 'map'],
          reponse: 0,
          explication: '`find` renvoie le premier élément trouvé, alors que `filter` renverrait un tableau contenant tous les éléments trouvés.',
        },
        {
          id: 'js-6-6',
          type: 'ordre',
          consigne: 'Reconstituez le calcul du chiffre d’affaires des commandes livrées.',
          lignes: ['const total = commandes', "  .filter((c) => c.statut === 'LIVRE')", '  .map((c) => c.total)', '  .reduce((somme, t) => somme + t, 0);'],
          explication: 'On filtre d’abord, tant que le statut est encore disponible. Ensuite, on ne garde que les totaux, puis on les additionne.',
        },
        {
          id: 'js-6-7',
          type: 'predire',
          code: 'console.log([-200, 500, 0, 1200].filter((x) => x > 0));',
          options: ['[500, 1200]', '[false, true, false, true]', '500'],
          reponse: 0,
          explication: '`filter` garde les éléments pour lesquels la condition est vraie. `map` aurait donné un tableau de booléens, et `find` un seul élément.',
        },
      ],
      cartes: [
        { recto: 'Que donne `[10, 9, 1].sort()` ?', verso: '`[1, 10, 9]`, car le tri se fait comme du texte. Pour des nombres, on écrit `sort((a, b) => a - b)`.' },
        { recto: 'Quelle est la différence entre find et filter ?', verso: '`find` renvoie le premier élément trouvé (ou undefined), et `filter` un tableau de tous les éléments trouvés.' },
        { recto: 'Comment calculer une somme avec reduce ?', verso: 'Avec `liste.reduce((somme, x) => somme + x, 0)`, sans oublier la valeur de départ 0.' },
      ],
    },

    // ------------------------------------------------------------------ 7
    {
      id: 'js-7',
      titre: 'Erreurs, promesses et async/await',
      duree: 8,
      fiches: [
        {
          titre: 'try, catch et throw',
          texte: '`throw` déclenche une erreur. Un bloc `try` exécute du code qui peut échouer, et le bloc `catch` qui le suit reçoit l’erreur si elle se produit.',
          code: "throw new Error('Stock insuffisant');\n\ntry {\n  creerCommande();\n} catch (e) {\n  afficher(e.message);\n}",
        },
        {
          titre: 'Les promesses',
          texte:
            'Une opération longue, comme une lecture dans la base de données, ne bloque pas l’appli : elle renvoie immédiatement une **promesse** (`Promise`), qui donnera le résultat plus tard.',
        },
        {
          titre: 'async et await',
          texte:
            '- une fonction déclarée `async` renvoie **toujours** une promesse ;\n- `await` attend que la promesse donne son résultat.\n\n**Bug classique** : oublier `await`. On obtient alors la promesse elle-même, et non la valeur attendue.',
          code: 'async function charger() {\n  const articles = await api.lister();  // la valeur\n  return articles;\n}',
        },
      ],
      exercices: [
        {
          id: 'js-7-1',
          type: 'predire',
          code: "try {\n  throw new Error('Stock insuffisant');\n} catch (e) {\n  console.log(e.message);\n}",
          options: ['Stock insuffisant', 'Error', 'Rien'],
          reponse: 0,
          explication: 'Le bloc `catch` reçoit l’erreur, dont le texte se trouve dans `e.message`.',
        },
        {
          id: 'js-7-2',
          type: 'predire',
          code: 'async function lire() {\n  return 42;\n}\nconsole.log(lire());',
          options: ['42', 'Promise {…}', 'undefined'],
          reponse: 1,
          explication: 'Une fonction `async` renvoie toujours une promesse. Pour obtenir 42, il faudrait écrire `await lire()`.',
        },
        {
          id: 'js-7-3',
          type: 'predire',
          question: 'Dans quel ordre les lettres s’affichent-elles ?',
          code: "console.log('A');\nsetTimeout(() => console.log('B'), 0);\nconsole.log('C');",
          options: ['A\nB\nC', 'A\nC\nB', 'B\nA\nC'],
          reponse: 1,
          explication: '`setTimeout` programme la fonction pour plus tard, même avec un délai de 0 ms : le code en cours, qui affiche C, se termine d’abord.',
        },
        {
          id: 'js-7-4',
          type: 'bug',
          consigne: 'La liste des articles reste vide. Touchez la ligne fautive.',
          code: ['async function chargerArticles() {', '  const reponse = api.lister();', '  return reponse.data;', '}'],
          bug: [1],
          explication: 'Il manque `await` : `reponse` est une promesse, et `reponse.data` vaut donc `undefined`.',
        },
        {
          id: 'js-7-5',
          type: 'trou',
          consigne: 'Complétez pour obtenir la valeur, et non la promesse.',
          code: 'const articles = ____ api.lister();',
          options: ['await', 'async', 'yield'],
          reponse: 0,
          explication: '`await` attend le résultat de la promesse. Il s’utilise dans une fonction déclarée `async`.',
        },
        {
          id: 'js-7-6',
          type: 'qcm',
          question: 'Que renvoie toujours une fonction déclarée `async` ?',
          options: ['Une promesse', 'La valeur du return', 'undefined'],
          reponse: 0,
          explication: 'Même si la fonction contient `return 42`, l’appelant reçoit une promesse qui donnera 42.',
        },
      ],
      cartes: [
        { recto: 'Comment déclencher une erreur en JavaScript ?', verso: "Avec `throw new Error('message')`." },
        { recto: 'À quoi reconnaît-on un await oublié ?', verso: 'On manipule une promesse au lieu de la valeur : les propriétés valent `undefined`, ou « [object Promise] » s’affiche à l’écran.' },
      ],
    },

    // ------------------------------------------------------------------ 8
    {
      id: 'js-8',
      titre: 'Nombres, argent, dates et modules',
      duree: 8,
      fiches: [
        {
          titre: 'Les nombres décimaux sont approximatifs',
          texte:
            '`0.1 + 0.2` ne vaut pas exactement `0.3`, car les nombres décimaux sont stockés de façon approchée. **Règle des applis de gestion** : on stocke les montants sous forme d’**entiers** (en ariary ou en centimes), jamais sous forme de nombres décimaux.',
        },
        {
          titre: 'Convertir et arrondir',
          texte:
            '- `Number(\'12\')` donne 12, mais `Number(\'12abc\')` donne `NaN` ;\n- `parseInt(\'12abc\')` donne 12, car la lecture s’arrête au premier caractère qui n’est pas un chiffre ;\n- `Math.round`, `Math.floor` et `Math.ceil` arrondissent respectivement au plus proche, vers le bas et vers le haut.\n\n**Piège** : `Math.round` arrondit les valeurs en « ,5 » vers le haut, même pour les nombres négatifs. Ainsi, `Math.round(-2.5)` vaut -2.',
        },
        {
          titre: 'Les dates : deux pièges',
          texte:
            '- dans `new Date(année, mois, jour)`, les **mois vont de 0 à 11** : janvier correspond à 0 ;\n- `toISOString()` donne l’heure **UTC**, et non l’heure locale. À Madagascar, le décalage est de 3 heures.',
        },
        {
          titre: 'Les modules',
          texte: 'Chaque fichier est un module. Pour utiliser une fonction définie dans un autre fichier, ce fichier doit l’**exporter**, puis on l’**importe** là où l’on en a besoin.',
          code: "// prix.js\nexport function calculerPrix(pa) { … }\n\n// dans un autre fichier\nimport { calculerPrix } from './prix.js';",
        },
      ],
      exercices: [
        {
          id: 'js-8-1',
          type: 'predire',
          code: 'console.log(0.1 + 0.2);',
          options: ['0.3', '0.30000000000000004', '0.30'],
          reponse: 1,
          explication: 'Les nombres décimaux sont stockés en binaire, de façon approchée. C’est pourquoi on stocke les montants sous forme d’entiers.',
        },
        {
          id: 'js-8-2',
          type: 'predire',
          code: "console.log(parseInt('12abc'), Number('12abc'));",
          options: ['12 12', '12 NaN', 'NaN NaN'],
          reponse: 1,
          explication: '`parseInt` lit les chiffres du début de la chaîne, alors que `Number` exige une chaîne entièrement numérique.',
        },
        {
          id: 'js-8-3',
          type: 'predire',
          code: 'console.log(new Date(2026, 0, 15).getMonth());',
          options: ['1', '0', '15'],
          reponse: 1,
          explication: 'Janvier correspond au mois 0. Pour afficher le numéro de mois habituel, il faut ajouter 1.',
        },
        {
          id: 'js-8-4',
          type: 'bug',
          consigne: 'On voulait le 1er décembre 2026, mais l’année affichée est 2027. Où est le bug ?',
          code: ['// Le 1er décembre 2026', 'const debut = new Date(2026, 12, 1);', 'console.log(debut.getFullYear());'],
          bug: [1],
          explication: 'Décembre correspond au mois 11. Le mois 12 « déborde » sur le mois de janvier de l’année suivante.',
        },
        {
          id: 'js-8-5',
          type: 'predire',
          code: 'console.log(Math.round(2.5), Math.round(-2.5));',
          options: ['3 -3', '3 -2', '2 -2'],
          reponse: 1,
          explication: '`Math.round` arrondit les valeurs en « ,5 » vers le haut, c’est-à-dire vers +∞, y compris pour les nombres négatifs : -2,5 devient donc -2.',
        },
        {
          id: 'js-8-6',
          type: 'qcm',
          question: 'Pourquoi stocke-t-on les montants sous forme d’entiers (en ariary ou en centimes) ?',
          options: [
            'Les nombres décimaux sont approximatifs : les totaux finiraient par être faux',
            'Les entiers prennent moins de place',
            'SQLite ne connaît pas les nombres décimaux',
          ],
          reponse: 0,
          explication: '0.1 + 0.2 ne vaut pas exactement 0.3 : sur des milliers d’opérations, ces petites erreurs s’accumulent.',
        },
        {
          id: 'js-8-7',
          type: 'trou',
          consigne: 'Complétez l’import.',
          code: "import { calculerPrix } ____ './prix.js';",
          options: ['from', 'of', 'in'],
          reponse: 0,
          explication: 'On importe des noms depuis (`from`) un fichier, à condition que ce fichier les ait exportés avec `export`.',
        },
      ],
      cartes: [
        { recto: 'Quel numéro correspond à janvier dans `new Date(a, m, j)` ?', verso: 'Le numéro 0 : les mois vont de 0 à 11.' },
        { recto: 'Pourquoi stocke-t-on l’argent sous forme d’entiers ?', verso: 'Parce que les nombres décimaux sont approximatifs : 0.1 + 0.2 ne vaut pas exactement 0.3.' },
        { recto: 'Dans quel fuseau horaire `toISOString()` donne-t-il l’heure ?', verso: 'En UTC, et non dans l’heure locale.' },
      ],
    },
  ],
};

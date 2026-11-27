// Module 2 — TypeScript : sécuriser le code d'une appli grâce aux types.
//
// Les exercices « compile » sont vérifiés automatiquement avec tsc --strict
// (outils/verifier-contenu.mjs) : la réponse attendue est garantie.
//
// Attention : les identifiants des cartes dépendent de leur position dans la leçon
// (ts-1-c1, ts-1-c2…). Pour ne pas perdre la progression enregistrée, on ne supprime
// pas une carte et on ne change pas leur ordre : on modifie son texte sur place.

export default {
  id: 'ts',
  titre: 'TypeScript',
  sousTitre: 'Des types pour que l’éditeur trouve les bugs avant la cliente',
  icone: 'TS',
  lecons: [
    // ------------------------------------------------------------------ 1
    {
      id: 'ts-1',
      titre: 'Pourquoi TypeScript ?',
      duree: 5,
      fiches: [
        {
          titre: 'JavaScript avec des types',
          texte:
            'TypeScript, c’est du JavaScript dans lequel on **indique les types**. Un outil (`tsc`, ou l’éditeur de code) vérifie le programme **avant** son exécution. Ensuite, les types sont **effacés** : le programme qui tourne est du JavaScript ordinaire.',
          code: 'function total(prix: number, quantite: number): number {\n  return prix * quantite;\n}',
        },
        {
          titre: 'Ce que TypeScript détecte',
          texte:
            '- une faute de frappe dans le nom d’une propriété, comme `artcle.prix` ;\n- un argument oublié ou d’un mauvais type ;\n- une valeur qui peut être `undefined` et que l’on utilise sans vérification.\n\nSans TypeScript, ces bugs n’apparaissent qu’au moment où l’utilisatrice se sert de l’appli.',
        },
        {
          titre: 'L’inférence',
          texte:
            'Il est inutile de tout annoter : TypeScript **déduit** le type d’une variable à partir de sa valeur. On annote surtout les **paramètres des fonctions** et les données qui viennent de l’extérieur.',
          code: "const nom = 'Carnet';  // TypeScript en déduit : string\nlet stock = 20;        // number",
        },
      ],
      exercices: [
        {
          id: 'ts-1-1',
          type: 'qcm',
          question: 'Que deviennent les types TypeScript quand le programme s’exécute ?',
          options: ['Ils sont effacés : il ne reste que du JavaScript', 'Ils sont vérifiés à chaque appel', 'Ils ralentissent le programme'],
          reponse: 0,
          explication: 'La vérification a lieu avant l’exécution, dans l’éditeur ou avec `tsc`. Pendant l’exécution, il n’y a plus aucun type.',
        },
        {
          id: 'ts-1-2',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: "let stock = 20;\nstock = 'vingt';",
          compile: false,
          explication: 'TypeScript a déduit que `stock` est de type `number` : on ne peut donc pas y ranger une chaîne.',
        },
        {
          id: 'ts-1-3',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: 'function total(prix: number, quantite: number): number {\n  return prix * quantite;\n}\ntotal(1500);',
          compile: false,
          explication: 'Il manque un argument, et TypeScript le signale immédiatement. En JavaScript, le calcul aurait silencieusement donné `NaN`.',
        },
        {
          id: 'ts-1-4',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: "const article = { nom: 'Carnet', prix: 12000 };\nconsole.log(article.prx);",
          compile: false,
          explication: 'Il y a une faute de frappe : la propriété `prx` n’existe pas. En JavaScript, on aurait obtenu `undefined` sans aucun avertissement.',
        },
        {
          id: 'ts-1-5',
          type: 'trou',
          consigne: 'Annotez le type du paramètre.',
          code: 'function arrondir(montant____) {\n  return Math.ceil(montant / 100) * 100;\n}',
          options: [': number', ' as number', ' = number'],
          reponse: 0,
          explication: 'Le type s’écrit après le nom du paramètre, précédé de deux-points.',
        },
      ],
      cartes: [
        { recto: 'Les types TypeScript existent-ils pendant l’exécution ?', verso: 'Non, ils sont effacés. La vérification a lieu avant l’exécution.' },
        { recto: 'Que faut-il annoter en priorité ?', verso: 'Les paramètres des fonctions et les données qui viennent de l’extérieur. TypeScript déduit le reste.' },
      ],
    },

    // ------------------------------------------------------------------ 2
    {
      id: 'ts-2',
      titre: 'Types de base et unions',
      duree: 6,
      fiches: [
        {
          titre: 'Les types de base',
          texte: 'Les types de base sont `string`, `number`, `boolean`, `null` et `undefined`. Un tableau de nombres s’écrit `number[]` (ou `Array<number>`).',
          code: 'const prix: number[] = [1200, 300];\nconst actif: boolean = true;',
        },
        {
          titre: 'Les unions : « ceci ou cela »',
          texte:
            'Le symbole `|` signifie « ou ». Il est très utile pour une valeur qui peut manquer, ou pour une liste fermée de valeurs possibles, plutôt qu’une simple chaîne.',
          code: "let tel: string | null = null;\n\ntype Statut = 'EN_COURS' | 'PA' | 'LIVRE' | 'ANNULE';\nlet s: Statut = 'LIVRE';",
        },
        {
          titre: 'type : donner un nom à un type',
          texte: '`type Nom = …` crée un alias réutilisable. Avec une union de chaînes, l’éditeur **propose** les valeurs possibles et **refuse** les fautes de frappe.',
        },
      ],
      exercices: [
        {
          id: 'ts-2-1',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: "type Statut = 'EN_COURS' | 'PA' | 'LIVRE' | 'ANNULE';\nconst s: Statut = 'LIVREE';",
          compile: false,
          explication: '`\'LIVREE\'`, avec deux E, ne fait pas partie de l’union : la faute de frappe est détectée.',
        },
        {
          id: 'ts-2-2',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: "let tel: string | null = null;\ntel = '034 12 345 67';",
          compile: true,
          explication: '`tel` peut contenir une chaîne ou `null` : les deux affectations sont donc permises.',
        },
        {
          id: 'ts-2-3',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript en mode strict ?',
          code: 'function longueur(tel: string | null): number {\n  return tel.length;\n}',
          compile: false,
          explication: '`tel` peut valoir `null`, et `null.length` provoquerait une erreur. Il faut d’abord vérifier la valeur, par exemple avec `if (tel === null) return 0;`.',
        },
        {
          id: 'ts-2-4',
          type: 'trou',
          consigne: 'Indiquez le type d’un tableau de montants.',
          code: 'const montants: ____ = [1500, 3000];',
          options: ['number[]', 'number', 'array'],
          reponse: 0,
          explication: '`number[]` désigne un tableau de nombres.',
        },
        {
          id: 'ts-2-5',
          type: 'qcm',
          question: 'Pourquoi préférer `\'EN_COURS\' | \'LIVRE\'` à `string` pour un statut ?',
          options: [
            'Les fautes de frappe sont refusées, et l’éditeur propose les valeurs possibles',
            'Le programme s’exécute plus vite',
            'Les chaînes ne sont pas autorisées en TypeScript',
          ],
          reponse: 0,
          explication: 'Avec `string`, n’importe quel texte serait accepté, même `\'livré\'` écrit en minuscules.',
        },
      ],
      cartes: [
        { recto: 'Que signifie `string | null` ?', verso: 'Une chaîne ou null : il faudra vérifier la valeur avant de l’utiliser.' },
        { recto: 'Quel est l’avantage d’une union de chaînes pour un statut ?', verso: 'Les fautes de frappe sont refusées, et l’éditeur propose les valeurs possibles.' },
      ],
    },

    // ------------------------------------------------------------------ 3
    {
      id: 'ts-3',
      titre: 'Décrire des objets : interface',
      duree: 7,
      fiches: [
        {
          titre: 'interface',
          texte: 'Une `interface` décrit la **forme** d’un objet : la liste de ses propriétés et leurs types. Elle ne produit aucun code à l’exécution.',
          code: 'interface Article {\n  id: number;\n  nom: string;\n  prixAchat: number;\n  seuilAlerte?: number;    // facultative\n  readonly creeLe: string; // non modifiable\n}',
        },
        {
          titre: '? et readonly',
          texte:
            '- `seuilAlerte?: number` : la propriété peut être **absente**, et son type devient `number | undefined` ;\n- `readonly` : la propriété ne peut plus être réaffectée après la création de l’objet.',
        },
        {
          titre: 'Les propriétés en trop',
          texte:
            'Quand on écrit un objet directement dans le code, TypeScript **refuse les propriétés inconnues**, car il s’agit souvent d’une faute de frappe, comme `prixAchats`.',
        },
        {
          titre: 'extends',
          texte: 'Une interface peut en **étendre** une autre : elle reprend alors toutes ses propriétés et en ajoute de nouvelles.',
          code: 'interface ArticleAvecStock extends Article {\n  stock: number;\n}',
        },
      ],
      exercices: [
        {
          id: 'ts-3-1',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: "interface Lieu {\n  nom: string;\n  frais: number;\n}\nconst l: Lieu = { nom: 'Tanjombato' };",
          compile: false,
          explication: 'La propriété `frais` est obligatoire, et elle manque.',
        },
        {
          id: 'ts-3-2',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: "interface Client {\n  nom: string;\n  tel?: string;\n}\nconst c: Client = { nom: 'Rasoa' };",
          compile: true,
          explication: 'La propriété `tel` est facultative (`?`) : on peut donc l’omettre.',
        },
        {
          id: 'ts-3-3',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: "interface Lieu {\n  nom: string;\n  frais: number;\n}\nconst l: Lieu = { nom: 'Ivato', frais: 5000, fraisLivraison: 5000 };",
          compile: false,
          explication: 'L’objet est écrit directement dans le code et contient une propriété inconnue, `fraisLivraison` : il est refusé.',
        },
        {
          id: 'ts-3-4',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: "interface Commande {\n  readonly numero: string;\n  total: number;\n}\nconst c: Commande = { numero: 'CMD-2026-0001', total: 54000 };\nc.numero = 'CMD-2026-0002';",
          compile: false,
          explication: 'La propriété `numero` est `readonly` : un numéro de commande ne doit pas changer.',
        },
        {
          id: 'ts-3-5',
          type: 'bug',
          consigne: 'TypeScript signale une erreur. Sur quelle ligne se trouve-t-elle ?',
          code: ['interface RendezVous {', '  date: string;', '  duree?: number;', '}', 'function fin(r: RendezVous): number {', '  return r.duree * 60;', '}'],
          bug: [5],
          explication: 'La propriété `duree` est facultative : elle peut valoir `undefined`. Il faut prévoir une valeur par défaut, par exemple `(r.duree ?? 30) * 60`.',
        },
        {
          id: 'ts-3-6',
          type: 'trou',
          consigne: 'Rendez le numéro de téléphone facultatif.',
          code: 'interface Client {\n  nom: string;\n  tel____ string;\n}',
          options: ['?:', ':?', '!:'],
          reponse: 0,
          explication: 'Le `?` se place juste après le nom de la propriété : `tel?: string`.',
        },
      ],
      cartes: [
        { recto: 'Comment déclarer une propriété facultative dans une interface ?', verso: 'Avec `nom?: type`. Son type inclut alors `undefined`.' },
        { recto: 'À quoi sert readonly ?', verso: 'À interdire la réaffectation de la propriété après la création de l’objet.' },
      ],
    },

    // ------------------------------------------------------------------ 4
    {
      id: 'ts-4',
      titre: 'Fonctions typées et génériques',
      duree: 7,
      fiches: [
        {
          titre: 'Paramètres et valeur de retour',
          texte: 'On annote les paramètres et, si nécessaire, le type de la valeur renvoyée. Le type `void` indique que la fonction ne renvoie rien d’utile.',
          code: 'function afficher(message: string): void {\n  console.log(message);\n}',
        },
        {
          titre: 'Les fonctions async',
          texte: 'Une fonction `async` renvoie une promesse : son type de retour s’écrit donc `Promise<T>`.',
          code: 'async function chargerArticles(): Promise<Article[]> {\n  …\n}',
        },
        {
          titre: 'Les génériques <T>',
          texte:
            'Un générique est un **type passé en paramètre**, comme dans `Promise<T>` ou `Array<T>`. On peut écrire ses propres fonctions génériques : elles fonctionnent avec n’importe quel type, tout en conservant l’information sur ce type.',
          code: "function premier<T>(liste: T[]): T | undefined {\n  return liste[0];\n}\n\nconst n = premier([3, 1]);       // number | undefined\nconst s = premier(['a', 'b']);  // string | undefined",
        },
      ],
      exercices: [
        {
          id: 'ts-4-1',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: 'function prixVente(prixAchat: number, marge: number): number {\n  const prix = prixAchat * (100 + marge) / 100;\n}',
          compile: false,
          explication: 'La fonction annonce qu’elle renvoie un `number`, mais elle ne renvoie rien : l’oubli du `return` est détecté. En JavaScript, on aurait obtenu `undefined`.',
        },
        {
          id: 'ts-4-2',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: 'async function lireStock(): Promise<number> {\n  return 42;\n}\nconst s: number = lireStock();',
          compile: false,
          explication: '`lireStock()` renvoie une `Promise<number>`, et non un `number` : il manque `await`. TypeScript détecte ce bug classique.',
        },
        {
          id: 'ts-4-3',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: 'function premier<T>(liste: T[]): T | undefined {\n  return liste[0];\n}\nconst n: number | undefined = premier([3, 1, 2]);',
          compile: true,
          explication: 'Avec `[3, 1, 2]`, `T` vaut `number` : le résultat est donc de type `number | undefined`.',
        },
        {
          id: 'ts-4-4',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: "function premier<T>(liste: T[]): T | undefined {\n  return liste[0];\n}\nconst n: number | undefined = premier(['a', 'b']);",
          compile: false,
          explication: 'Ici, `T` vaut `string` : on ne peut pas ranger le résultat dans une variable de type `number`. Le générique a bien conservé l’information sur le type.',
        },
        {
          id: 'ts-4-5',
          type: 'trou',
          consigne: 'Indiquez le type de retour d’une fonction async qui renvoie une liste de commandes.',
          code: 'async function lister(): ____ {\n  return await api.commandes();\n}',
          options: ['Promise<Commande[]>', 'Commande[]', 'async Commande[]'],
          reponse: 0,
          explication: 'Une fonction `async` renvoie toujours une promesse.',
        },
        {
          id: 'ts-4-6',
          type: 'qcm',
          question: 'Que signifie le type de retour `void` ?',
          options: ['La fonction ne renvoie rien d’utile', 'La fonction peut renvoyer n’importe quoi', 'La fonction renvoie null'],
          reponse: 0,
          explication: 'C’est le cas typique des fonctions qui affichent ou enregistrent quelque chose.',
        },
      ],
      cartes: [
        { recto: 'Quel est le type de retour d’une fonction async ?', verso: '`Promise<T>`, où T est le type de la valeur obtenue avec await.' },
        { recto: 'À quoi sert `<T>` ?', verso: 'C’est un type passé en paramètre : la fonction accepte n’importe quel type, sans perdre l’information sur ce type.' },
      ],
    },

    // ------------------------------------------------------------------ 5
    {
      id: 'ts-5',
      titre: 'Préciser un type : narrowing, unknown et any',
      duree: 8,
      fiches: [
        {
          titre: 'Le narrowing',
          texte:
            'Après un test comme `if (x === null)` ou `typeof x === \'string\'`, TypeScript **sait** que le type est plus précis dans la suite du bloc. On dit qu’il « rétrécit » le type : c’est le narrowing, en anglais.',
          code: "function afficherTel(tel: string | null): string {\n  if (tel === null) {\n    return 'non renseigné';\n  }\n  return tel.trim(); // ici, tel est forcément une string\n}",
        },
        {
          titre: 'any : à éviter',
          texte: '`any` **désactive** la vérification : tout est permis, y compris les erreurs. Utiliser `any` revient à écrire du JavaScript sans aucune protection.',
        },
        {
          titre: 'unknown : le bon choix pour une valeur inconnue',
          texte:
            '`unknown` signifie « je ne sais pas encore ce que c’est ». On l’utilise pour les données reçues, le résultat de `JSON.parse` ou l’erreur d’un `catch`. On ne peut **rien** faire d’une telle valeur **avant d’avoir vérifié** son type.',
          code: 'function message(e: unknown): string {\n  if (e instanceof Error) return e.message;\n  return String(e);\n}',
        },
        {
          titre: 'as : « fais-moi confiance »',
          texte: '`valeur as Type` impose un type **sans aucune vérification**. On le réserve aux cas où l’on est vraiment sûr de soi ; sinon, l’erreur réapparaît pendant l’exécution.',
        },
      ],
      exercices: [
        {
          id: 'ts-5-1',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: "function afficherTel(tel: string | null): string {\n  if (tel === null) {\n    return 'non renseigné';\n  }\n  return tel.trim();\n}",
          compile: true,
          explication: 'Après le `if`, qui renvoie une valeur quand `tel` est `null`, `tel` ne peut plus être `null`, et TypeScript le sait.',
        },
        {
          id: 'ts-5-2',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: 'function lire(donnee: unknown): number {\n  return donnee.length;\n}',
          compile: false,
          explication: 'Avec `unknown`, il faut vérifier le type avant d’utiliser la valeur, par exemple avec `typeof donnee === \'string\'`.',
        },
        {
          id: 'ts-5-3',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: 'function lire(donnee: any): number {\n  return donnee.lenght;\n}',
          compile: true,
          explication: 'Le code est accepté malgré la faute de frappe `lenght`, car `any` désactive toute vérification. C’est pour cette raison qu’on l’évite.',
        },
        {
          id: 'ts-5-4',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: "function taille(v: string | number): number {\n  if (typeof v === 'string') {\n    return v.length;\n  }\n  return v;\n}",
          compile: true,
          explication: 'Dans le `if`, `v` est une `string` ; après le `if`, il ne reste que le type `number`.',
        },
        {
          id: 'ts-5-5',
          type: 'trou',
          consigne: 'Récupérez le message d’une erreur de type unknown.',
          code: 'catch (e) {\n  const texte = e ____ Error ? e.message : String(e);\n}',
          options: ['instanceof', 'typeof', 'as'],
          reponse: 0,
          explication: '`instanceof Error` vérifie qu’il s’agit bien d’une erreur, et précise le type en conséquence.',
        },
        {
          id: 'ts-5-6',
          type: 'qcm',
          question: 'Quel type faut-il utiliser pour une donnée reçue dont on ne connaît pas encore la forme ?',
          options: ['unknown', 'any', 'object'],
          reponse: 0,
          explication: '`unknown` oblige à vérifier la valeur avant de l’utiliser, alors que `any` laisserait passer toutes les erreurs.',
        },
      ],
      cartes: [
        { recto: 'Faut-il utiliser any ou unknown ?', verso: '`unknown`, qui oblige à vérifier la valeur avant de l’utiliser. `any` désactive la vérification.' },
        { recto: 'Qu’est-ce que le narrowing ?', verso: 'Après un test (`=== null`, `typeof` ou `instanceof`), TypeScript connaît un type plus précis.' },
        { recto: 'Quel est le danger de `as` ?', verso: 'Il n’y a aucune vérification : en cas d’erreur, le problème apparaît pendant l’exécution.' },
      ],
    },

    // ------------------------------------------------------------------ 6
    {
      id: 'ts-6',
      titre: 'Types utilitaires et organisation',
      duree: 8,
      fiches: [
        {
          titre: 'Construire des types à partir d’autres types',
          texte:
            '- `Partial<T>` rend toutes les propriétés facultatives, ce qui convient à une modification partielle ;\n- `Omit<T, \'id\'>` donne T sans la propriété `id`, ce qui convient à une création, quand l’identifiant n’existe pas encore ;\n- `Pick<T, \'nom\' | \'prix\'>` ne garde que certaines propriétés ;\n- `Record<Cle, Valeur>` décrit un objet qui associe une valeur à chaque clé.',
          code: "type NouvelArticle = Omit<Article, 'id'>;\ntype ModifArticle = Partial<NouvelArticle>;\n\nconst couleurs: Record<Statut, string> = {\n  EN_COURS: 'bleu', PA: 'jaune', LIVRE: 'vert', ANNULE: 'rouge',\n};",
        },
        {
          titre: 'Record exige toutes les clés',
          texte: 'Avec `Record<Statut, string>`, **oublier un statut** provoque une erreur. C’est pratique : si l’on ajoute un statut plus tard, TypeScript signale tous les endroits à compléter.',
        },
        {
          titre: 'as const',
          texte: '`as const` fige une valeur : les chaînes gardent leur valeur exacte (`\'LIVRE\'` plutôt que `string`), et le tableau devient non modifiable.',
          code: "const STATUTS = ['EN_COURS', 'PA', 'LIVRE', 'ANNULE'] as const;\ntype Statut = (typeof STATUTS)[number];",
        },
        {
          titre: 'import type',
          texte: 'Pour importer **seulement un type** depuis un autre fichier, on écrit `import type { Article } from \'./types\';`. Rien n’est chargé pendant l’exécution.',
        },
      ],
      exercices: [
        {
          id: 'ts-6-1',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: "type Statut = 'EN_COURS' | 'PA' | 'LIVRE' | 'ANNULE';\nconst couleurs: Record<Statut, string> = {\n  EN_COURS: 'bleu',\n  PA: 'jaune',\n  LIVRE: 'vert',\n};",
          compile: false,
          explication: 'La clé `ANNULE` manque, or `Record` exige toutes les clés.',
        },
        {
          id: 'ts-6-2',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: "interface Article {\n  id: number;\n  nom: string;\n  prix: number;\n}\nconst nouveau: Omit<Article, 'id'> = { nom: 'Thé', prix: 4000 };",
          compile: true,
          explication: '`Omit<Article, \'id\'>` contient toutes les propriétés sauf `id`. C’est idéal pour un article qui n’est pas encore enregistré.',
        },
        {
          id: 'ts-6-3',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: "interface Article {\n  id: number;\n  nom: string;\n  prix: number;\n}\nconst modif: Partial<Article> = { prix: 4500 };",
          compile: true,
          explication: '`Partial` rend toutes les propriétés facultatives : on ne fournit que ce qui change.',
        },
        {
          id: 'ts-6-4',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: "const STATUTS = ['EN_COURS', 'LIVRE'] as const;\nSTATUTS.push('ANNULE');",
          compile: false,
          explication: '`as const` rend le tableau non modifiable (`readonly`).',
        },
        {
          id: 'ts-6-5',
          type: 'trou',
          consigne: 'Complétez le type utilisé pour créer un client, qui n’a pas encore d’identifiant.',
          code: "type NouveauClient = ____<Client, 'id'>;",
          options: ['Omit', 'Partial', 'Pick'],
          reponse: 0,
          explication: '`Omit` retire des propriétés, alors que `Pick` ne garderait que celles que l’on nomme.',
        },
        {
          id: 'ts-6-6',
          type: 'qcm',
          question: 'Une fonction « modifier un article » ne reçoit que les champs qui changent. Quel type faut-il donner à son paramètre ?',
          options: ['Partial<Article>', 'Omit<Article, \'id\'>', 'Article'],
          reponse: 0,
          explication: 'Avec `Partial<Article>`, tous les champs deviennent facultatifs.',
        },
      ],
      cartes: [
        { recto: 'Que fait `Partial<T>` ?', verso: 'Il rend facultatives toutes les propriétés de T.' },
        { recto: 'Que fait `Omit<T, \'id\'>` ?', verso: 'Il donne T sans la propriété id, ce qui est typique pour une création.' },
        { recto: 'Que se passe-t-il si l’on oublie un statut dans un `Record<Statut, string>` ?', verso: 'TypeScript signale une erreur, car toutes les clés sont obligatoires.' },
      ],
    },
  ],
};

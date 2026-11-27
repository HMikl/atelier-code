// Module 2 — TypeScript, pour sécuriser le code d'une appli.
//
// Les exercices « compile » sont vérifiés automatiquement avec tsc --strict
// (outils/verifier-contenu.mjs) : la réponse attendue est garantie.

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
          titre: 'JavaScript + des types',
          texte:
            'TypeScript, c’est du JavaScript où l’on **indique les types**. Un outil (`tsc`, ou l’éditeur) vérifie le code **avant** de l’exécuter, puis les types sont **effacés** : le programme qui tourne est du JavaScript normal.\n\nC’est l’équivalent des annotations Python vérifiées par `mypy`, mais en plus systématique.',
          python: 'def total(prix: int, quantite: int) -> int:\n    return prix * quantite',
          code: 'function total(prix: number, quantite: number): number {\n  return prix * quantite;\n}',
        },
        {
          titre: 'Ce que ça attrape',
          texte:
            '- une faute de frappe dans un nom de propriété (`artcle.prix`) ;\n- un argument oublié ou du mauvais type ;\n- une valeur peut-être `undefined` qu’on utilise sans vérifier.\n\nCe sont exactement les bugs qui, sinon, apparaissent chez l’utilisatrice.',
        },
        {
          titre: 'L’inférence',
          texte:
            'Inutile de tout annoter : TypeScript **devine** le type d’une variable à partir de sa valeur. On annote surtout les **paramètres de fonctions** et les données qui viennent de l’extérieur.',
          code: "const nom = 'Carnet';  // TypeScript sait : string\nlet stock = 20;        // number",
        },
      ],
      exercices: [
        {
          id: 'ts-1-1',
          type: 'qcm',
          question: 'Que deviennent les types TypeScript quand le programme tourne ?',
          options: ['Ils sont effacés : il reste du JavaScript', 'Ils sont vérifiés à chaque appel', 'Ils ralentissent le programme'],
          reponse: 0,
          explication: 'La vérification a lieu avant (dans l’éditeur ou avec `tsc`). À l’exécution, plus aucun type.',
        },
        {
          id: 'ts-1-2',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: "let stock = 20;\nstock = 'vingt';",
          compile: false,
          explication: '`stock` a été déduit comme `number` : on ne peut pas y mettre une chaîne.',
        },
        {
          id: 'ts-1-3',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: 'function total(prix: number, quantite: number): number {\n  return prix * quantite;\n}\ntotal(1500);',
          compile: false,
          explication: 'Il manque un argument : TypeScript l’indique tout de suite (JavaScript aurait calculé `NaN`).',
        },
        {
          id: 'ts-1-4',
          type: 'compile',
          question: 'Ce code est-il accepté par TypeScript ?',
          code: "const article = { nom: 'Carnet', prix: 12000 };\nconsole.log(article.prx);",
          compile: false,
          explication: 'Faute de frappe : `prx` n’existe pas. En JavaScript, on aurait silencieusement obtenu `undefined`.',
        },
        {
          id: 'ts-1-5',
          type: 'trou',
          consigne: 'Annotez le paramètre.',
          code: 'function arrondir(montant____) {\n  return Math.ceil(montant / 100) * 100;\n}',
          options: [': number', ' as number', ' = number'],
          reponse: 0,
          explication: 'Le type se place après le nom, précédé de deux-points, comme en Python.',
        },
      ],
      cartes: [
        { recto: 'Les types TypeScript existent-ils à l’exécution ?', verso: 'Non, ils sont effacés. La vérification se fait avant.' },
        { recto: 'Que faut-il annoter en priorité ?', verso: 'Les paramètres de fonctions et les données venant de l’extérieur. Le reste est déduit.' },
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
          texte: '`string`, `number`, `boolean`, `null`, `undefined`. Pour un tableau : `number[]` (ou `Array<number>`).',
          code: "const prix: number[] = [1200, 300];\nconst actif: boolean = true;",
        },
        {
          titre: 'Les unions : « ceci OU cela »',
          texte:
            'Le symbole `|` signifie « ou ». Très utile pour une valeur qui peut manquer, ou pour une liste fermée de valeurs (au lieu d’une simple chaîne).',
          code: "let tel: string | null = null;\n\ntype Statut = 'EN_COURS' | 'PA' | 'LIVRE' | 'ANNULE';\nlet s: Statut = 'LIVRE';",
          python: "Statut = Literal['EN_COURS', 'PA', 'LIVRE', 'ANNULE']",
        },
        {
          titre: 'type : donner un nom',
          texte: '`type Nom = …` crée un alias réutilisable. Avec une union de chaînes, l’éditeur **propose** les valeurs possibles et **refuse** les fautes de frappe.',
        },
      ],
      exercices: [
        {
          id: 'ts-2-1',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: "type Statut = 'EN_COURS' | 'PA' | 'LIVRE' | 'ANNULE';\nconst s: Statut = 'LIVREE';",
          compile: false,
          explication: '`\'LIVREE\'` (avec deux E) ne fait pas partie de l’union : la faute de frappe est détectée.',
        },
        {
          id: 'ts-2-2',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: 'let tel: string | null = null;\ntel = \'034 12 345 67\';',
          compile: true,
          explication: '`tel` peut être une chaîne ou `null` : les deux affectations sont permises.',
        },
        {
          id: 'ts-2-3',
          type: 'compile',
          question: 'Accepté par TypeScript (mode strict) ?',
          code: "function longueur(tel: string | null): number {\n  return tel.length;\n}",
          compile: false,
          explication: '`tel` peut être `null`, et `null.length` planterait. Il faut d’abord vérifier : `if (tel === null) return 0;`.',
        },
        {
          id: 'ts-2-4',
          type: 'trou',
          consigne: 'Un tableau de montants.',
          code: 'const montants: ____ = [1500, 3000];',
          options: ['number[]', 'number', 'array'],
          reponse: 0,
          explication: '`number[]` : un tableau de nombres.',
        },
        {
          id: 'ts-2-5',
          type: 'qcm',
          question: 'Pourquoi préférer `\'EN_COURS\' | \'LIVRE\'` à `string` pour un statut ?',
          options: [
            'Les fautes de frappe sont refusées et l’éditeur propose les valeurs',
            'C’est plus rapide à l’exécution',
            'Les chaînes ne sont pas autorisées en TypeScript',
          ],
          reponse: 0,
          explication: 'Avec `string`, n’importe quel texte passerait, même `\'livré\'` en minuscules.',
        },
      ],
      cartes: [
        { recto: 'Que signifie `string | null` ?', verso: 'Une chaîne OU null : il faudra vérifier avant d’utiliser.' },
        { recto: 'Avantage d’une union de chaînes pour un statut ?', verso: 'Fautes de frappe refusées, complétion dans l’éditeur.' },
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
          texte: 'Une `interface` décrit la **forme** d’un objet : ses propriétés et leurs types. Comme une `dataclass` ou un `TypedDict` Python, sans code exécuté.',
          code: "interface Article {\n  id: number;\n  nom: string;\n  prixAchat: number;\n  seuilAlerte?: number;   // facultatif\n  readonly creeLe: string; // non modifiable\n}",
        },
        {
          titre: '? et readonly',
          texte:
            '- `seuilAlerte?: number` : la propriété peut être **absente** (son type devient `number | undefined`) ;\n- `readonly` : on ne peut pas la réaffecter après création.',
        },
        {
          titre: 'Propriété en trop',
          texte:
            'Quand on écrit un objet directement, TypeScript **refuse les propriétés inconnues** : c’est souvent une faute de frappe (`prixAchats`).',
        },
        {
          titre: 'extends',
          texte: 'Une interface peut en **étendre** une autre : elle reprend ses propriétés et en ajoute.',
          code: 'interface ArticleAvecStock extends Article {\n  stock: number;\n}',
        },
      ],
      exercices: [
        {
          id: 'ts-3-1',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: "interface Lieu {\n  nom: string;\n  frais: number;\n}\nconst l: Lieu = { nom: 'Tanjombato' };",
          compile: false,
          explication: '`frais` est obligatoire et manque.',
        },
        {
          id: 'ts-3-2',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: "interface Client {\n  nom: string;\n  tel?: string;\n}\nconst c: Client = { nom: 'Rasoa' };",
          compile: true,
          explication: '`tel` est facultatif (`?`) : on peut l’omettre.',
        },
        {
          id: 'ts-3-3',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: "interface Lieu {\n  nom: string;\n  frais: number;\n}\nconst l: Lieu = { nom: 'Ivato', frais: 5000, fraisLivraison: 5000 };",
          compile: false,
          explication: 'Propriété inconnue `fraisLivraison` dans un objet écrit directement : refusée.',
        },
        {
          id: 'ts-3-4',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: "interface Commande {\n  readonly numero: string;\n  total: number;\n}\nconst c: Commande = { numero: 'CMD-2026-0001', total: 54000 };\nc.numero = 'CMD-2026-0002';",
          compile: false,
          explication: '`numero` est `readonly` : un numéro de commande ne doit pas changer.',
        },
        {
          id: 'ts-3-5',
          type: 'bug',
          consigne: 'TypeScript signale une erreur. Sur quelle ligne ?',
          code: ['interface RendezVous {', '  date: string;', '  duree?: number;', '}', 'function fin(r: RendezVous): number {', '  return r.duree * 60;', '}'],
          bug: [5],
          explication: '`duree` est facultative : elle peut être `undefined`. Il faut une valeur par défaut : `(r.duree ?? 30) * 60`.',
        },
        {
          id: 'ts-3-6',
          type: 'trou',
          consigne: 'Rendre le téléphone facultatif.',
          code: 'interface Client {\n  nom: string;\n  tel____ string;\n}',
          options: ['?:', ':?', '!:'],
          reponse: 0,
          explication: 'Le `?` se place juste après le nom de la propriété : `tel?: string`.',
        },
      ],
      cartes: [
        { recto: 'Propriété facultative dans une interface ?', verso: '`nom?: type` — son type inclut alors `undefined`.' },
        { recto: 'À quoi sert readonly ?', verso: 'Interdire la réaffectation de la propriété après création.' },
      ],
    },

    // ------------------------------------------------------------------ 4
    {
      id: 'ts-4',
      titre: 'Fonctions typées et génériques',
      duree: 7,
      fiches: [
        {
          titre: 'Paramètres et retour',
          texte: 'On annote les paramètres, et si besoin le type de retour. `void` : la fonction ne renvoie rien d’utile.',
          code: 'function afficher(message: string): void {\n  console.log(message);\n}',
        },
        {
          titre: 'Fonctions async',
          texte: 'Une fonction `async` renvoie une promesse : son type de retour s’écrit `Promise<T>`.',
          code: 'async function chargerArticles(): Promise<Article[]> {\n  …\n}',
        },
        {
          titre: 'Les génériques <T>',
          texte:
            'Un générique est un **type en paramètre**. `Promise<T>`, `Array<T>`… On peut écrire ses propres fonctions génériques, qui marchent pour n’importe quel type tout en gardant l’information.',
          code: 'function premier<T>(liste: T[]): T | undefined {\n  return liste[0];\n}\n\nconst n = premier([3, 1]);       // number | undefined\nconst s = premier([\'a\', \'b\']);  // string | undefined',
          python: "T = TypeVar('T')\ndef premier(liste: list[T]) -> T | None: ...",
        },
      ],
      exercices: [
        {
          id: 'ts-4-1',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: 'function prixVente(prixAchat: number, marge: number): number {\n  const prix = prixAchat * (100 + marge) / 100;\n}',
          compile: false,
          explication: 'La fonction annonce un `number` mais ne renvoie rien : le `return` oublié est détecté (en JavaScript, on aurait eu `undefined`).',
        },
        {
          id: 'ts-4-2',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: 'async function lireStock(): Promise<number> {\n  return 42;\n}\nconst s: number = lireStock();',
          compile: false,
          explication: '`lireStock()` renvoie une `Promise<number>`, pas un `number` : il manque `await`. TypeScript attrape ce bug classique.',
        },
        {
          id: 'ts-4-3',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: 'function premier<T>(liste: T[]): T | undefined {\n  return liste[0];\n}\nconst n: number | undefined = premier([3, 1, 2]);',
          compile: true,
          explication: 'Avec `[3, 1, 2]`, `T` vaut `number` : le résultat est `number | undefined`.',
        },
        {
          id: 'ts-4-4',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: "function premier<T>(liste: T[]): T | undefined {\n  return liste[0];\n}\nconst n: number | undefined = premier(['a', 'b']);",
          compile: false,
          explication: 'Ici `T` vaut `string` : on ne peut pas ranger le résultat dans un `number`. Le générique a gardé l’information.',
        },
        {
          id: 'ts-4-5',
          type: 'trou',
          consigne: 'Type de retour d’une fonction async qui donne une liste de commandes.',
          code: 'async function lister(): ____ {\n  return await api.commandes();\n}',
          options: ['Promise<Commande[]>', 'Commande[]', 'async Commande[]'],
          reponse: 0,
          explication: 'Une fonction `async` renvoie toujours une promesse.',
        },
        {
          id: 'ts-4-6',
          type: 'qcm',
          question: 'Que signifie `void` comme type de retour ?',
          options: ['La fonction ne renvoie rien d’utile', 'La fonction peut renvoyer n’importe quoi', 'La fonction renvoie null'],
          reponse: 0,
          explication: 'Typique des fonctions qui affichent ou enregistrent quelque chose.',
        },
      ],
      cartes: [
        { recto: 'Type de retour d’une fonction async ?', verso: '`Promise<T>`, où T est le type de la valeur obtenue avec await.' },
        { recto: 'À quoi sert `<T>` ?', verso: 'Un type en paramètre : la fonction marche pour tout type, sans perdre l’information.' },
      ],
    },

    // ------------------------------------------------------------------ 5
    {
      id: 'ts-5',
      titre: 'Rétrécir un type : narrowing, unknown, any',
      duree: 8,
      fiches: [
        {
          titre: 'Le narrowing',
          texte:
            'Après un test (`if (x === null)`, `typeof x === \'string\'`…), TypeScript **sait** que le type est plus précis dans la suite du bloc. On dit qu’il « rétrécit » le type.',
          code: "function afficherTel(tel: string | null): string {\n  if (tel === null) {\n    return 'non renseigné';\n  }\n  return tel.trim(); // ici, tel est une string\n}",
        },
        {
          titre: 'any : à éviter',
          texte: '`any` **désactive** la vérification : tout est permis, y compris les erreurs. C’est revenir à du JavaScript sans filet.',
        },
        {
          titre: 'unknown : le bon choix pour l’inconnu',
          texte:
            '`unknown` dit « je ne sais pas encore ce que c’est » (données reçues, `JSON.parse`, erreur d’un `catch`). On ne peut **rien** en faire **avant de vérifier** son type.',
          code: "function message(e: unknown): string {\n  if (e instanceof Error) return e.message;\n  return String(e);\n}",
        },
        {
          titre: 'as : « fais-moi confiance »',
          texte: '`valeur as Type` force le type **sans aucune vérification**. À réserver aux cas où l’on est vraiment sûr ; sinon, l’erreur réapparaît à l’exécution.',
        },
      ],
      exercices: [
        {
          id: 'ts-5-1',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: "function afficherTel(tel: string | null): string {\n  if (tel === null) {\n    return 'non renseigné';\n  }\n  return tel.trim();\n}",
          compile: true,
          explication: 'Après le `if` qui renvoie, `tel` ne peut plus être `null` : TypeScript le sait.',
        },
        {
          id: 'ts-5-2',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: 'function lire(donnee: unknown): number {\n  return donnee.length;\n}',
          compile: false,
          explication: 'Avec `unknown`, il faut vérifier le type avant de l’utiliser (`typeof donnee === \'string\'`…).',
        },
        {
          id: 'ts-5-3',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: 'function lire(donnee: any): number {\n  return donnee.lenght;\n}',
          compile: true,
          explication: 'Accepté… malgré la faute de frappe `lenght` ! `any` désactive toute vérification. C’est pour ça qu’on l’évite.',
        },
        {
          id: 'ts-5-4',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: "function taille(v: string | number): number {\n  if (typeof v === 'string') {\n    return v.length;\n  }\n  return v;\n}",
          compile: true,
          explication: 'Dans le `if`, `v` est une `string` ; après, il ne reste que `number`.',
        },
        {
          id: 'ts-5-5',
          type: 'trou',
          consigne: 'Récupérer le message d’une erreur de type unknown.',
          code: 'catch (e) {\n  const texte = e ____ Error ? e.message : String(e);\n}',
          options: ['instanceof', 'typeof', 'as'],
          reponse: 0,
          explication: '`instanceof Error` vérifie que c’est bien une erreur, et rétrécit le type.',
        },
        {
          id: 'ts-5-6',
          type: 'qcm',
          question: 'Pour une donnée reçue dont on ne connaît pas encore la forme, quel type utiliser ?',
          options: ['unknown', 'any', 'object'],
          reponse: 0,
          explication: '`unknown` oblige à vérifier avant d’utiliser ; `any` laisserait passer toutes les erreurs.',
        },
      ],
      cartes: [
        { recto: 'any ou unknown ?', verso: '`unknown` : il faut vérifier avant d’utiliser. `any` désactive la vérification.' },
        { recto: 'Qu’est-ce que le narrowing ?', verso: 'Après un test (`=== null`, `typeof`, `instanceof`), TypeScript connaît un type plus précis.' },
        { recto: 'Danger de `as` ?', verso: 'Aucune vérification : si on se trompe, l’erreur arrive à l’exécution.' },
      ],
    },

    // ------------------------------------------------------------------ 6
    {
      id: 'ts-6',
      titre: 'Types utilitaires et organisation',
      duree: 8,
      fiches: [
        {
          titre: 'Fabriquer des types à partir d’autres',
          texte:
            '- `Partial<T>` : toutes les propriétés deviennent facultatives (pour une modification partielle) ;\n- `Omit<T, \'id\'>` : T sans la propriété `id` (pour une création, où l’id n’existe pas encore) ;\n- `Pick<T, \'nom\' | \'prix\'>` : seulement certaines propriétés ;\n- `Record<Cle, Valeur>` : un objet « dictionnaire ».',
          code: "type NouvelArticle = Omit<Article, 'id'>;\ntype ModifArticle = Partial<NouvelArticle>;\n\nconst couleurs: Record<Statut, string> = {\n  EN_COURS: 'bleu', PA: 'jaune', LIVRE: 'vert', ANNULE: 'rouge',\n};",
        },
        {
          titre: 'Record exige toutes les clés',
          texte: 'Avec `Record<Statut, string>`, **oublier un statut** est une erreur. Pratique : ajouter un statut plus tard signale tous les endroits à compléter.',
        },
        {
          titre: 'as const',
          texte: 'Fige une valeur : les chaînes gardent leur valeur exacte (`\'LIVRE\'` au lieu de `string`) et le tableau devient non modifiable.',
          code: "const STATUTS = ['EN_COURS', 'PA', 'LIVRE', 'ANNULE'] as const;\ntype Statut = (typeof STATUTS)[number];",
        },
        {
          titre: 'import type',
          texte: 'Pour importer **seulement un type** d’un autre fichier : `import type { Article } from \'./types\';`. Rien n’est chargé à l’exécution.',
        },
      ],
      exercices: [
        {
          id: 'ts-6-1',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: "type Statut = 'EN_COURS' | 'PA' | 'LIVRE' | 'ANNULE';\nconst couleurs: Record<Statut, string> = {\n  EN_COURS: 'bleu',\n  PA: 'jaune',\n  LIVRE: 'vert',\n};",
          compile: false,
          explication: 'Il manque la clé `ANNULE` : `Record` exige toutes les clés.',
        },
        {
          id: 'ts-6-2',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: "interface Article {\n  id: number;\n  nom: string;\n  prix: number;\n}\nconst nouveau: Omit<Article, 'id'> = { nom: 'Thé', prix: 4000 };",
          compile: true,
          explication: '`Omit<Article, \'id\'>` : tout sauf `id`. Idéal pour un article pas encore enregistré.',
        },
        {
          id: 'ts-6-3',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: "interface Article {\n  id: number;\n  nom: string;\n  prix: number;\n}\nconst modif: Partial<Article> = { prix: 4500 };",
          compile: true,
          explication: '`Partial` rend tout facultatif : on ne fournit que ce qui change.',
        },
        {
          id: 'ts-6-4',
          type: 'compile',
          question: 'Accepté par TypeScript ?',
          code: "const STATUTS = ['EN_COURS', 'LIVRE'] as const;\nSTATUTS.push('ANNULE');",
          compile: false,
          explication: '`as const` rend le tableau non modifiable (`readonly`).',
        },
        {
          id: 'ts-6-5',
          type: 'trou',
          consigne: 'Type pour créer un client (sans id).',
          code: "type NouveauClient = ____<Client, 'id'>;",
          options: ['Omit', 'Partial', 'Pick'],
          reponse: 0,
          explication: '`Omit` retire des propriétés ; `Pick` n’en garderait que certaines.',
        },
        {
          id: 'ts-6-6',
          type: 'qcm',
          question: 'Quel type utiliser pour une fonction « modifier un article » qui reçoit seulement les champs changés ?',
          options: ['Partial<Article>', 'Omit<Article, \'id\'>', 'Article'],
          reponse: 0,
          explication: 'Tous les champs deviennent facultatifs.',
        },
      ],
      cartes: [
        { recto: 'Partial<T> ?', verso: 'Toutes les propriétés de T deviennent facultatives.' },
        { recto: 'Omit<T, \'id\'> ?', verso: 'T sans la propriété id (typique pour une création).' },
        { recto: 'Record<Statut, string> si on oublie un statut ?', verso: 'Erreur : toutes les clés sont obligatoires.' },
      ],
    },
  ],
};

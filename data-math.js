/* ===== Contenu MATHÉMATIQUES — Collège et Lycée ===== */
const MATH_DATA = {
  college: {
    lecons: [
      {
        titre: "Nombres décimaux et fractions",
        classe: "6e",
        contenu: [
          { h3: "Nombres décimaux" },
          { p: "Un nombre décimal s'écrit avec une virgule : partie entière + partie décimale. Comparer : on compare d'abord les parties entières, puis les chiffres après la virgule." },
          { h3: "Fractions" },
          { formula: "a/b + c/b = (a+c)/b · a/b × c/d = ac/bd" },
          { box: "Simplifier une fraction : diviser numérateur et dénominateur par leur PGCD. 12/18 = 2/3." }
        ]
      },
      {
        titre: "Nombres relatifs : opérations",
        classe: "5e – 4e",
        contenu: [
          { h3: "Addition et soustraction" },
          { p: "Deux nombres de même signe : on ajoute les distances à zéro et on garde le signe. Signes contraires : on soustrait et on garde le signe du plus grand." },
          { h3: "Multiplication et division" },
          { formula: "(−) × (−) = (+) · (+) × (−) = (−) · (−) × (+) = (−)" },
          { box: "Produit de plusieurs facteurs : le signe est (−) si le nombre de facteurs négatifs est impair, (+) s'il est pair." }
        ]
      },
      {
        titre: "Théorème de Pythagore",
        classe: "4e – 3e",
        contenu: [
          { p: "Dans un triangle ABC rectangle en A :" },
          { formula: "BC² = AB² + AC²" },
          { h3: "Réciproque" },
          { p: "Si BC² = AB² + AC², alors le triangle est rectangle en A." },
          { h3: "Méthode" },
          { list: ["Identifier l'hypoténuse (côté opposé à l'angle droit)", "Écrire le théorème", "Remplacer, calculer, conclure"] }
        ]
      },
      {
        titre: "Théorème de Thalès",
        classe: "3e",
        contenu: [
          { p: "Si (MN) // (BC) avec M ∈ (AB) et N ∈ (AC) :" },
          { formula: "AM / AB = AN / AC = MN / BC" },
          { h3: "Réciproque" },
          { p: "Si AM/AB = AN/AC et si les points sont bien rangés, alors (MN) // (BC)." },
          { box: "Application typique BEPC : calculer une longueur inconnue dans une configuration triangle ou papillon." }
        ]
      },
      {
        titre: "Équations du premier degré",
        classe: "3e",
        contenu: [
          { p: "Résoudre ax + b = 0 revient à isoler x :" },
          { formula: "ax + b = 0 ⟺ x = −b / a  (a ≠ 0)" },
          { list: ["On regroupe les x d'un côté, les nombres de l'autre", "On divise par le coefficient de x", "On vérifie en remplaçant"] },
          { h3: "Système 2×2" },
          { p: "Méthodes : substitution ou combinaison linéaire (addition)." }
        ]
      },
      {
        titre: "Développement et factorisation",
        classe: "3e – 2nde",
        contenu: [
          { h3: "Identités remarquables" },
          { formula: "(a+b)² = a² + 2ab + b² · (a−b)² = a² − 2ab + b² · (a+b)(a−b) = a² − b²" },
          { h3: "Factoriser" },
          { p: "Chercher un facteur commun k(a+b), puis essayer les identités remarquables." },
          { box: "Exemple : x² − 9 = (x−3)(x+3) ; 4x² + 4x + 1 = (2x+1)²" }
        ]
      },
      {
        titre: "Trigonométrie dans le triangle rectangle",
        classe: "3e",
        contenu: [
          { formula: "cos θ = adjacent / hypoténuse · sin θ = opposé / hypoténuse · tan θ = opposé / adjacent" },
          { box: "Moyen mnémotechnique : SOH-CAH-TOA." },
          { p: "Valeurs remarquables : sin 30° = 1/2 ; cos 60° = 1/2 ; tan 45° = 1." },
          { formula: "sin² θ + cos² θ = 1" }
        ]
      },
      {
        titre: "Nombres & Opérations (cours complet)",
        classe: "3e",
        pdf: "fichiers/Cours_Nombres_Operations_3e.pdf",
        pdfLabel: "Cours complet : Nombres & Opérations (10 pages)",
        pagesDir: "fichiers/nombres-pages/",
        nbPages: 10,
        contenu: [
          { h3: "Points clés" },
          { list: ["Ensembles de nombres et écriture décimale", "Opérations sur les nombres rationnels", "Puissances et racines carrées", "Nombres premiers, PGCD et PPCM", "Ordre de grandeur et encadrement"] }
        ]
      },
      {
        titre: "Algèbre (cours complet)",
        classe: "3e",
        pdf: "fichiers/Cours_Algebre_3e.pdf",
        pdfLabel: "Cours complet : Algèbre (20 pages)",
        pagesDir: "fichiers/algebre-pages/",
        nbPages: 20,
        contenu: [
          { h3: "Points clés" },
          { list: ["Calcul sur les nombres rationnels", "Développement, factorisation, identités remarquables", "Équations et inéquations du premier degré", "Systèmes de deux équations", "Racines carrées et puissances"] }
        ]
      },
      {
        titre: "Géométrie & Mesure",
        classe: "3e",
        pdf: "fichiers/Cours_Geometrie_Mesure_3e.pdf",
        pdfLabel: "Cours complet : Géométrie & Mesure (14 pages)",
        pagesDir: "fichiers/geo-pages/",
        nbPages: 14,
        contenu: [
          { h3: "Points clés" },
          { list: ["Droites remarquables du triangle", "Théorèmes de Pythagore et Thalès", "Angles inscrits et polygones réguliers", "Aires et volumes des solides usuels", "Repères et coordonnées"] }
        ]
      },
      {
        titre: "Statistiques",
        classe: "3e",
        pdf: "fichiers/Cours_Statistiques_3e.pdf",
        pdfLabel: "Cours complet : Statistiques (8 pages)",
        pagesDir: "fichiers/stat-pages/",
        nbPages: 8,
        contenu: [
          { h3: "Indicateurs" },
          { formula: "Moyenne = Σ(nᵢ × xᵢ) / Σnᵢ" },
          { list: ["Médiane : valeur centrale de la série ordonnée", "Étendue : max − min", "Effectif cumulé pour lire les quartiles"] }
        ]
      },
      {
        titre: "Probabilités",
        classe: "3e",
        pdf: "fichiers/Cours_Probabilites_3e.pdf",
        pdfLabel: "Cours complet : Probabilités (4 pages)",
        pagesDir: "fichiers/proba-pages/",
        nbPages: 4,
        contenu: [
          { h3: "Probabilité d'un événement" },
          { formula: "P(E) = nombre de cas favorables / nombre de cas possibles" },
          { list: ["0 ≤ P(E) ≤ 1 ; P(E) = 0 : événement impossible", "P(E) = 1 : événement certain", "P(E) + P(E barre) = 1"] },
          { box: "Deux événements incompatibles : P(A ou B) = P(A) + P(B)." }
        ]
      },
      {
        titre: "Vecteurs et translation",
        classe: "3e",
        contenu: [
          { p: "Un vecteur est défini par sa direction, son sens et sa norme (longueur)." },
          { formula: "Vecteur AB→ : coordonnées (x_B − x_A ; y_B − y_A)" },
          { box: "Deux vecteurs égaux ont mêmes coordonnées : AB→ = CD→ caractérise le parallélogramme ABDC." }
        ]
      }
    ],
    exos: [
      {
        titre: "Fractions : calculs simples",
        classe: "6e",
        exercice: "Calculer A = 1/4 + 3/8 et B = 2/3 × 9/10. Donner les résultats sous forme de fractions irréductibles.",
        correction: "A = 2/8 + 3/8 = 5/8. B = 18/30 = 3/5."
      },
      {
        titre: "Nombres relatifs : additions et soustractions",
        classe: "5e",
        exercice: "Calculer A = (−7) + (+12) et B = (+4) − (+9).",
        correction: "A = +5 (signe du plus grand en valeur absolue). B = 4 − 9 = −5."
      },
      {
        titre: "Pythagore : calcul d'hypoténuse",
        classe: "4e",
        exercice: "ABC est rectangle en A, AB = 6 cm, AC = 8 cm. Calculer BC.",
        correction: "BC² = AB² + AC² = 36 + 64 = 100, donc BC = √100 = 10 cm."
      },
      {
        titre: "Thalès : longueur inconnue",
        classe: "3e",
        exercice: "M ∈ (AB), N ∈ (AC), (MN) // (BC). AM = 3, AB = 5, MN = 4,5. Calculer BC.",
        correction: "AM/AB = MN/BC donc 3/5 = 4,5/BC, d'où BC = 4,5 × 5 / 3 = 7,5."
      },
      {
        titre: "Équation produit",
        classe: "3e",
        exercice: "Résoudre (3x − 2)(x + 5) = 0.",
        correction: "Un produit est nul si un facteur est nul : 3x − 2 = 0 ⟺ x = 2/3 ; x + 5 = 0 ⟺ x = −5. S = {−5 ; 2/3}."
      },
      {
        titre: "Identités remarquables",
        classe: "3e",
        exercice: "Factoriser x² − 49 et 9x² + 12x + 4.",
        correction: "x² − 49 = (x−7)(x+7). 9x² + 12x + 4 = (3x+2)² car a=3x, b=2 et 2ab = 12x."
      }
    ],
    sujets: [
      {
        titre: "Devoir surveillé : décimaux et géométrie",
        classe: "6e · 40 points",
        exercice: "Devoir type — 1 heure.",
        questions: [
          "Calculer A = 12,5 + 3,75 et B = 4,2 × 0,05.",
          "Simplifier les fractions 15/20 et 18/24.",
          "Construire un triangle de côtés 3 cm, 4 cm et 5 cm : que remarque-t-on ?",
          "Calculer le périmètre d'un rectangle de 7 cm sur 4,5 cm."
        ],
        correction: [
          "A = 16,25 ; B = 0,21.",
          "15/20 = 3/4 ; 18/24 = 3/4.",
          "Le triangle est rectangle (3² + 4² = 5², réciproque de Pythagore).",
          "P = 2 × (7 + 4,5) = 23 cm."
        ]
      },
      {
        titre: "Devoir surveillé : nombres et géométrie",
        classe: "3e · 60 points",
        exercice: "Sujet de devoir type — trimestre 2.",
        questions: [
          "Calculer A = (−3) + (+7) − (−2) et B = (−4) × (−5) + (−6) ÷ 2.",
          "Développer et réduire C = (2x + 3)(x − 5).",
          "Résoudre 5x − 7 = 2x + 8.",
          "EFG rectangle en E, EF = 5, EG = 12 : calculer FG puis sin de l'angle G.",
          "Le triangle MNP avec (MN) // (QP) : utiliser Thalès pour trouver QP."
        ],
        correction: [
          "A = 6 ; B = 20 − 3 = 17.",
          "C = 2x² − 10x + 3x − 15 = 2x² − 7x − 15.",
          "3x = 15 ⟺ x = 5.",
          "FG = 13 ; sin(G) = EF/FG = 5/13 ≈ 0,385.",
          "Appliquer la proportionnalité des rapports selon la configuration donnée."
        ]
      }
    ],
    bepc: [
      {
        titre: "SUJET TYPE BEPC — Mathématiques",
        classe: "3e · Épreuve officielle type",
        duree: "2 heures",
        bareme: "40 points",
        contenu: [
          { h3: "PARTIE A — Activités numériques (12 pts)" },
          { p: "Exercice 1 (4 pts) : Calculer et donner le résultat sous forme de fraction irréductible ou de nombre décimal :" },
          { formula: "A = 3/4 + 5/6 · B = (2 − 3/5) ÷ 1/5 · C = 2² × 10⁻³ × 5 × 10⁵" },
          { p: "Exercice 2 (4 pts) : On donne D = (2x + 3)² − 16. Développer D, factoriser D, puis résoudre D = 0." },
          { p: "Exercice 3 (4 pts) : Résoudre le système { 2x + y = 7 ; x − y = 2 }." },
          { h3: "PARTIE B — Activités géométriques (12 pts)" },
          { p: "Exercice 1 (6 pts) : ABCD est un losange de centre O, AC = 10 cm, BD = 6 cm. Montrer que les triangles AOB et BOC sont rectangles, calculer AB et BC, en déduire l'aire du losange." },
          { p: "Exercice 2 (6 pts) : Les points M, A, B et N, C, D sont alignés avec (MN) // (CD), AM = 2, AB = 3, AN = 4, CD = 10,5. Calculer MN et AD." },
          { h3: "PARTIE C — Problème (16 pts)" },
          { p: "Un rectangle a une longueur supérieure de 5 m à sa largeur. Son périmètre mesure 58 m. On note x la largeur." },
          { list: ["Exprimer la longueur en fonction de x", "Écrire puis résoudre l'équation du périmètre", "En déduire les dimensions du rectangle", "Calculer son aire"] }
        ],
        correction: [
          { p: "A = 9/12 + 10/12 = 19/12. B = 7/5 × 5 = 7. C = 4 × 10² = 400." },
          { p: "D = 4x² + 12x + 9 − 16 = 4x² + 12x − 7. Factorisation : (2x+3)² − 4² = (2x+3−4)(2x+3+4) = (2x−1)(2x+7). D = 0 ⟺ x = 1/2 ou x = −7/2." },
          { p: "Addition des deux lignes : 3x = 9 ⟺ x = 3, puis y = 7 − 6 = 1. Solution (3 ; 1)." },
          { p: "Les diagonales d'un losange se coupent perpendiculairement en leur milieu : AOB rectangle en O, AO = 5, BO = 3. AB = √(25+9) = √34 ≈ 5,83 cm. Aire = (d×D)/2 = 30 cm²." },
          { p: "AM/AB = AN/AC : 2/3 = 4/AC ⟹ AC = 6. MN/CD = AM/AC = 2/6 ⟹ MN = 3,5. AD = AC + CD = 6 + 10,5 = 16,5." },
          { p: "Longueur = x + 5 ; périmètre : 2(x + x + 5) = 58 ⟺ 4x = 48 ⟺ x = 12. Dimensions 12 m × 17 m, aire = 204 m²." }
        ]
      }
    ],
    bacc: []
  },
  lycee: {
    lecons: [
      {
        titre: "Fonctions de référence",
        classe: "2nde",
        contenu: [
          { h3: "Fonctions usuelles" },
          { list: ["x ↦ x² : parabole, paire", "x ↦ √x : définie sur [0 ; +∞]", "x ↦ 1/x : hyperbole, impaire, définie sur ℝ*", "x ↦ |x| : valeur absolue"] },
          { h3: "Sens de variation" },
          { p: "x² est décroissante sur ]−∞ ; 0] et croissante sur [0 ; +∞[ ; 1/x est décroissante sur chaque intervalle de son domaine." }
        ]
      },
      {
        titre: "Suites arithmétiques et géométriques",
        classe: "1re – Tle",
        contenu: [
          { h3: "Arithmétique (raison r)" },
          { formula: "u_n = u_0 + n·r · S = (nombre de termes) × (premier + dernier) / 2" },
          { h3: "Géométrique (raison q)" },
          { formula: "u_n = u_0 × qⁿ · S_n = u_0 × (1 − qⁿ⁺¹)/(1 − q), q ≠ 1" },
          { box: "Croissance : si 0 < q < 1 la suite géométrique décroît vers 0 ; si q > 1 elle croît sans borne." }
        ]
      },
      {
        titre: "Fonctions : dérivées",
        classe: "1re",
        contenu: [
          { h3: "Formules de base" },
          { formula: "(xⁿ)' = n·xⁿ⁻¹ · (u·v)' = u'v + uv' · (u/v)' = (u'v − uv')/v²" },
          { h3: "Étude de variations" },
          { p: "Si f '(x) > 0 sur un intervalle, f est croissante ; si f '(x) < 0, f est décroissante." },
          { box: "Tangente en a : y = f(a) + f '(a)(x − a)." }
        ]
      },
      {
        titre: "Nombres complexes",
        classe: "Tle",
        contenu: [
          { h3: "Forme algébrique et module" },
          { formula: "z = a + ib · |z| = √(a² + b²) · z̄ = a − ib" },
          { h3: "Forme trigonométrique" },
          { formula: "z = r(cos θ + i·sin θ), r = |z|" },
          { h3: "Racines d'un trinôme réel" },
          { p: "Si Δ < 0, les racines de ax² + bx + c sont (−b ± i√|Δ|)/(2a)." }
        ]
      },
      {
        titre: "Primitives et intégrales",
        classe: "Tle",
        contenu: [
          { formula: "∫ₐᵇ f(x) dx = F(b) − F(a) où F' = f" },
          { list: ["Primitive de xⁿ : xⁿ⁺¹/(n+1)", "Primitive de 1/x : ln|x|", "Primitive de eˣ : eˣ", "Primitive de cos x : sin x"] },
          { box: "Aire sous la courbe entre a et b = ∫ₐᵇ f(x) dx lorsque f ≥ 0 (en unités d'aire)." }
        ]
      },
      {
        titre: "Probabilités",
        classe: "Tle",
        contenu: [
          { formula: "P(A) = cas favorables / cas possibles · P(A∪B) = P(A) + P(B) − P(A∩B)" },
          { h3: "Indépendance et conditionnement" },
          { p: "A et B indépendants ⟺ P(A∩B) = P(A)·P(B)." },
          { p: "Probabilité conditionnelle : P_B(A) = P(A∩B) / P(B)." },
          { box: "Schéma de Bernoulli : P(k succès) = C(n,k)·pᵏ·(1−p)ⁿ⁻ᵏ." }
        ]
      },
      {
        titre: "Trigonométrie : formules essentielles",
        classe: "2nde – 1re",
        contenu: [
          { formula: "cos²x + sin²x = 1 · cos(−x) = cos x · sin(−x) = −sin x" },
          { formula: "cos(a+b) = cos a·cos b − sin a·sin b · sin(a+b) = sin a·cos b + cos a·sin b" },
          { box: "Équations : cos x = a ⟺ x = ±θ + 2kπ ; sin x = a ⟺ x = θ + 2kπ ou x = π − θ + 2kπ." }
        ]
      }
    ],
    exos: [
      {
        titre: "Fonctions de référence",
        classe: "2nde",
        exercice: "Soit f(x) = √(x + 3). Déterminer l'ensemble de définition puis calculer f(1) et f(13).",
        correction: "Il faut x + 3 ≥ 0, donc x ≥ −3 : D = [−3 ; +∞[. f(1) = √4 = 2 ; f(13) = √16 = 4."
      },
      {
        titre: "Suite géométrique : recherche de raison",
        classe: "1re",
        exercice: "Une suite géométrique (uₙ) vérifie u₁ = 2 et u₄ = 54. Trouver q puis calculer u₇.",
        correction: "u₄ = u₁ × q³ ⟹ 54 = 2q³ ⟹ q³ = 27 ⟹ q = 3. u₇ = u₄ × q³ = 54 × 27 = 1458."
      },
      {
        titre: "Étude de fonction",
        classe: "1re",
        exercice: "Soit f(x) = x³ − 3x + 1. Calculer f '(x) et dresser le tableau de variations sur ℝ.",
        correction: "f '(x) = 3x² − 3 = 3(x−1)(x+1). f ' > 0 sur ]−∞;−1[∪]1;+∞[, f ' < 0 sur ]−1;1[. f croît de −∞ à f(−1)=3, décroît jusqu'à f(1)=−1, puis croît. Maximum local 3 en −1, minimum local −1 en 1."
      },
      {
        titre: "Complexe : module et forme trigonométrique",
        classe: "Tle",
        exercice: "Écrire z = 1 + i√3 sous forme trigonométrique.",
        correction: "|z| = √(1 + 3) = 2. cos θ = 1/2 et sin θ = √3/2 ⟹ θ = π/3. Donc z = 2(cos(π/3) + i·sin(π/3)) = 2e^(iπ/3)."
      },
      {
        titre: "Intégrale simple",
        classe: "Tle",
        exercice: "Calculer I = ∫₀¹ (2x + 3) dx.",
        correction: "Primitive : F(x) = x² + 3x. I = F(1) − F(0) = 1 + 3 = 4."
      }
    ],
    sujets: [
      {
        titre: "Devoir surveillé : suites et fonctions",
        classe: "Tle · 20 points",
        exercice: "Devoir type — 2 heures.",
        questions: [
          "Suite arithmétique : u₀ = 5, r = 3. Calculer u₂₀ et S = u₀ + u₁ + ... + u₂₀.",
          "Soit g(x) = ln(x) − x + 1 sur ]0;+∞[. Étudier les variations et la limite en 0 et +∞.",
          "Résoudre dans ℂ : z² − 2z + 5 = 0.",
          "Une urne contient 5 boules rouges et 3 noires. On tire 2 boules sans remise : probabilité d'obtenir deux rouges ?"
        ],
        correction: [
          "u₂₀ = 5 + 60 = 65. S = 21 × (5 + 65)/2 = 735.",
          "g'(x) = 1/x − 1 = (1−x)/x : positive sur ]0;1[, négative après. Maximum g(1) = 0. Limites : −∞ en 0 et −∞ en +∞.",
          "Δ = 4 − 20 = −16 : z = (2 ± 4i)/2 = 1 ± 2i.",
          "P = (5/8) × (4/7) = 20/56 = 5/14 ≈ 0,357."
        ]
      }
    ],
    bepc: [],
    bacc: [
      {
        titre: "SUJET TYPE BACC — Mathématiques (série C/D)",
        classe: "Tle · Épreuve type",
        duree: "4 heures",
        bareme: "20 points",
        contenu: [
          { h3: "EXERCICE 1 — Complexes (4 pts)" },
          { p: "Le plan complexe est muni d'un repère orthonormé. On note j le nombre complexe de module 1 et d'argument π/2. Soit z = 1 + j√3." },
          { list: ["Écrire z sous forme trigonométrique", "Calculer z² et z³ sous forme trigonométrique", "En déduire la valeur de z⁵/z²", "Résoudre dans ℂ : z'² = −4"] },
          { h3: "EXERCICE 2 — Suites (5 pts)" },
          { p: "On considère u₀ = 1 et u_{n+1} = (2u_n + 3)/4 pour tout n. On pose v_n = u_n − 3/2." },
          { list: ["Montrer que (v_n) est géométrique de raison 1/2", "Exprimer v_n puis u_n en fonction de n", "Étudier la convergence de (u_n)", "Calculer la somme u₀ + ... + uₙ et sa limite"] },
          { h3: "EXERCICE 3 — Probabilités (4 pts)" },
          { p: "Un QCM comporte 5 questions, chacune avec 4 propositions dont une seule correcte. Un candidat répond au hasard à toutes les questions." },
          { list: ["Probabilité d'avoir exactement 2 bonnes réponses", "Probabilité d'avoir au moins une bonne réponse", "Espérance du nombre de bonnes réponses"] },
          { h3: "PROBLÈME — Étude de fonction (7 pts)" },
          { p: "Soit f(x) = (x² − 3x + 2)/x définie sur ]0 ; +∞[, de courbe (C)." },
          { list: ["Calculer les limites de f en 0 et +∞ ; interpréter", "Montrer que f '(x) = (x² − 2)/x² et dresser le tableau de variations", "Équation de la tangente au point d'abscisse √2", "Montrer que l'équation f(x) = 0 admet exactement deux solutions sur ]0;+∞[ et les déterminer", "Déterminer les asymptotes de (C)"] }
        ],
        correction: [
          { p: "z = 2(cos(π/3) + i sin(π/3)) car |z| = 2 et arg z = π/3. z² a pour module 4 et argument 2π/3 : z² = 4(cos(2π/3) + i sin(2π/3)) = −2 + 2i√3. z³ a pour module 8 et argument π : z³ = −8. On a z⁵/z² = z³ = −8, un réel non nul. Pour un imaginaire pur, z·j = 2e^(5iπ/6) convient. z'² = −4 ⟺ z' = ±2i." },
          { p: "v_{n+1} = u_{n+1} − 3/2 = (2u_n + 3)/4 − 3/2 = (u_n − 3/2)/2 = v_n/2 : géométrique de raison 1/2. v_n = (−1/2)(1/2)ⁿ ; u_n = 3/2 − (1/2)^{n+1}. u_n → 3/2. Somme = (n+1)(3/2) − (1 − (1/2)^{n+1}) → +∞ avec 3/2·(n+1) comme terme dominant." },
          { p: "P(2 exactement) = C(5,2)(1/4)²(3/4)³ = 10 × 9/4096 ≈ 0,0879. P(au moins 1) = 1 − (3/4)⁵ ≈ 0,7627. E = 5/4 = 1,25." },
          { p: "Limites : f → +∞ en ⁰⁺ (asymptote verticale x = 0) et f → +∞ en +∞. f '(x) = (x²−2)/x² : négative sur ]0;√2[, positive après ; minimum f(√2) = 2√2 − 3 ≈ −0,17. Tangente en √2 : horizontale, y = 2√2 − 3. Pour f(x) = 0 : f(1) = 0, donc l'équation admet la solution x = 1 (et x = 2), unique sur chaque intervalle de monotonie. Asymptote oblique : f(x) = x − 3 + 2/x, donc y = x − 3 en +∞." }
        ]
      }
    ]
  }
};

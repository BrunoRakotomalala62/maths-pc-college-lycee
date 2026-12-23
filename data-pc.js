/* ===== Contenu PHYSIQUE-CHIMIE — Collège et Lycée ===== */
const PC_DATA = {
  college: {
    lecons: [
      {
        titre: "Les états de la matière et l'eau",
        classe: "6e",
        contenu: [
          { h3: "Trois états" },
          { list: ["Solide : forme propre, volume fixe", "Liquide : prend la forme du récipient, volume fixe", "Gaz : occupe tout l'espace disponible"] },
          { h3: "Changements d'état" },
          { formula: "fusion (solide → liquide) · solidification · vaporisation · liquéfaction" },
          { box: "L'eau pure fond à 0 °C et bout à 100 °C sous la pression atmosphérique normale. Ces changements se font sans variation de température." }
        ]
      },
      {
        titre: "Masse, volume et mesures",
        classe: "5e",
        contenu: [
          { h3: "Grandeurs et unités" },
          { list: ["Masse en kilogramme (kg), mesurée avec une balance", "Volume en litre (L) ou m³, mesuré avec une éprouvette graduée", "Température en degré Celsius (°C), mesurée avec un thermomètre"] },
          { box: "Lire une éprouvette : placer l'œil au niveau du liquide et lire en bas du ménisque." }
        ]
      },
      {
        titre: "Atomes et molécules",
        classe: "4e – 3e",
        contenu: [
          { h3: "L'atome" },
          { p: "L'atome est formé d'un noyau (protons +, neutrons) entouré d'électrons (−). Il est électriquement neutre." },
          { formula: "Numéro atomique Z = nombre de protons = nombre d'électrons" },
          { h3: "Molécule" },
          { p: "Assemblage d'atomes liés par des liaisons covalentes. Exemples : H₂O, CO₂, O₂, CH₄." },
          { box: "Modèle de l'eau : 2 atomes d'hydrogène + 1 atome d'oxygène. Formule H₂O." }
        ]
      },
      {
        titre: "Masse volumique",
        classe: "4e",
        contenu: [
          { formula: "ρ = m / V" },
          { list: ["ρ en kg/m³ (ou g/cm³)", "m en kg, V en m³", "1 g/cm³ = 1000 kg/m³"] },
          { box: "Un corps flotte si ρ < ρ(eau) = 1000 kg/m³ ; il coule si ρ > 1000 kg/m³." }
        ]
      },
      {
        titre: "Circuit électrique et loi d'Ohm",
        classe: "4e – 3e",
        contenu: [
          { h3: "Loi d'Ohm" },
          { formula: "U = R × I" },
          { p: "U en volts (V), R en ohms (Ω), I en ampères (A)." },
          { h3: "Lois des circuits" },
          { list: ["Série : I est le même partout ; U se partage (additivité des tensions)", "Parallèle : U est le même ; les intensités s'additionnent", "Résistances en série : R = R₁ + R₂"] }
        ]
      },
      {
        titre: "Équations de réactions chimiques",
        classe: "3e",
        contenu: [
          { p: "Une équation bilan doit être ajustée : même nombre d'atomes de chaque élément de part et d'autre, conservation de la masse (Lavoisier)." },
          { formula: "2 H₂ + O₂ → 2 H₂O" },
          { formula: "C + O₂ → CO₂" },
          { box: "Combustion du méthane : CH₄ + 2 O₂ → CO₂ + 2 H₂O." }
        ]
      },
      {
        titre: "La lumière et la vision",
        classe: "4e",
        contenu: [
          { p: "La lumière se propage en ligne droite dans un milieu transparent et homogène." },
          { formula: "v = d / t  (vitesse = distance / temps)" },
          { list: ["Vitesse de la lumière dans le vide : c = 3×10⁸ m/s", "Vision : la lumière entre par l'œil, se forme sur la rétine", "Ombre propre et ombre portée éclipses"] }
        ]
      },
      {
        titre: "Sécurité électrique domestique",
        classe: "3e",
        contenu: [
          { list: ["Tension domestique à Madagascar : 127 V ou 220 V selon les régions — danger mortel au-delà de 24 V en milieu humide", "Disjoncteur : coupe en cas de surintensité ou de court-circuit", "Prise de terre : protège des fuites de courant", "Fusible : fond si I dépasse son calibre"] },
          { box: "Puissance électrique : P = U × I (watts)." }
        ]
      }
    ],
    exos: [
      {
        titre: "Changements d'état de l'eau",
        classe: "6e",
        exercice: "Nommer les changements d'état : (a) la glace devient eau liquide ; (b) l'eau d'une flaque disparaît au soleil ; (c) la buée sur un miroir froid.",
        correction: "(a) fusion ; (b) vaporisation (évaporation) ; (c) liquéfaction de la vapeur d'eau."
      },
      {
        titre: "Masse et volume",
        classe: "5e",
        exercice: "Une bouteille contient 1,5 L d'eau de masse 1,5 kg. Quelle est la masse d'un litre d'eau ? Et celle de 0,25 L ?",
        correction: "1 L d'eau a une masse de 1 kg. Donc 0,25 L pèse 0,25 kg = 250 g."
      },
      {
        titre: "Loi d'Ohm",
        classe: "3e",
        exercice: "Un résistor de résistance R = 220 Ω est traversé par un courant I = 0,1 A. Calculer la tension U à ses bornes, puis la puissance P dissipée.",
        correction: "U = R × I = 220 × 0,1 = 22 V. P = U × I = 22 × 0,1 = 2,2 W."
      },
      {
        titre: "Masse volumique : identification",
        classe: "4e",
        exercice: "Un solide de masse 540 g occupe un volume de 200 cm³. Calculer sa masse volumique et dire s'il flotte sur l'eau.",
        correction: "ρ = m/V = 540/200 = 2,7 g/cm³ = 2700 kg/m³. ρ > 1000 kg/m³ : le solide coule (c'est la densité de l'aluminium)."
      },
      {
        titre: "Ajuster une équation bilan",
        classe: "3e",
        exercice: "Ajuster la combustion de l'éthanol : C₂H₅OH + ... O₂ → ... CO₂ + ... H₂O.",
        correction: "C₂H₅OH + 3 O₂ → 2 CO₂ + 3 H₂O. Vérification : 2 C, 6 H, 7 O de chaque côté."
      },
      {
        titre: "Circuit série",
        classe: "4e",
        exercice: "Deux résistors R₁ = 10 Ω et R₂ = 30 Ω en série sous U = 12 V. Calculer I puis U₁ et U₂.",
        correction: "R = R₁ + R₂ = 40 Ω ; I = U/R = 12/40 = 0,3 A. U₁ = 10 × 0,3 = 3 V ; U₂ = 30 × 0,3 = 9 V. Vérification : 3 + 9 = 12 V."
      }
    ],
    sujets: [
      {
        titre: "Devoir surveillé : matière et électricité",
        classe: "6e · 40 points",
        exercice: "Devoir type — 1 heure.",
        questions: [
          "Citer les trois états de la matière et donner un exemple d'eau dans chaque état.",
          "Compléter : glace → eau liquide (…), eau liquide → vapeur (…).",
          "Citer les composants d'un circuit électrique simple et le rôle de la pile.",
          "Dans un circuit en série, que devient l'intensité si on ajoute une deuxième lampe ?"
        ],
        correction: [
          "Solide (glace), liquide (eau), gazeux (vapeur d'eau).",
          "Fusion, puis vaporisation.",
          "Générateur (pile : fournit l'énergie), fils, interrupteur, lampe.",
          "L'intensité diminue : les résistances s'ajoutent en série."
        ]
      },
      {
        titre: "Devoir surveillé : électricité et chimie",
        classe: "3e · 40 points",
        exercice: "Devoir type — 1 heure.",
        questions: [
          "Rappeler la loi d'Ohm et préciser les unités.",
          "Un résistor de 470 Ω supporte au maximum 0,05 A : peut-on le brancher sous 24 V ? Justifier par un calcul.",
          "Ajuster : Fe + O₂ → Fe₂O₃ (rouille).",
          "Un corps de masse 800 g et volume 1000 cm³ flotte-t-il ? Justifier."
        ],
        correction: [
          "U = R × I, avec U en V, R en Ω, I en A.",
          "U maximale = 470 × 0,05 = 23,5 V < 24 V : non, la tension dépasserait la limite.",
          "4 Fe + 3 O₂ → 2 Fe₂O₃.",
          "ρ = 800/1000 = 0,8 g/cm³ < 1 : le corps flotte."
        ]
      }
    ],
    bepc: [
      {
        titre: "SUJET TYPE BEPC — Physique-Chimie",
        classe: "3e · Épreuve officielle type",
        duree: "2 heures",
        bareme: "40 points",
        contenu: [
          { h3: "PARTIE A — CHIMIE (20 points)" },
          { p: "Exercice 1 (6 pts) : L'atome de carbone a pour symbole ¹²₆C." },
          { list: ["Donner la composition de son noyau et de son nuage électronique", "Établir la formule électronique et en déduire le nombre de liaisons covalentes qu'il forme", "Écrire la formule de Lewis de la molécule CO₂"] },
          { p: "Exercice 2 (8 pts) : La combustion complète du butane de la gazinière s'écrit C₄H₁₀ + ... O₂ → ... CO₂ + ... H₂O." },
          { list: ["Ajuster l'équation bilan", "Nommer les produits et le tests d'identification de chacun", "Calculer le volume d'eau formé par 580 g de butane (M butane = 58 g/mol ; l'eau formée est récupérée à l'état liquide)"] },
          { p: "Exercice 3 (6 pts) : On mélange du fer et du soufre puis on chauffe : on obtient du sulfure de fer. Ajuster Fe + S → FeS et indiquer les nombres de moles nécessaires pour obtenir 0,4 mol de FeS." },
          { h3: "PARTIE B — PHYSIQUE (20 points)" },
          { p: "Exercice 1 (10 pts) : Un chauffe-eau comporte un résistor de 22 Ω branché sous 220 V." },
          { list: ["Calculer l'intensité I du courant", "Calculer la puissance P et l'énergie consommée en 2 h (en Wh puis kWh)", "Le disjoncteur est calibré à 15 A : pourquoi ne coupe-t-il pas ?"] },
          { p: "Exercice 2 (10 pts) : Un éclair est vu puis le tonnerre entendu 3 s plus tard. La lumière est quasi instantanée, le son se déplace à 340 m/s." },
          { list: ["Calculer la distance de l'orage", "Quelle est la vitesse de la lumière dans l'air ?", "Un objet de volume 50 cm³ et masse 385 g est-il en aluminium (ρ = 2700 kg/m³) ?"] }
        ],
        correction: [
          { p: "Noyau : 6 protons et 6 neutrons ; 6 électrons. Formule électronique (K)²(L)⁴ : il lui manque 4 électrons pour l'octet, il forme 4 liaisons. CO₂ : deux doubles liaisons C=O, l'atome C partage 4 électrons." },
          { p: "C₄H₁₀ + 13/2 O₂ → 4 CO₂ + 5 H₂O (soit 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O). Produits : dioxyde de carbone (trouble de l'eau de chaux) et eau (le sulfate de cuivre anhydre passe du blanc au bleu). n(butane) = 580/58 = 10 mol, donc 5 × 10 = 50 mol d'eau, soit 50 × 18 = 900 g = 0,9 L d'eau." },
          { p: "Fe + S → FeS est déjà ajustée : il faut 0,4 mol de fer et 0,4 mol de soufre." },
          { p: "I = U/R = 220/22 = 10 A. P = UI = 2200 W ; E = P×t = 2200 × 2 = 4400 Wh = 4,4 kWh. I = 10 A < 15 A : le disjoncteur laisse passer." },
          { p: "d = v×t = 340 × 3 = 1020 m ≈ 1 km. c = 3×10⁸ m/s. ρ = 385/50 = 7,7 g/cm³ = 7700 kg/m³ ≠ 2700 : ce n'est pas de l'aluminium (proche de l'acier)." }
        ]
      }
    ],
    bacc: []
  },
  lycee: {
    lecons: [
      {
        titre: "Quantité de matière : la mole",
        classe: "2nde",
        contenu: [
          { h3: "Définition" },
          { p: "Une mole contient 6,02×10²³ entités (constante d'Avogadro N_A)." },
          { formula: "n = m / M  (quantité en mol, masse en g, masse molaire en g/mol)" },
          { box: "Exemple : n(H₂O) pour 18 g d'eau = 18/18 = 1 mol, soit environ 6×10²³ molécules." }
        ]
      },
      {
        titre: "Cinématique : mouvements",
        classe: "1re – Tle",
        contenu: [
          { h3: "Mouvement rectiligne uniforme (MRU)" },
          { formula: "v = d / t  (constante)" },
          { h3: "Mouvement rectiligne uniformément varié (MRUV)" },
          { formula: "a = Δv/Δt · v = v₀ + a·t · d = v₀t + ½at²" },
          { box: "Chute libre : a = g ≈ 9,8 m/s² dirigé vers le bas ; v = gt et h = ½gt² (sans vitesse initiale)." }
        ]
      },
      {
        titre: "Dynamique : forces et Newton",
        classe: "Tle",
        contenu: [
          { h3: "Les trois lois" },
          { list: ["1re loi (inertie) : sans force, le centre d'inertie garde sa vitesse", "2e loi : ΣF→ = m·a→", "3e loi : action−réaction"] },
          { formula: "P = m·g  (poids en N, m en kg, g ≈ 9,8 N/kg)" },
          { box: "Sur un plan incliné d'angle α : composantes du poids P·sin α (dans la pente) et P·cos α (perpendiculaire)." }
        ]
      },
      {
        titre: "Oscillations mécaniques",
        classe: "Tle",
        contenu: [
          { p: "Pendule simple de longueur L : période propre" },
          { formula: "T₀ = 2π√(L/g)" },
          { h3: "Résonance" },
          { p: "Amplitude maximale quand la fréquence de l'excitateur égale la fréquence propre de l'oscillateur." }
        ]
      },
      {
        titre: "Chimie organique : alcanes et alcènes",
        classe: "1re – Tle",
        contenu: [
          { h3: "Familles" },
          { list: ["Alcanes CₙH₂ₙ₊₂ : liaisons simples (méthane CH₄, butane C₄H₁₀)", "Alcènes CₙH₂ₙ : une double liaison C=C (éthylène C₂H₄)", "Alcools CₙH₂ₙ₊₁OH ; acides carboxyliques CₙH₂ₙ₊₁COOH"] },
          { box: "Test des alcènes : décoloration de l'eau de brome ou de la solution de permanganate (double liaison réactive)." }
        ]
      },
      {
        titre: "Acides, bases et pH",
        classe: "Tle",
        contenu: [
          { formula: "pH = −log[H₃O⁺] · [H₃O⁺] = 10^(−pH)" },
          { h3: "Réaction acide-base" },
          { p: "Acide + base → sel + eau. Neutralisation : à l'équivalence, n(acide) = n(base) pour un monoacide/monobase." },
          { formula: "Dilution : C·V = C₀·V₀" }
        ]
      },
      {
        titre: "Réactions nucléaires",
        classe: "Tle",
        contenu: [
          { h3: "Radioactivité" },
          { list: ["α : noyau d'hélium ⁴₂He émis", "β⁻ : électron émis, un neutron devient proton", "γ : rayonnement électromagnétique"] },
          { p: "Loi de décroissance : N = N₀·e^(−λt) ; demi-vie t½ = ln2/λ." },
          { box: "Énergie : E = Δm·c² (détection de défaut de masse)." }
        ]
      }
    ],
    exos: [
      {
        titre: "Mole et masse molaire",
        classe: "2nde",
        exercice: "Calculer la quantité de matière contenue dans 9 g d'eau (M(H₂O) = 18 g/mol), puis dans 44 g de CO₂ (M = 44 g/mol).",
        correction: "n(H₂O) = 9/18 = 0,5 mol. n(CO₂) = 44/44 = 1 mol."
      },
      {
        titre: "Chute libre",
        classe: "Tle",
        exercice: "Une pierre lâchée sans vitesse initiale tombe pendant 3 s (g = 10 m/s²). Calculer sa vitesse finale et la hauteur de chute.",
        correction: "v = g·t = 30 m/s. h = ½gt² = 5 × 9 = 45 m."
      },
      {
        titre: "2e loi de Newton",
        classe: "Tle",
        exercice: "Une voiture de masse 1200 kg démarre et atteint 108 km/h en 15 s (mouvement supposé uniformément accéléré). Calculer a puis la force motrice résultante.",
        correction: "108 km/h = 30 m/s ; a = Δv/Δt = 30/15 = 2 m/s². F = m·a = 1200 × 2 = 2400 N."
      },
      {
        titre: "Pendule simple",
        classe: "Tle",
        exercice: "Un pendule de longueur L = 1 m oscille où g = 9,8 m/s². Calculer sa période. Quelle longueur donnerait T = 2 s ?",
        correction: "T₀ = 2π√(1/9,8) ≈ 2 s. Inversement L = g·(T/2π)² = 9,8 × (2/6,28)² ≈ 0,994 m : le « pendule battant la seconde »."
      },
      {
        titre: "pH et dilution",
        classe: "Tle",
        exercice: "On dilue 10 fois une solution de pH = 3. Quel est le pH final ?",
        correction: "[H₃O⁺] passe de 10⁻³ à 10⁻⁴ mol/L : pH = 4. La dilution par 10 augmente le pH d'une unité (pour un acide fort)."
      }
    ],
    sujets: [
      {
        titre: "Devoir surveillé : mécanique et chimie",
        classe: "Tle · 20 points",
        exercice: "Devoir type — 2 heures.",
        questions: [
          "Un mobile part du repos avec a = 2 m/s² pendant 10 s : vitesse et distance parcourue ?",
          "Écrire la formule développée et semi-développée du propane et du propène.",
          "Calculer le pH d'une solution où [H₃O⁺] = 2,5×10⁻⁵ mol/L.",
          "Équilibrer la désintégration du radium : ²²⁶₈₈Ra → ²²²₈₆Rn + ... ?"
        ],
        correction: [
          "v = at = 20 m/s ; d = ½at² = 100 m.",
          "Propane CH₃−CH₂−CH₃ ; propène CH₂=CH−CH₃.",
          "pH = −log(2,5×10⁻⁵) ≈ 4,6.",
          "²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He (radioactivité α)."
        ]
      }
    ],
    bepc: [],
    bacc: [
      {
        titre: "SUJET TYPE BACC — Physique-Chimie",
        classe: "Tle · Épreuve type",
        duree: "4 heures",
        bareme: "20 points",
        contenu: [
          { h3: "CHIMIE (8 points) — Acide-base" },
          { p: "On dose V_a = 20 mL d'acide chlorhydrique de concentration C_a inconnue par une solution d'hydroxyde de sodium de C_b = 0,1 mol/L. L'équivalence est atteinte pour V_bE = 15 mL." },
          { list: ["Écrire l'équation de la réaction de dosage", "Définir l'équivalence", "Calculer C_a", "En déduire le pH initial si l'acide est fort"] },
          { h3: "EXERCICE 1 (6 points) — Mécanique" },
          { p: "Un solide de masse m = 2 kg glisse sur un plan horizontal sous l'action d'une force F = 10 N horizontale ; frottements négligés." },
          { list: ["Faire le bilan des forces", "Calculer l'accélération a", "Vitesse atteinte après 5 s depuis le repos", "Nature du mouvement"] },
          { h3: "EXERCICE 2 (6 points) — Oscillations et ondes" },
          { p: "Un pendule simple a pour longueur L = 2,45 m ; g = 9,8 m/s²." },
          { list: ["Calculer la période propre T₀", "Un autre pendule bat 60 oscillations en 60 s : calculer sa période et sa longueur", "Citer deux phénomènes montrant que la lumière est une onde"] }
        ],
        correction: [
          { p: "H₃O⁺ + HO⁻ → 2 H₂O. Équivalence : les réactifs ont été introduits dans les proportions stœchiométriques. À l'équivalence C_aV_a = C_bV_bE donc C_a = (0,1 × 15)/20 = 0,075 mol/L. pH = −log(0,075) ≈ 1,1." },
          { p: "Forces : poids P→ (vertical, P = 19,6 N), réaction normale R→, force F→. ΣF = F = m·a ⟹ a = 10/2 = 5 m/s². v = a·t = 25 m/s. Mouvement rectiligne uniformément accéléré." },
          { p: "T₀ = 2π√(2,45/9,8) = 2π × 0,5 = π ≈ 3,14 s. Second pendule : T = 1 s, L = g·(T/2π)² = 9,8 × 0,0253 ≈ 0,25 m. Ondes : diffraction et interférences (les fentes de Young)." }
        ]
      }
    ]
  }
};

export const ROOMS = [
  {
    id: 1,
    title: "L'Entrée du Laboratoire",
    subtitle: "La porte est verrouillée par un cadenas à 6 chiffres...",
    code: "011106",
    ambiance: "Des nombres griffonnés sur le mur semblent être des indices. Marie Curie a protégé l'accès à son laboratoire avec ses propres équations.",
    enigmes: [
      {
        id: "1A",
        label: "Énigme A",
        niveau: "moyen",
        theme: "Nombres relatifs",
        enonce: `Marie Curie note les températures de ses expériences dans son carnet.
Le matin, il fait **−8°C** dans le laboratoire.
Dans l'après-midi, la température **monte de 13°C**.
Le soir, elle **redescend de 4°C**.`,
        question: "Quelle est la température finale du laboratoire ?",
        indice: "Additionne algébriquement les trois valeurs : −8, +13, −4",
        solution: {
          calcul: "−8 + 13 − 4 = 5 − 4 = 1",
          reponse: "1°C",
          codePartiel: "01",
          explication: "On additionne les nombres relatifs : les positifs et les négatifs séparément, puis on combine."
        }
      },
      {
        id: "1B",
        label: "Énigme B",
        niveau: "moyen",
        theme: "Fractions — addition",
        enonce: `Pour préparer une solution chimique, Marie Curie mélange :
- **3/4** de litre d'acide sulfurique
- **1/6** de litre d'eau distillée`,
        question: "Quel est le volume total du mélange ? Donnez le numérateur de la fraction irréductible.",
        indice: "Trouve le dénominateur commun de 4 et 6. C'est 12.",
        solution: {
          calcul: "3/4 + 1/6 = 9/12 + 2/12 = 11/12",
          reponse: "11/12 de litre",
          codePartiel: "11",
          explication: "On réduit au même dénominateur (PPCM de 4 et 6 = 12), puis on additionne les numérateurs."
        }
      },
      {
        id: "1C",
        label: "Énigme C",
        niveau: "difficile",
        theme: "Calcul littéral — développer et réduire",
        enonce: `Marie Curie a codé une mesure dans une expression littérale pour protéger ses données.
Elle a écrit sur le tableau noir :

**A = 3(2x − 5) − (x + 4)**`,
        question: "Calculer A pour x = 5",
        indice: "Développe d'abord : 3×(2x) − 3×5 − x − 4, puis réduis les termes semblables.",
        solution: {
          calcul: "A = 6x − 15 − x − 4 = 5x − 19\nPour x = 5 : A = 25 − 19 = 6",
          reponse: "A = 6",
          codePartiel: "06",
          explication: "On développe (attention au signe − devant la parenthèse), on réduit, puis on substitue x = 5."
        }
      }
    ]
  },
  {
    id: 2,
    title: "La Salle des Mesures",
    subtitle: "« Seul celui qui connaît Pythagore passera. »",
    code: "122105",
    ambiance: "Des instruments de mesure jonchent la paillasse. Des schémas géométriques sont accrochés au mur. Une note de Marie est épinglée à la porte.",
    enigmes: [
      {
        id: "2A",
        label: "Énigme A",
        niveau: "moyen",
        theme: "Théorème de Pythagore",
        enonce: `Marie Curie a dessiné un triangle rectangle ABC dans son carnet de géométrie.
- Angle droit en **B**
- AB = **9 cm**
- AC = **15 cm**`,
        question: "Calculer la longueur BC.",
        indice: "AC est l'hypoténuse (côté opposé à l'angle droit). Utilise AC² = AB² + BC².",
        solution: {
          calcul: "AC² = AB² + BC²\n225 = 81 + BC²\nBC² = 144\nBC = √144 = 12",
          reponse: "BC = 12 cm",
          codePartiel: "12",
          explication: "L'hypoténuse est toujours le côté opposé à l'angle droit. On isole BC² puis on calcule la racine carrée."
        }
      },
      {
        id: "2B",
        label: "Énigme B",
        niveau: "moyen",
        theme: "Proportionnalité — pourcentage",
        enonce: `Dans le journal de bord du laboratoire, Marie note :
Une expérience réussit dans **35%** des essais.
Ce soir, elle a réalisé **60 essais**.`,
        question: "Combien d'essais ont réussi ?",
        indice: "35% de 60 = 35/100 × 60",
        solution: {
          calcul: "35% de 60 = 0,35 × 60 = 21",
          reponse: "21 essais",
          codePartiel: "21",
          explication: "Pour calculer un pourcentage d'une quantité, on multiplie par le pourcentage exprimé en décimal."
        }
      },
      {
        id: "2C",
        label: "Énigme C",
        niveau: "difficile",
        theme: "Réciproque de Pythagore",
        enonce: `Un technicien mesure les côtés d'une pièce triangulaire métallique :
- Premier côté : **7 cm**
- Deuxième côté : **24 cm**
- Troisième côté : **25 cm**

Marie Curie a besoin de savoir si cette pièce est bien un angle droit.`,
        question: "Ce triangle est-il rectangle ? Si oui, quel est le chiffre des unités de l'hypoténuse au carré ?",
        indice: "Vérifie si le carré du plus grand côté = somme des carrés des deux autres.",
        solution: {
          calcul: "7² + 24² = 49 + 576 = 625\n25² = 625\nÉgalité vérifiée ✓\n25² = 625 → chiffre des unités = 5",
          reponse: "Oui, rectangle. Chiffre des unités = 5",
          codePartiel: "05",
          explication: "La réciproque de Pythagore : si c² = a² + b², alors le triangle est rectangle en C."
        }
      }
    ]
  },
  {
    id: 3,
    title: "L'Atelier des Formules",
    subtitle: "Des feuilles de calculs couvrent les murs...",
    code: "070005",
    ambiance: "Une équation mystérieuse est encadrée en rouge sur le tableau. Des fioles et des symboles mathématiques se mêlent dans ce désordre calculé.",
    enigmes: [
      {
        id: "3A",
        label: "Énigme A",
        niveau: "moyen",
        theme: "Équations — résoudre",
        enonce: `Sur le tableau noir, Marie Curie a inscrit une équation en guise de mot de passe :

**3x + 7 = 28**`,
        question: "Trouver la valeur de x.",
        indice: "Isole d'abord le terme avec x : soustrait 7 des deux membres.",
        solution: {
          calcul: "3x + 7 = 28\n3x = 28 − 7 = 21\nx = 21 ÷ 3 = 7",
          reponse: "x = 7",
          codePartiel: "07",
          explication: "On résout en effectuant les mêmes opérations des deux côtés de l'égalité."
        }
      },
      {
        id: "3B",
        label: "Énigme B",
        niveau: "moyen",
        theme: "Puissances",
        enonce: `Pour noter des mesures atomiques, Marie Curie utilise les puissances de 10.
Sur une fiche de calcul, elle a écrit :

**2³ × 5² − 10²**`,
        question: "Calculer cette expression. Donner les deux derniers chiffres du résultat.",
        indice: "Calcule d'abord chaque puissance : 2³ = 8, 5² = 25, 10² = 100.",
        solution: {
          calcul: "2³ × 5² − 10² = 8 × 25 − 100 = 200 − 100 = 100",
          reponse: "100 → deux derniers chiffres : 00",
          codePartiel: "00",
          explication: "On calcule les puissances d'abord (priorités opératoires), puis la multiplication, puis la soustraction."
        }
      },
      {
        id: "3C",
        label: "Énigme C",
        niveau: "difficile",
        theme: "Équation — programme de calcul",
        enonce: `Marie Curie a verrouillé un tiroir avec un programme de calcul :

1. Choisir un nombre mystère
2. **Multiplier par 4**
3. **Soustraire 6**
4. **Multiplier le tout par 2**
5. Le résultat est **28**`,
        question: "Quel était le nombre mystère ?",
        indice: "Appelle le nombre mystère x. Traduis chaque étape en équation : 2(4x − 6) = 28",
        solution: {
          calcul: "2(4x − 6) = 28\n8x − 12 = 28\n8x = 40\nx = 5",
          reponse: "x = 5",
          codePartiel: "05",
          explication: "On traduit le programme en équation, puis on résout avec les techniques algébriques."
        }
      }
    ]
  },
  {
    id: 4,
    title: "La Bibliothèque Secrète",
    subtitle: "Des livres de sciences et des cartes géométriques...",
    code: "481202",
    ambiance: "Des ouvrages de mathématiques et de physique recouvrent les étagères. Une carte du quartier de la rue Lhomond est épinglée au mur avec des droites tracées dessus.",
    enigmes: [
      {
        id: "4A",
        label: "Énigme A",
        niveau: "moyen",
        theme: "Volume d'une pyramide",
        enonce: `Sur le bureau, un modèle réduit de pyramide en cristal.
Une étiquette indique :
- Base carrée de côté **6 cm**
- Hauteur **4 cm**`,
        question: "Quel est le volume de cette pyramide (en cm³) ? Donner les deux derniers chiffres.",
        indice: "V(pyramide) = (1/3) × Aire de la base × hauteur",
        solution: {
          calcul: "V = (1/3) × 6² × 4\nV = (1/3) × 36 × 4\nV = (1/3) × 144\nV = 48 cm³",
          reponse: "48 cm³",
          codePartiel: "48",
          explication: "Le volume d'une pyramide est un tiers du produit de l'aire de la base par la hauteur."
        }
      },
      {
        id: "4B",
        label: "Énigme B",
        niveau: "moyen",
        theme: "Théorème de Thalès",
        enonce: `Sur la carte du quartier, deux rues parallèles sont coupées par deux chemins.
Marie a annoté la configuration :
- OA = **6 cm**, OB = **8 cm**
- OA' = **9 cm**
*(A et A' sur une droite, B et B' sur une autre, les droites AA' et BB' parallèles)*`,
        question: "Calculer OB'.",
        indice: "Par Thalès : OA'/OA = OB'/OB. Isole OB'.",
        solution: {
          calcul: "OB'/OB = OA'/OA\nOB'/8 = 9/6\nOB' = 8 × (9/6)\nOB' = 8 × 1,5 = 12",
          reponse: "OB' = 12 cm",
          codePartiel: "12",
          explication: "Le théorème de Thalès donne l'égalité des rapports de longueurs dans une configuration de droites parallèles."
        }
      },
      {
        id: "4C",
        label: "Énigme C",
        niveau: "difficile",
        theme: "Probabilités",
        enonce: `Dans un sac, Marie Curie place des jetons marqués au nom de ses découvertes :
- **4 jetons rouges** marqués "Radium"
- **3 jetons bleus** marqués "Polonium"
- **3 jetons verts** marqués "Uranium"

Elle tire un jeton au hasard sans regarder.`,
        question: "Quelle est la probabilité de tirer un jeton \"Radium\" ? Donner le numérateur de la fraction irréductible.",
        indice: "Il y a 10 jetons en tout. 4 sont 'Radium'. Simplifie la fraction 4/10.",
        solution: {
          calcul: "P(Radium) = 4/10 = 2/5\nNumérateur de la fraction irréductible = 2",
          reponse: "P = 2/5, numérateur = 2",
          codePartiel: "02",
          explication: "On simplifie 4/10 en divisant numérateur et dénominateur par leur PGCD (= 2)."
        }
      }
    ]
  },
  {
    id: 5,
    title: "Le Bureau de Marie Curie",
    subtitle: "« Celui qui résoudra ces énigmes mérite mes secrets. »",
    code: "130219",
    ambiance: "Vous y êtes. Le bureau de la grande scientifique. Les carnets sont là — mais enfermés dans un dernier coffre. Une note manuscrite de Marie vous regarde.",
    enigmes: [
      {
        id: "5A",
        label: "Énigme A",
        niveau: "moyen",
        theme: "Statistiques — moyenne",
        enonce: `Dans son carnet personnel, Marie Curie a noté ses résultats aux 5 dernières évaluations de l'Académie :

**12 — 15 — 9 — 18 — 11**`,
        question: "Calculer sa moyenne.",
        indice: "Moyenne = somme de toutes les valeurs ÷ nombre de valeurs",
        solution: {
          calcul: "12 + 15 + 9 + 18 + 11 = 65\n65 ÷ 5 = 13",
          reponse: "Moyenne = 13",
          codePartiel: "13",
          explication: "La moyenne arithmétique = somme divisée par l'effectif total."
        }
      },
      {
        id: "5B",
        label: "Énigme B",
        niveau: "moyen",
        theme: "Fractions — division",
        enonce: `Pour une expérience finale, Marie Curie doit calculer un ratio de solutions.
Elle note dans son carnet :

**(3/4) ÷ (3/8)**`,
        question: "Calculer cette expression. Donner la valeur entière du résultat.",
        indice: "Diviser par une fraction = multiplier par son inverse. L'inverse de 3/8 est 8/3.",
        solution: {
          calcul: "(3/4) ÷ (3/8) = (3/4) × (8/3) = 24/12 = 2",
          reponse: "Résultat = 2",
          codePartiel: "02",
          explication: "Pour diviser par une fraction, on multiplie par son inverse (on retourne la fraction)."
        }
      },
      {
        id: "5C",
        label: "Énigme C",
        niveau: "difficile",
        theme: "Écriture scientifique",
        enonce: `Dans ses recherches sur la radioactivité, Marie Curie travaille avec des quantités infinitésimales.

La masse d'un atome de Radium est : **3,8 × 10⁻²² grammes**
Un échantillon contient : **5 × 10⁴ atomes**`,
        question: "Calculer la masse totale de l'échantillon. Donner le coefficient (le nombre avant la puissance de 10) avant simplification.",
        indice: "Multiplie les coefficients ensemble, puis les puissances de 10 ensemble : 10⁻²² × 10⁴ = 10⁻¹⁸",
        solution: {
          calcul: "3,8 × 10⁻²² × 5 × 10⁴\n= (3,8 × 5) × (10⁻²² × 10⁴)\n= 19 × 10⁻¹⁸\n= 1,9 × 10⁻¹⁷ g",
          reponse: "19 × 10⁻¹⁸ g (coefficient = 19)",
          codePartiel: "19",
          explication: "On regroupe coefficients et puissances de 10. Pour les puissances : aᵐ × aⁿ = aᵐ⁺ⁿ."
        }
      }
    ]
  }
]

export const FINAL_CODE = "PIERRE"

export const FINAL_NARRATIVE = `Les carnets s'ouvrent enfin...

Mais une lettre en tombe. C'est l'écriture de Marie Curie :

« Si vous lisez ceci, vous avez prouvé que vous méritez de connaître la vérité. 
Il n'y a pas de voleur. C'était un test.

Pierre, mon mari, avait simplement déplacé les carnets pour les protéger 
d'un vrai espion de l'Académie. Ces énigmes étaient notre code secret.

Félicitations — vous êtes désormais dignes d'être mes assistants. »

— Marie Curie, Paris, 26 décembre 1898`

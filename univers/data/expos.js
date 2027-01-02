window.EXPOS=[
 {
  "id": "xhs-dashboard",
  "cat": "01 · Dashboard · Excel",
  "titre": "Dashboard Excel - Performance Rednote",
  "resume": "Construction d'un tableau de bord Excel complet pour suivre 11 métriques quotidiennes du compte Rednote d'Engoo : KPIs, évolution temporelle et comparaison A/B de périodes.",
  "stats": [
   [
    "11",
    "Métriques / jour"
   ],
   [
    "+93,3 %",
    "Vues · 3 mois"
   ],
   [
    "A/B",
    "Comparaison A/B dynamique"
   ]
  ],
  "tags": [
   "Excel",
   "Dashboard",
   "Tableaux Croisés Dynamiques",
   "Tests A/B",
   "Suivi des KPI",
   "Formules Avancées"
  ],
  "source": "",
  "note": "⚠ J'ai repris le compte, inactif jusque-là, de 12/2024 à 02/2025 : les progressions sur 3 mois portent sur cette période. Les données du 01/10/2024 au 13/02/2025 sont réelles. Les données postérieures au 13/02/2025 sont simulées pour illustrer les fonctionnalités du dashboard.",
  "blocs": [
   {
    "type": "epilogue",
    "parts": [
     {
      "t": "Contexte & Problématique",
      "p": [
       "Aucun outil de suivi structuré pour le compte Rednote d'Engoo (groupe DMM.com). Décisions de contenu fondées sur l'intuition. Objectif : mesurer objectivement l'impact des décisions éditoriales sur 11 KPIs, en l'absence d'API publique sur Rednote et sans recourir à des solutions tierces payantes."
      ]
     },
     {
      "t": "Démarche & Méthodologie",
      "p": [
       "Classeur Excel en 3 parties :",
       "Données brutes : saisie quotidienne de 11 métriques (vues, temps de visionnage total, j'aime, enregistrements, commentaires, partages, visites du profil, nouveaux abonnés, engagement, taux d'engagement, notoriété de la marque). Mise en forme conditionnelle pour mettre en évidence les variations clés.",
       "Dashboard dynamique (TCD) : courbes temporelles par KPI.",
       "Module A/B dynamique : deux listes déroulantes pour comparer n'importe quelles deux périodes : calcul automatique des écarts en % pour chaque KPI."
      ]
     },
     {
      "t": "Résultats & Impact",
      "p": [
       "Résultats documentés via le dashboard, dont le module A/B compare deux périodes au choix sur chaque KPI. Le dashboard a réduit de 30 % le temps quotidien de consolidation et de visualisation des données, devenant l'outil de décision hebdomadaire de l'équipe."
      ]
     }
    ],
    "imgs": []
   }
  ],
  "refs": []
 },
 {
  "id": "xhs-weekly",
  "cat": "02 · Reporting · Data Storytelling",
  "titre": "Engoo – Rapport Hebdomadaire Rednote",
  "resume": "Rapport hebdomadaire du compte Rednote d'Engoo pour la semaine du 27/01 au 02/02/2025, construit à partir du dashboard Excel : 3 063 vues (+50 %), la meilleure semaine depuis le début du suivi (10/2024). La hausse suit les jours du Nouvel An chinois, et la baisse annoncée en fin de rapport s'est vérifiée la semaine suivante.",
  "stats": [
   [
    "3 063",
    "Vues · +50 % vs S-1"
   ],
   [
    "47",
    "Nouveaux abonnés · +147 %"
   ],
   [
    "5,5 %",
    "Taux d'engagement · +0,4 pt"
   ]
  ],
  "tags": [
   "Excel",
   "PowerPoint",
   "Mise en Récit des Données",
   "Reporting",
   "Suivi des KPI",
   "Rednote"
  ],
  "source": "",
  "note": "",
  "blocs": [
   {
    "type": "salle",
    "parts": [
     {
      "t": "",
      "p": []
     }
    ],
    "imgs": [
     "assets/Engoo_Weekly%20Report_FR/Diapositive1.JPG",
     "assets/Engoo_Weekly%20Report_FR/Diapositive2.JPG",
     "assets/Engoo_Weekly%20Report_FR/Diapositive3.JPG",
     "assets/Engoo_Weekly%20Report_FR/Diapositive5.JPG",
     "assets/Engoo_Weekly%20Report_FR/Diapositive6.JPG",
     "assets/Engoo_Weekly%20Report_FR/Diapositive7.JPG"
    ]
   }
  ],
  "refs": []
 },
 {
  "id": "ma-risque-politique",
  "cat": "03 · Analyse Statistique · R",
  "titre": "Risky Deals : M&A Transfrontalières & Risque Politique en Amérique Latine",
  "resume": "L'Amérique Latine attire les acquéreurs étrangers malgré une instabilité chronique. Sur 2000 – 2024, l'étude teste sous R, avec trois indices (WGI, POLCON III, FSI), si le risque politique réduit le nombre de transactions M&A transfrontalières (H1), provoque leur abandon (H2) ou fait baisser la prime (H3). Il pèse surtout sur leur aboutissement (H2 confirmée), en partie sur leur nombre (H1) ; son effet sur la prime reste non concluant (H3).",
  "stats": [
   [
    "3",
    "Hypothèses testées"
   ],
   [
    "2000 – 2024",
    "Période analysée"
   ],
   [
    "WGI · FSI · POLCON",
    "Indices politiques"
   ]
  ],
  "tags": [
   "R",
   "M&A",
   "Régression OLS",
   "Logit",
   "Finance Quantitative",
   "Risque Politique",
   "LSEG · Refinitiv"
  ],
  "source": "Sources des données : transactions, LSEG Workspace (LSEG, 2026 ; accès sous licence) et IMAA Institute (s.d.) ; risque politique, Worldwide Governance Indicators (World Bank, 2025), POLCON (Henisz, 2025) et Fragile States Index (Fund for Peace, 2025).",
  "note": "",
  "blocs": [
   {
    "type": "mur",
    "parts": [
     {
      "t": "Introduction",
      "p": [
       "L'Amérique Latine présente un paradoxe pour les acquéreurs : ses ressources naturelles et son potentiel de croissance attirent les capitaux étrangers, mais son instabilité politique chronique génère un risque difficilement quantifiable. Comment l'instabilité politique influence-t-elle concrètement les décisions M&A cross-border ?"
      ]
     },
     {
      "t": "Revue de Littérature & Hypothèses",
      "p": [
       "La relation entre instabilité politique et flux M&A cross-border s'appuie sur la théorie institutionnelle (Henisz, 2000) et sur les travaux consacrés à l'incertitude électorale (Cao, Li et Liu, 2017) : des contre-pouvoirs faibles rendent les politiques moins prévisibles et augmentent les coûts de transaction et l'incertitude de valorisation. La littérature oppose toutefois une logique de dissuasion à une logique d'opportunité, certains acquéreurs voyant dans l'instabilité un levier de négociation. Trois indices complémentaires mesurent le risque politique :",
       "WGI-PV (Worldwide Governance Indicators, Banque Mondiale) : dimension « Stabilité politique et absence de violence », notée de −2,5 à +2,5 (score élevé = pays plus stable). Mesure la perception de la stabilité politique, en moyenne annuelle sur les pays de la région.",
       "POLCON III (Political Constraint Index, Henisz) : mesure le degré de contrainte institutionnelle pesant sur l'exécutif, c'est-à-dire le nombre de contre-pouvoirs effectifs dans le système politique. Échelle de 0 à 1 : un POLCON élevé signifie une plus grande prévisibilité des politiques et un risque de retournement réduit.",
       "FSI (Fragile States Index, Fund for Peace) : mesure la fragilité de l'État sur une échelle de 0 à 120 (score élevé = État plus fragile), à travers des indicateurs sociaux, économiques et sécuritaires (cohésion sociale, inégalités, droits humains, intervention extérieure). Capte des risques d'instabilité profonde que le WGI ou POLCON ne couvrent pas.",
       "Les trois indices couvrent des dimensions distinctes du risque politique (perception de la stabilité, prévisibilité institutionnelle et fragilité structurelle) : chacun est testé séparément, ce qui permet de comparer ce que chaque dimension explique. Trois hypothèses sont testées :",
       "H1 – Volume : L'instabilité politique (WGI-PV ↓ · POLCON III ↓ · FSI ↑) réduit le nombre annuel de transactions M&A visant l'Amérique Latine.",
       "H2 – Abandon : L'instabilité politique augmente le taux d'abandon des transactions annoncées, les acquéreurs se retirant quand les conditions se dégradent en cours de processus.",
       "H3 – Prime : L'instabilité politique est associée à une prime d'acquisition plus faible : les acquéreurs paieraient moins cher pour compenser l'incertitude (Schipperus, 2025)."
      ]
     },
     {
      "t": "Méthodologie",
      "p": [
       "Unité d'analyse : l'année. Chaque indice est moyenné sur les pays de la région puis rapproché des agrégats M&A annuels, soit 8 à 35 observations selon l'indice et la variable.",
       "H1 – Volume : corrélation de Pearson (cor.test) et régression linéaire simple entre chaque indice et le nombre annuel de transactions.",
       "H2 – Abandon : corrélation de Pearson et régression logistique binomiale (GLM, lien logit) du taux d'abandon annuel (transactions abandonnées / annoncées) sur chaque indice.",
       "H3 – Prime : corrélation de Pearson et régression linéaire simple de la prime d'acquisition à 4 semaines (%) sur chaque indice.",
       "Limites : analyses bivariées et exploratoires, sans variables de contrôle (croissance du PIB, cycles des matières premières, marché mondial des M&A) : les résultats décrivent des associations, pas des liens de causalité. Les transactions abandonnées avant leur annonce n'apparaissent dans aucune base de données.",
       "Sources : LSEG Workspace / Refinitiv (LSEG, 2026) et IMAA Institute (s.d.) pour les transactions (2000 – 2024), Banque Mondiale (World Bank, 2025) pour le WGI, Henisz (2025) pour POLCON III, Fund for Peace (2025) pour le FSI (2006 – 2024). Analyses réalisées sous R. Références complètes en fin d'étude."
      ]
     }
    ],
    "imgs": []
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Résultats – Visualisations",
      "p": []
     }
    ],
    "imgs": [
     "assets/R_M%26A%20Deal%20Analysis/H1_results.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Résultats – Visualisations",
      "p": []
     }
    ],
    "imgs": [
     "assets/R_M%26A%20Deal%20Analysis/H2_results.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Résultats – Visualisations",
      "p": []
     }
    ],
    "imgs": [
     "assets/R_M%26A%20Deal%20Analysis/H3_results.webp"
    ]
   },
   {
    "type": "epilogue",
    "parts": [
     {
      "t": "",
      "p": [
       "H1 partiellement confirmée : seule la stabilité perçue (WGI-PV) est significativement liée au nombre de transactions (r = 0,545, p = 0,007) et explique environ 30 % de ses variations annuelles ; POLCON III et FSI vont dans le sens attendu sans être significatifs.",
       "H2 confirmée par les indicateurs structurels : la fragilité de l'État (FSI, r = 0,867) et la faiblesse des contre-pouvoirs (POLCON III, r = −0,512) sont associées à davantage d'abandons de transaction ; la stabilité perçue (WGI) n'a aucun effet (r = 0,002).",
       "H3 non concluante : aucune des trois relations avec la prime d'acquisition n'est significative, et leur direction contredit l'hypothèse (prime plus élevée dans les contextes plus risqués), sur des échantillons de 8 à 22 observations.",
       "Implication business : le risque politique structure les transactions plus qu'il ne les empêche : il pèse surtout sur leur aboutissement et se négocie dans les clauses (MAC, earn-out, transfert progressif de propriété) plutôt que dans le prix affiché."
      ]
     },
     {
      "t": "Défi",
      "p": [
       "Les indicateurs n'interviennent pas au même moment du processus : la stabilité perçue (WGI) accompagne le lancement des transactions (H1), tandis que la fragilité structurelle (FSI) et les contre-pouvoirs (POLCON III) pèsent sur leur aboutissement (H2). Une due diligence politique gagne donc à suivre FSI et POLCON III jusqu'à la signature, et pas seulement au moment du ciblage.",
       "La prime affichée est un mauvais thermomètre du risque politique en Amérique Latine : les actifs rares (pétrole, mines, énergie, infrastructures) gardent une prime élevée quelle que soit l'instabilité, et l'ajustement au risque passe par les clauses MAC, les earn-outs et les transferts de propriété progressifs, invisibles dans le prix annoncé.",
       "Pour les équipes M&A et les fonds, savoir gérer ce risque (structuration juridique, veille politique, expérience régionale) devient un avantage concurrentiel : ces acquéreurs accèdent à des transactions que des concurrents plus prudents abandonnent. Ces conclusions restent exploratoires (analyses bivariées, sans variables de contrôle)."
      ]
     }
    ],
    "imgs": []
   }
  ],
  "refs": [
   [
    "Cao, X., Li, Y., & Liu, X. (2017). Electoral cycles and cross-border acquisitions. Journal of Corporate Finance, 43, 271–294.",
    "https://doi.org/10.1016/j.jcorpfin.2017.01.006",
    "https://doi.org/10.1016/j.jcorpfin.2017.01.006"
   ],
   [
    "Fund for Peace. (2025). Fragile States Index 2025 annual report.",
    "https://fragilestatesindex.org",
    "https://fragilestatesindex.org"
   ],
   [
    "Henisz, W. J. (2000). The institutional environment for economic growth. Economics & Politics, 12(1), 1–31.",
    "https://doi.org/10.1111/1468-0343.00066",
    "https://doi.org/10.1111/1468-0343.00066"
   ],
   [
    "Henisz, W. J. (2025). POLCON dataset 2025 [Jeu de données]. University of Pennsylvania, Wharton School.",
    "https://mgmt.wharton.upenn.edu/faculty/heniszpolcon/polcondataset/",
    "https://mgmt.wharton.upenn.edu/faculty/heniszpolcon/polcondataset/"
   ],
   [
    "IMAA Institute. (s.d.). M&A Latin America [Jeu de données]. Institute for Mergers, Acquisitions and Alliances.",
    "https://imaa-institute.org/mergers-and-acquisitions-statistics/",
    "https://imaa-institute.org/mergers-and-acquisitions-statistics/"
   ],
   [
    "LSEG. (2026). Mergers & Acquisitions dataset [Jeu de données]. LSEG Workspace.",
    "https://www.lseg.com/en/data-analytics/products/sdc-platinum-financial-securities",
    "https://www.lseg.com/en/data-analytics/products/sdc-platinum-financial-securities"
   ],
   [
    "Schipperus, R. (2025). Country risk and acquisition premiums: Evidence from cross-border M&A [Document de travail non publié]. emlyon business school."
   ],
   [
    "World Bank. (2025). Worldwide governance indicators [Jeu de données].",
    "https://www.worldbank.org/en/publication/worldwide-governance-indicators",
    "https://www.worldbank.org/en/publication/worldwide-governance-indicators"
   ]
  ]
 },
 {
  "id": "chocolat-fmcg",
  "cat": "04 · Projet personnel · Analyse Commerciale · Python · Tableau",
  "titre": "Ventes de Chocolat — Diagnostic Commercial 2023 – 2024",
  "resume": "Diagnostic de 990 236 transactions (4 canaux, 6 pays, 2023 – 2024). Avant toute recommandation, un contrôle de cohérence : indicateurs identiques sur les 4 canaux, marges toutes à 40 %, aucun pic à Noël ni à la Saint-Valentin. Ils confirment ce que dit la description du jeu de données (des données synthétiques) : les constats décrivent le jeu de données, et chaque recommandation reste une hypothèse à valider sur des données réelles.",
  "stats": [
   [
    "25,2 M$",
    "CA 2023 – 2024"
   ],
   [
    "40 %",
    "Marge brute · 4 canaux"
   ],
   [
    "160/200",
    "SKUs pour 80 % du CA (Pareto)"
   ],
   [
    "4",
    "Alertes qualité des données"
   ]
  ],
  "tags": [
   "Intelligence Commerciale",
   "Analyse de Pareto",
   "Saisonnalité",
   "Analyse des Canaux",
   "Portefeuille de SKU",
   "Python",
   "Tableau"
  ],
  "source": "Projet personnel · Source des données : jeu de données public Kaggle « Chocolate Sales Dataset 2023 - 2024 » (Nguyen, s.d.), données synthétiques selon sa description.",
  "note": "",
  "blocs": [
   {
    "type": "mur",
    "parts": [
     {
      "t": "Contexte & Problématique",
      "p": [
       "Une entreprise de confiserie opère sur 4 canaux (Airport, Mall, Online, Retail) dans 6 pays (Canada, Royaume-Uni, USA, France, Allemagne, Australie) avec un portefeuille de 200 SKUs et 6 marques (Cadbury, Ferrero, Godiva, Hershey, Lindt, Mars). Sur 2 exercices 2023 – 2024 : 25,2 M$ de CA à 40 % de marge brute consolidée. En surface, un bilan solide. Question : où se trouvent les leviers de croissance, et ces données sont-elles assez fiables pour décider ?"
      ]
     }
    ],
    "imgs": []
   },
   {
    "type": "mur",
    "parts": [
     {
      "t": "Contrôle Qualité des Données · 4 alertes",
      "p": [
       "Canaux identiques : panier moyen (~25,50 $), unités par transaction (3,0) et marge brute (40 %) sont strictement les mêmes en Airport, Mall, Online et Retail, alors que ces canaux n'ont ni les mêmes prix ni les mêmes coûts.",
       "Marges uniformes : les 200 SKUs ont tous une marge d'environ 40 % et aucun ne dépasse 0,52 % du CA.",
       "Saisonnalité absente : l'indice reste entre 93 et 103 sur 12 mois : février est sous la moyenne et décembre la dépasse à peine, à l'inverse de tout marché de la confiserie.",
       "Marques concurrentes réunies : Cadbury, Ferrero, Godiva, Hershey, Lindt et Mars appartiennent à des groupes concurrents, pas à une seule entreprise.",
       "Conclusion : ces régularités sont typiques de données générées aléatoirement. Je présente donc les constats comme une description du jeu de données, et les recommandations comme des hypothèses à tester avant toute décision."
      ]
     }
    ],
    "imgs": []
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Diagnostic · 3 Constats à Valider",
      "p": [
       "Saisonnalité non captée : février (Saint-Valentin) est en dessous de la moyenne annuelle et décembre (Noël) ne la dépasse que de 1,6 %. Si c'était le cas sur des données réelles, l'entreprise passerait à côté des deux pics les plus porteurs de la confiserie."
      ]
     }
    ],
    "imgs": [
     "assets/Tableau_Chocolate/images/V10/constat-1-fr.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Diagnostic · 3 Constats à Valider",
      "p": [
       "Portefeuille sans produit phare : il faut 160 des 200 SKUs pour atteindre 80 % du CA, contre environ 20 % des références selon la règle de Pareto. Portefeuille sur-étendu, sans produit phare identifiable."
      ]
     }
    ],
    "imgs": [
     "assets/Tableau_Chocolate/images/V10/constat-2-fr.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Diagnostic · 3 Constats à Valider",
      "p": [
       "Canaux indifférenciés : part du CA de 19,1 % (Retail) à 29,9 % (Airport), mais une offre identique partout : ni assortiment premium en Airport, ni bundle en ligne, ni fidélisation en Retail. L'Allemagne pèse 12 % du CA, la plus faible part des 6 pays. Le poids des canaux change en revanche d'un pays à l'autre : l'Allemagne n'a aucune vente en Mall et fait 66,8 % de son CA en Airport, contre 11,6 % aux USA."
      ]
     }
    ],
    "imgs": [
     "assets/Tableau_Chocolate/images/V10/constat-3-fr.webp"
    ]
   },
   {
    "type": "epilogue",
    "parts": [
     {
      "t": "",
      "p": [
       "CA total : 25,2 M$ · Transactions : 990 236 · Unités : 2,97 M · Marge brute : 40,0 %",
       "Panier moyen (AOV) : 25,49 $ · Unités par transaction (UPT) : 3,0, identiques sur les 4 canaux",
       "Canaux : Airport 29,9 % · Mall 26,0 % · Online 25,1 % · Retail 19,1 %",
       "Pays : Canada 20 % · Royaume-Uni 18,9 % · USA 17 % · France 17 % · Australie 15 % · Allemagne 12 % (sous-pénétré)",
       "Top catégories : Praline 26,4 % · White 24,1 % · Dark 21,0 %, Milk en queue à 13 %"
      ]
     },
     {
      "t": "Recommandations Priorisées · Hypothèses à Tester",
      "p": [
       "Priorité 1, valider les données : avant d'agir, comparer ces chiffres aux données réelles de l'entreprise (marges par canal, ventes mensuelles). Sans cette étape, aucune des décisions suivantes n'est défendable.",
       "Priorité 2, les pics saisonniers : le levier le plus rapide si l'absence de pic se confirme. Tester des coffrets cadeaux et éditions limitées pour la Saint-Valentin et Noël, avec un budget trade réalloué vers le quatrième trimestre et une préparation supply chain dès octobre. Indicateur : indice de février et de décembre nettement au-dessus de 100.",
       "Priorité 3, le portefeuille : retirer les rangs 161 à 200 de la courbe de Pareto et concentrer l'espace en rayon sur quelques références héros par marque. Décision plus lourde (contrats, linéaires) : à prendre seulement après un test sur un canal.",
       "Priorité 4, la différenciation par canal : assortiment premium en Airport, bundles en ligne, fidélisation en Retail, et un diagnostic dédié à l'Allemagne (12 % du CA). Indicateur : écart de panier moyen entre canaux."
      ]
     },
     {
      "t": "Limites",
      "p": [
       "Données synthétiques (selon la description du jeu de données) : les chiffres servent à démontrer la méthode (Pareto, indice de saisonnalité, comparaison des canaux), pas à décrire une entreprise réelle. Le jeu de données ne contient ni coûts marketing ni données concurrentielles : l'impact financier des recommandations ne peut pas être chiffré ici."
      ]
     }
    ],
    "imgs": []
   }
  ],
  "refs": [
   [
    "Nguyen, T. N. (s.d.). Chocolate Sales Dataset 2023 - 2024 [Jeu de données]. Kaggle.",
    "https://www.kaggle.com/datasets/ssssws/chocolate-sales-dataset-2023-2024",
    "https://www.kaggle.com/datasets/ssssws/chocolate-sales-dataset-2023-2024"
   ]
  ]
 },
 {
  "id": "boutique-mode",
  "cat": "05 · Projet personnel · Analyse Retail · Python",
  "titre": "Boutique de Mode — Diagnostic Remises, Stock & Retours 2024 – 2025",
  "resume": "Boutique de prêt-à-porter multimarque : 12 % de CA potentiel perdu en remises, accordées sans lien avec le stock (38,5 % des articles presque épuisés sont remisés). Analyse des 2 176 SKUs pour mieux cibler remises et retours.",
  "stats": [
   [
    "25 461 $",
    "Perte en remises"
   ],
   [
    "12 %",
    "Érosion de marge"
   ],
   [
    "94",
    "Articles presque épuisés pourtant remisés"
   ],
   [
    "26 544 $",
    "Valeur des articles retournés"
   ]
  ],
  "tags": [
   "Analyse du Commerce de Détail",
   "Gestion des Stocks",
   "Optimisation des Démarques",
   "Analyse des Retours",
   "Commerce de Mode",
   "Analyse des Prix",
   "Nettoyage des Données",
   "Python",
   "pandas",
   "matplotlib"
  ],
  "source": "Projet personnel · Source des données : jeu de données public Kaggle « Retail Fashion Boutique Data Sales Analytics 2025 » (Puri, 2025), données synthétiques.",
  "note": "",
  "blocs": [
   {
    "type": "mur",
    "parts": [
     {
      "t": "Contexte & Problématique",
      "p": [
       "Boutique de prêt-à-porter multimarque (Zara, H&M, Uniqlo, Mango, Gap, Banana Republic, Ann Taylor, Forever21) : 2 176 SKUs sur 6 catégories (Outerwear, Tops, Bottoms, Dresses, Shoes, Accessories), achats de 08/2024 à 08/2025. Les remises ont érodé 25 461 $ de CA potentiel, une décote de 12 % sur 211 508 $ de valeur plein prix. Question : ces remises sont-elles accordées là où le stock doit s'écouler, et que révèlent les retours ?"
      ]
     }
    ],
    "imgs": []
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Nettoyage & Qualité des Données · Python",
      "p": [
       "Contrôle du fichier brut (2 176 lignes, 14 colonnes) en Python (pandas) : aucune ligne supprimée, chaque anomalie signalée dans une colonne dédiée.",
       "Sans anomalie : ni doublon ni valeur impossible ; le prix affiché vaut partout le prix d'origine moins la remise.",
       "Date d'achat : 1 641 articles (75,4 %) datés du 06/08/2025, dernier jour du fichier, contre 1 à 6 pour chacun des 272 autres jours : valeur par défaut probable, aucune tendance n'en est tirée.",
       "Taille : absente sur 491 lignes (dont 402 accessoires) et chaussures en tailles XS à XXL : non analysée.",
       "Note client : absente pour 362 articles (16,6 %), autant parmi les retournés que les conservés.",
       "Données synthétiques : parts presque égales partout ; les recommandations restent des hypothèses à tester."
      ]
     }
    ],
    "imgs": [
     "assets/Python_Fashion%20Boutique/charts/V2/1_data_quality_fr.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Diagnostic · 3 Constats",
      "p": [
       "Des remises sans lien avec le stock : 878 articles (40,3 %) sont remisés, de 30,1 % en moyenne et jusqu'à 59,9 %. La part d'articles remisés ne dépend pas du niveau de stock : 38,5 % des articles presque épuisés (5 unités ou moins) contre 42,8 % des articles les plus stockés (36 à 50 unités), pour une corrélation stock – remise quasi nulle (r = 0,01). À l'inverse, 252 des 443 articles à 40 unités ou plus restent au plein prix."
      ]
     }
    ],
    "imgs": [
     "assets/Python_Fashion%20Boutique/charts/V2/2_stock_markdown_fr.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Diagnostic · 3 Constats",
      "p": [
       "Une perte concentrée sur les articles chers : le quart le plus cher de l'assortiment (plus de 127,63 $) porte 41,6 % de la perte en remises (10 598 $). La remise moyenne est la plus forte sur Bottoms (−13,2 %), Dresses (−13,2 %) et Shoes (−13,0 %), la plus faible sur Outerwear (−10,8 %)."
      ]
     }
    ],
    "imgs": [
     "assets/Python_Fashion%20Boutique/charts/V2/3_markdown_loss_fr.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Diagnostic · 3 Constats",
      "p": [
       "Retours : 26 544 $ de ventes retournées : 320 articles retournés (14,7 %), surtout en Outerwear (16,2 %) et Bottoms (15,8 %) ; selon la marque, de 11,3 % (Mango) à 19,8 % (Ann Taylor). « Changed Mind » et « Size Issue » représentent 40 % des motifs. Les articles remisés ne sont ni mieux notés (2,94 contre 3,02/5) ni moins retournés (15,3 % contre 14,3 %)."
      ]
     }
    ],
    "imgs": [
     "assets/Python_Fashion%20Boutique/charts/V2/4_returns_fr.webp"
    ]
   },
   {
    "type": "epilogue",
    "parts": [
     {
      "t": "",
      "p": [
       "Perte en remises : 25 461 $ (12,0 % de 211 508 $)",
       "Articles remisés : 878 (40,3 %), remise moyenne de 30,1 %",
       "Presque épuisés mais remisés : 94 articles sur 244",
       "Remise moyenne la plus forte : Bottoms −13,2 % · Dresses −13,2 % · Shoes −13,0 %",
       "Note client moyenne : 2,99/5 · Valeur retournée : 26 544 $"
      ]
     },
     {
      "t": "Recommandations Priorisées · Hypothèses à Tester",
      "p": [
       "Priorité 1, réserver les remises au stock à écouler (constat 1) : parmi les articles à stock faible (15 unités ou moins), 270 sont remisés, pour 7 966 $ de perte, soit 31,3 % du total ; à l'inverse, les 252 articles à 40 unités ou plus encore au plein prix sont les premiers candidats à une démarque ciblée. En premier, car c'est le constat le plus net et la règle la plus simple à appliquer. Indicateur : la part d'articles remisés doit monter avec le stock (aujourd'hui 38,5 % à 0 – 5 unités contre 42,8 % à 36 – 50 unités).",
       "Priorité 2, plafonner la profondeur des remises sur les articles chers (constat 2) : le quart le plus cher de l'assortiment porte 41,6 % de la perte, et la remise moyenne est la plus forte sur Bottoms, Dresses et Shoes. En second, car sans données de ventes on ne sait pas si une remise moins profonde ralentirait l'écoulement : à tester d'abord sur une catégorie (Bottoms, par exemple). Indicateur : part de la perte portée par le quartile le plus cher et remise moyenne par catégorie.",
       "Priorité 3, réduire les retours pour changement d'avis ou problème de taille (constat 3) : 40 % des motifs, traités à faible coût par des guides de taille et des visuels portés pour Outerwear et Bottoms, les catégories les plus retournées, et un suivi des marques au taux de retour le plus élevé (Ann Taylor, 19,8 %). En dernier, car 26 544 $ est la valeur des articles retournés, pas un coût, et les tailles du jeu de données ne sont pas exploitables. Indicateur : taux de retour par catégorie et part de ces deux motifs. Remiser davantage n'est pas une piste : les articles remisés ne sont ni mieux notés ni moins retournés."
      ]
     },
     {
      "t": "Limites & Prochaine Étape",
      "p": [
       "Les données sont synthétiques et ne contiennent ni ventes ni vitesse d'écoulement : on ne sait pas si une remise a accéléré la vente d'un article. Le gain de 7 966 $ suppose donc que les articles à stock faible se seraient vendus au plein prix. Les dates d'achat ne sont pas exploitables (75,4 % au 06/08/2025) : aucune lecture saisonnière n'est possible. De même, 26 544 $ est la valeur des articles retournés, pas un coût logistique.",
       "Prochaine étape : sur des données réelles, suivre le taux d'écoulement par niveau de remise, puis tester une remise moins profonde sur une catégorie (Bottoms, par exemple) avant de généraliser."
      ]
     }
    ],
    "imgs": []
   }
  ],
  "refs": [
   [
    "Puri, P. (2025). Retail Fashion Boutique Data Sales Analytics 2025 [Jeu de données]. Kaggle.",
    "https://www.kaggle.com/datasets/pratyushpuri/retail-fashion-boutique-data-sales-analytics-2025",
    "https://www.kaggle.com/datasets/pratyushpuri/retail-fashion-boutique-data-sales-analytics-2025"
   ]
  ]
 },
 {
  "id": "sephora-powerbi",
  "cat": "06 · Projet personnel · Dashboard · Power BI",
  "titre": "Sephora — Modèle Power BI : Catalogue, Segments et Avis Clients",
  "resume": "Comment passer de deux jeux de données bruts (8 494 fiches produits et 1 094 411 avis) à un outil qui répond aux questions d'une équipe produit ? J'ai construit un modèle Power BI (préparation dans Power Query, modèle relationnel, mesures DAX) dont chaque page répond à une question, de la structure du catalogue aux thèmes des avis négatifs.",
  "stats": [
   [
    "1 094 411",
    "Avis individuels modélisés"
   ],
   [
    "8 494",
    "Fiches produits"
   ],
   [
    "4",
    "Pages, une par question"
   ],
   [
    "7",
    "Thèmes détectés dans les avis"
   ]
  ],
  "tags": [
   "Power BI",
   "DAX",
   "Power Query",
   "Modélisation des Données",
   "Analyse des Avis",
   "Segmentation Produits",
   "Sephora"
  ],
  "source": "Projet personnel · Source des données : jeu de données public Kaggle « Sephora Products and Skincare Reviews » (Inky, 2023).",
  "note": "",
  "blocs": [
   {
    "type": "mur",
    "parts": [
     {
      "t": "Contexte & Données",
      "p": [
       "Deux sources : une table produits (8 494 produits, 304 marques, prix, note, nombre d'avis, favoris, indicateurs d'exclusivité, de vente en ligne, d'édition limitée, de rupture et de nouveauté) et cinq fichiers d'avis sur les soins de la peau (1 094 411 avis : note, recommandation, type de peau, carnation, titre et texte). Question métier : comment piloter ce portefeuille ? Je l'ai découpée en quatre questions, une par page du dashboard, dans l'ordre de lecture :",
       "Que vend Sephora ?",
       "Quels produits défendre, révéler ou corriger ?",
       "Où se concentrent l'attention et la satisfaction des clientes ?",
       "Que disent les clientes des soins de la peau ?"
      ]
     },
     {
      "t": "Préparation & Modèle de Données",
      "p": [
       "Power Query : les cinq fichiers d'avis chargés depuis un dossier et réunis en une seule table, colonnes déjà présentes dans la table produits retirées, types fixés en paramètres régionaux en-US pour lire correctement décimales et dates.",
       "Thèmes des avis : titre et texte de chaque avis réunis et passés en minuscules, puis recherche de mots-clés anglais (« irritat », « burn », « breakout »… pour l'irritation ; « price », « expensive », « worth »… pour le prix) : 7 thèmes, chacun en colonne 0/1.",
       "Modèle : la table des avis reliée à la table produits (identifiant produit) et à une table calendrier créée en DAX (2008 – 2023, trimestres et saisons).",
       "DAX : colonnes calculées (segment, tranche de prix, tranche de note) et mesures (parts, médianes, note des nouveautés, part de chaque thème dans les avis sous 4★), avec filtres par catégorie, marque et produit sur chaque page."
      ]
     }
    ],
    "imgs": []
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Question 1 · Que Vend Sephora ?",
      "p": [
       "Méthode : parts calculées par mesure DAX et colonne « tranche de prix » en quatre niveaux (moins de 25 $, 25 – 50 $, 50 – 100 $, plus de 100 $).",
       "Quatre catégories font l'essentiel du catalogue : soins de la peau 28,5 %, maquillage 27,9 %, cheveux 17,2 %, parfums 16,9 % des produits.",
       "Prix moyen de 51,66 $, mais 87,26 $ pour les parfums, 60,51 $ pour les soins et 32,76 $ pour le maquillage.",
       "27,9 % d'exclusivités Sephora, 21,9 % de produits vendus uniquement en ligne.",
       "À retenir : les écarts de prix entre catégories rendent toute moyenne globale trompeuse ; chaque page suivante se lit filtrée par catégorie."
      ]
     }
    ],
    "imgs": [
     "assets/PowerBI_Sephora/sephora-powerbi-1.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Question 2 · Quels Produits Défendre, Révéler ou Corriger ?",
      "p": [
       "Méthode : colonne calculée « Segment » comparant chaque produit aux médianes du catalogue (122 avis et 4,29★, figées avec ALL), produits sans note mis à part ; nuage de points en échelle logarithmique.",
       "Hero 2 307 (27,2 %), Hidden Gems 1 801 (21,2 %), Risk 1 815 (21,4 %), Underperformers 2 293 (27,0 %), non notés 278.",
       "Hidden Gems : meilleure note (4,63) mais 30 avis médians contre 416 pour les Hero ; plus souvent vendus en ligne seulement (34,1 % contre 11,9 %), en édition limitée (11,4 % contre 1,1 %) ou en rupture (9,2 % contre 3,8 %).",
       "Risk : note moyenne de 3,99 et médiane de favoris la plus haute (29K, contre 21K pour les Hero).",
       "À retenir : la faible traction des Hidden Gems tient aussi à leur distribution ; les Risk sont très attendus et déçoivent."
      ]
     }
    ],
    "imgs": [
     "assets/PowerBI_Sephora/sephora-powerbi-2.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Question 3 · Où se Concentrent l'Attention et la Satisfaction ?",
      "p": [
       "Méthode : part des avis comparée à la part des produits pour chaque catégorie, sur les 3 685 250 avis comptés dans les fiches produits ; note moyenne par tranche de prix ; mesures séparées pour les nouveautés et les produits existants.",
       "Maquillage : 43,1 % des avis pour 27,9 % des produits. Cheveux : 9,8 % des avis pour 17,2 % des produits ; parfums : 9,7 % pour 16,9 %.",
       "25,7 % des produits notés sous 4★.",
       "Note de 4,08 sous 25 $ contre 4,27 au-delà de 100 $ ; nouveautés à 4,40 contre 4,18 pour les produits existants.",
       "À retenir : le volume d'avis ne suit pas le poids des catégories ; en cheveux et en parfums, des notes calculées sur peu d'avis sont moins fiables."
      ]
     }
    ],
    "imgs": [
     "assets/PowerBI_Sephora/sephora-powerbi-3.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Question 4 · Que Disent les Clientes des Soins de la Peau ?",
      "p": [
       "Méthode : part de chaque thème calculée deux fois, sur l'ensemble des avis puis sur les seuls avis sous 4★ ; l'écart entre les deux montre ce qui pèse dans une mauvaise note.",
       "84,0 % des avis recommandent le produit, 17,9 % sont notés sous 4★.",
       "Dans les avis sous 4★ : irritation 24,1 % (19,4 % sur l'ensemble), rapport qualité-prix 23,0 % (15,9 %), hydratation 37,3 % (44,9 %).",
       "À retenir : tolérance et prix ressortent dans les avis négatifs. Une détection par mots-clés compte une mention, pas une plainte : à confirmer par la lecture d'un échantillon d'avis."
      ]
     }
    ],
    "imgs": [
     "assets/PowerBI_Sephora/sephora-powerbi-4.webp"
    ]
   },
   {
    "type": "epilogue",
    "parts": [
     {
      "t": "Recommandations Priorisées",
      "p": [
       "Priorité 1, les 1 815 produits Risk (questions 2 et 4) : beaucoup d'avis, donc une note faible vue par beaucoup de clientes. Filtrer le dashboard sur ce segment, lire en premier les avis sous 4★ des références les plus commentées (en soins, ceux qui citent l'irritation ou le prix), puis décider reformulation, fiche produit ou déréférencement. Indicateur : note moyenne du segment.",
       "Priorité 2, les 1 801 Hidden Gems (question 2) : déjà les mieux notés (4,63), sans reformulation nécessaire. Corriger d'abord la disponibilité (vente en ligne seule, ruptures), puis tester une mise en avant sur un échantillon face à un groupe témoin. Indicateur : nouveaux avis par produit.",
       "Priorité 3, les avis manquants (questions 2 et 3) : les 278 produits non notés, puis les catégories peu commentées (cheveux, parfums), par un programme de collecte d'avis. Indicateur : avis par produit dans ces catégories.",
       "À ne pas faire : déréférencer les 2 293 Underperformers sur la seule base des avis, sans ventes ni marge."
      ]
     },
     {
      "t": "Limites & Prochaine Étape",
      "p": [
       "Une BCG adaptée : volume d'avis et note remplacent croissance du marché et part de marché ; les seuils sont des médianes, pas des seuils métier.",
       "Avis détaillés pour les soins seulement : les 1 094 411 avis ne couvrent que la catégorie Skincare ; les autres pages utilisent le nombre d'avis par produit (3 685 250).",
       "Pas de ventes : le volume d'avis n'est qu'un indicateur indirect de la demande.",
       "Mots-clés en anglais : une liste fixe manque les formulations absentes et ne distingue pas une négation (« no irritation »).",
       "Prochaine étape : relier une table de ventes et de marge par produit au modèle existant, puis suivre la note des segments Risk et Hidden Gems par trimestre grâce à la table calendrier."
      ]
     }
    ],
    "imgs": []
   }
  ],
  "refs": [
   [
    "Inky, N. (2023). Sephora Products and Skincare Reviews [Jeu de données]. Kaggle.",
    "https://www.kaggle.com/datasets/nadyinky/sephora-products-and-skincare-reviews",
    "https://www.kaggle.com/datasets/nadyinky/sephora-products-and-skincare-reviews"
   ]
  ]
 }
];

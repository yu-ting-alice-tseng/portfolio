/* Page Data : contenu de data.html (français). Mêmes identifiants et même ordre dans univers.en.js. */
window.nb = s => String(s).replace(/(\d) (?=\d{3}\b)/g, '$1\u00a0').replace(/(\d) (%|€|\$|M\$)/g, '$1\u00a0$2').replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
window.EXPO_DE = { 'd-dash':'xhs-dashboard', 'd-weekly':'xhs-weekly', 'd-risque':'ma-risque-politique', 'd-chocolat':'chocolat-fmcg', 'd-mode':'boutique-mode', 'd-sephora':'sephora-powerbi' };
window.EXPO_EXTRA = {};
window.UNIVERS = {
  soleil: { id: 'contact', court: 'Yu‑Ting Tseng', titre: 'Entrons en Contact',
    texte: "Étudiante en Master en Gestion (Programme Grande École) à emlyon, je m'appuie sur Excel (TOSA 950/1000), Python, R, SQL, Power BI et Tableau pour transformer des données brutes en tableaux de bord lisibles, vérifier des hypothèses par des méthodes quantitatives et traduire les chiffres en recommandations concrètes.",
    contact: [['Basée à', 'Paris, France'], ['Disponible à partir de', '09/2027 (alternance)'],
      ['Email', 'yuting.alice.tseng@gmail.com', 'mailto:yuting.alice.tseng@gmail.com'],
      ['LinkedIn', 'yu-ting-tseng-emlyon', 'https://www.linkedin.com/in/yu-ting-tseng-emlyon'],
      ['CV', 'Télécharger le CV (PDF)', 'assets/cv/CV_Yu-Ting_Tseng_Data_FR.pdf']] },
  profil: [
    ['Formation', ['Master en Gestion, emlyon', 'education/emlyon'], ['Échange en Science Politique, Paris 1', 'education/paris1']],
    ['Expérience', ['Traffic Manager, leboncoin', 'experience/leboncoin'], ['Assistante Marketing Digital, KPN', 'experience/kpn']],
    ['Outils', ['Python, R, SQL', 'skills/c-data'], ['Power BI, Tableau, Excel', 'skills/c-data']],
    ['Disponible', ['09/2027, en alternance', 'contact']]
  ],
  galaxies: [
  { id: 'experiences', nom: 'Expériences Professionnelles', court: 'Expériences', desc: 'Analyse de données, tableaux de bord et études de marché.',
    items: [
    { id: 'leboncoin', court: 'leboncoin', apercu: 'Traffic Manager', titre: 'Traffic Manager', org: 'leboncoin, Adevinta · Régie publicitaire', dates: '07/2026 – 01/2027', lieu: 'Paris · France',
      stats: [['20+', 'campagnes suivies simultanément']],
      puces: ['Consolidation des données de diffusion pour suivre la performance des campagnes face aux objectifs contractuels.',
        "Rapports de diffusion dès le lancement, puis bilans détaillés fondés sur l'analyse des KPI.",
        'Restitution des résultats au pôle commercial, aux clients et à la régie.'] },
    { id: 'kpn', court: 'KPN', apercu: 'Assistante Marketing Digital', titre: 'Assistante Marketing Digital', org: 'KPN · Agence de marketing digital', dates: '01/2025 – 06/2025', lieu: 'Taipei · Taïwan',
      stats: [['5 – 10 min', 'gagnées par client chaque semaine'], ['+9,5 %', 'CTR'], ['+5,1 %', 'CVR']],
      puces: ['Scripts Python de consolidation des données de reporting client, supprimant des tâches répétitives.',
        "Recherche quantitative sur les leviers de performance digitale, synthétisée en recommandations stratégiques pour l'équipe.",
        'Suivi des KPI (trafic, CTR, conversions) via Google Analytics et Search Console.'] },
    { id: 'engoo', court: 'Engoo', apercu: 'Assistante Marketing', titre: 'Assistante Marketing', org: 'Engoo, DMM.com · Plateforme mondiale de cours de langue', dates: '10/2024 – 02/2025', lieu: 'Taipei · Taïwan',
      stats: [['11', 'métriques quotidiennes'], ['−30 %', 'de temps de reporting quotidien'], ['+93,3 %', 'vues']],
      puces: ['Dashboard Excel dynamique : comparaison A/B de deux périodes et visualisation des KPI.',
        'Analyses de marché et veille concurrentielle sur le segment du chinois simplifié (Rednote).'],
      oeuvres: [['', '', '#xhs-dashboard'], ['', '', '#xhs-weekly']] },
    { id: 'enseignement', court: 'NCCU · Enseignement', apercu: "Assistante d'Enseignement", titre: "Assistante d'Enseignement", org: 'Faculté de Banque et Finance Internationale, NCCU', dates: '07/2023 – 12/2023 · 07/2024 – 04/2025', lieu: 'Taipei · Taïwan',
      stats: [['9', 'cours coordonnés']],
      puces: ['Coordination logistique des cours et interface entre étudiants, enseignants et partenaires.',
        "Organisation d'événements (conférences thématiques, sessions de networking) : communication et accueil des intervenants externes."] },
    { id: 'recherche', court: 'NCCU · Recherche', apercu: 'Assistante de Recherche', titre: 'Assistante de Recherche', org: 'Institut des Relations Internationales, NCCU', dates: '06/2023 – 12/2023', lieu: 'Taipei · Taïwan',
      puces: ["Analyse d'enjeux macroéconomiques par une double approche quantitative et qualitative (R, Excel).",
        "Encadrement de 3 à 4 personnes par projet pour l'organisation de séminaires, conférences et camps d'été."] }
    ] },
  { id: 'portfolio', nom: 'Portfolio', court: 'Portfolio', desc: 'Suivi de la performance, diagnostics et tests d\'hypothèses.',
    items: [
    { id: 'd-dash', outils: ['Excel', 'Tableaux Croisés Dynamiques', 'Tests A/B'], court: 'Engoo · Dashboard Rednote', image: 'assets/covers/engoo-dashboard.webp' },
    { id: 'd-weekly', outils: ['PowerPoint', 'Excel', 'Mise en Récit des Données'], court: 'Engoo · Rapport Hebdomadaire', image: 'assets/covers/engoo-weekly.webp' },
    { id: 'd-risque', outils: ['R', 'Régression OLS', 'Logit'], court: 'Risky Deals · Amérique Latine' },
    { id: 'd-chocolat', outils: ['Python', 'Tableau', 'Analyse de Pareto'], court: 'Ventes de Chocolat' },
    { id: 'd-mode', outils: ['Python', 'pandas', 'matplotlib'], court: 'Boutique de Mode' },
    { id: 'd-sephora', outils: ['Power BI', 'DAX', 'Power Query'], court: 'Sephora · Modèle Power BI' }
    ] },
  { id: 'formation', nom: 'Formation Académique', court: 'Formation', desc: 'Statistiques, programmation et gestion, entre Taipei, Paris et Lyon.',
    items: [
    { id: 'emlyon', court: 'emlyon business school', apercu: 'Master en Gestion (Programme Grande École)', titre: 'Master en Gestion (Programme Grande École)', org: 'emlyon business school', dates: '09/2025 – Présent', lieu: 'Lyon, France',
      stats: [['4,0/4,0', 'GPA']],
      groupes: [['Statut', 'Année de césure (2026 – 2027), puis M2'], ['Cours pertinents', "Introduction aux Statistiques · Atelier Excel · Conformité des Données d'Entreprise · Transformations"]] },
    { id: 'nccu', court: 'NCCU', apercu: 'Bachelor en Français & Diplomatie', titre: 'Bachelor en Français & Diplomatie', org: 'Université Nationale Chengchi (NCCU)', dates: '09/2020 – 06/2025', lieu: 'Taipei, Taïwan',
      stats: [['3,99/4,0', 'GPA'], ['Top 7 %', 'Classement']],
      groupes: [['Mineure', 'Économie'], ['Distinction', 'Certificate of Excellence (Top 5 % GPA) – 2021, 2023'], ['Cours pertinents', 'Analyse de données & Programmation (VBA & Access) · Programmation 101 (Python) · Méthodes de recherche (R & Statistiques) · Études de marché (R, Decanter AI)']] },
    { id: 'paris1', court: 'Paris 1 Panthéon-Sorbonne', apercu: "Programme d'Échange en Science Politique", titre: "Programme d'Échange en Science Politique", org: 'Université Paris 1 Panthéon-Sorbonne', dates: '01/2024 – 06/2024', lieu: 'Paris, France' }
    ] },
  { id: 'competences', nom: 'Compétences', court: 'Compétences', desc: 'Langages de programmation, outils, méthodes quantitatives et études de marché.',
    items: [
    { id: 'c-data', court: 'Data & Analytics', titre: 'Data & Analytics',
      groupes: [['Langages & Requêtes', 'Python · R · SQL'], ['Dashboards & Visualisation', 'Excel - TOSA 950/1000 · Power BI · Tableau'],
        ['Méthodes Quantitatives', 'Statistiques & Méthodes Quantitatives · Tests A/B'], ['Méthodes Qualitatives & Analyse', 'Segmentation Client · Suivi des KPI & Reporting · Études de Marché']] },
    { id: 'c-cons', court: 'Consulting & Stratégie', titre: 'Consulting & Stratégie',
      groupes: [['Stratégie & Planification', 'Études de Marché'], ['Analyse Stratégique', 'SWOT, PESTEL, Porter · Benchmarking Concurrentiel']] },
    { id: 'c-lang', court: 'Langues', titre: 'Langues',
      groupes: [['Mandarin', 'Langue Maternelle'], ['Français', 'DALF C1'], ['Anglais', 'IELTS 8.0 (C1)'], ['Japonais', 'JLPT N1']] },
    { id: 'c-ia', court: 'Outils IA', titre: 'Outils IA', groupes: [['Outils IA', 'ChatGPT · Claude · Gemini · Vibe Coding']] },
    { id: 'c-bur', court: 'Suite Bureautique', titre: 'Suite Bureautique', groupes: [['Suite Bureautique', 'Microsoft Office (Word, Excel, PowerPoint) · Google Suite · Notion · Slack · Monday']] }
    ] },
  { id: 'associations', nom: 'Bénévolat & Engagement', court: 'Bénévolat', desc: "Des initiatives centrées sur l'éducation, l'international et l'impact social.",
    items: [
    { id: 'restos', court: 'Restos du Cœur', apercu: 'Bénévole', titre: 'Bénévole', org: 'Les Restos du Cœur · Association humanitaire', dates: '10/2025 – 06/2026', lieu: 'Lyon, France',
      puces: ['Distribution alimentaire et accueil de bénéficiaires en situation de précarité.', 'Tri et conditionnement des denrées alimentaires.'] },
    { id: 'usr', court: 'University Social Responsibility', apercu: 'Volontaire', titre: 'Volontaire, University Social Responsibility', org: 'Office of University Responsibility, NCCU', dates: '09/2024 – 06/2025', lieu: 'Taipei · Taïwan',
      puces: ["Accompagnement d'élèves issus de familles transnationales dans l'apprentissage de la langue et l'intégration culturelle."] },
    { id: 'nuit', court: 'Nuit des Idées 2023', apercu: 'Déléguée', titre: 'Déléguée, Nuit des Idées 2023', org: 'Bureau Français de Taipei, Institut Français & Département de la Culture de Taipei', dates: '12/2023', lieu: 'Taipei · Taïwan',
      stats: [['350+', 'participants']], puces: ['Présentation de points de vue sur des sujets de durabilité, en français et en chinois.'] },
    { id: 'compagnonnage', court: 'Compagnonnage Linguistique', apercu: 'Volontaire', titre: 'Volontaire, Compagnonnage Linguistique', org: "Centre d'excellence de Chinois à Taïwan", dates: '09/2023 – 06/2025', lieu: 'Taipei · Taïwan',
      puces: ["Facilitation de l'immersion linguistique et culturelle d'étudiants américains via des événements et visites."] },
    { id: 'buddy', court: 'Buddy Program', apercu: 'Étudiante-Référente', titre: 'Étudiante-Référente, Buddy Program', org: 'Direction des Relations Internationales, NCCU', dates: '09/2023 – 01/2025', lieu: 'Taipei · Taïwan',
      stats: [['3', 'étudiants en échange accompagnés']], puces: ['Accompagnement dans leur vie quotidienne à Taïwan (France, États-Unis, Corée du Sud).'] }
    ] }
  ]
};

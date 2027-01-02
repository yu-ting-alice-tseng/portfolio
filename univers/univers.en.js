/* Version anglaise de univers.js : mêmes identifiants, mêmes adresses, même ordre. Toute modification se fait dans les deux fichiers. */
(() => {
const pf = h => 'portfolio-marketing.html' + h;
const AS = 'Analytics & Strategy', CA = 'Creative & Activation';

window.UNIVERS_EN = {
  soleil: {
    id: 'contact', titre: "Let's Connect", photo: 'assets/profile.webp',
    texte: 'A Master in Management student (Grande École Programme) at emlyon, I bring analysis and creativity together: I read audience data to steer content, design visuals and campaigns suited to each channel and measure every action to refine it.',
    contact: [['Based in', 'Paris, France'], ['Available from', '09/2027 (work-study, “alternance”)'],
      ['Email', 'yuting.alice.tseng@gmail.com', 'mailto:yuting.alice.tseng@gmail.com'],
      ['LinkedIn', 'yu-ting-tseng-emlyon', 'https://www.linkedin.com/in/yu-ting-tseng-emlyon'],
      ['CV', 'Download CV (PDF)', 'assets/cv/CV_Yu-Ting_Tseng_Marketing_EN.pdf']]
  },
  profil: [
    ['Education', ['Master in Management, emlyon', 'education/emlyon'], ['Political Science Exchange, Paris 1', 'education/paris1']],
    ['Experience', ['Traffic Manager, leboncoin', 'experience/leboncoin'], ['Research Assistant, NCCU', 'experience/recherche']],
    ['Available', ['09/2027, work-study (“alternance”)', 'contact']]
  ],
  galaxies: [
  { id: 'experiences', nom: 'Professional Experience', court: 'Experience',
    desc: 'Social media, performance marketing, content creation and community engagement.',
    items: [
    { id: 'leboncoin', apercu: 'Traffic Manager', court: 'leboncoin', chiffre: '20+', legende: 'concurrent display campaigns',
      titre: 'Traffic Manager', org: 'leboncoin, Adevinta · Advertising sales house', dates: '07/2026 – 01/2027', lieu: 'Paris · France',
      puces: ['Launch multi-format display campaigns in ad serving tools and optimise their delivery to meet and exceed contractual objectives.',
        'Build delivery reports and detailed end-of-campaign reviews with KPI analysis.',
        'Act as the interface between the sales team, clients and the sales house.'] },
    { id: 'kpn', apercu: 'Digital Marketing Assistant', court: 'KPN', chiffre: '+9.5%', legende: 'CTR on Meta and Google',
      titre: 'Digital Marketing Assistant', org: 'KPN · Digital marketing agency', dates: '01/2025 – 06/2025', lieu: 'Taipei · Taiwan',
      stats: [['+9.5%', 'CTR on Meta and Google'], ['+5.1%', 'Conversion rate'], ['10+', "Articles in Google's Top 10"]],
      puces: ['Managed Meta and Google campaigns through reporting and A/B testing.',
        "Studied Google ranking factors with statistical regressions to refine the agency's SEO strategy.",
        'Automated client reporting with Python, saving 5 to 10 minutes per client every week.'] },
    { id: 'engoo', apercu: 'Marketing Assistant', court: 'Engoo', chiffre: '+93.3%', legende: 'views on Rednote',
      titre: 'Marketing Assistant', org: 'Engoo, DMM.com · Global language learning platform', dates: '10/2024 – 02/2025', lieu: 'Taipei · Taiwan',
      stats: [['+93.3%', 'Views'], ['+69.7%', 'Followers'], ['+89.1%', 'Interactions']],
      puces: ['Built dynamic Excel dashboards, cutting data processing time by 30%.',
        'Created Rednote content grounded in trend monitoring, market analysis and competitive intelligence.',
        'Coordinated localisation with the content team to keep the brand image consistent internationally.'],
      oeuvres: [['', '', pf('#engoo-dashboard')], ['', '', pf('#engoo-weekly')]] },
    { id: 'enseignement', apercu: 'Teaching Assistant', court: 'NCCU · Teaching', chiffre: '9', legende: 'courses coordinated',
      titre: 'Teaching Assistant', org: 'College of Global Banking and Finance, NCCU', dates: '07/2023 – 12/2023 · 07/2024 – 04/2025', lieu: 'Taipei · Taiwan',
      puces: ['Coordinated the operational logistics of 9 courses and served as the interface between demanding stakeholders.',
        'Organised events (thematic conferences, networking sessions), handling communication flow and vendors.'] },
    { id: 'recherche', apercu: 'Research Assistant', court: 'NCCU · Research', chiffre: '3 – 4', legende: 'people per team led',
      titre: 'Research Assistant', org: 'Institute of International Relations, NCCU', dates: '06/2023 – 12/2023', lieu: 'Taipei · Taiwan',
      puces: ['Led teams of 3 to 4 people to organise seminars, conferences and summer camps.',
        'Summarised complex analyses and visualised data in PowerPoint to formulate strategic recommendations.'] },
    { id: 'sora', apercu: 'Co-Founder', court: 'Sora Education', chiffre: '€3,250', legende: 'net profit, 5 summer camps',
      titre: 'Co-Founder (Entrepreneurial Project)', org: 'Sora Education · Foreign language and soft skills courses for children during school holidays', dates: '02/2022 – 08/2022', lieu: 'Hsinchu & Taichung · Taiwan',
      stats: [['5', 'Camps organised'], ['€3,250', 'Net profit generated']],
      puces: ['Organised five one-week summer camps with two partners, built the business plan, managed finances and conducted market research to refine the courses and the marketing strategy.'],
      lien: ['', pf('#sora-education')] }
    ] },
  { id: 'portfolio', nom: 'Portfolio', court: 'Portfolio', desc: 'Two families, Analytics & Strategy and Creative & Activation.',
    items: [
    { id: 'p-dash', cat: AS, outils: ['Excel', 'A/B Testing', 'KPI Tracking'], court: 'Engoo · Rednote Dashboard', chiffre: '+93.3%', legende: 'views over 3 months',
      titre: 'Engoo · Rednote Dashboard', sur: '01 · Dashboard · Social Analytics', image: 'assets/covers/engoo-dashboard-en.webp' },
    { id: 'p-weekly', cat: AS, outils: ['PowerPoint', 'Reporting'], court: 'Engoo · Weekly Report', chiffre: '', legende: 'reporting · data storytelling',
      titre: 'Engoo · Weekly Report', sur: '02 · Reporting · Data Storytelling', image: 'assets/covers/engoo-weekly-en.webp' },
    { id: 'p-yolo', cat: CA, outils: ['Canva', 'Adobe Illustrator', 'Art Direction'], court: 'AIESEC · YOLO Camp', chiffre: '+53.7%', legende: 'above the budget target',
      titre: 'AIESEC · YOLO International Camp', sur: '03 · Campaign · Art Direction · Design', image: 'assets/covers/aiesec-yolo.webp' },
    { id: 'p-sora', cat: AS, outils: ['Market Research', 'Benchmarking', 'Pricing Strategy'], court: 'Sora · Market Research', chiffre: '€3,250', legende: 'net profit, 5 summer camps',
      titre: 'Sora Education · Market Research', sur: '04 · Entrepreneurship · Benchmarking · Pricing', image: 'assets/covers/sora-education-en.webp' },
    { id: 'p-guzheng', cat: CA, outils: ['Facebook', 'Community Management', 'Visual Design'], court: 'Guzheng Club · Facebook', chiffre: '100%', legende: 'places filled at every recruitment',
      titre: 'NCCU Guzheng Club · Facebook Page', sur: '05 · Community Management · Design', image: 'assets/covers/guzheng-facebook.webp' },
    { id: 'p-sephora', cat: AS, outils: ['Power BI', 'DAX', 'Python'], court: 'Sephora · Product Intelligence', chiffre: '8,494', legende: 'products analysed',
      titre: 'Sephora · Product Intelligence', sur: '06 · Personal project · Portfolio Analysis · Power BI', image: 'assets/covers/sephora-matrice-en.webp' },
    { id: 'p-beaute', cat: AS, outils: ['Python', 'pandas', 'Customer Segmentation'], court: 'Maison Beauté · Customer Diagnostic', chiffre: '2,058', legende: 'customers analysed',
      titre: 'Maison Beauté · Customer Diagnostic', sur: '07 · Personal project · Segmentation · Campaigns', image: 'assets/covers/maison-beaute-en.webp' },
    { id: 'p-penwards', cat: CA, outils: ['Visual Design'], court: 'Penwards 2024 Poster', chiffre: '', legende: 'poster · personal project',
      titre: 'Poster - Penwards 2024 Theme', sur: 'Design · Poster · Personal project', image: 'assets/penwards-design-award.webp' }
    ] },
  { id: 'formation', nom: 'Academic Background', court: 'Education', desc: 'Three schools, three cities, two continents.',
    items: [
    { id: 'emlyon', apercu: 'Master in Management (Grande École Programme)', court: 'emlyon business school', chiffre: 'GPA 4.0/4.0', legende: '09/2025 – Present · Lyon',
      titre: 'Master in Management (Grande École Programme)', org: 'emlyon business school', dates: '09/2025 – Present', lieu: 'Lyon, France',
      stats: [['4.0/4.0', 'GPA']],
      groupes: [['Status', 'Gap year (2026 – 2027), then M2'], ['Relevant courses', 'Marketing · Strategic Management · Negotiation & Sales · Corporate Social Responsibility']] },
    { id: 'nccu', apercu: 'Bachelor in French & Diplomacy', court: 'NCCU', chiffre: 'GPA 3.99/4.0 · Top 7%', legende: '09/2020 – 06/2025 · Taipei',
      titre: 'Bachelor in French & Diplomacy', org: 'National Chengchi University (NCCU)', dates: '09/2020 – 06/2025', lieu: 'Taipei, Taiwan',
      stats: [['3.99/4.0', 'GPA'], ['Top 7%', 'Ranking']],
      groupes: [['Minor', 'Economics'], ['Distinction', 'Certificate of Excellence (Top 5% GPA) – 2021, 2023'], ['Relevant courses', 'Marketing Research (R, Decanter AI) · Management']] },
    { id: 'paris1', apercu: 'Exchange Programme in Political Science', court: 'Paris 1 Panthéon-Sorbonne', chiffre: '', legende: '01/2024 – 06/2024 · Paris',
      titre: 'Exchange Programme in Political Science', org: 'Université Paris 1 Panthéon-Sorbonne', dates: '01/2024 – 06/2024', lieu: 'Paris, France' }
    ] },
  { id: 'competences', nom: 'Skills', court: 'Skills', desc: 'Digital marketing, content creation, data tools and AI for marketing.',
    items: [
    { id: 'c-mkt', court: 'Marketing', titre: 'Marketing',
      groupes: [['Strategy', 'Competitive Intelligence · Benchmarking · Market Research · Positioning · Campaign Planning'],
        ['Content', 'Content Strategy · Content Writing & Visual Design'],
        ['Search Engine Optimization (SEO)', 'Technical SEO · On-Page SEO · Off-Page SEO · Keyword Research'],
        ['SEO Tools', 'Semrush · Ahrefs · Screaming Frog · Similarweb · Google Trends · Google Search Console'],
        ['SEA', 'Google Ads · Google Keyword Planner'],
        ['SMM', 'Meta Ads · Meta Business Suite · Rednote'],
        ['Display & AdOps', 'Xandr · Google Ad Manager'],
        ['Data Analytics & Marketing Tech', 'Google Analytics 4 · Marketing Automation · Python · A/B Testing'],
        ['Events & Coordination', 'Event Management · Hosting & Facilitation · Vendor Coordination']] },
    { id: 'c-data', court: 'Data & Analytics', titre: 'Data, Reporting & Automation',
      groupes: [['Data, Reporting & Automation', 'Excel - TOSA 950/1000 · Power BI · Statistics & Quantitative Methods'], ['Languages & Queries', 'Python · R']] },
    { id: 'c-crea', court: 'Creative Tools', titre: 'Creative Tools',
      groupes: [['Graphic Design', 'Canva · Figma · Adobe Illustrator · Adobe Photoshop · Blender'], ['Video Editing', 'CapCut']] },
    { id: 'c-ia', court: 'AI & Digital', titre: 'AI Tools',
      groupes: [['Artificial Intelligence', 'ChatGPT · Claude · Gemini · Vibe Coding'], ['Web Development', 'HTML · CSS']] },
    { id: 'c-bur', court: 'Office Suite', titre: 'Office Suite',
      groupes: [['Office Suite', 'Microsoft Office (Word · Excel · PowerPoint) · Google Suite · Notion · Slack · Monday']] },
    { id: 'c-lang', court: 'Languages', titre: 'Languages',
      groupes: [['Mandarin', 'Native Language'], ['French', 'DALF C1'], ['English', 'IELTS 8.0 (C1)'], ['Japanese', 'JLPT N1']] }
    ] },
  { id: 'associations', nom: 'Extracurricular Activities', court: 'Extracurricular', desc: 'Clubs, associations and volunteering, alongside my studies.',
    items: [
    { id: 'aiesec', apercu: 'Marketing Project Leader', court: 'AIESEC', chiffre: '+53.7%', legende: 'above the budget target',
      titre: 'Marketing Project Leader & Member of the Incoming Volunteer Department', org: 'AIESEC in NCCU · International leadership development organisation', dates: '09/2024 – 06/2025', lieu: 'Taipei · Taiwan',
      stats: [['15', 'Volunteers recruited'], ['60+', 'Participants'], ['+53.7%', 'Above target']],
      puces: ['Led a marketing team of four to recruit 15 volunteers and 60+ participants for an English camp, exceeding the budget target by 53.7%.',
        'Collaborated with local and international partners on volunteer programmes.'],
      oeuvres: [['', '', pf('#aiesec-yolo')]] },
    { id: 'guzheng', apercu: 'Marketing & Membership Director', court: 'Guzheng Club', chiffre: '100%', legende: 'places filled at every recruitment',
      titre: 'Marketing & Membership Director', org: 'Guzheng (Chinese Zither) Club, NCCU', dates: '02/2023 – 01/2024', lieu: 'Taipei · Taiwan',
      stats: [['100%', 'Places filled at every recruitment'], ['80%', 'Member retention']],
      puces: ['Led recruitment campaigns and orientation events, reaching full enrolment in both semesters.',
        'Retained 80% of members by managing the Facebook page, adapting the courses and organising activities and performances.'],
      oeuvres: [['', '', pf('#guzheng-facebook')]] },
    { id: 'benevolat', court: 'Volunteering', titre: 'Volunteering', liste: [
      { id: 'restos', apercu: 'Volunteer', court: 'Restos du Cœur', dates: '10/2025 – 06/2026',
        puces: ['Distributed food and welcomed people in precarious situations.', 'Sorted and packed food donations.'] },
      { id: 'usr', apercu: 'Volunteer', court: 'University Social Responsibility', dates: '09/2024 – 06/2025',
        puces: ['Supported pupils from transnational families in language learning and cultural integration.'] },
      { id: 'nuit', apercu: 'Delegate', court: 'Nuit des Idées 2023', dates: '12/2023',
        puces: ['Presented views on sustainability topics to more than 350 participants, in French and Chinese.'] },
      { id: 'compagnonnage', apercu: 'Volunteer', court: 'Language Companion Programme', dates: '09/2023 – 06/2025',
        puces: ['Supported the language and cultural immersion of American students through events and tours.'] },
      { id: 'buddy', apercu: 'Student Buddy', court: 'Buddy Programme', dates: '09/2023 – 01/2025',
        puces: ['Helped 3 exchange students (France, United States, South Korea) with their daily life in Taiwan.'] }
    ] }
    ] }
  ]
};
window.EXPO_EXTRA_EN = { 'engoo-dashboard': [{ type: 'salle', parts: [{ t: 'The Excel Dashboard', p: [] }], imgs: ['assets/Engoo_Excel/Engoo Dashboard_EN.webp'] }], 'guzheng-facebook': [{ type: 'salle', parts: [{ t: 'Recruitment Poster', p: [] }], imgs: ['assets/guzheng-club-recruitment-poster.webp'] }, { type: 'salle', parts: [{ t: 'Year-End Gathering', p: [] }], imgs: ['assets/guzheng-club-year-end-gathering.webp'] }] };
})();

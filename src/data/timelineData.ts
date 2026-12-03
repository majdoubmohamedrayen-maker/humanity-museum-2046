import type { TimelineMilestone } from '../types/museum';

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  // ================= 2006 - 2026: REAL HISTORICAL MILESTONES =================
  {
    id: 'tl-2007',
    year: 2007,
    era: 'historical',
    category: 'ai',
    title: {
      en: 'Pocket Supercomputing & Multi-Touch Era',
      fr: 'Ère du Smartphone & Calcul de Poche',
    },
    summary: {
      en: 'Capacitive multi-touch smartphones united the web, sensors, and personal computing in every pocket.',
      fr: 'Les smartphones multi-touch capacitifs ont réuni le web, les capteurs et l’informatique personnelle dans chaque poche.',
    },
    details: {
      en: 'In 2007, mobile computing transformed from keypad phones into pocket-sized networked computers with app ecosystems, GPS, and always-on connectivity—laying the human-interface groundwork for modern AI assistants.',
      fr: 'En 2007, l’informatique mobile est passée des téléphones à clavier aux ordinateurs de poche connectés avec GPS et écosystèmes applicatifs, posant les bases des assistants intelligents actuels.',
    },
    impactMetric: {
      en: '5B+ connected personal devices worldwide',
      fr: 'Plus de 5 milliards d’appareils connectés',
    },
    origin: {
      en: 'Silicon Valley & Global Mobile Ecosystem',
      fr: 'Silicon Valley & Écosystème Mobile Mondial',
    },
  },
  {
    id: 'tl-2008',
    year: 2008,
    era: 'historical',
    category: 'energy',
    title: {
      en: 'Large Hadron Collider First Beam',
      fr: 'Premier Faisceau du Grand Collisionneur (LHC)',
    },
    summary: {
      en: 'Humanity activated the largest particle physics laboratory ever constructed beneath the Franco-Swiss border.',
      fr: 'L’humanité a activé le plus grand accélérateur de particules jamais construit sous la frontière franco-suisse.',
    },
    details: {
      en: 'Spanning a 27-kilometer superconducting ring at CERN, the LHC united thousands of physicists from over 100 nations to probe the fundamental structure of matter and energy.',
      fr: 'Sur un anneau supraconducteur de 27 kilomètres au CERN, le LHC a fédéré des milliers de chercheurs de plus de 100 pays pour sonder la structure fondamentale de la matière.',
    },
    impactMetric: {
      en: '27 km superconducting ring • 100+ nations',
      fr: 'Anneau supraconducteur de 27 km • 100+ nations',
    },
    origin: {
      en: 'CERN, Geneva / Pays de Gex',
      fr: 'CERN, Genève / Pays de Gex',
    },
  },
  {
    id: 'tl-2012',
    year: 2012,
    era: 'historical',
    category: 'ai',
    title: {
      en: 'Higgs Boson & Deep Neural Networks',
      fr: 'Boson de Higgs & Essor du Deep Learning',
    },
    summary: {
      en: 'A dual milestone: CERN confirmed the Higgs boson while GPU-accelerated deep neural networks sparked modern AI.',
      fr: 'Double percée : confirmation du boson de Higgs au CERN et révolution des réseaux de neurones profonds sur GPU.',
    },
    details: {
      en: 'In July 2012, ATLAS and CMS announced the discovery of the Higgs boson. Months later, AlexNet shattered computer vision benchmarks using GPUs, igniting the deep learning revolution.',
      fr: 'En juillet 2012, ATLAS et CMS ont annoncé la découverte du boson de Higgs. Quelques mois plus tard, AlexNet pulvérisait les records de vision par ordinateur grâce aux GPU.',
    },
    impactMetric: {
      en: 'Standard Model completed • 10x AI vision leap',
      fr: 'Modèle Standard complété • Bond de l’IA visuelle',
    },
    origin: {
      en: 'CERN & University of Toronto',
      fr: 'CERN & Université de Toronto',
    },
  },
  {
    id: 'tl-2015',
    year: 2015,
    era: 'historical',
    category: 'space',
    title: {
      en: 'Gravitational Waves & Reusable Rockets',
      fr: 'Ondes Gravitationnelles & Fusées Réutilisables',
    },
    summary: {
      en: 'LIGO heard spacetime ripple from colliding black holes, while orbital rocket boosters landed back on Earth.',
      fr: 'LIGO a détecté les ondes gravitationnelles et les premiers étages orbitaux ont atterri verticalement sur Terre.',
    },
    details: {
      en: 'For the first time, humanity observed the universe via gravitational waves predicted a century earlier, and SpaceX achieved the first orbital-class booster landing—dramatically lowering launch costs.',
      fr: 'Pour la première fois, l’humanité a écouté l’univers grâce aux ondes gravitationnelles tandis que SpaceX réussissait le premier atterrissage d’un propulseur orbital.',
    },
    impactMetric: {
      en: '10x launch cost reduction trajectory',
      fr: 'Réduction majeure du coût d’accès à l’orbite',
    },
    origin: {
      en: 'LIGO Observatories & Cape Canaveral',
      fr: 'Observatoires LIGO & Cap Canaveral',
    },
  },
  {
    id: 'tl-2017',
    year: 2017,
    era: 'historical',
    category: 'ai',
    title: {
      en: 'Transformer Architecture Unveiled',
      fr: 'Invention de l’Architecture Transformer',
    },
    summary: {
      en: 'Self-attention neural networks unlocked scalable language, code, and multimodal foundation models.',
      fr: 'Les mécanismes d’auto-attention ont débloqué les grands modèles de langage, de code et multimodaux.',
    },
    details: {
      en: 'The paper "Attention Is All You Need" introduced the Transformer architecture, replacing sequential bottlenecks with parallel attention and enabling the entire generative AI era.',
      fr: 'L’article « Attention Is All You Need » a introduit l’architecture Transformer, permettant l’entraînement massif en parallèle et l’essor des IA génératives.',
    },
    impactMetric: {
      en: 'Foundation of modern LLMs & multimodal AI',
      fr: 'Socle de tous les grands modèles d’IA modernes',
    },
    origin: {
      en: 'AI Research Labs',
      fr: 'Laboratoires de Recherche en IA',
    },
  },
  {
    id: 'tl-2020',
    year: 2020,
    era: 'historical',
    category: 'medicine',
    title: {
      en: 'mRNA Vaccines & AlphaFold Biology',
      fr: 'Vaccins à ARNm & AlphaFold en Biologie',
    },
    summary: {
      en: 'Programmable mRNA medicine arrived in record time while AI solved the 50-year protein-folding challenge.',
      fr: 'La médecine programmable à ARNm est née en un temps record pendant qu’une IA résolvait le repliement des protéines.',
    },
    details: {
      en: '2020 proved that biological instructions could be engineered like software with mRNA therapeutics, while DeepMind’s AlphaFold predicted 3D protein structures at atomic accuracy.',
      fr: '2020 a prouvé que la biologie pouvait être programmée via l’ARNm, tandis qu’AlphaFold prédisait la structure 3D des protéines avec une précision atomique.',
    },
    impactMetric: {
      en: '200M+ protein structures mapped',
      fr: 'Plus de 200 millions de protéines modélisées',
    },
    origin: {
      en: 'Global Biotech & London AI Research',
      fr: 'Biotech Mondiale & Recherche IA à Londres',
    },
  },
  {
    id: 'tl-2022',
    year: 2022,
    era: 'historical',
    category: 'space',
    title: {
      en: 'James Webb Deep Field & Fusion Ignition',
      fr: 'Images du Télescope James Webb & Ignition Fusion',
    },
    summary: {
      en: 'JWST revealed galaxies from cosmic dawn, and NIF achieved controlled fusion ignition in the laboratory.',
      fr: 'Le télescope JWST a dévoilé l’aube cosmique et le NIF a franchi le seuil d’ignition par fusion nucléaire.',
    },
    details: {
      en: 'Orbiting at Lagrange Point L2, the James Webb Space Telescope peered back over 13 billion years. Weeks later, Lawrence Livermore achieved net target energy gain (>1.5x) via laser fusion.',
      fr: 'En orbite au point L2, le télescope James Webb a observé des galaxies âgées de plus de 13 milliards d’années, suivi par un gain énergétique net historique en fusion inertielle.',
    },
    impactMetric: {
      en: '13.5B light-years imaged • Q > 1.5 fusion gain',
      fr: '13,5 Md d’années-lumière • Gain fusion Q > 1,5',
    },
    origin: {
      en: 'L2 Orbit (NASA/ESA/CSA) & Livermore',
      fr: 'Orbite L2 (NASA/ESA/ASC) & Livermore',
    },
  },
  {
    id: 'tl-2023',
    year: 2023,
    era: 'historical',
    category: 'medicine',
    title: {
      en: 'First Approved CRISPR Gene Therapy',
      fr: 'Première Thérapie Génique CRISPR Approuvée',
    },
    summary: {
      en: 'Precision DNA editing transitioned from laboratory discovery to life-changing clinical cure.',
      fr: 'L’édition génétique de précision est passée du laboratoire à des traitements cliniques curatifs approuvés.',
    },
    details: {
      en: 'Regulatory agencies approved Casgevy, the first CRISPR-Cas9 gene-editing therapy treating sickle cell disease and beta-thalassemia, ushering in programmable genetic medicine.',
      fr: 'Les autorités sanitaires ont autorisé Casgevy, première thérapie CRISPR-Cas9 contre la drépanocytose et la bêta-thalassémie, ouvrant l’ère de la médecine génomique.',
    },
    impactMetric: {
      en: 'Curative DNA editing enters clinics',
      fr: 'L’édition de l’ADN entre en clinique',
    },
    origin: {
      en: 'Global Genomic Medicine Consortia',
      fr: 'Consortiums de Médecine Génomique',
    },
  },
  {
    id: 'tl-2025',
    year: 2025,
    era: 'historical',
    category: 'robotics',
    title: {
      en: 'Embodied Robotics & Clean Grid Surge',
      fr: 'Robotique Incarnée & Essor des Réseaux Propres',
    },
    summary: {
      en: 'Bipedal robots paired with vision-language-action models entered real-world logistics and labs.',
      fr: 'Les robots bipèdes dotés de modèles vision-langage-action ont intégré la logistique et les laboratoires.',
    },
    details: {
      en: 'Advances in tactile sensors, high-torque actuators, and multimodal control allowed dexterous robots to collaborate safely alongside humans while global solar + battery storage reached record deployment.',
      fr: 'Les capteurs tactiles et le contrôle multimodal ont permis aux robots dextres de collaborer avec l’humain, tandis que le solaire couplé aux batteries battait des records mondiaux.',
    },
    impactMetric: {
      en: 'Dexterous human-robot teamwork + record renewables',
      fr: 'Coopération humain-robot + record renouvelable',
    },
    origin: {
      en: 'Global Robotics & Clean-Tech Hubs',
      fr: 'Pôles Mondiaux de Robotique & Clean-Tech',
    },
  },
  {
    id: 'tl-2026',
    year: 2026,
    era: 'historical',
    category: 'ai',
    title: {
      en: "La Nuit de l'Info 20th Edition & Autonomous Science",
      fr: "La Nuit de l'Info 20e Édition & Science Autonome",
    },
    summary: {
      en: 'Our present anchor year: agentic AI, collaborative software builders, and the launch of the 2046 Chronicle.',
      fr: 'Notre année d’ancrage : IA agentique, créateurs de logiciels collaboratifs et ouverture de la Chronique 2046.',
    },
    details: {
      en: 'In 2026, thousands of student engineers gather for the 20th Edition of La Nuit de l’Info—coinciding with global open science platforms, Artemis lunar preparations, and the symbolic voyage to 2046.',
      fr: 'En 2026, des milliers d’étudiants et ingénieurs se réunissent pour la 20e édition de La Nuit de l’Info, à l’aube des missions lunaires et du grand voyage symbolique vers 2046.',
    },
    impactMetric: {
      en: '20th Edition Benchmark • Bridge to 2046',
      fr: '20e Édition Historique • Pont vers 2046',
    },
    origin: {
      en: 'France & International University Campuses',
      fr: 'France & Campus Universitaires Internationaux',
    },
  },

  // ================= 2027 - 2046: FICTIONAL FUTURE PREDICTIONS =================
  {
    id: 'tl-2028',
    year: 2028,
    era: 'future',
    category: 'energy',
    title: {
      en: 'Neuro-Symbolic Smart Energy Grids',
      fr: 'Réseaux Énergétiques Neuro-Symboliques',
    },
    summary: {
      en: 'City-scale AI orchestrators balance solar, wind, and vehicle-to-grid batteries in sub-millisecond cycles.',
      fr: 'Des orchestrateurs IA urbains équilibrent solaire, éolien et batteries V2G en moins d’une milliseconde.',
    },
    details: {
      en: 'Fictional 2046 Archive: By 2028, metropolitan power grids eliminated peak fossil plants through predictive swarm routing across millions of distributed residential batteries.',
      fr: 'Archive Fictive 2046 : Dès 2028, les métropoles ont supprimé les centrales fossiles d’appoint grâce au routage prédictif distribué sur des millions de batteries.',
    },
    impactMetric: {
      en: '94% urban grid renewable synchronization',
      fr: '94 % de synchronisation renouvelable urbaine',
    },
    origin: {
      en: 'European & Mediterranean Smart Grid Network',
      fr: 'Réseau Énergétique Intelligent Euro-Méditerranéen',
    },
  },
  {
    id: 'tl-2030',
    year: 2030,
    era: 'future',
    category: 'space',
    title: {
      en: 'Concordia Lunar South Pole Base',
      fr: 'Base Lunaire Permanente Concordia',
    },
    summary: {
      en: 'Continuous human-robotic research outpost powered by polar sunlight and ice-extracted water.',
      fr: 'Avant-poste permanent humain-robotique alimenté par l’ensoleillement polaire et l’eau extraite des cratères.',
    },
    details: {
      en: 'Fictional 2046 Archive: Regolith 3D-printed radiation shields and modular inflatable habitats enabled crews of 24 scientists to live year-round on the Shackleton Rim.',
      fr: 'Archive Fictive 2046 : Des dômes imprimés en régolithe et modules pressurisés ont permis à 24 scientifiques de résider toute l’année sur le bord du cratère Shackleton.',
    },
    impactMetric: {
      en: 'First permanent off-world research town',
      fr: 'Première cité scientifique extra-terrestre',
    },
    origin: {
      en: 'Shackleton Crater Rim, Moon',
      fr: 'Cratère Shackleton, Pôle Sud Lunaire',
    },
  },
  {
    id: 'tl-2033',
    year: 2033,
    era: 'future',
    category: 'energy',
    title: {
      en: 'Compact High-Field Fusion Reactors',
      fr: 'Réacteurs à Fusion Compacts Haute-Intensité',
    },
    summary: {
      en: 'High-temperature superconducting magnets shrink stellarators into zero-carbon municipal power plants.',
      fr: 'Les aimants supraconducteurs à haute température réduisent la fusion à l’échelle de centrales urbaines.',
    },
    details: {
      en: 'Fictional 2046 Archive: Compact fusion units began supplying steady baseload clean electricity and green hydrogen to coastal desalination plants and industrial hubs.',
      fr: 'Archive Fictive 2046 : Des unités de fusion compactes ont commencé à alimenter en électricité propre continue des usines de dessalement et des éco-industries.',
    },
    impactMetric: {
      en: 'Zero-carbon baseload • 1 kg fuel = 10 GWh',
      fr: 'Énergie continue sans carbone • Rendement record',
    },
    origin: {
      en: 'International Fusion Alliance',
      fr: 'Alliance Internationale pour la Fusion',
    },
  },
  {
    id: 'tl-2035',
    year: 2035,
    era: 'future',
    category: 'medicine',
    title: {
      en: 'Bioprinted Organs & Nanobot Diagnostics',
      fr: 'Organes Bio-Imprimés & Diagnostics Nanorobotiques',
    },
    summary: {
      en: 'Patient-derived stem cell printers and biodegradable bloodstream nanosensors end transplant waiting lists.',
      fr: 'La bio-impression cellulaire personnalisée et les nanocapteurs sanguins suppriment les listes d’attente de greffes.',
    },
    details: {
      en: 'Fictional 2046 Archive: Hospitals deployed microfluidic bioprinters producing vascularized tissues tailored to a patient’s own DNA—eliminating organ rejection.',
      fr: 'Archive Fictive 2046 : Les hôpitaux ont déployé des bio-imprimantes créant des tissus vascularisés issus de l’ADN du patient, supprimant tout risque de rejet.',
    },
    impactMetric: {
      en: 'Zero-rejection personalized organ synthesis',
      fr: 'Synthèse d’organes sur mesure sans rejet',
    },
    origin: {
      en: 'Bio-Regenerative Institutes',
      fr: 'Instituts de Médecine Régénérative',
    },
  },
  {
    id: 'tl-2038',
    year: 2038,
    era: 'future',
    category: 'ai',
    title: {
      en: 'Universal Symbiotic Knowledge Translators',
      fr: 'Traducteurs Cognitifs Symbiotiques Universels',
    },
    summary: {
      en: 'Non-invasive photonic wearables translate 6,000+ languages and cultural nuances in real time.',
      fr: 'Des interfaces photoniques non invasives traduisent plus de 6 000 langues et nuances culturelles en direct.',
    },
    details: {
      en: 'Fictional 2046 Archive: Language barriers vanished in classrooms, clinics, and diplomacy through ultra-low-power spatial audio and holographic subtitles.',
      fr: 'Archive Fictive 2046 : Les barrières linguistiques ont disparu dans les écoles, hôpitaux et sommets grâce au sous-titrage holographique et à l’audio spatial.',
    },
    impactMetric: {
      en: '6,000+ dialects & sign languages bridged',
      fr: 'Plus de 6 000 dialectes et langues des signes reliés',
    },
    origin: {
      en: 'UNESCO Open Linguistic Commons',
      fr: 'Communs Linguistiques Ouverts UNESCO',
    },
  },
  {
    id: 'tl-2040',
    year: 2040,
    era: 'future',
    category: 'space',
    title: {
      en: 'Ares Haven: First Mars Bio-Dome Settlement',
      fr: 'Ares Haven : Premier Bio-Dôme Habité sur Mars',
    },
    summary: {
      en: 'Nuclear-thermal transit cruisers cut Mars travel to 90 days, establishing the first agricultural domes.',
      fr: 'La propulsion nucléo-thermique ramène le voyage vers Mars à 90 jours et fonde les premiers dômes agricoles.',
    },
    details: {
      en: 'Fictional 2046 Archive: Autonomous robotic builders spent two years assembling pressurized glass-basalt domes in Jezero Crater before the arrival of 40 international explorers.',
      fr: 'Archive Fictive 2046 : Des robots bâtisseurs autonomes ont érigé des dômes en verre basaltique dans le cratère Jezero avant l’arrivée de 40 explorateurs.',
    },
    impactMetric: {
      en: '90-day Mars transit • Closed-loop crops',
      fr: 'Transit Mars en 90 jours • Agriculture en boucle fermée',
    },
    origin: {
      en: 'Jezero Basin, Mars',
      fr: 'Bassin Jezero, Mars',
    },
  },
  {
    id: 'tl-2043',
    year: 2043,
    era: 'future',
    category: 'robotics',
    title: {
      en: 'Ecological Restoration Robot Swarms',
      fr: 'Essaims Robotiques de Restauration Écologique',
    },
    summary: {
      en: 'Solar-powered micro-robots re-seed coral reefs, monitor biodiversity, and clean deep ocean microplastics.',
      fr: 'Des essaims solaires réensemencent les récifs coralliens et filtrent les microplastiques océaniques.',
    },
    details: {
      en: 'Fictional 2046 Archive: Bio-inspired amphibious swarms worked autonomously across oceans and arid belts, accelerating ecosystem recovery by a factor of ten.',
      fr: 'Archive Fictive 2046 : Des essaims amphibies bio-inspirés ont accéléré par dix la régénération des récifs et des forêts côtières.',
    },
    impactMetric: {
      en: '180M hectares reforested & reefs stabilized',
      fr: '180 M d’hectares reboisés & récifs stabilisés',
    },
    origin: {
      en: 'Global Biosphere Restoration Corps',
      fr: 'Corps Mondial de Restauration de la Biosphère',
    },
  },
  {
    id: 'tl-2046',
    year: 2046,
    era: 'future',
    category: 'ai',
    title: {
      en: 'The Symbiotic Horizon & 2026 Return Signal',
      fr: 'L’Horizon Symbiotique & Signal de Retour vers 2026',
    },
    summary: {
      en: 'Humanity achieves net-negative carbon, planetary education access, and sends this archive back to 2026.',
      fr: 'L’humanité atteint la neutralité carbone négative, l’éducation universelle et transmet cette archive vers 2026.',
    },
    details: {
      en: 'Fictional 2046 Archive: Forty years after 2006, technology serves human dignity and ecological balance. This Humanity Museum capsule was transmitted to inspire the 20th Nuit de l’Info generation.',
      fr: 'Archive Fictive 2046 : Quarante ans après 2006, la technologie sert la dignité humaine et la biosphère. Cette capsule muséale a été envoyée pour inspirer la génération de la 20e Nuit de l’Info.',
    },
    impactMetric: {
      en: 'Net-negative carbon • 100% open knowledge',
      fr: 'Bilan carbone négatif • Savoir ouvert universel',
    },
    origin: {
      en: 'Earth Orbital Commons — Year 2046',
      fr: 'Communs Orbitaux Terrestres — An 2046',
    },
  },
];

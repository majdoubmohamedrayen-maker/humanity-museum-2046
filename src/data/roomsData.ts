import type { MuseumRoom } from '../types/museum';

export const MUSEUM_ROOMS: MuseumRoom[] = [
  {
    id: 'ai',
    number: '01',
    title: {
      en: 'ARTIFICIAL INTELLIGENCE',
      fr: 'INTELLIGENCE ARTIFICIELLE',
    },
    subtitle: {
      en: 'From Pattern Recognition to Symbiotic Reasoning',
      fr: 'De la reconnaissance de motifs au raisonnement symbiotique',
    },
    description: {
      en: 'Trace how neural networks evolved from recognizing simple digits in 2006 into scientific co-pilots, transparent reasoning engines, and collective intelligence networks by 2046.',
      fr: 'Découvrez comment les réseaux neuronaux sont passés de la simple reconnaissance visuelle en 2006 aux copilotes scientifiques et réseaux d’intelligence collective en 2046.',
    },
    curatorNote: {
      en: 'In 2046, AI is no longer a black box—it is an open, energy-frugal cognitive amplifier aligned with human creativity.',
      fr: 'En 2046, l’IA n’est plus une boîte noire : c’est un amplificateur cognitif sobre et transparent au service de la créativité humaine.',
    },
    image: '/images/room-ai.svg',
    accent: 'cyan',
    exhibits: [
      {
        id: 'ai-transformers',
        roomId: 'ai',
        year: '2017–2024',
        era: 'historical',
        title: {
          en: 'Transformer & Foundation Models',
          fr: 'Modèles Transformer & Fondations Multimodales',
        },
        tagline: {
          en: 'Self-attention architecture that taught machines language, vision, and code.',
          fr: 'L’architecture d’attention qui a appris le langage, la vision et le code aux machines.',
        },
        description: {
          en: 'Introduced in 2017, self-attention allowed neural networks to model context across vast sequences, catalyzing conversational assistants, code synthesis, and scientific discovery.',
          fr: 'Introduite en 2017, l’auto-attention a permis aux réseaux neuronaux de comprendre le contexte à grande échelle, déclenchant l’ère des assistants et de la synthèse de code.',
        },
        breakthrough: {
          en: 'Unified language, audio, and visual reasoning in a single architecture.',
          fr: 'Unification du langage, de l’audio et de la vision dans une même architecture.',
        },
        specs: [
          { label: { en: 'Origin Year', fr: 'Année Clé' }, value: '2017' },
          { label: { en: 'Mechanism', fr: 'Mécanisme' }, value: 'Multi-Head Attention' },
          { label: { en: 'Status', fr: 'Statut' }, value: 'Historical Fact' },
        ],
      },
      {
        id: 'ai-agentic',
        roomId: 'ai',
        year: '2025–2026',
        era: 'historical',
        title: {
          en: 'Autonomous Research Agents',
          fr: 'Agents de Recherche Autonomes',
        },
        tagline: {
          en: 'Goal-driven software agents capable of planning, tool use, and verification.',
          fr: 'Des agents logiciels capables de planifier, d’utiliser des outils et de vérifier leurs résultats.',
        },
        description: {
          en: 'By 2026, AI shifted from single-turn chatbots to multi-step reasoning agents able to write tests, analyze datasets, and accelerate engineering workflows.',
          fr: 'En 2026, l’IA est passée de simples dialogues à des agents capables d’orchestrer des tests, d’analyser des données et d’accélérer l’ingénierie.',
        },
        breakthrough: {
          en: 'Closed-loop verification reduced hallucinations across scientific and coding tasks.',
          fr: 'La vérification en boucle fermée a fiabilisé la recherche scientifique et logicielle.',
        },
        specs: [
          { label: { en: 'Era', fr: 'Époque' }, value: '2025–2026' },
          { label: { en: 'Paradigm', fr: 'Paradigme' }, value: 'Agentic Loops' },
          { label: { en: 'Status', fr: 'Statut' }, value: 'Historical Fact' },
        ],
      },
      {
        id: 'ai-photonic',
        roomId: 'ai',
        year: '2037–2046',
        era: 'future',
        title: {
          en: 'Photonic Neuromorphic Cores',
          fr: 'Cœurs Neuromorphiques Photoniques',
        },
        tagline: {
          en: 'Light-speed optical processors running planetary intelligence at 1/1000th the power.',
          fr: 'Des processeurs optiques à la vitesse de la lumière consommant 1000x moins d’énergie.',
        },
        description: {
          en: 'Fictional 2046 Concept: Silicon heat walls were overcome by computing with laser interference inside crystalline waveguides, enabling every clinic and school to host sovereign AI.',
          fr: 'Concept Fictif 2046 : Les puces optiques calculent par interférence laser dans des guides d’ondes cristallins, offrant une IA souveraine et sobre à chaque école.',
        },
        breakthrough: {
          en: '99.9% energy reduction compared to 2025 GPU data centers.',
          fr: 'Réduction de 99,9 % de la consommation énergétique par rapport aux data centers de 2025.',
        },
        specs: [
          { label: { en: 'Horizon', fr: 'Horizon' }, value: '2042–2046' },
          { label: { en: 'Medium', fr: 'Support' }, value: 'Coherent Photons' },
          { label: { en: 'Status', fr: 'Statut' }, value: '2046 Fiction' },
        ],
      },
    ],
  },
  {
    id: 'robotics',
    number: '02',
    title: {
      en: 'ROBOTICS',
      fr: 'ROBOTIQUE',
    },
    subtitle: {
      en: 'Precision Machines, Humanoids & Empathic Companions',
      fr: 'Machines de précision, humanoïdes et compagnons intelligents',
    },
    description: {
      en: 'From rigid factory arms of 2006 to agile humanoids, micro-surgical manipulators, and soft bio-inspired ecological robots of 2046.',
      fr: 'Des bras industriels rigides de 2006 aux humanoïdes agiles, robots chirurgicaux et essaims bio-inspirés de 2046.',
    },
    curatorNote: {
      en: 'Robotics evolved from replacing repetitive labor to extending human reach into hazardous spaces and delicate surgery.',
      fr: 'La robotique est passée de l’automatisation répétitive à l’extension des capacités humaines en chirurgie et en milieux extrêmes.',
    },
    image: '/images/room-robotics.jpg',
    accent: 'blue',
    exhibits: [
      {
        id: 'rob-surgical',
        roomId: 'robotics',
        year: '2010–2024',
        era: 'historical',
        title: {
          en: 'Minimally Invasive Surgical Arms',
          fr: 'Bras Chirurgicaux Mini-Invasifs',
        },
        tagline: {
          en: 'Sub-millimeter tremor-filtered robotic precision in operating rooms worldwide.',
          fr: 'Précision sous-millimétrique sans tremblement dans les blocs opératoires mondiaux.',
        },
        description: {
          en: 'Tele-operated robotic systems transformed cardiac, urologic, and neurosurgical procedures with tiny incisions, faster recovery times, and stereoscopic 3D magnification.',
          fr: 'Les systèmes robotisés télé-opérés ont transformé la chirurgie avec des micro-incisions, une récupération rapide et une vision 3D stéréoscopique.',
        },
        breakthrough: {
          en: 'Over 14 million minimally invasive robotic surgeries completed globally.',
          fr: 'Plus de 14 millions d’interventions robotiques mini-invasives réalisées.',
        },
        specs: [
          { label: { en: 'Precision', fr: 'Précision' }, value: '< 0.1 mm' },
          { label: { en: 'Domain', fr: 'Domaine' }, value: 'Clinical Surgery' },
          { label: { en: 'Status', fr: 'Statut' }, value: 'Historical Fact' },
        ],
      },
      {
        id: 'rob-humanoid',
        roomId: 'robotics',
        year: '2022–2026',
        era: 'historical',
        title: {
          en: 'General-Purpose Humanoids',
          fr: 'Humanoïdes Polyvalents',
        },
        tagline: {
          en: 'Dynamic balance, electric actuators, and dexterous 5-finger manipulation.',
          fr: 'Équilibre dynamique, actionneurs électriques et manipulation agile à cinq doigts.',
        },
        description: {
          en: 'Bipedal machines mastered stairs, uneven terrain, and fragile object handling by uniting reinforcement learning in physics simulators with tactile fingertips.',
          fr: 'Les robots bipèdes ont maîtrisé les escaliers et la manipulation d’objets fragiles grâce à l’apprentissage par renforcement et au toucher artificiel.',
        },
        breakthrough: {
          en: 'Sim-to-real training compressed decades of motor skill learning into days.',
          fr: 'L’entraînement simulation-vers-réel a condensé des années d’apprentissage moteur en jours.',
        },
        specs: [
          { label: { en: 'Era', fr: 'Époque' }, value: '2022–2026' },
          { label: { en: 'DOF Hands', fr: 'Degrés Liberté' }, value: '22+ DOF' },
          { label: { en: 'Status', fr: 'Statut' }, value: 'Historical Fact' },
        ],
      },
      {
        id: 'rob-bio-swarm',
        roomId: 'robotics',
        year: '2039–2046',
        era: 'future',
        title: {
          en: 'Bio-Polymer Care & Reef Swarms',
          fr: 'Robots Bio-Polymères & Essaims Marins',
        },
        tagline: {
          en: 'Self-healing soft robotics designed for elder care and biosphere repair.',
          fr: 'Robotique souple auto-réparatrice dédiée à l’aide à la personne et à la biosphère.',
        },
        description: {
          en: 'Fictional 2046 Concept: Built from biodegradable hydro-muscles rather than rigid steel, 2046 assistant robots feel warm to the touch and collaborate gently in homes and oceans.',
          fr: 'Concept Fictif 2046 : Dotés de muscles hydrauliques biodégradables, les robots de 2046 sont doux au toucher et protègent les récifs coralliens.',
        },
        breakthrough: {
          en: 'Zero rigid pinch hazards with 100% recyclable bio-elastomer frames.',
          fr: 'Sécurité tactile totale avec châssis bio-élastomères 100 % recyclables.',
        },
        specs: [
          { label: { en: 'Horizon', fr: 'Horizon' }, value: '2041–2046' },
          { label: { en: 'Material', fr: 'Matériau' }, value: 'Self-Healing Bio-Gel' },
          { label: { en: 'Status', fr: 'Statut' }, value: '2046 Fiction' },
        ],
      },
    ],
  },
  {
    id: 'space',
    number: '03',
    title: {
      en: 'SPACE EXPLORATION',
      fr: 'EXPLORATION SPATIALE',
    },
    subtitle: {
      en: 'Reusable Rockets, Lunar Outposts & Martian Horizons',
      fr: 'Lanceurs réutilisables, bases lunaires et horizons martiens',
    },
    description: {
      en: 'Journey from the first reusable landings and James Webb’s cosmic eye to the 2046 orbital ring habitats and self-sustaining Martian domes.',
      fr: 'Voyagez des premiers propulseurs réutilisables et du télescope James Webb jusqu’aux habitats orbitaux et dômes martiens de 2046.',
    },
    curatorNote: {
      en: 'Leaving Earth was never about abandoning our planet—orbital science gave us the tools to protect Earth while becoming multi-planetary.',
      fr: 'Explorer l’espace n’a jamais signifié fuir la Terre : l’observation orbitale nous a aidés à la préserver tout en ouvrant l’horizon martien.',
    },
    image: '/images/room-space.svg',
    accent: 'purple',
    exhibits: [
      {
        id: 'space-jwst',
        roomId: 'space',
        year: '2021–2026',
        era: 'historical',
        title: {
          en: 'James Webb Infrared Observatory',
          fr: 'Observatoire Infrarouge James Webb',
        },
        tagline: {
          en: '6.5-meter gold-coated hexagonal mirror decoding exoplanet atmospheres.',
          fr: 'Miroir hexagonal doré de 6,5 mètres analysant les atmosphères d’exoplanètes.',
        },
        description: {
          en: 'Positioned 1.5 million km from Earth, JWST captured the earliest galaxies and detected water vapor and carbon chemistry on distant worlds.',
          fr: 'Posté à 1,5 million de km de la Terre, le JWST a révélé les premières galaxies et détecté la chimie atmosphérique de mondes lointains.',
        },
        breakthrough: {
          en: 'Resolved spectroscopic biosignature candidates around distant stars.',
          fr: 'Analyse spectroscopique de biosignatures potentielles sur des exoplanètes.',
        },
        specs: [
          { label: { en: 'Aperture', fr: 'Ouverture' }, value: '6.5 m Gold Beryllium' },
          { label: { en: 'Orbit', fr: 'Orbite' }, value: 'Sun-Earth L2' },
          { label: { en: 'Status', fr: 'Statut' }, value: 'Historical Fact' },
        ],
      },
      {
        id: 'space-reusable',
        roomId: 'space',
        year: '2015–2026',
        era: 'historical',
        title: {
          en: 'Vertical-Landing Orbital Fleets',
          fr: 'Flottes Orbitales à Atterrissage Vertical',
        },
        tagline: {
          en: 'Turning single-use rockets into rapidly reusable spaceliners.',
          fr: 'Transformer des fusées jetables en vaisseaux orbitaux rapidement réutilisables.',
        },
        description: {
          en: 'Propulsive landings and robotic launch-tower catches slashed cost-to-orbit, making lunar logistics and global satellite internet economically viable.',
          fr: 'Les atterrissages propulsifs et la récupération en vol ont divisé les coûts de lancement, rendant la logistique lunaire viable.',
        },
        breakthrough: {
          en: 'Rapid booster turnaround enabled weekly heavy-lift orbital launches.',
          fr: 'La réutilisation rapide a permis des lancements lourds hebdomadaires.',
        },
        specs: [
          { label: { en: 'Era', fr: 'Époque' }, value: '2015–2026' },
          { label: { en: 'Recovery', fr: 'Récupération' }, value: 'Propulsive Catch' },
          { label: { en: 'Status', fr: 'Statut' }, value: 'Historical Fact' },
        ],
      },
      {
        id: 'space-mars-domes',
        roomId: 'space',
        year: '2040–2046',
        era: 'future',
        title: {
          en: 'Ares Haven & Orbital Bio-Ring',
          fr: 'Ares Haven & Anneau Bio-Orbital',
        },
        tagline: {
          en: 'Centrifuge gravity stations and basalt-glass Martian biospheres.',
          fr: 'Stations à gravité artificielle et biosphères martiennes en verre basaltique.',
        },
        description: {
          en: 'Fictional 2046 Concept: Combining closed-loop algae oxygenators with nuclear-thermal propulsion, Ares Haven houses 120 researchers cultivating food inside shielded Martian craters.',
          fr: 'Concept Fictif 2046 : Alliant oxygénation par micro-algues et propulsion nucléo-thermique, Ares Haven accueille 120 chercheurs sous des dômes martiens.',
        },
        breakthrough: {
          en: '98% water & oxygen recycling loop across deep-space habitats.',
          fr: 'Recyclage à 98 % de l’eau et de l’oxygène en habitat spatial fermé.',
        },
        specs: [
          { label: { en: 'Horizon', fr: 'Horizon' }, value: '2040–2046' },
          { label: { en: 'Crew Capacity', fr: 'Capacité' }, value: '120 Pioneers' },
          { label: { en: 'Status', fr: 'Statut' }, value: '2046 Fiction' },
        ],
      },
    ],
  },
  {
    id: 'medicine',
    number: '04',
    title: {
      en: 'MEDICINE & HUMANITY',
      fr: 'MÉDECINE & HUMANITÉ',
    },
    subtitle: {
      en: 'Genomic Cures, Precision Diagnostics & Preventive Longevity',
      fr: 'Thérapies géniques, diagnostics de précision et longévité préventive',
    },
    description: {
      en: 'Explore the transition from reactive symptom treatment to programmable mRNA vaccines, CRISPR gene editing, and 2046 cellular regeneration.',
      fr: 'Explorez le passage d’une médecine réactive aux vaccins ARNm programmables, à l’édition génique CRISPR et à la régénération cellulaire de 2046.',
    },
    curatorNote: {
      en: 'By 2046, healthcare shifted from curing late-stage illness to maintaining cellular harmony decades before symptoms appear.',
      fr: 'En 2046, la médecine ne se contente plus de soigner la maladie : elle préserve l’équilibre cellulaire des décennies avant les symptômes.',
    },
    image: '/images/room-medicine.jpg',
    accent: 'violet',
    exhibits: [
      {
        id: 'med-crispr',
        roomId: 'medicine',
        year: '2012–2024',
        era: 'historical',
        title: {
          en: 'CRISPR-Cas9 Molecular Scissors',
          fr: 'Ciseaux Moléculaires CRISPR-Cas9',
        },
        tagline: {
          en: 'Rewriting faulty genetic letters to cure inherited blood disorders.',
          fr: 'Corriger les lettres génétiques défectueuses pour guérir des maladies héréditaires.',
        },
        description: {
          en: 'Following its 2012 discovery as a programmable gene editor, CRISPR achieved historic clinical approval in 2023, permanently freeing patients from sickle cell crises.',
          fr: 'Découvert comme outil programmable en 2012, CRISPR a obtenu ses premières homologations cliniques en 2023 contre la drépanocytose.',
        },
        breakthrough: {
          en: 'Single-treatment functional cure for severe genetic blood diseases.',
          fr: 'Guérison fonctionnelle en une seule thérapie de maladies génétiques graves.',
        },
        specs: [
          { label: { en: 'Clinical Milestone', fr: 'Jalon Clinique' }, value: '2023' },
          { label: { en: 'Target', fr: 'Cible' }, value: 'Base-Pair DNA' },
          { label: { en: 'Status', fr: 'Statut' }, value: 'Historical Fact' },
        ],
      },
      {
        id: 'med-mrna',
        roomId: 'medicine',
        year: '2020–2026',
        era: 'historical',
        title: {
          en: 'Programmable mRNA & AI Protein Design',
          fr: 'ARNm Programmable & Protéines par IA',
        },
        tagline: {
          en: 'Digital genetic blueprints instructing our cells to build precision defenses.',
          fr: 'Des plans génétiques numériques guidant nos cellules pour cibler virus et tumeurs.',
        },
        description: {
          en: 'Paired with AI protein structure prediction, mRNA platforms expanded from pandemic vaccines into personalized cancer neoantigen therapies.',
          fr: 'Couplées à la prédiction de protéines par IA, les plateformes à ARNm se sont étendues aux thérapies personnalisées contre le cancer.',
        },
        breakthrough: {
          en: 'Vaccine candidate design timelines dropped from years to weeks.',
          fr: 'Conception de candidats thérapeutiques réduite de plusieurs années à quelques semaines.',
        },
        specs: [
          { label: { en: 'Era', fr: 'Époque' }, value: '2020–2026' },
          { label: { en: 'Modality', fr: 'Modalité' }, value: 'Lipid Nanoparticle mRNA' },
          { label: { en: 'Status', fr: 'Statut' }, value: 'Historical Fact' },
        ],
      },
      {
        id: 'med-nanobio',
        roomId: 'medicine',
        year: '2035–2046',
        era: 'future',
        title: {
          en: 'Digital Twin Diagnostics & Bio-Pods',
          fr: 'Jumeaux Numériques & Bio-Capsules Cellulaires',
        },
        tagline: {
          en: 'Whole-body molecular simulation paired with targeted tissue regeneration.',
          fr: 'Simulation moléculaire complète du corps et régénération tissulaire ciblée.',
        },
        description: {
          en: 'Fictional 2046 Concept: Every citizen’s encrypted biological digital twin simulates medication responses in seconds before biodegradable nanocarriers deliver exact micro-doses.',
          fr: 'Concept Fictif 2046 : Le jumeau biologique chiffré de chaque patient simule les traitements en secondes avant une délivrance ciblée par nanovecteurs.',
        },
        breakthrough: {
          en: 'Preventive early detection 8 years ahead of conventional imaging.',
          fr: 'Détection préventive 8 ans avant l’imagerie conventionnelle.',
        },
        specs: [
          { label: { en: 'Horizon', fr: 'Horizon' }, value: '2038–2046' },
          { label: { en: 'Accuracy', fr: 'Précision' }, value: 'Single-Cell Level' },
          { label: { en: 'Status', fr: 'Statut' }, value: '2046 Fiction' },
        ],
      },
    ],
  },
  {
    id: 'energy',
    number: '05',
    title: {
      en: 'GREEN ENERGY & ENVIRONMENT',
      fr: 'ÉNERGIE VERTE & ENVIRONNEMENT',
    },
    subtitle: {
      en: 'Clean Fusion, Living Cities & Planetary Regeneration',
      fr: 'Fusion propre, cités vivantes et régénération planétaire',
    },
    description: {
      en: 'Witness the clean-energy transition from plummeting solar costs (2006–2026) to compact fusion spheres, sponge cities, and atmospheric carbon harvesting in 2046.',
      fr: 'Suivez la transition énergétique de l’essor solaire (2006–2026) jusqu’aux réacteurs à fusion compacts, cités éponges et tours de capture carbone de 2046.',
    },
    curatorNote: {
      en: 'The greatest invention of 2046 was not a single machine—it was redesigning civilization to thrive within Earth’s biosphere.',
      fr: 'La plus grande invention de 2046 fut de repenser nos villes et notre énergie en harmonie avec les limites de la biosphère.',
    },
    image: '/images/room-energy.jpg',
    accent: 'teal',
    exhibits: [
      {
        id: 'eng-solar-storage',
        roomId: 'energy',
        year: '2010–2026',
        era: 'historical',
        title: {
          en: 'Perovskite Solar & Grid-Scale Batteries',
          fr: 'Solaire Pérovskite & Batteries Réseau',
        },
        tagline: {
          en: '90% solar cost collapse combined with solid-state and sodium-ion storage.',
          fr: 'Chute de 90 % du coût solaire couplée au stockage sodium-ion et solide.',
        },
        description: {
          en: 'Between 2006 and 2026, solar photovoltaics became the cheapest electricity in history, backed by utility-scale battery parks stabilizing renewable grids day and night.',
          fr: 'Entre 2006 et 2026, le photovoltaïque est devenu l’électricité la moins chère de l’histoire, épaulé par des parcs de batteries de grande capacité.',
        },
        breakthrough: {
          en: 'Solar + storage outcompeted fossil generation across most continents.',
          fr: 'Le couple solaire-batterie a surpassé la rentabilité fossile sur tous les continents.',
        },
        specs: [
          { label: { en: 'Cost Drop', fr: 'Baisse Coût' }, value: '-90% (2009–2026)' },
          { label: { en: 'Storage', fr: 'Stockage' }, value: 'LFP / Sodium-Ion' },
          { label: { en: 'Status', fr: 'Statut' }, value: 'Historical Fact' },
        ],
      },
      {
        id: 'eng-fusion-ignition',
        roomId: 'energy',
        year: '2022–2026',
        era: 'historical',
        title: {
          en: 'Laboratory Fusion Ignition Milestones',
          fr: 'Premières Ignitions de Fusion Nucléaire',
        },
        tagline: {
          en: 'Proving net energy gain from fusing hydrogen isotopes on Earth.',
          fr: 'Démonstration du gain énergétique net par fusion d’isotopes d’hydrogène.',
        },
        description: {
          en: 'Both inertial laser confinement (NIF) and high-temperature superconducting tokamaks shattered plasma duration and energy gain records in the early 2020s.',
          fr: 'Le confinement inertiel par laser et les tokamaks supraconducteurs ont battu les records de durée de plasma et de rendement net.',
        },
        breakthrough: {
          en: 'Repeated Q > 1 net energy reactions unlocked private & public fusion grids.',
          fr: 'Des réactions répétées à gain net Q > 1 ont ouvert la voie aux réacteurs commerciaux.',
        },
        specs: [
          { label: { en: 'Milestone', fr: 'Jalon' }, value: 'Dec 2022+' },
          { label: { en: 'Reaction', fr: 'Réaction' }, value: 'Deuterium-Tritium' },
          { label: { en: 'Status', fr: 'Statut' }, value: 'Historical Fact' },
        ],
      },
      {
        id: 'eng-arcology',
        roomId: 'energy',
        year: '2033–2046',
        era: 'future',
        title: {
          en: 'Orbital Solar & Carbon-to-Graphene Towers',
          fr: 'Solaire Orbital & Tours Carbone-Graphène',
        },
        tagline: {
          en: 'Capturing atmospheric CO₂ and converting it into ultra-strong building materials.',
          fr: 'Capturer le CO₂ atmosphérique pour le transformer en matériaux de construction ultra-légers.',
        },
        description: {
          en: 'Fictional 2046 Concept: Powered by compact fusion and microwave orbital solar beams, vertical eco-towers draw down excess carbon and turn it into graphene structural trusses.',
          fr: 'Concept Fictif 2046 : Alimentées par la fusion compacte, des tours écologiques transforment le carbone atmosphérique excédentaire en structures de graphène.',
        },
        breakthrough: {
          en: 'Cities act as net carbon sinks and self-cooling living ecosystems.',
          fr: 'Les villes deviennent des puits de carbone nets et des écosystèmes auto-rafraîchissants.',
        },
        specs: [
          { label: { en: 'Horizon', fr: 'Horizon' }, value: '2036–2046' },
          { label: { en: 'Output', fr: 'Produit' }, value: 'Carbon-Negative Concrete' },
          { label: { en: 'Status', fr: 'Statut' }, value: '2046 Fiction' },
        ],
      },
    ],
  },
];

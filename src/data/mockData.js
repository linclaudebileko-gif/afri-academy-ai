// mockData.js - Contenu structuré pour AFRI-ACADEMY AI

export const courseCategories = [
  {
    id: 'business',
    title: 'Catégorie Business',
    courses: [
      {
        id: 'ent-101',
        title: 'Fondations de l\'Entrepreneuriat Africain',
        lessons: [
          { title: '1. Identifier une opportunité locale', content: 'L\'Afrique regorge de besoins non satisfaits. Entreprendre commence par identifier un problème réel et concevoir une solution simple adaptée à la bourse locale.' },
          { title: '2. Valider son idée de business', content: 'Ne dépensez pas d\'argent avant d\'avoir parlé à 20 clients potentiels. Posez des questions ouvertes sur leurs douleurs réelles.' },
          { title: '3. Enregistrer son entreprise légalement', content: 'Comprendre les statuts juridiques locaux (SARL, entreprise individuelle) et les régimes fiscaux simplifiés pour les startups.' }
        ],
        quiz: {
          questions: [
            { q: 'Quelle est la première étape pour valider une idée ?', options: ['Créer un site web', 'Parler à des clients potentiels', 'Déposer un brevet', 'Louer des bureaux'], answer: 1 }
          ]
        }
      },
      {
        id: 'bmc-102',
        title: 'Business Model Canvas Africain',
        lessons: [
          { title: '1. Les 9 blocs du BMC', content: 'Segments de clientèle, proposition de valeur, canaux, relations clients, flux de revenus, ressources, activités, partenaires clés et structure des coûts.' }
        ]
      },
      {
        id: 'mgt-103',
        title: 'Gestion Administrative et Structuration',
        lessons: [
          { title: '1. Recruter ses premiers collaborateurs', content: 'Recherchez l\'alignement des valeurs et l\'énergie entrepreneuriale avant les diplômes prestigieux.' }
        ]
      }
    ]
  },
  {
    id: 'marketing',
    title: 'Catégorie Marketing',
    courses: [
      {
        id: 'wa-mkt',
        title: 'WhatsApp Business Marketing',
        lessons: [
          { title: '1. Configurer WhatsApp Business comme un Pro', content: 'Ajoutez votre catalogue de produits, vos horaires, et configurez des messages d\'accueil automatisés.' },
          { title: '2. Créer des tunnels de vente WhatsApp', content: 'Utilisez les statuts WhatsApp de manière narrative. Racontez l\'histoire de votre produit au lieu de poster uniquement des prix.' }
        ],
        quiz: {
          questions: [
            { q: 'Comment optimiser ses ventes sur WhatsApp ?', options: ['Poster 50 produits par jour', 'Utiliser les statuts pour raconter des histoires clients', 'Envoyer des spams en privé', 'Ne jamais répondre'], answer: 1 }
          ]
        }
      },
      {
        id: 'fb-ads',
        title: 'Facebook Ads pour l\'Afrique',
        lessons: [
          { title: '1. Ciblage local et petits budgets', content: 'En Afrique, ciblez par centres d\'intérêt larges et optimisez pour la messagerie (WhatsApp/Messenger) plutôt que les conversions de sites.' }
        ]
      },
      {
        id: 'tk-growth',
        title: 'TikTok & Reels : Vidéos Virales',
        lessons: [
          { title: '1. Le pouvoir du storytelling vidéo', content: 'Les algorithmes privilégient l\'authenticité. Montrez les coulisses de votre fabrication.' }
        ]
      }
    ]
  },
  {
    id: 'vente',
    title: 'Catégorie Vente',
    courses: [
      {
        id: 'closing-101',
        title: 'L\'Art du Closing & Vente directe',
        lessons: [
          { title: '1. Traiter les objections de prix', content: 'Quand un client dit "C\'est trop cher", il veut souvent dire "Je ne vois pas encore la valeur". Expliquez le retour sur investissement.' }
        ],
        quiz: {
          questions: [
            { q: 'Que signifie une objection sur le prix ?', options: ['Le client est fâché', 'La valeur perçue est insuffisante', 'Le produit est mauvais', 'Il faut abandonner'], answer: 1 }
          ]
        }
      }
    ]
  },
  {
    id: 'finance',
    title: 'Catégorie Finance',
    courses: [
      {
        id: 'fin-compta',
        title: 'Comptabilité Simplifiée de Trésorerie',
        lessons: [
          { title: '1. Séparer argent personnel et argent de l\'entreprise', content: 'C\'est l\'erreur numéro 1 des entrepreneurs. Fixez-vous un salaire fixe et ouvrez un compte mobile money/bancaire dédié.' }
        ]
      }
    ]
  },
  {
    id: 'ia-category',
    title: 'Catégorie Intelligence Artificielle',
    courses: [
      {
        id: 'chatgpt-prod',
        title: 'ChatGPT pour Booster sa Productivité',
        lessons: [
          { title: '1. Rédiger de meilleurs prompts', content: 'Donnez un rôle à l\'IA (Ex: "Agis en tant que marketeur expert en Côte d\'Ivoire") et fournissez du contexte.' }
        ]
      }
    ]
  },
  {
    id: 'agriculture',
    title: 'Catégorie Agriculture & Agro-business',
    courses: [
      {
        id: 'agro-mod',
        title: 'Agro-business : De la terre au marché',
        lessons: [
          { title: '1. Choisir des cultures à cycle court', content: 'Le maraîchage (tomates, piments, oignons) permet d\'obtenir des retours sur investissement rapides sous 3 à 6 mois.' }
        ]
      }
    ]
  }
];

export const aiUniversityCourses = [
  {
    id: 'ai-init',
    title: 'Initiation à l\'IA & Prompt Engineering',
    duration: '2 semaines',
    modules: ['Concepts de base des LLMs', 'Prompts directifs vs interactifs', 'Optimisation pour le business']
  },
  {
    id: 'ai-auto',
    title: 'Automatisation de Business avec Make & Zapier',
    duration: '4 semaines',
    modules: ['Connecter WhatsApp à Google Sheets', 'Création d\'un CRM automatisé', 'Envoi d\'alertes clients']
  },
  {
    id: 'ai-saas',
    title: 'Création de SaaS de A à Z sans coder',
    duration: '6 semaines',
    modules: ['No-code avec Bubble et FlutterFlow', 'Intégration d\'API OpenAI', 'Systèmes de paiement locaux (Wave, MTN)']
  }
];

export const mentors = [
  {
    id: 'tony',
    name: 'Tony E. (Le Mentor d\'Écosystème)',
    role: 'Investisseur & Champion du Capitalisme Africain',
    avatar: 'TE',
    bio: 'Pionnier de l\'Africapitalisme, il prône le rôle clé du secteur privé dans le développement du continent.',
    welcomeMessage: 'Bonjour futur leader ! L\'Afrique ne sera construite que par ses entrepreneurs. Quel projet souhaites-tu structurer aujourd\'hui ?',
    context: 'africapitalism, infrastructure, institutional investment, local empowerment, scaling'
  },
  {
    id: 'aliko',
    name: 'Aliko D. (L\'Industriel)',
    role: 'Milliardaire de la Production Locale',
    avatar: 'AD',
    bio: 'Le roi du ciment et de l\'agro-industrie. Expert absolu en logistique et en économie d\'échelle.',
    welcomeMessage: 'Bonjour. Si tu veux bâtir un empire, tu dois contrôler ta chaîne logistique et fabriquer localement. Dis-moi, quel produit veux-tu fabriquer ou distribuer ?',
    context: 'industry, manufacturing, distribution, local production, market share, scaling infrastructure'
  },
  {
    id: 'rebecca',
    name: 'Rebecca E. (La Tech Mentor)',
    role: 'Entrepreneure Tech & Business Angel',
    avatar: 'RE',
    bio: 'Leader influente de la scène technologique africaine, spécialiste du financement de startups et de la résilience.',
    welcomeMessage: 'Salut ! Dans la tech africaine, l\'agilité et le bootstrapping sont rois. Quel produit numérique ou service lances-tu ?',
    context: 'technology, software, fundraising, venture capital, pitch, bootstrapping, digital transformation'
  },
  {
    id: 'patrice',
    name: 'Patrice M. (Le Financier)',
    role: 'Président de Fonds d\'Investissement',
    avatar: 'PM',
    bio: 'Expert des industries extractives, des services financiers et de la philanthropie entrepreneuriale.',
    welcomeMessage: 'Bienvenue. Bâtir la richesse commence par une gestion rigoureuse des flux de trésorerie et la recherche des bons partenaires de co-investissement. Parlons chiffres.',
    context: 'finance, valuation, investment banking, partnerships, corporate strategy, risk management'
  }
];

export const businessScenarios = [
  {
    id: 'scen-1',
    title: 'Négociation Client Clé',
    description: 'Un grand distributeur local adore votre jus de fruit artisanal. Il veut commander 5 000 bouteilles (votre capacité mensuelle max), mais exige une remise de 45% sur votre prix habituel de 1 000 FCFA, promettant des volumes doublés le mois prochain.',
    metrics: { cash: 60, reputation: 50, morale: 50 },
    options: [
      {
        text: 'Accepter la remise pour rentrer sur le réseau de distribution.',
        impact: { cash: -15, reputation: 25, morale: 10 },
        feedback: 'Excellent pour la notoriété ! Cependant, votre marge est presque nulle. La trésorerie souffre ce mois-ci.'
      },
      {
        text: 'Refuser catégoriquement et proposer un rabais maximum de 15%.',
        impact: { cash: 10, reputation: -10, morale: -5 },
        feedback: 'Vous gardez vos marges intactes, mais le distributeur réduit sa commande à 500 bouteilles. Vous manquez une belle vitrine.'
      },
      {
        text: 'Négocier une remise de 30% en échange d\'un paiement à la livraison (et non à 60 jours).',
        impact: { cash: 15, reputation: 15, morale: 15 },
        feedback: 'Excellente négociation ! Vous protégez votre trésorerie tout en accédant à un client de prestige.'
      }
    ]
  },
  {
    id: 'scen-2',
    title: 'Crise de Trésorerie Mobile Money',
    description: 'Votre principal point de vente numérique subit un piratage temporaire et vos fonds Wave/MTN sont bloqués pour 15 jours. Vous devez payer vos fournisseurs demain sous peine de rupture de stock.',
    metrics: { cash: 30, reputation: 60, morale: 50 },
    options: [
      {
        text: 'Expliquer honnêtement la situation aux fournisseurs et négocier un délai.',
        impact: { cash: 5, reputation: -10, morale: 20 },
        feedback: 'Les fournisseurs de confiance acceptent, préservant votre trésorerie opérationnelle, bien que votre réputation de ponctualité soit légèrement écornée.'
      },
      {
        text: 'Prendre un crédit rapide à taux élevé (15% mensuel) pour honorer les paiements.',
        impact: { cash: -20, reputation: 10, morale: -10 },
        feedback: 'Fournisseurs payés à temps ! Mais le remboursement du prêt avec intérêt va plomber vos bénéfices du mois prochain.'
      },
      {
        text: 'Lancer une vente flash à -40% en espèces physiques pour encaisser du cash rapidement.',
        impact: { cash: 25, reputation: 5, morale: 15 },
        feedback: 'Succès ! Les clients se ruent sur la promo. Vous payez vos fournisseurs en cash, même si vous sacrifiez une partie de vos marges.'
      }
    ]
  }
];

export const weeklyChallenges = [
  { id: 'ch-1', title: 'Challenge Vente WhatsApp', desc: 'Obtenez 5 nouvelles commandes uniquement via vos statuts WhatsApp.', points: 150, category: 'Vente' },
  { id: 'ch-2', title: 'Challenge Pitch Éclair', desc: 'Rédigez un pitch de 30 secondes pour votre projet et enregistrez-vous.', points: 100, category: 'Pitch' },
  { id: 'ch-3', title: 'Challenge Gestion des Coûts', desc: 'Listez et éliminez 3 dépenses inutiles de votre budget business ce mois-ci.', points: 120, category: 'Finance' },
  { id: 'ch-4', title: 'Challenge Créativité IA', desc: 'Générez un calendrier éditorial de 30 jours pour vos réseaux sociaux avec le Coach IA.', points: 130, category: 'Marketing & IA' }
];

export const leaderboard = [
  { rank: 1, name: 'Moussa Diop (Sénégal)', points: 1850, badge: 'Closing Master' },
  { rank: 2, name: 'Amine Bensalah (Maroc)', points: 1720, badge: 'Expert Marketing' },
  { rank: 3, name: 'Chinedu Okafor (Nigeria)', points: 1690, badge: 'Consultant IA' },
  { rank: 4, name: 'Clarisse K. (Côte d\'Ivoire)', points: 1540, badge: 'Entrepreneur Digital' },
  { rank: 5, name: 'Vous', points: 450, badge: 'Novice' }
];

export const expertMarketplace = [
  { id: 'exp-1', name: 'Dr. Jean-Luc Koffi', specialty: 'Structuration Juridique & Fiscalité Afrique de l\'Ouest', rate: '25 $/h', rating: 4.9, image: 'JK' },
  { id: 'exp-2', name: 'Fatoumata Diallo', specialty: 'Growth Marketing & WhatsApp Automation', rate: '20 $/h', rating: 4.8, image: 'FD' },
  { id: 'exp-3', name: 'Marc-Antoine SOUZA', specialty: 'Business Plan & Levée de fonds Seed/Series A', rate: '35 $/h', rating: 5.0, image: 'MS' },
  { id: 'exp-4', name: 'Esther Amadou', specialty: 'Agro-business & Optimisation des chaînes agricoles', rate: '15 $/h', rating: 4.7, image: 'EA' }
];

export const opportunities = [
  { id: 'opp-1', type: 'Financement', title: 'Subvention Tony Elumelu Foundation', amount: '5 000 $', deadline: '31 Décembre', desc: 'Capital d\'amorçage non remboursable pour les startups africaines innovantes.' },
  { id: 'opp-2', type: 'Freelance', title: 'Création d\'un tunnel de vente WhatsApp Business', client: 'E-commerce Wax & Mode', budget: '250 $', desc: 'Mise en place de catalogue et automatisation de réponses pour une boutique de mode.' },
  { id: 'opp-3', type: 'Appel à projets', title: 'Défi Agro-Tech Afrique de l\'Est', organizer: 'BAD (Banque Africaine de Développement)', reward: '20 000 $', desc: 'Recherche de solutions innovantes pour lutter contre les pertes post-récolte.' },
  { id: 'opp-4', type: 'Emploi', title: 'Consultant Marketing Digital Junior', location: 'Hybride (Dakar / Télétravail)', company: 'Afri-Consulting', salary: '400 000 FCFA/mois', desc: 'Gestion de portefeuilles clients sur Facebook Ads et TikTok.' }
];

export const christianTeachings = [
  {
    topic: 'Le Leadership Biblique & Serviteur',
    verse: 'Marc 10:44 - "Et quiconque veut être le premier parmi vous, qu\'il soit l\'esclave de tous."',
    concept: 'L\'entrepreneur chrétien ne cherche pas le pouvoir, mais le service. Le succès de votre entreprise dépend de la valeur que vous apportez et de votre dévouement à vos clients et employés.'
  },
  {
    topic: 'L\'Intégrité dans les Affaires',
    verse: 'Proverbes 11:1 - "La balance fausse est en horreur à l\'Éternel, mais le poids juste lui est agréable."',
    concept: 'Ne trichez jamais sur la qualité de vos produits ou vos déclarations financières. La bénédiction durable repose sur l\'honnêteté et la transparence totale.'
  },
  {
    topic: 'La Gestion Financière selon la Sagesse Divine',
    verse: 'Proverbes 21:20 - "De précieux trésors et de l\'huile sont dans la demeure du sage ; mais l\'homme insensé les engloutit."',
    concept: 'L\'épargne, la réinvestissement et le refus des dettes toxiques. Apprenez à gérer les ressources de l\'entreprise comme un intendant fidèle pour le compte de Dieu.'
  }
];

export const kidsLessons = [
  {
    id: 'kid-1',
    title: 'D\'où vient l\'argent ? 💰',
    content: 'L\'argent ne pousse pas sur les arbres ! C\'est un outil qu\'on reçoit en échange d\'un travail ou d\'un service rendu qui aide les autres.',
    quiz: {
      q: 'Comment gagne-t-on de l\'argent honnêtement ?',
      options: ['En le trouvant par terre', 'En aidant et en vendant un service ou un produit utile', 'En attendant simplement d\'être grand'],
      answer: 1
    }
  },
  {
    id: 'kid-2',
    title: 'Épargner, Dépenser, Donner 🐷',
    content: 'Divise ton argent de poche en 3 tirelires : 1. Épargne (pour un grand projet futur), 2. Dépense (pour tes petits plaisirs actuels), 3. Don (pour aider un ami ou une association).',
    quiz: {
      q: 'Quel est le meilleur réflexe quand tu reçois de l\'argent ?',
      options: ['Tout dépenser tout de suite en bonbons 🍬', 'Le ranger dans tes tirelires pour organiser tes projets 📊', 'Le cacher sous ton lit 🛏️'],
      answer: 1
    }
  }
];

import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  GraduationCap,
  Award,
  MessageSquare,
  Users,
  Briefcase,
  Heart,
  Compass,
  BarChart3,
  AlertCircle,
  FileText,
  CheckCircle,
  Trophy,
  UserCheck,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Play,
  Star,
  Calendar,
  RefreshCw,
  X,
  Check,
  Lock,
  ChevronRight,
  Menu,
  HelpCircle,
  ArrowRight,
  BookMarked,
  DollarSign,
  TrendingUp,
  User,
  Activity
} from 'lucide-react';

import {
  courseCategories,
  aiUniversityCourses,
  mentors,
  businessScenarios,
  weeklyChallenges,
  leaderboard,
  expertMarketplace,
  opportunities,
  christianTeachings,
  kidsLessons
} from './data/mockData';

export default function App() {
  // Navigation & View States
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pricingModalOpen, setPricingModalOpen] = useState(false);
  
  // User Profile State
  const [user, setUser] = useState({
    name: 'Mamadou Diallo',
    plan: 'Starter', // Starter, Business, Premium
    xp: 450,
    points: 150,
    revenue: 125000, // FCFA simulated
    badges: ['Novice Entrepreneur'],
    completedLessons: [],
    completedChallenges: [],
    completedQuizzes: [],
    diagnostic: null // Will store { score, study, experience, sector, goals, income, strengths, weaknesses, recommendedPath }
  });

  // Mode AFRI-SPIRIT (Chrétien)
  const [spiritMode, setSpiritMode] = useState(false);

  // Diagnostic questionnaire state
  const [diagForm, setDiagForm] = useState({
    study: 'Baccalauréat',
    experience: 'Débutant (sans entreprise)',
    sector: 'Commerce / E-commerce',
    goals: 'Créer mon entreprise et trouver mes 10 premiers clients',
    income: 'Moins de 50 000 FCFA / mois'
  });
  const [diagnosticLoading, setDiagnosticLoading] = useState(false);

  // Course library states
  const [selectedCategory, setSelectedCategory] = useState('business');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [quizActive, setQuizActive] = useState(false);
  const [selectedQuizOption, setSelectedQuizOption] = useState(null);
  const [quizFeedback, setQuizFeedback] = useState(null);

  // Coach IA chat states
  const [coachMessages, setCoachMessages] = useState([
    {
      sender: 'ai',
      text: 'Bonjour ! Je suis ton Coach IA disponible 24h/24. Je connais les réalités des marchés africains. Pose-moi une question sur ton entreprise, ton marketing ou tes finances !',
      time: '10:00'
    }
  ]);
  const [coachInput, setCoachInput] = useState('');

  // Mentor IA states
  const [selectedMentor, setSelectedMentor] = useState(mentors[0]);
  const [mentorMessages, setMentorMessages] = useState({
    tony: [{ sender: 'mentor', text: mentors[0].welcomeMessage, time: '10:02' }],
    aliko: [{ sender: 'mentor', text: mentors[1].welcomeMessage, time: '10:02' }],
    rebecca: [{ sender: 'mentor', text: mentors[2].welcomeMessage, time: '10:02' }],
    patrice: [{ sender: 'mentor', text: mentors[3].welcomeMessage, time: '10:02' }]
  });
  const [mentorInput, setMentorInput] = useState('');

  // Business Simulator states
  const [simIndex, setSimIndex] = useState(0);
  const [simMetrics, setSimMetrics] = useState({ cash: 50, reputation: 50, morale: 50 });
  const [simFeedback, setSimFeedback] = useState('');
  const [simGameOver, setSimGameOver] = useState(false);
  const [simSuccess, setSimSuccess] = useState(false);

  // Document Generator states
  const [docType, setDocType] = useState('business-plan');
  const [docParams, setDocParams] = useState({
    companyName: 'AfriDélices',
    sector: 'Agro-alimentaire / Transformation de fruits',
    description: 'Production et livraison à domicile de jus naturels locaux sans conservateur à Abidjan.',
    targetClient: 'Familles de la classe moyenne et bureaux à Cocody',
    fundingNeeded: '1 500 000 FCFA'
  });
  const [generatedDoc, setGeneratedDoc] = useState(null);
  const [isGeneratingDoc, setIsGeneratingDoc] = useState(false);

  // Certification states
  const [certQuizActive, setCertQuizActive] = useState(null); // certificate object
  const [certAnswers, setCertAnswers] = useState({});
  const [certResult, setCertResult] = useState(null);
  const [generatedCertificates, setGeneratedCertificates] = useState([]);

  // Community State
  const [communityPosts, setCommunityPosts] = useState([
    {
      id: 1,
      author: 'Clarisse K. (Abidjan)',
      avatar: 'CK',
      content: 'Grâce au module de closing, j\'ai sécurisé mon premier contrat de distribution avec un supermarché local ! Ne négligez pas la négociation.',
      likes: 24,
      comments: 5,
      time: 'Il y a 2h'
    },
    {
      id: 2,
      author: 'Amine Bensalah (Casablanca)',
      avatar: 'AB',
      content: 'La campagne WhatsApp Marketing a généré 45 leads en 3 jours pour seulement 10$ dépensés sur Facebook. La méthode marche à 100% !',
      likes: 18,
      comments: 3,
      time: 'Il y a 4h'
    }
  ]);
  const [newPostContent, setNewPostContent] = useState('');

  // Marketplace states
  const [bookedSessions, setBookedSessions] = useState([]);
  const [bookingModal, setBookingModal] = useState(null);

  // Opportunities State
  const [appliedOpps, setAppliedOpps] = useState([]);

  // Afri-Kids program states
  const [kidsLessonIndex, setKidsLessonIndex] = useState(0);
  const [kidsQuizAnswer, setKidsQuizAnswer] = useState(null);
  const [kidsQuizFeedback, setKidsQuizFeedback] = useState(null);

  // Change Theme dynamically based on Kids mode
  const isKidsTheme = activeTab === 'kids';
  const isSpiritTheme = spiritMode && activeTab !== 'kids';

  // AI responses generator helper
  const handleSendMessageToCoach = (textToSend) => {
    const text = textToSend || coachInput;
    if (!text.trim()) return;

    const newMsgs = [...coachMessages, { sender: 'user', text, time: 'En cours' }];
    setCoachMessages(newMsgs);
    setCoachInput('');

    setTimeout(() => {
      let reply = '';
      const lowercaseText = text.toLowerCase();

      if (lowercaseText.includes('client') || lowercaseText.includes('vente') || lowercaseText.includes('vendre')) {
        reply = "Pour obtenir vos premiers clients en Afrique, je vous conseille :\n1. Le bouche-à-oreille et votre réseau chaud (famille, amis, voisins).\n2. Utilisez le statut WhatsApp Business : postez des vidéos de coulisses et des bénéfices concrets plutôt que de simples images de produits.\n3. Proposez une offre irrésistible de lancement (ex : 'Achetez-en 1, obtenez le 2ème à moitié prix pour les 15 premiers clients').";
      } else if (lowercaseText.includes('facebook') || lowercaseText.includes('marketing') || lowercaseText.includes('publicité')) {
        reply = "Pour lancer une campagne Facebook efficace en Afrique :\n1. Ciblez précisément les grandes villes (ex : Cocody, Dakar Plateau) plutôt que des pays entiers pour ne pas gaspiller votre budget.\n2. Choisissez l'objectif 'Messages WhatsApp' car les taux de conversion sont 5 fois plus élevés sur WhatsApp que sur un site web externe.\n3. Utilisez une vidéo démonstrative simple filmée avec votre téléphone portable (les vidéos authentiques convertissent mieux).";
      } else if (lowercaseText.includes('finance') || lowercaseText.includes('argent') || lowercaseText.includes('capital') || lowercaseText.includes('budget')) {
        reply = "Voici les 3 règles d'or de la finance de démarrage :\n1. SÉPAREZ absolument vos comptes personnels et professionnels. Ne piochez jamais dans la caisse de l'entreprise pour des besoins familiaux.\n2. Notez chaque centime entrant et sortant dans un cahier ou sur Google Sheets.\n3. Pratiquez le bootstrapping : démarrez petit avec vos propres ressources avant de chercher des financements extérieurs.";
      } else {
        reply = "C'est une excellente question pour votre parcours d'entrepreneur. Pour y répondre efficacement : ciblez d'abord un besoin urgent de votre communauté, testez une offre simple à faible coût, puis utilisez WhatsApp Business pour fidéliser vos clients et propulser vos ventes. Avez-vous besoin que je vous aide à rédiger un plan d'action précis ?";
      }

      setCoachMessages([...newMsgs.slice(0, -1), { sender: 'user', text, time: '10:05' }, { sender: 'ai', text: reply, time: '10:05' }]);
      // Award XP
      setUser(prev => ({ ...prev, xp: prev.xp + 10 }));
    }, 1000);
  };

  // Mentor chat replies generator
  const handleSendMessageToMentor = (textToSend) => {
    const text = textToSend || mentorInput;
    if (!text.trim()) return;

    const currentMentor = selectedMentor;
    const mentorId = currentMentor.id;
    const currentMentorHistory = mentorMessages[mentorId] || [];

    const newMsgs = [...currentMentorHistory, { sender: 'user', text, time: 'En cours' }];
    setMentorMessages(prev => ({ ...prev, [mentorId]: newMsgs }));
    setMentorInput('');

    setTimeout(() => {
      let reply = '';
      const lowercaseText = text.toLowerCase();

      if (mentorId === 'tony') {
        if (lowercaseText.includes('financement') || lowercaseText.includes('argent') || lowercaseText.includes('capital')) {
          reply = "Le capital est important, mais la discipline et la vision le sont encore plus. Mon fonds accorde 5000$ d'amorçage, mais ce qui compte c'est l'encadrement et la manière dont vous allez itérer. Concentrez-vous sur la création de valeur partagée.";
        } else {
          reply = "Dans le cadre de l'Africapitalisme, chaque investissement doit avoir un impact social et économique. Ciblez des secteurs fondamentaux comme l'énergie, l'agriculture ou la santé numérique.";
        }
      } else if (mentorId === 'aliko') {
        if (lowercaseText.includes('concurrence') || lowercaseText.includes('grandir') || lowercaseText.includes('marché')) {
          reply = "Pour éliminer la concurrence, vous devez être le producteur le moins cher et le plus fiable. Cela passe par l'intégration verticale : contrôlez vos matières premières, votre usine, et vos camions de livraison.";
        } else {
          reply = "Ne cherchez pas les raccourcis. L'industrie demande de la patience. Construisez des fondations solides, gérez rigoureusement vos coûts opérationnels, et visez l'autosuffisance nationale.";
        }
      } else if (mentorId === 'rebecca') {
        reply = "La technologie en Afrique doit résoudre des problèmes réels d'infrastructure. Pas besoin de copier la Silicon Valley. Construisez léger, intégrez le Mobile Money, et assurez-vous que votre application fonctionne même avec une connexion faible.";
      } else if (mentorId === 'patrice') {
        reply = "Les grands projets exigent des partenariats stratégiques mondiaux et locaux solides. Soignez votre gouvernance d'entreprise et respectez scrupuleusement la réglementation locale. C'est ainsi qu'on attire les investissements massifs.";
      }

      setMentorMessages(prev => ({
        ...prev,
        [mentorId]: [
          ...newMsgs.slice(0, -1),
          { sender: 'user', text, time: '10:06' },
          { sender: 'mentor', text: reply, time: '10:06' }
        ]
      }));
      setUser(prev => ({ ...prev, xp: prev.xp + 15 }));
    }, 1000);
  };

  // Run business diagnostic
  const runDiagnostic = (e) => {
    e.preventDefault();
    setDiagnosticLoading(true);
    
    setTimeout(() => {
      // Calculate score based on inputs
      let score = 55;
      if (diagForm.study === 'Master / Doctorat') score += 10;
      if (diagForm.experience.includes('intermédiaire') || diagForm.experience.includes('Confirmé')) score += 15;
      if (diagForm.goals.length > 30) score += 5;
      if (diagForm.income.includes('50 000') || diagForm.income.includes('200 000')) score += 10;

      const strengths = [];
      const weaknesses = [];
      const recommendedPath = [];

      if (diagForm.sector.includes('Commerce')) {
        strengths.push('Adaptabilité commerciale', 'Connaissance des marchés de détail');
        weaknesses.push('Absence de barrière à l\'entrée', 'Marges faibles sous pression concurrentielle');
        recommendedPath.push('Mois 1: Marketing WhatsApp', 'Mois 2: Négociation & Closing', 'Mois 3: Comptabilité de trésorerie');
      } else if (diagForm.sector.includes('Agriculture')) {
        strengths.push('Secteur essentiel à forte demande', 'Disponibilité des ressources');
        weaknesses.push('Vulnérabilité climatique', 'Logistique de stockage complexe');
        recommendedPath.push('Mois 1: Agro-business moderne', 'Mois 2: Gestion financière agricole', 'Mois 3: Automatisation de la distribution');
      } else {
        strengths.push('Potentiel de croissance rapide', 'Scalabilité numérique');
        weaknesses.push('Difficulté d\'adoption technologique par les clients locaux', 'Besoin de compétences en prompt engineering');
        recommendedPath.push('Mois 1: Prompt Engineering pour Business', 'Mois 2: Création de SaaS No-code', 'Mois 3: Growth hacking africain');
      }

      setUser(prev => ({
        ...prev,
        xp: prev.xp + 100,
        diagnostic: {
          score,
          study: diagForm.study,
          experience: diagForm.experience,
          sector: diagForm.sector,
          goals: diagForm.goals,
          income: diagForm.income,
          strengths,
          weaknesses,
          recommendedPath
        }
      }));
      setDiagnosticLoading(false);
      setActiveTab('learning-path');
    }, 1500);
  };

  // Business Simulator Game logic
  const handleSimChoice = (option) => {
    const newMetrics = {
      cash: Math.max(0, Math.min(100, simMetrics.cash + option.impact.cash)),
      reputation: Math.max(0, Math.min(100, simMetrics.reputation + option.impact.reputation)),
      morale: Math.max(0, Math.min(100, simMetrics.morale + option.impact.morale))
    };
    
    setSimMetrics(newMetrics);
    setSimFeedback(option.feedback);

    if (newMetrics.cash <= 15 || newMetrics.morale <= 15 || newMetrics.reputation <= 15) {
      setSimGameOver(true);
      setSimSuccess(false);
    } else {
      // Move to next scenario or complete
      if (simIndex + 1 < businessScenarios.length) {
        setTimeout(() => {
          setSimIndex(prev => prev + 1);
          setSimFeedback('');
        }, 3500);
      } else {
        setSimGameOver(true);
        setSimSuccess(true);
        setUser(prev => ({
          ...prev,
          xp: prev.xp + 200,
          points: prev.points + 50,
          badges: [...prev.badges, 'Gestionnaire Résilient']
        }));
      }
    }
  };

  const restartSimulator = () => {
    setSimIndex(0);
    setSimMetrics({ cash: 50, reputation: 50, morale: 50 });
    setSimFeedback('');
    setSimGameOver(false);
    setSimSuccess(false);
  };

  // Document Generator
  const generateDocument = (e) => {
    e.preventDefault();
    setIsGeneratingDoc(true);
    setTimeout(() => {
      let content = '';
      if (docType === 'business-plan') {
        content = `=========================================
BUSINESS PLAN : ${docParams.companyName.toUpperCase()}
=========================================
Secteur d'activité : ${docParams.sector}
Porteur de projet : ${user.name}

1. EXECUTIVE SUMMARY
${docParams.companyName} apporte une réponse ciblée aux besoins du marché local. Notre produit se distingue par sa qualité et son accessibilité. Nous ciblons en priorité ${docParams.targetClient}.

2. ANALYSE DU MARCHÉ AFRICAIN
Le marché dans le secteur ${docParams.sector} présente une croissance forte stimulée par la transition numérique et l'urbanisation rapide. Nos concurrents manquent de réactivité et de service personnalisé.

3. PLAN STRATÉGIQUE ET CANAUX
- Ventes en direct via WhatsApp Business
- Partenariats avec des distributeurs de quartier
- Livraison express par moto-taxis (Mobile Money accepted)

4. STRUCTURE FINANCIÈRE
- Besoin en financement initial : ${docParams.fundingNeeded}
- Seuil de rentabilité : Visé dès le 3ème mois d'activité
- Objectif de vente mensuel : 500 unités`;
      } else if (docType === 'pitch-deck') {
        content = `=========================================
PITCH DECK ECLAIR - ${docParams.companyName.toUpperCase()}
=========================================
Slide 1: Le Problème
Les clients souffrent du manque de solutions locales fiables dans le secteur : ${docParams.sector}.

Slide 2: Notre Solution
${docParams.description}

Slide 3: Le Marché Cible
${docParams.targetClient}

Slide 4: Pourquoi Maintenant ?
L'adoption du Mobile Money et de WhatsApp Business facilite les transactions directes sans intermédiaire.

Slide 5: L'Appel à l'Action
Nous recherchons un financement de ${docParams.fundingNeeded} pour acheter l'équipement initial et lancer notre marketing local.`;
      } else {
        content = `=========================================
PROPOSITION COMMERCIALE - ${docParams.companyName.toUpperCase()}
=========================================
À l'attention de : ${docParams.targetClient}
Rédigé par : ${user.name}

Objet : Solution innovante pour vos besoins dans le secteur ${docParams.sector}.

Monsieur/Madame,
Nous avons le plaisir de vous soumettre notre proposition de services pour répondre à vos attentes spécifiques :
- Service personnalisé conforme à vos exigences de qualité.
- Tarifs compétitifs adaptés au marché local.
- Délais de livraison garantis sous 24 heures.

Budget d'intervention proposé : ${docParams.fundingNeeded}
Modalités de paiement : 50% à la commande, 50% à la livraison (Wave ou MTN Money).`;
      }

      setGeneratedDoc(content);
      setIsGeneratingDoc(false);
      setUser(prev => ({ ...prev, xp: prev.xp + 50 }));
    }, 1500);
  };

  // Quizzes for Certification
  const handleQuizSubmit = (certId, questions) => {
    let score = 0;
    questions.forEach((q, idx) => {
      if (certAnswers[idx] === q.correct) score++;
    });

    const isPassed = score === questions.length;
    setCertResult({
      score,
      total: questions.length,
      passed: isPassed
    });

    if (isPassed) {
      const newCert = {
        id: certId,
        title: getCertTitle(certId),
        date: new Date().toLocaleDateString('fr-FR'),
        qrUrl: `https://verify.afriacademy.ai/cert/${certId}-${Math.floor(1000 + Math.random() * 9000)}`
      };
      setGeneratedCertificates(prev => [...prev, newCert]);
      setUser(prev => ({
        ...prev,
        xp: prev.xp + 300,
        badges: [...prev.badges, `Certifié ${newCert.title}`]
      }));
    }
  };

  const getCertTitle = (id) => {
    const titles = {
      'dig-ent': 'Entrepreneur Digital',
      'mkt-exp': 'Expert Marketing',
      'ia-cons': 'Consultant IA',
      'fin-mgt': 'Gestionnaire Financier'
    };
    return titles[id] || 'Expert Afri-Academy';
  };

  // Quick course quiz
  const handleCourseQuizAnswer = (optionIndex, correctIndex) => {
    setSelectedQuizOption(optionIndex);
    if (optionIndex === correctIndex) {
      setQuizFeedback({ success: true, text: 'Félicitations ! Excellente réponse. +50 XP obtenus.' });
      setUser(prev => ({
        ...prev,
        xp: prev.xp + 50,
        completedLessons: [...prev.completedLessons, selectedCourse.lessons[currentLessonIndex].title]
      }));
    } else {
      setQuizFeedback({ success: false, text: 'Mauvaise réponse. Réessayez après avoir relu la leçon !' });
    }
  };

  // Challenge completion simulation
  const completeChallenge = (challenge) => {
    if (user.completedChallenges.includes(challenge.id)) return;
    setUser(prev => ({
      ...prev,
      xp: prev.xp + challenge.points,
      points: prev.points + challenge.points,
      completedChallenges: [...prev.completedChallenges, challenge.id],
      badges: [...prev.badges, `Défi : ${challenge.title}`]
    }));
  };

  // Community posts
  const handleAddPost = (e) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    const newPost = {
      id: communityPosts.length + 1,
      author: `${user.name} (${user.plan})`,
      avatar: user.name.substring(0, 2).toUpperCase(),
      content: newPostContent,
      likes: 0,
      comments: 0,
      time: 'À l\'instant'
    };

    setCommunityPosts([newPost, ...communityPosts]);
    setNewPostContent('');
    setUser(prev => ({ ...prev, xp: prev.xp + 20 }));
  };

  // Expert booking
  const handleBookExpert = (expert) => {
    const session = {
      expert,
      id: Math.floor(1000 + Math.random() * 9000),
      time: 'Demain à 14:00 (Fuseau GMT)',
      status: 'Confirmé'
    };
    setBookedSessions([...bookedSessions, session]);
    setBookingModal(null);
    setUser(prev => ({ ...prev, xp: prev.xp + 30 }));
  };

  // Opportunities Application
  const applyForOpportunity = (opp) => {
    if (appliedOpps.includes(opp.id)) return;
    setAppliedOpps([...appliedOpps, opp.id]);
    setUser(prev => ({ ...prev, xp: prev.xp + 40 }));
  };

  // Kids Module Interactive Quiz
  const handleKidsQuiz = (optionIdx, correctIdx) => {
    setKidsQuizAnswer(optionIdx);
    if (optionIdx === correctIdx) {
      setKidsQuizFeedback('Super ! C\'est la bonne réponse ! 🎉 +50 points Étoile ⭐️');
      setUser(prev => ({ ...prev, xp: prev.xp + 30 }));
    } else {
      setKidsQuizFeedback('Oups, essaie encore ! Tu peux y arriver ! 💪');
    }
  };

  // Pricing Selector
  const changePlan = (newPlan) => {
    setUser(prev => ({ ...prev, plan: newPlan }));
    setPricingModalOpen(false);
  };

  // Mock course selector helper
  const openCourse = (course) => {
    setSelectedCourse(course);
    setCurrentLessonIndex(0);
    setQuizActive(false);
    setSelectedQuizOption(null);
    setQuizFeedback(null);
  };

  // Sidebar link locks check based on plan
  const isFeatureLocked = (featureTab) => {
    if (user.plan === 'Premium') return false;
    
    // Business Plan locks marketplace, certifications
    if (user.plan === 'Business') {
      return ['certifications', 'marketplace'].includes(featureTab);
    }
    
    // Starter Plan locks mentors, marketplace, certifications
    if (user.plan === 'Starter') {
      return ['mentors', 'marketplace', 'certifications', 'simulator'].includes(featureTab);
    }
    
    return false;
  };

  return (
    <div className={`app-container ${isKidsTheme ? 'kids-theme' : ''} ${isSpiritTheme ? 'spirit-theme' : ''}`}>
      
      {/* Mobile Header */}
      <header className="mobile-header">
        <div className="brand">
          <div className="brand-logo">AA</div>
          <div className="brand-text">
            <h2>AFRI-ACADEMY AI</h2>
            <span>Sénégal / Côte d'Ivoire / Maroc</span>
          </div>
        </div>
        <button className="btn btn-outline" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <Menu size={20} />
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-logo">AA</div>
          <div className="brand-text">
            <h2>AFRI-ACADEMY</h2>
            <span>Université IA Entrepreneurs</span>
          </div>
          {mobileMenuOpen && (
            <button className="btn btn-outline" style={{ padding: '4px', marginLeft: 'auto' }} onClick={() => setMobileMenuOpen(false)}>
              <X size={18} />
            </button>
          )}
        </div>

        {/* Plan Header inside Sidebar */}
        <div className="glass-panel" style={{ padding: '0.75rem', marginBottom: '1rem', border: '1px solid var(--accent)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Abonnement :</span>
            <span className="premium-badge">{user.plan}</span>
          </div>
          <button className="btn btn-accent" style={{ width: '100%', padding: '0.4rem', fontSize: '0.75rem' }} onClick={() => setPricingModalOpen(true)}>
            Changer de forfait
          </button>
        </div>

        <nav className="nav-menu">
          <span className="nav-section-title">Université & Diagnostics</span>
          <div className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => { setActiveTab('dashboard'); setMobileMenuOpen(false); }}>
            <BarChart3 size={18} /> Tableau de Bord
          </div>
          <div className={`nav-item ${activeTab === 'diagnostic' ? 'active' : ''}`} onClick={() => { setActiveTab('diagnostic'); setMobileMenuOpen(false); }}>
            <Compass size={18} /> Diagnostic IA {user.diagnostic ? '🟢' : '🔴'}
          </div>
          <div className={`nav-item ${activeTab === 'learning-path' ? 'active' : ''}`} onClick={() => { setActiveTab('learning-path'); setMobileMenuOpen(false); }}>
            <Activity size={18} /> Learning Path personnalisé
          </div>

          <span className="nav-section-title">Apprentissage</span>
          <div className={`nav-item ${activeTab === 'courses' ? 'active' : ''}`} onClick={() => { setActiveTab('courses'); setMobileMenuOpen(false); }}>
            <BookOpen size={18} /> Bibliothèque Formations
          </div>
          <div className={`nav-item ${activeTab === 'ai-uni' ? 'active' : ''}`} onClick={() => { setActiveTab('ai-uni'); setMobileMenuOpen(false); }}>
            <GraduationCap size={18} /> Afri-AI University
          </div>
          <div className={`nav-item ${activeTab === 'kids' ? 'active' : ''}`} onClick={() => { setActiveTab('kids'); setMobileMenuOpen(false); }}>
            <Sparkles size={18} /> Afri-Kids <span className="kids-badge">KIDS</span>
          </div>

          <span className="nav-section-title">Accompagnement</span>
          <div className={`nav-item ${activeTab === 'coach' ? 'active' : ''}`} onClick={() => { setActiveTab('coach'); setMobileMenuOpen(false); }}>
            <MessageSquare size={18} /> Coach IA 24h/24
          </div>
          
          <div className={`nav-item ${activeTab === 'mentors' ? 'active' : ''} ${isFeatureLocked('mentors') ? 'locked' : ''}`} 
               onClick={() => { setActiveTab('mentors'); setMobileMenuOpen(false); }}>
            <Users size={18} /> Mentors Africains {isFeatureLocked('mentors') && <Lock size={12} style={{marginLeft:'auto'}} />}
          </div>

          <div className={`nav-item ${activeTab === 'marketplace' ? 'active' : ''} ${isFeatureLocked('marketplace') ? 'locked' : ''}`}
               onClick={() => { setActiveTab('marketplace'); setMobileMenuOpen(false); }}>
            <PhoneCall size={18} /> Marketplace Experts {isFeatureLocked('marketplace') && <Lock size={12} style={{marginLeft:'auto'}} />}
          </div>

          <span className="nav-section-title">Outils & Actions</span>
          <div className={`nav-item ${activeTab === 'simulator' ? 'active' : ''} ${isFeatureLocked('simulator') ? 'locked' : ''}`}
               onClick={() => { setActiveTab('simulator'); setMobileMenuOpen(false); }}>
            <Play size={18} /> Simulateur Business {isFeatureLocked('simulator') && <Lock size={12} style={{marginLeft:'auto'}} />}
          </div>
          <div className={`nav-item ${activeTab === 'docs' ? 'active' : ''}`} onClick={() => { setActiveTab('docs'); setMobileMenuOpen(false); }}>
            <FileText size={18} /> Générateur de Docs IA
          </div>
          <div className={`nav-item ${activeTab === 'challenges' ? 'active' : ''}`} onClick={() => { setActiveTab('challenges'); setMobileMenuOpen(false); }}>
            <Trophy size={18} /> Afri-Challenges
          </div>
          
          <div className={`nav-item ${activeTab === 'certifications' ? 'active' : ''} ${isFeatureLocked('certifications') ? 'locked' : ''}`}
               onClick={() => { setActiveTab('certifications'); setMobileMenuOpen(false); }}>
            <Award size={18} /> Certifications {isFeatureLocked('certifications') && <Lock size={12} style={{marginLeft:'auto'}} />}
          </div>

          <span className="nav-section-title">Réseaux</span>
          <div className={`nav-item ${activeTab === 'community' ? 'active' : ''}`} onClick={() => { setActiveTab('community'); setMobileMenuOpen(false); }}>
            <Users size={18} /> Afri-Community
          </div>
          <div className={`nav-item ${activeTab === 'jobs' ? 'active' : ''}`} onClick={() => { setActiveTab('jobs'); setMobileMenuOpen(false); }}>
            <Briefcase size={18} /> Afri-Jobs & Opportunités
          </div>

          {/* Toggle Christian Espace Spirit */}
          <div style={{ marginTop: '1.5rem', padding: '0 0.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', cursor: 'pointer', color: 'var(--accent)' }}>
              <input type="checkbox" checked={spiritMode} onChange={() => setSpiritMode(!spiritMode)} />
              <span>Activer Espace AFRI-SPIRIT ✝️</span>
            </label>
          </div>
          
          {spiritMode && (
            <div className={`nav-item ${activeTab === 'spirit' ? 'active' : ''}`} style={{ border: '1px dashed var(--accent)', marginTop: '0.5rem' }} onClick={() => { setActiveTab('spirit'); setMobileMenuOpen(false); }}>
              <Heart size={18} /> Afri-Spirit <span className="spirit-badge">CHRÉTIEN</span>
            </div>
          )}
        </nav>

        {/* User Info bottom */}
        <div className="user-profile">
          <div className="avatar">
            {user.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="user-info">
            <span className="user-name">{user.name}</span>
            <span className="user-plan">{user.xp} XP | {user.points} Étoiles</span>
          </div>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <main className="main-content">
        {isFeatureLocked(activeTab) ? (
          <div className="fade-in glass-panel" style={{ padding: '3.5rem 2rem', textAlign: 'center', maxWidth: '600px', margin: '2rem auto', border: '1px solid var(--accent)' }}>
            <Lock size={48} style={{ color: 'var(--accent)', marginBottom: '1.5rem', marginLeft: 'auto', marginRight: 'auto', display: 'block' }} />
            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Module Premium Verrouillé 🔐</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.95rem', lineHeight: '1.6' }}>
              Ce module d'élite nécessite l'abonnement <strong>{['marketplace', 'certifications'].includes(activeTab) ? 'Premium' : 'Business'}</strong>.
              Mettez à niveau votre compte pour débloquer l'accès à cet outil stratégique et booster votre réussite.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
              <button className="btn btn-accent" style={{ padding: '0.75rem 2rem' }} onClick={() => setPricingModalOpen(true)}>
                Mettre à niveau mon forfait
              </button>
              <button className="btn btn-outline" style={{ fontSize: '0.8rem' }} onClick={() => setActiveTab('dashboard')}>
                Retour au Tableau de Bord
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Banner Informing User about locking constraints when Starter/Business */}
            {user.plan === 'Starter' && (
              <div className="glass-panel fade-in" style={{ padding: '0.75rem 1rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: '4px solid var(--accent)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <AlertCircle size={20} style={{ color: 'var(--accent)' }} />
                  <p style={{ fontSize: '0.85rem' }}>Vous utilisez la version <strong>Starter</strong>. Débloquez les Mentors, le Simulateur, et la Marketplace avec la version supérieure.</p>
                </div>
                <button className="btn btn-accent btn-sm" style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem' }} onClick={() => setPricingModalOpen(true)}>Upgrade</button>
              </div>
            )}

        {/* ========================================================================= */}
        {/* TAB 1: DASHBOARD */}
        {/* ========================================================================= */}
        {activeTab === 'dashboard' && (
          <div className="fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Tableau de Bord Afripreneur</h1>
                <p style={{ color: 'var(--text-secondary)' }}>"Apprenez. Appliquez. Progressez. Réussissez."</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className="glass-panel" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 'bold' }}>
                  Objectif 2035 : 10M d'apprenants en Afrique
                </span>
              </div>
            </div>

            {/* Metrics cards row */}
            <div className="metrics-row">
              <div className="glass-panel metric-card">
                <div className="metric-icon"><Trophy /></div>
                <div className="metric-info">
                  <h4>Score Entrepreneur</h4>
                  <p>{user.diagnostic ? `${user.diagnostic.score}/100` : 'Non effectué'}</p>
                </div>
              </div>
              <div className="glass-panel metric-card">
                <div className="metric-icon" style={{ color: 'var(--accent)' }}><TrendingUp /></div>
                <div className="metric-info">
                  <h4>XP Cumulée</h4>
                  <p>{user.xp} XP</p>
                </div>
              </div>
              <div className="glass-panel metric-card">
                <div className="metric-icon" style={{ color: '#ec4899' }}><Award /></div>
                <div className="metric-info">
                  <h4>Certificats</h4>
                  <p>{generatedCertificates.length}</p>
                </div>
              </div>
              <div className="glass-panel metric-card">
                <div className="metric-icon" style={{ color: '#3b82f6' }}><DollarSign /></div>
                <div className="metric-info">
                  <h4>Revenus Générés (Sim.)</h4>
                  <p>{user.revenue.toLocaleString()} FCFA</p>
                </div>
              </div>
            </div>

            {/* Main dashboard widgets grid */}
            <div className="dashboard-grid">
              
              {/* Left Widget: Current Roadmap progress & Chart */}
              <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {/* SVG Revenue Growth Area Chart */}
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <TrendingUp size={20} style={{ color: 'var(--primary)' }} /> Croissance simulée des Revenus
                      </h3>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Évolution de l'entreprise (en FCFA)</p>
                    </div>
                    <span style={{ fontSize: '0.90rem', fontWeight: 'bold', color: 'var(--primary)' }}>+14.5% ce mois</span>
                  </div>
                  {/* Custom SVG line chart */}
                  <svg viewBox="0 0 500 150" style={{ width: '100%', height: '150px', overflow: 'visible' }}>
                    <defs>
                      <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {/* Grid lines */}
                    <line x1="0" y1="30" x2="500" y2="30" stroke="rgba(255,255,255,0.05)" strokeDasharray="3" />
                    <line x1="0" y1="70" x2="500" y2="70" stroke="rgba(255,255,255,0.05)" strokeDasharray="3" />
                    <line x1="0" y1="110" x2="500" y2="110" stroke="rgba(255,255,255,0.05)" strokeDasharray="3" />
                    
                    {/* Gradient Area under line */}
                    <path
                      d="M 0 150 Q 100 120 200 90 T 400 40 L 500 20 L 500 150 Z"
                      fill="url(#chartGlow)"
                    />
                    
                    {/* Smooth curve line */}
                    <path
                      d="M 0 150 Q 100 120 200 90 T 400 40 L 500 20"
                      fill="none"
                      stroke="var(--primary)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    
                    {/* Interactive points */}
                    <circle cx="200" cy="90" r="5" fill="var(--accent)" stroke="var(--bg-dark)" strokeWidth="2" />
                    <circle cx="500" cy="20" r="5" fill="var(--primary)" stroke="var(--bg-dark)" strokeWidth="2" />
                    
                    {/* Labels */}
                    <text x="200" y="80" fill="var(--text-primary)" fontSize="10" textAnchor="middle">Mois 3: 250k</text>
                    <text x="475" y="15" fill="var(--text-primary)" fontSize="10" textAnchor="end">Mois 6: 1.2M</text>
                  </svg>
                </div>

                {/* Progress Roadmap Widget */}
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                  <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Compass size={20} style={{ color: 'var(--primary)' }} /> Votre Parcours Recommandé
                  </h3>
                  {user.diagnostic ? (
                    <div>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                        Basé sur votre secteur : <strong>{user.diagnostic.sector}</strong>. Complétez chaque étape pour acquérir vos compétences.
                      </p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {user.diagnostic.recommendedPath.map((step, idx) => (
                          <div key={idx} className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1rem' }}>
                            <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{step}</span>
                            <span className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => setActiveTab('courses')}>
                              Lancer
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                      <AlertCircle size={36} style={{ color: 'var(--accent)', marginBottom: '1rem' }} />
                      <h4 style={{ marginBottom: '0.5rem' }}>Diagnostic entrepreneurial non complété</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                        Répondez au questionnaire pour évaluer vos forces et obtenir votre plan d'apprentissage sur-mesure.
                      </p>
                      <button className="btn btn-primary" onClick={() => setActiveTab('diagnostic')}>
                        Passer le diagnostic maintenant <ArrowRight size={16} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Widget: Current Badges & Achievements */}
              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Trophy size={20} style={{ color: 'var(--accent)' }} /> Badges & Compétences
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {user.badges.map((b, i) => (
                    <span key={i} className="glass-panel" style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', borderColor: 'var(--accent)', background: 'rgba(245,158,11,0.05)' }}>
                      🏆 {b}
                    </span>
                  ))}
                </div>
                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
                  <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Leaderboard (Top Entrepreneurs)</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {leaderboard.slice(0, 3).map((l, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', padding: '0.25rem 0' }}>
                        <span>{idx+1}. {l.name}</span>
                        <span style={{ fontWeight: 'bold' }}>{l.points} pts</span>
                      </div>
                    ))}
                  </div>
                  <button className="btn btn-outline" style={{ width: '100%', fontSize: '0.75rem', marginTop: '0.75rem', padding: '0.4rem' }} onClick={() => setActiveTab('challenges')}>
                    Voir tout le classement
                  </button>
                </div>
              </div>

            </div>

            {/* Quick Actions Portal */}
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h3 style={{ marginBottom: '1.25rem' }}>Accès Rapides</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div className="glass-card" style={{ cursor: 'pointer' }} onClick={() => setActiveTab('coach')}>
                  <h4 style={{ color: 'var(--primary)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <MessageSquare size={16} /> Coach IA Personnel
                  </h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Obtenez des réponses à toutes vos questions business locales 24h/24.</p>
                </div>
                <div className="glass-card" style={{ cursor: 'pointer' }} onClick={() => setActiveTab('docs')}>
                  <h4 style={{ color: 'var(--accent)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <FileText size={16} /> Générateur de Docs
                  </h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Écrivez votre Business Plan ou Proposition Commerciale en 2 clics.</p>
                </div>
                <div className="glass-card" style={{ cursor: 'pointer' }} onClick={() => { if (!isFeatureLocked('simulator')) setActiveTab('simulator'); else setPricingModalOpen(true); }}>
                  <h4 style={{ color: '#ec4899', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Play size={16} /> Simulateur Business
                  </h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Prenez des décisions critiques en situation de crise sans risques réels.</p>
                </div>
                <div className="glass-card" style={{ cursor: 'pointer' }} onClick={() => { if (!isFeatureLocked('certifications')) setActiveTab('certifications'); else setPricingModalOpen(true); }}>
                  <h4 style={{ color: '#3b82f6', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Award size={16} /> Certifications
                  </h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Passez l'examen et téléchargez vos diplômes vérifiables par QR Code.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: DIAGNOSTIC ENTREPRENEURIAL (MODULE 1) */}
        {/* ========================================================================= */}
        {activeTab === 'diagnostic' && (
          <div className="fade-in">
            <h1 style={{ marginBottom: '0.5rem' }}>Diagnostic Entrepreneurial IA</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Répondez à ce questionnaire conçu pour mesurer vos prédispositions et générer votre plan de formation personnalisé.
            </p>

            <div className="glass-panel question-card" style={{ padding: '2rem' }}>
              {diagnosticLoading ? (
                <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                  <RefreshCw className="spin" size={48} style={{ color: 'var(--primary)', marginBottom: '1.5rem', animation: 'spin 2s linear infinite' }} />
                  <h3>Analyse de l'IA en cours...</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.5rem' }}>Nous calculons votre Entrepreneur Score et structurons vos forces.</p>
                </div>
              ) : (
                <form onSubmit={runDiagnostic}>
                  <div className="form-group">
                    <label className="form-label">Niveau d'études académiques</label>
                    <select className="form-control" value={diagForm.study} onChange={(e) => setDiagForm({...diagForm, study: e.target.value})}>
                      <option>Secondaire</option>
                      <option>Baccalauréat</option>
                      <option>Licence (Bac+3)</option>
                      <option>Master / Doctorat</option>
                      <option>Autodidacte</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Expérience entrepreneuriale</label>
                    <select className="form-control" value={diagForm.experience} onChange={(e) => setDiagForm({...diagForm, experience: e.target.value})}>
                      <option>Débutant (sans entreprise)</option>
                      <option>Intermédiaire (a lancé un projet ayant échoué)</option>
                      <option>Intermédiaire (gère un petit commerce / activité secondaire)</option>
                      <option>Confirmé (chef d'entreprise établie)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Domaine d'activité / Projet visé</label>
                    <select className="form-control" value={diagForm.sector} onChange={(e) => setDiagForm({...diagForm, sector: e.target.value})}>
                      <option>Commerce / E-commerce</option>
                      <option>Agro-business / Agriculture / Elevage</option>
                      <option>Services (Consulting, Agence, Freelance)</option>
                      <option>Technologie / SaaS / Création d'applications</option>
                      <option>Artisanat / Production locale</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Quels sont vos objectifs prioritaires ?</label>
                    <textarea className="form-control" rows="3" value={diagForm.goals} onChange={(e) => setDiagForm({...diagForm, goals: e.target.value})} placeholder="Ex: Structurer mon projet, lever des fonds, recruter, numériser mon offre..."></textarea>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Revenus actuels tirés de votre activité</label>
                    <select className="form-control" value={diagForm.income} onChange={(e) => setDiagForm({...diagForm, income: e.target.value})}>
                      <option>0 FCFA (Sans revenus actuellement)</option>
                      <option>Moins de 50 000 FCFA / mois</option>
                      <option>Entre 50 000 et 200 000 FCFA / mois</option>
                      <option>Plus de 200 000 FCFA / mois</option>
                    </select>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                    Calculer mon Score Entrepreneurial IA <Sparkles size={16} />
                  </button>
                </form>
              )}
            </div>

            {user.diagnostic && !diagnosticLoading && (
              <div className="glass-panel fade-in" style={{ padding: '2rem', marginTop: '2rem', border: '1px solid var(--accent)' }}>
                <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Résultats de votre Diagnostic Entrepreneurial</h3>
                <div className="diagnostic-container">
                  <div style={{ position: 'relative', width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="120" height="120" viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)' }}>
                      <circle cx="60" cy="60" r="50" fill="transparent" stroke="rgba(16,185,129,0.1)" strokeWidth="8" />
                      <circle cx="60" cy="60" r="50" fill="transparent" stroke="var(--accent)" strokeWidth="8"
                              strokeDasharray={`${2 * Math.PI * 50}`}
                              strokeDashoffset={`${2 * Math.PI * 50 * (1 - user.diagnostic.score / 100)}`}
                              strokeLinecap="round"
                              style={{ transition: 'stroke-dashoffset 1s ease-out' }}
                      />
                    </svg>
                    <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <span style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)', lineHeight: '1' }}>{user.diagnostic.score}</span>
                      <span style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '2px', fontWeight: 'bold' }}>Score / 100</span>
                    </div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>Forces identifiées :</h4>
                    <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', fontSize: '0.9rem' }}>
                      {user.diagnostic.strengths.map((s, idx) => <li key={idx} style={{ marginBottom: '0.25rem' }}>{s}</li>)}
                    </ul>

                    <h4 style={{ color: '#ef4444', marginBottom: '0.5rem' }}>Points de vigilance / Faiblesses :</h4>
                    <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', fontSize: '0.9rem' }}>
                      {user.diagnostic.weaknesses.map((w, idx) => <li key={idx} style={{ marginBottom: '0.25rem' }}>{w}</li>)}
                    </ul>

                    <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>Compétences manquantes conseillées :</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      Gestion de trésorerie autonome, Automatisation des ventes, Planification financière stratégique.
                    </p>
                  </div>
                </div>
                <div style={{ textAlign: 'center', marginTop: '1.5rem', borderTop: '1px solid var(--border-light)', paddingTop: '1.5rem' }}>
                  <button className="btn btn-accent" onClick={() => setActiveTab('learning-path')}>
                    Voir mon Afri-Learning Path personnalisé <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: AFRI-LEARNING PATH AI (MODULE 2) */}
        {/* ========================================================================= */}
        {activeTab === 'learning-path' && (
          <div className="fade-in">
            <h1 style={{ marginBottom: '0.5rem' }}>AFRI-LEARNING PATH AI</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Votre feuille de route personnalisée générée par IA pour vous guider pas-à-pas vers le succès de votre entreprise.
            </p>

            {user.diagnostic ? (
              <div className="timeline">
                {user.diagnostic.recommendedPath.map((step, idx) => {
                  const isCompleted = user.completedLessons.length > idx;
                  const isActive = user.completedLessons.length === idx;
                  
                  return (
                    <div key={idx} className={`timeline-item ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}>
                      <div className="timeline-dot"></div>
                      <div className="glass-panel timeline-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: isActive ? 'var(--accent)' : 'var(--text-muted)', fontWeight: 'bold' }}>
                            Étape {idx + 1} • {isActive ? 'En Cours' : isCompleted ? 'Complété ✓' : 'Verrouillé'}
                          </span>
                          {isCompleted && <CheckCircle size={16} style={{ color: 'var(--primary)' }} />}
                        </div>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{step}</h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                          Acquérez les compétences indispensables et passez les validations pratiques requises.
                        </p>
                        {isActive && (
                          <button className="btn btn-primary" style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem' }} onClick={() => setActiveTab('courses')}>
                            Commencer l'apprentissage <Play size={12} />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
                
                {/* Fixed timeline step for Months 4 to 6 */}
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="glass-panel timeline-card" style={{ opacity: 0.6 }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 'bold' }}>Étape 4</span>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Intelligence Artificielle & Automatisation</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Intégrez ChatGPT et configurez des agents automatisés dans vos canaux.</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'center' }}>
                <AlertCircle size={48} style={{ color: 'var(--accent)', marginBottom: '1rem' }} />
                <h3>Aucun plan d'apprentissage généré</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', maxWidth: '500px', margin: '0.5rem auto 1.5rem' }}>
                  Vous devez d'abord compléter votre questionnaire diagnostique pour que l'IA puisse formuler vos modules d'études.
                </p>
                <button className="btn btn-primary" onClick={() => setActiveTab('diagnostic')}>
                  Passer mon diagnostic IA
                </button>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: BIBLIOTHÈQUE DE FORMATIONS (MODULE 3) */}
        {/* ========================================================================= */}
        {activeTab === 'courses' && (
          <div className="fade-in">
            <h1 style={{ marginBottom: '0.5rem' }}>Bibliothèque de Formations</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Parcourez les formations par catégorie, lisez les leçons interactives et validez vos acquis par des mini-quiz.
            </p>

            {/* Category tabs */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
              {courseCategories.map(cat => (
                <button
                  key={cat.id}
                  className={`btn ${selectedCategory === cat.id ? 'btn-primary' : 'btn-outline'}`}
                  style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}
                  onClick={() => { setSelectedCategory(cat.id); setSelectedCourse(null); }}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            {/* If no course selected, display course cards list */}
            {!selectedCourse ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                {courseCategories.find(c => c.id === selectedCategory)?.courses.map(course => (
                  <div key={course.id} className="glass-panel glass-card">
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>{course.title}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                      {course.lessons.length} Leçons de niveau pro adaptées au contexte africain.
                    </p>
                    <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => openCourse(course)}>
                      Accéder au cours <ChevronRight size={16} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              /* Display active course lessons */
              <div className="glass-panel" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 'bold' }}>COURS EN COURS</span>
                    <h2 style={{ fontSize: '1.3rem' }}>{selectedCourse.title}</h2>
                  </div>
                  <button className="btn btn-outline" style={{ padding: '0.4rem 0.85rem', fontSize: '0.75rem' }} onClick={() => setSelectedCourse(null)}>
                    Retour au catalogue
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '2rem' }}>
                  {/* Left: Active Lesson Content */}
                  <div>
                    {!quizActive ? (
                      <div>
                        <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>
                          {selectedCourse.lessons[currentLessonIndex]?.title}
                        </h3>
                        <p style={{ lineHeight: '1.7', fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '2rem', whiteSpace: 'pre-line' }}>
                          {selectedCourse.lessons[currentLessonIndex]?.content}
                        </p>

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                          <button
                            className="btn btn-outline"
                            disabled={currentLessonIndex === 0}
                            onClick={() => setCurrentLessonIndex(prev => prev - 1)}
                          >
                            Leçon Précédente
                          </button>
                          
                          {currentLessonIndex < selectedCourse.lessons.length - 1 ? (
                            <button
                              className="btn btn-primary"
                              onClick={() => setCurrentLessonIndex(prev => prev + 1)}
                            >
                              Leçon Suivante
                            </button>
                          ) : (
                            selectedCourse.quiz && (
                              <button
                                className="btn btn-accent"
                                onClick={() => { setQuizActive(true); setSelectedQuizOption(null); setQuizFeedback(null); }}
                              >
                                Passer le Quiz du Cours 📝
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    ) : (
                      /* Quiz form inside the course */
                      <div className="glass-card" style={{ border: '1px solid var(--accent)' }}>
                        <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Award size={20} style={{ color: 'var(--accent)' }} /> Validation des Acquis
                        </h3>
                        <p style={{ fontWeight: '600', marginBottom: '1.25rem' }}>
                          {selectedCourse.quiz.questions[0].q}
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                          {selectedCourse.quiz.questions[0].options.map((opt, oIdx) => (
                            <button
                              key={oIdx}
                              className={`btn ${selectedQuizOption === oIdx ? 'btn-primary' : 'btn-outline'}`}
                              style={{ justifyContent: 'flex-start', textAlign: 'left' }}
                              onClick={() => handleCourseQuizAnswer(oIdx, selectedCourse.quiz.questions[0].answer)}
                              disabled={quizFeedback !== null}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>

                        {quizFeedback && (
                          <div style={{
                            padding: '1rem',
                            borderRadius: 'var(--radius-sm)',
                            background: quizFeedback.success ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                            border: `1px solid ${quizFeedback.success ? 'var(--primary)' : '#ef4444'}`,
                            marginBottom: '1.5rem',
                            fontSize: '0.9rem'
                          }}>
                            {quizFeedback.text}
                          </div>
                        )}

                        {quizFeedback && quizFeedback.success && (
                          <button className="btn btn-accent" style={{ width: '100%' }} onClick={() => setSelectedCourse(null)}>
                            Terminer et Retourner aux cours
                          </button>
                        )}
                        {quizFeedback && !quizFeedback.success && (
                          <button className="btn btn-outline" style={{ width: '100%' }} onClick={() => { setQuizActive(false); setQuizFeedback(null); }}>
                            Recommencer la leçon
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Right Sidebar: Lesson list navigation */}
                  <div style={{ borderLeft: '1px solid var(--border-light)', paddingLeft: '1.5rem' }}>
                    <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', uppercase: true, marginBottom: '1rem' }}>Plan d'études</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {selectedCourse.lessons.map((les, idx) => (
                        <div
                          key={idx}
                          style={{
                            padding: '0.5rem 0.75rem',
                            borderRadius: 'var(--radius-sm)',
                            background: idx === currentLessonIndex ? 'rgba(16,185,129,0.1)' : 'transparent',
                            cursor: 'pointer',
                            fontSize: '0.8rem',
                            border: idx === currentLessonIndex ? '1px solid var(--border-light)' : '1px solid transparent',
                            color: idx === currentLessonIndex ? 'var(--primary)' : 'var(--text-secondary)'
                          }}
                          onClick={() => { setCurrentLessonIndex(idx); setQuizActive(false); }}
                        >
                          {les.title}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 5: AFRI-AI UNIVERSITY (MODULE 15) */}
        {/* ========================================================================= */}
        {activeTab === 'ai-uni' && (
          <div className="fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div>
                <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <GraduationCap style={{ color: 'var(--primary)' }} /> AFRI-AI UNIVERSITY
                </h1>
                <p style={{ color: 'var(--text-secondary)' }}>Maîtrisez les technologies d'intelligence artificielle et créez des solutions lucratives.</p>
              </div>
              <span className="premium-badge" style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}>Cursus Spécialisé IA</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {aiUniversityCourses.map(course => (
                <div key={course.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 'bold' }}>🎓 {course.duration}</span>
                      <span className="glass-panel" style={{ padding: '2px 6px', fontSize: '0.65rem', color: 'var(--primary)' }}>Niveau Avancé</span>
                    </div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>{course.title}</h3>
                    <ul style={{ paddingLeft: '1.25rem', marginBottom: '1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {course.modules.map((m, i) => <li key={i} style={{ marginBottom: '0.25rem' }}>{m}</li>)}
                    </ul>
                  </div>
                  <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => {
                    alert(`Inscription réussie au cours : "${course.title}". Retrouvez les chapitres dans la bibliothèque des formations sous l'onglet IA.`);
                    setUser(prev => ({ ...prev, xp: prev.xp + 50 }));
                  }}>
                    S'inscrire et démarrer le cours
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 6: COACH IA PERSONNEL (MODULE 4) */}
        {/* ========================================================================= */}
        {activeTab === 'coach' && (
          <div className="fade-in">
            <h1 style={{ marginBottom: '0.5rem' }}>Coach IA Personnel</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Votre conseiller d'affaires virtuel disponible 24h/24 pour répondre à toutes vos interrogations.
            </p>

            <div className="glass-panel chat-container">
              {/* Message Feed */}
              <div className="chat-messages">
                {coachMessages.map((msg, idx) => (
                  <div key={idx} className={`chat-bubble ${msg.sender}`}>
                    <div style={{ fontSize: '0.7rem', color: msg.sender === 'user' ? '#030d08' : 'var(--accent)', fontWeight: 'bold', marginBottom: '0.25rem' }}>
                      {msg.sender === 'user' ? 'Vous' : 'COACH IA'}
                    </div>
                    <div style={{ whiteSpace: 'pre-line' }}>{msg.text}</div>
                  </div>
                ))}
              </div>

              {/* Chat Input area */}
              <div className="chat-input-area">
                <input
                  type="text"
                  className="form-control"
                  style={{ flex: 1 }}
                  placeholder="Posez votre question (Ex: Comment lancer une campagne Facebook ?)..."
                  value={coachInput}
                  onChange={(e) => setCoachInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessageToCoach(); }}
                />
                <button className="btn btn-primary" onClick={() => handleSendMessageToCoach()}>
                  Envoyer
                </button>
              </div>
            </div>

            {/* Quick Prompts suggestions */}
            <div style={{ marginTop: '1.5rem' }}>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>Suggestions de questions :</h4>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <button className="btn btn-outline" style={{ fontSize: '0.75rem', padding: '0.4rem 0.85rem' }} onClick={() => handleSendMessageToCoach("Comment obtenir mes premiers clients ?")}>
                  "Comment obtenir mes premiers clients ?"
                </button>
                <button className="btn btn-outline" style={{ fontSize: '0.75rem', padding: '0.4rem 0.85rem' }} onClick={() => handleSendMessageToCoach("Comment lancer une campagne Facebook ?")}>
                  "Comment lancer une campagne Facebook ?"
                </button>
                <button className="btn btn-outline" style={{ fontSize: '0.75rem', padding: '0.4rem 0.85rem' }} onClick={() => handleSendMessageToCoach("Comment créer un business plan pragmatique ?")}>
                  "Comment créer un business plan ?"
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 7: MENTOR IA AFRICAIN (MODULE 5) */}
        {/* ========================================================================= */}
        {activeTab === 'mentors' && (
          <div className="fade-in">
            <h1 style={{ marginBottom: '0.5rem' }}>Mentor IA Africain</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Simulez des entretiens et bénéficiez des conseils stratégiques des plus grands entrepreneurs du continent.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '2rem' }}>
              {/* Mentor selection list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {mentors.map(m => (
                  <div
                    key={m.id}
                    className={`glass-panel glass-card ${selectedMentor.id === m.id ? 'active' : ''}`}
                    style={{
                      cursor: 'pointer',
                      border: selectedMentor.id === m.id ? '1px solid var(--accent)' : '1px solid var(--border-light)',
                      background: selectedMentor.id === m.id ? 'rgba(245,158,11,0.05)' : 'rgba(10, 35, 23, 0.4)'
                    }}
                    onClick={() => setSelectedMentor(m)}
                  >
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                      <div className="avatar" style={{ background: 'linear-gradient(135deg, var(--accent), #d97706)', color: '#030d08' }}>
                        {m.avatar}
                      </div>
                      <div>
                        <h4 style={{ fontSize: '0.95rem' }}>{m.name}</h4>
                        <span style={{ fontSize: '0.7rem', color: 'var(--accent)', fontWeight: 'bold' }}>{m.role}</span>
                      </div>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem', lineHeight: '1.4' }}>
                      {m.bio}
                    </p>
                  </div>
                ))}
              </div>

              {/* Mentor Conversation chat window */}
              <div className="glass-panel chat-container" style={{ borderColor: 'var(--accent)' }}>
                <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(245,158,11,0.05)' }}>
                  <div className="avatar" style={{ background: 'var(--accent)', color: '#000', width: '32px', height: '32px', fontSize: '0.8rem' }}>{selectedMentor.avatar}</div>
                  <div>
                    <h3 style={{ fontSize: '1rem' }}>Discussion avec {selectedMentor.name}</h3>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Mode Mentorat Stratégique</span>
                  </div>
                </div>

                <div className="chat-messages">
                  {(mentorMessages[selectedMentor.id] || []).map((msg, idx) => (
                    <div key={idx} className={`chat-bubble ${msg.sender === 'user' ? 'user' : 'mentor'}`}>
                      <div style={{ fontSize: '0.7rem', color: msg.sender === 'user' ? '#030d08' : 'var(--accent)', fontWeight: 'bold', marginBottom: '0.25rem' }}>
                        {msg.sender === 'user' ? 'Vous' : selectedMentor.name.toUpperCase()}
                      </div>
                      <div>{msg.text}</div>
                    </div>
                  ))}
                </div>

                <div className="chat-input-area">
                  <input
                    type="text"
                    className="form-control"
                    style={{ flex: 1 }}
                    placeholder={`Demandez un conseil à ${selectedMentor.name.split(' ')[0]}...`}
                    value={mentorInput}
                    onChange={(e) => setMentorInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessageToMentor(); }}
                  />
                  <button className="btn btn-accent" onClick={() => handleSendMessageToMentor()}>
                    Poser la question
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 8: SIMULATEUR DE BUSINESS (MODULE 6) */}
        {/* ========================================================================= */}
        {activeTab === 'simulator' && (
          <div className="fade-in">
            <h1 style={{ marginBottom: '0.5rem' }}>Simulateur de Business</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Testez vos réflexes entrepreneuriaux dans des scénarios critiques et observez l'impact direct sur vos métriques.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '2rem' }}>
              {/* Left Column: Active Scenario */}
              <div className="glass-panel" style={{ padding: '2rem' }}>
                {!simGameOver ? (
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 'bold', uppercase: true }}>
                      SCÉNARIO {simIndex + 1} DE {businessScenarios.length}
                    </span>
                    <h2 style={{ margin: '0.5rem 0 1rem' }}>{businessScenarios[simIndex].title}</h2>
                    <p style={{ lineHeight: '1.6', color: 'var(--text-primary)', marginBottom: '2rem', fontSize: '0.95rem' }}>
                      {businessScenarios[simIndex].description}
                    </p>

                    {simFeedback && (
                      <div className="glass-panel" style={{ padding: '1rem', marginBottom: '2rem', borderLeft: '4px solid var(--primary)', background: 'rgba(16,185,129,0.05)' }}>
                        <p style={{ fontSize: '0.85rem', fontStyle: 'italic' }}>{simFeedback}</p>
                      </div>
                    )}

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {businessScenarios[simIndex].options.map((opt, oIdx) => (
                        <button
                          key={oIdx}
                          className="btn btn-outline"
                          style={{ justifyContent: 'flex-start', textAlign: 'left', padding: '1rem' }}
                          onClick={() => handleSimChoice(opt)}
                          disabled={simFeedback !== ''}
                        >
                          {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Game over Screen */
                  <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                    {simSuccess ? (
                      <div>
                        <Trophy size={48} style={{ color: 'var(--accent)', marginBottom: '1.5rem' }} />
                        <h2 style={{ marginBottom: '0.5rem' }}>Félicitations ! Simulation Réussie 🎉</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', maxWidth: '500px', margin: '0 auto 1.5rem' }}>
                          Vous avez pris des décisions intelligentes et stratégiques pour maintenir l'activité et le moral de vos équipes.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                          <button className="btn btn-primary" onClick={restartSimulator}>Rejouer</button>
                          <button className="btn btn-outline" onClick={() => setActiveTab('dashboard')}>Mon Profil</button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <AlertCircle size={48} style={{ color: '#ef4444', marginBottom: '1.5rem' }} />
                        <h2 style={{ marginBottom: '0.5rem' }}>Faillite du Projet ❌</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', maxWidth: '500px', margin: '0 auto 1.5rem' }}>
                          Une de vos métriques clés est tombée en dessous du seuil critique (15%). Ne vous découragez pas, apprenez de vos erreurs et recommencez !
                        </p>
                        <button className="btn btn-primary" onClick={restartSimulator}>Retenter le Défi</button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Right Column: Metrics bars panel */}
              <div className="glass-panel" style={{ padding: '1.5rem', height: 'fit-content' }}>
                <h3 style={{ marginBottom: '1.25rem' }}>Indicateurs Clés</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  
                  {/* Trésorerie */}
                  <div>
                    <div className="simulator-metric">
                      <span>Trésorerie</span>
                      <span style={{ color: simMetrics.cash < 25 ? '#ef4444' : 'inherit' }}>{simMetrics.cash} / 100</span>
                    </div>
                    <div className="sim-progress-bar">
                      <div className="sim-progress-val" style={{ width: `${simMetrics.cash}%`, background: simMetrics.cash < 25 ? '#ef4444' : 'var(--primary)' }}></div>
                    </div>
                  </div>

                  {/* Réputation */}
                  <div>
                    <div className="simulator-metric">
                      <span>Réputation</span>
                      <span>{simMetrics.reputation} / 100</span>
                    </div>
                    <div className="sim-progress-bar">
                      <div className="sim-progress-val" style={{ width: `${simMetrics.reputation}%`, background: 'var(--accent)' }}></div>
                    </div>
                  </div>

                  {/* Moral Équipe */}
                  <div>
                    <div className="simulator-metric">
                      <span>Moral Équipe</span>
                      <span>{simMetrics.morale} / 100</span>
                    </div>
                    <div className="sim-progress-bar">
                      <div className="sim-progress-val" style={{ width: `${simMetrics.morale}%`, background: '#3b82f6' }}></div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 9: GENERATEUR DE DOCUMENTS IA (MODULE 8) */}
        {/* ========================================================================= */}
        {activeTab === 'docs' && (
          <div className="fade-in">
            <h1 style={{ marginBottom: '0.5rem' }}>Générateur de Documents IA</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Générez instantanément des documents professionnels structurés et adaptés au contexte économique africain.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: '2rem' }}>
              {/* Form Input area */}
              <div className="glass-panel" style={{ padding: '1.5rem', height: 'fit-content' }}>
                <form onSubmit={generateDocument}>
                  <div className="form-group">
                    <label className="form-label">Type de document</label>
                    <select className="form-control" value={docType} onChange={(e) => setDocType(e.target.value)}>
                      <option value="business-plan">Business Plan Simplifié</option>
                      <option value="pitch-deck">Pitch Deck Éclair</option>
                      <option value="proposal">Proposition Commerciale</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Nom de votre entreprise</label>
                    <input type="text" className="form-control" value={docParams.companyName} onChange={(e) => setDocParams({...docParams, companyName: e.target.value})} />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Secteur d'activité</label>
                    <input type="text" className="form-control" value={docParams.sector} onChange={(e) => setDocParams({...docParams, sector: e.target.value})} />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Description du produit / service</label>
                    <textarea className="form-control" rows="3" value={docParams.description} onChange={(e) => setDocParams({...docParams, description: e.target.value})}></textarea>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Client idéal ciblé</label>
                    <input type="text" className="form-control" value={docParams.targetClient} onChange={(e) => setDocParams({...docParams, targetClient: e.target.value})} />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Besoin de financement / Budget proposé</label>
                    <input type="text" className="form-control" value={docParams.fundingNeeded} onChange={(e) => setDocParams({...docParams, fundingNeeded: e.target.value})} />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={isGeneratingDoc}>
                    {isGeneratingDoc ? 'Génération...' : 'Générer le Document IA ✨'}
                  </button>
                </form>
              </div>

              {/* Output / Preview area */}
              <div className="glass-panel" style={{ padding: '2rem', minHeight: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                {isGeneratingDoc ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1 }}>
                    <RefreshCw className="spin" size={36} style={{ color: 'var(--primary)', animation: 'spin 2s linear infinite' }} />
                    <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>Rédaction automatique en cours...</p>
                  </div>
                ) : generatedDoc ? (
                  <div>
                    <h3 style={{ marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>Prévisualisation du document</h3>
                    <pre style={{
                      whiteSpace: 'pre-wrap',
                      fontFamily: 'monospace',
                      fontSize: '0.85rem',
                      background: 'rgba(3,13,8,0.6)',
                      padding: '1.25rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-light)',
                      color: '#a7f3d0',
                      lineHeight: '1.5',
                      overflowX: 'auto'
                    }}>
                      {generatedDoc}
                    </pre>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                      <button className="btn btn-accent" onClick={() => {
                        const blob = new Blob([generatedDoc], { type: 'text/plain;charset=utf-8' });
                        const url = URL.createObjectURL(blob);
                        const link = document.createElement('a');
                        link.href = url;
                        link.download = `${docType}-${docParams.companyName.replace(/\s+/g, '_')}.txt`;
                        link.click();
                        URL.revokeObjectURL(url);
                      }}>Télécharger en format .txt</button>
                      <button className="btn btn-outline" onClick={() => setGeneratedDoc(null)}>Effacer</button>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, color: 'var(--text-muted)' }}>
                    <FileText size={48} />
                    <p style={{ marginTop: '1rem' }}>Remplissez les paramètres de gauche et cliquez sur Générer pour voir le document.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 10: AFRI-CHALLENGE (MODULE 7) */}
        {/* ========================================================================= */}
        {activeTab === 'challenges' && (
          <div className="fade-in">
            <h1 style={{ marginBottom: '0.5rem' }}>AFRI-CHALLENGES Hebdomadaires</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Validez des défis réels sur le terrain pour accumuler des Étoiles et grimper dans le classement national.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem' }}>
              {/* Left Column: Challenge lists */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {weeklyChallenges.map(ch => {
                  const isDone = user.completedChallenges.includes(ch.id);
                  return (
                    <div key={ch.id} className="glass-panel" style={{ padding: '1.25rem', borderLeft: isDone ? '4px solid var(--primary)' : '4px solid var(--accent)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 'bold' }}>{ch.category}</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 'bold' }}>+{ch.points} Étoiles ⭐️</span>
                      </div>
                      <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{ch.title}</h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>{ch.desc}</p>
                      
                      <button
                        className={`btn ${isDone ? 'btn-outline' : 'btn-primary'}`}
                        disabled={isDone}
                        onClick={() => completeChallenge(ch)}
                        style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem' }}
                      >
                        {isDone ? 'Défi accompli ✓' : 'Déclarer le défi réalisé'}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Leaderboard */}
              <div className="glass-panel" style={{ padding: '1.5rem', height: 'fit-content' }}>
                <h3 style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Trophy style={{ color: 'var(--accent)' }} size={20} /> Classement des Élites
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {leaderboard.map((u, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                        <span style={{ fontWeight: '800', color: i === 0 ? 'var(--accent)' : 'inherit', fontSize: '1rem' }}>#{i+1}</span>
                        <div>
                          <p style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{u.name}</p>
                          <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>{u.badge}</span>
                        </div>
                      </div>
                      <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--primary)' }}>{u.points} pts</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 11: CERTIFICATIONS AFRI-ACADEMY (MODULE 9) */}
        {/* ========================================================================= */}
        {activeTab === 'certifications' && (
          <div className="fade-in">
            <h1 style={{ marginBottom: '0.5rem' }}>Certification AFRI-ACADEMY</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Validez vos compétences avec nos examens académiques chronométrés et obtenez des diplômes authentiques vérifiables par QR code.
            </p>

            {/* List certifications available */}
            {!certQuizActive ? (
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
                  {[
                    { id: 'dig-ent', name: 'Entrepreneur Digital', qNum: 3 },
                    { id: 'mkt-exp', name: 'Expert Marketing', qNum: 3 },
                    { id: 'ia-cons', name: 'Consultant IA', qNum: 3 },
                    { id: 'fin-mgt', name: 'Gestionnaire Financier', qNum: 3 }
                  ].map(cert => {
                    const hasCert = generatedCertificates.some(c => c.id === cert.id);
                    return (
                      <div key={cert.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div>
                          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{cert.name}</h3>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                            Examen : {cert.qNum} questions clés de validation pratique. Score requis : 100%
                          </p>
                        </div>
                        {hasCert ? (
                          <span className="glass-panel" style={{ padding: '0.5rem', textAlign: 'center', color: 'var(--primary)', fontWeight: 'bold', borderColor: 'var(--primary)' }}>
                            Obtenu ✓
                          </span>
                        ) : (
                          <button className="btn btn-primary" onClick={() => {
                            setCertQuizActive(cert);
                            setCertAnswers({});
                            setCertResult(null);
                          }}>
                            Démarrer l'examen
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Display generated certificates list */}
                {generatedCertificates.length > 0 && (
                  <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <h3 style={{ marginBottom: '1.25rem' }}>Vos Diplômes / Certificats de Réussite</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
                      {generatedCertificates.map((cert, idx) => (
                        <div key={idx} className="glass-card" style={{ display: 'flex', gap: '1rem', border: '1px solid var(--accent)', padding: '1rem', position: 'relative' }}>
                          <div style={{ flex: 1 }}>
                            <span style={{ fontSize: '0.65rem', color: 'var(--accent)', fontWeight: 'bold' }}>CERTIFICAT OFFICIEL</span>
                            <h4 style={{ fontSize: '1.1rem', margin: '0.25rem 0' }}>{cert.title}</h4>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Délivré le : {cert.date}</p>
                            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.5rem', fontStyle: 'italic' }}>
                              ID: AA-{cert.id.toUpperCase()}-{Math.floor(100000 + Math.random()*900000)}
                            </span>
                          </div>
                          
                          {/* Simulated QR Code */}
                          <div style={{ width: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{
                              width: '64px',
                              height: '64px',
                              background: '#fff',
                              padding: '4px',
                              borderRadius: '4px',
                              display: 'grid',
                              gridTemplateColumns: 'repeat(4, 1fr)',
                              gridTemplateRows: 'repeat(4, 1fr)',
                              gap: '2px'
                            }}>
                              {/* Quick simulated QR grid blocks */}
                              {[...Array(16)].map((_, i) => (
                                <div key={i} style={{ background: (i % 2 === 0 && i !== 3 && i !== 12) ? '#000' : '#fff' }}></div>
                              ))}
                            </div>
                            <span style={{ fontSize: '0.55rem', color: 'var(--text-secondary)', marginTop: '0.25rem', textAlign: 'center' }}>Scanner pour vérifier</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Actively running certification exam */
              <div className="glass-panel" style={{ padding: '2rem', maxWidth: '650px', margin: '0 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                  <h3>Examen : {certQuizActive.name}</h3>
                  <button className="btn btn-outline" style={{ padding: '0.3rem 0.65rem', fontSize: '0.75rem' }} onClick={() => setCertQuizActive(null)}>
                    Annuler
                  </button>
                </div>

                {!certResult ? (
                  <div>
                    {[
                      { q: 'Quelle méthode de ciblage publicitaire est préconisée en Afrique pour limiter la perte de budget ?', options: ['Cibler tout le continent', 'Cibler des villes ou quartiers précis', 'Ne pas faire de ciblage'], correct: 1 },
                      { q: 'Comment séparer efficacement l\'argent personnel et celui de son entreprise ?', options: ['En comptabilisant tout ensemble', 'En se versant un salaire fixe et possédant un compte distinct', 'En empruntant pour ses plaisirs'], correct: 1 },
                      { q: 'Quelle plateforme sociale propose le catalogue produit le plus direct en Afrique ?', options: ['WhatsApp Business', 'Twitter (X)', 'LinkedIn'], correct: 0 }
                    ].map((question, qIdx) => (
                      <div key={qIdx} style={{ marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1rem' }}>
                        <p style={{ fontWeight: '600', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
                          Question {qIdx + 1}: {question.q}
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                          {question.options.map((opt, oIdx) => (
                            <label key={oIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', cursor: 'pointer' }}>
                              <input
                                type="radio"
                                name={`cert-q-${qIdx}`}
                                checked={certAnswers[qIdx] === oIdx}
                                onChange={() => setCertAnswers({ ...certAnswers, [qIdx]: oIdx })}
                              />
                              <span>{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}

                    <button
                      className="btn btn-primary"
                      style={{ width: '100%', marginTop: '1rem' }}
                      onClick={() => handleQuizSubmit(certQuizActive.id, [
                        { correct: 1 },
                        { correct: 1 },
                        { correct: 0 }
                      ])}
                    >
                      Soumettre mes réponses
                    </button>
                  </div>
                ) : (
                  /* Exam result page */
                  <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                    {certResult.passed ? (
                      <div>
                        <CheckCircle size={48} style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
                        <h2 style={{ marginBottom: '0.5rem' }}>Félicitations ! Examen Réussi 🎓</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                          Vous avez obtenu un score parfait de {certResult.score} / {certResult.total}. Votre diplôme a été généré avec succès.
                        </p>
                      </div>
                    ) : (
                      <div>
                        <AlertCircle size={48} style={{ color: '#ef4444', marginBottom: '1rem' }} />
                        <h2 style={{ marginBottom: '0.5rem' }}>Examen Échoué ❌</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                          Vous avez obtenu un score de {certResult.score} / {certResult.total}. Un score de 100% est nécessaire pour obtenir la certification. Relisez vos cours puis réessayez.
                        </p>
                      </div>
                    )}
                    <button className="btn btn-primary" onClick={() => setCertQuizActive(null)}>
                      Retour aux certifications
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 12: AFRI-COMMUNITY (MODULE 10) */}
        {/* ========================================================================= */}
        {activeTab === 'community' && (
          <div className="fade-in">
            <h1 style={{ marginBottom: '0.5rem' }}>AFRI-COMMUNITY</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Échangez avec des milliers d'entrepreneurs africains, partagez vos succès et inscrivez-vous aux Masterclass de la semaine.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem' }}>
              {/* Left Column: Social Feed */}
              <div>
                {/* Create post box */}
                <div className="glass-panel" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
                  <form onSubmit={handleAddPost}>
                    <textarea
                      className="form-control"
                      rows="2"
                      placeholder="Partagez une astuce ou une victoire commerciale avec la communauté..."
                      value={newPostContent}
                      onChange={(e) => setNewPostContent(e.target.value)}
                      style={{ width: '100%', marginBottom: '0.75rem' }}
                    ></textarea>
                    <button type="submit" className="btn btn-primary" style={{ float: 'right' }}>Publier 🚀</button>
                    <div style={{ clear: 'both' }}></div>
                  </form>
                </div>

                {/* Posts feed list */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {communityPosts.map(post => (
                    <div key={post.id} className="glass-panel" style={{ padding: '1.25rem' }}>
                      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '0.75rem' }}>
                        <div className="avatar" style={{ width: '32px', height: '32px', fontSize: '0.8rem' }}>{post.avatar}</div>
                        <div>
                          <p style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{post.author}</p>
                          <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>{post.time}</span>
                        </div>
                      </div>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: '1.5' }}>{post.content}</p>
                      
                      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        <button style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer' }} onClick={() => alert("Like ajouté !")}>
                          ❤️ {post.likes} Likes
                        </button>
                        <span>💬 {post.comments} Commentaires</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Masterclass & Forums */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                  <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Calendar size={18} style={{ color: 'var(--accent)' }} /> Masterclass en Direct
                  </h3>
                  <div className="glass-card" style={{ border: '1px solid var(--accent)', padding: '0.75rem', marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '0.65rem', color: 'var(--accent)', fontWeight: 'bold' }}>CE SOIR À 19:00 (GMT)</span>
                    <h4 style={{ fontSize: '0.9rem', margin: '0.25rem 0' }}>Lever des fonds en amorçage sans s'associer avec les banques</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Intervenant : Tony E. (Investisseur)</p>
                    <button className="btn btn-accent" style={{ width: '100%', fontSize: '0.7rem', padding: '0.35rem', marginTop: '0.5rem' }} onClick={() => alert("Inscription validée ! Vous recevrez le lien zoom par SMS.")}>
                      S'inscrire
                    </button>
                  </div>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                  <h3 style={{ marginBottom: '0.75rem' }}>Forums Populaires</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
                    <a href="#forum-ecom" className="nav-item">🛒 E-commerce & Logistique Locale</a>
                    <a href="#forum-agro" className="nav-item">🌱 Agro-industrie & Cultures rentables</a>
                    <a href="#forum-taxes" className="nav-item">💼 Fiscalité simplifiée PME</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 13: MARKETPLACE D'EXPERTS (MODULE 11) */}
        {/* ========================================================================= */}
        {activeTab === 'marketplace' && (
          <div className="fade-in">
            <h1 style={{ marginBottom: '0.5rem' }}>Marketplace d'Experts</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Réservez des séances d'accompagnement sur-mesure (Vidéo, Audio, Chat) avec des mentors et consultants confirmés.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
              {expertMarketplace.map(exp => (
                <div key={exp.id} className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                      <div className="avatar" style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))', width: '48px', height: '48px' }}>
                        {exp.image}
                      </div>
                      <div>
                        <h4 style={{ fontSize: '1rem' }}>{exp.name}</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--accent)', fontSize: '0.75rem' }}>
                          <Star size={12} fill="currentColor" /> {exp.rating} (Avis vérifiés)
                        </div>
                      </div>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', height: '40px', overflow: 'hidden' }}>
                      {exp.specialty}
                    </p>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem' }}>
                    <span style={{ fontWeight: 'bold', fontSize: '0.9rem', color: 'var(--primary)' }}>{exp.rate}</span>
                    <button className="btn btn-primary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem' }} onClick={() => setBookingModal(exp)}>
                      Réserver
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Display booked sessions list */}
            {bookedSessions.length > 0 && (
              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Vos Rendez-vous Réservés</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {bookedSessions.map((session, idx) => (
                    <div key={idx} className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1rem' }}>
                      <div>
                        <h4 style={{ fontSize: '0.95rem' }}>Session avec {session.expert.name}</h4>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Horaire : {session.time}</span>
                      </div>
                      <span className="glass-panel" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', color: 'var(--primary)', borderColor: 'var(--primary)' }}>
                        {session.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Booking Modal */}
            {bookingModal && (
              <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'rgba(0,0,0,0.8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 200
              }}>
                <div className="glass-panel fade-in" style={{ padding: '2rem', maxWidth: '400px', width: '90%' }}>
                  <h3 style={{ marginBottom: '0.5rem' }}>Confirmer votre Séance</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                    Vous êtes sur le point de réserver un appel conseil de 1h avec <strong>{bookingModal.name}</strong> au tarif de {bookingModal.rate}.
                  </p>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => handleBookExpert(bookingModal)}>
                      Confirmer et Payer (Mobile Money)
                    </button>
                    <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setBookingModal(null)}>
                      Annuler
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 14: AFRI-JOBS & OPPORTUNITIES (MODULE 12) */}
        {/* ========================================================================= */}
        {activeTab === 'jobs' && (
          <div className="fade-in">
            <h1 style={{ marginBottom: '0.5rem' }}>AFRI-JOBS & OPPORTUNITIES</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Accédez directement aux subventions de démarrage, appels à projets internationaux, et missions freelance payées.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {opportunities.map(opp => {
                const hasApplied = appliedOpps.includes(opp.id);
                return (
                  <div key={opp.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                        <span style={{ fontSize: '0.65rem', color: 'var(--accent)', fontWeight: 'bold', textTransform: 'uppercase' }}>
                          📌 {opp.type}
                        </span>
                        {opp.amount && <span style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--primary)' }}>{opp.amount}</span>}
                        {opp.budget && <span style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--primary)' }}>{opp.budget}</span>}
                      </div>
                      <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{opp.title}</h3>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.4' }}>
                        {opp.desc}
                      </p>
                    </div>
                    <button
                      className={`btn ${hasApplied ? 'btn-outline' : 'btn-primary'}`}
                      style={{ width: '100%' }}
                      disabled={hasApplied}
                      onClick={() => applyForOpportunity(opp)}
                    >
                      {hasApplied ? 'Candidature soumise ✓' : 'Postuler / Déposer mon dossier'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 15: AFRI-SPIRIT (MODULE 13) */}
        {/* ========================================================================= */}
        {activeTab === 'spirit' && (
          <div className="fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '2px solid var(--spirit)', paddingBottom: '1rem' }}>
              <div>
                <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--spirit)' }}>
                  ✝️ AFRI-SPIRIT
                </h1>
                <p style={{ color: 'var(--text-secondary)' }}>Espace dédié au leadership chrétien et à la gestion selon les principes bibliques.</p>
              </div>
              <span className="spirit-badge" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>Intendance & Éthique</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {christianTeachings.map((teach, idx) => (
                <div key={idx} className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid var(--spirit)' }}>
                  <h3 style={{ color: 'var(--spirit)', marginBottom: '0.5rem' }}>{teach.topic}</h3>
                  <p style={{ fontStyle: 'italic', color: 'var(--text-primary)', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
                    {teach.verse}
                  </p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                    {teach.concept}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 16: AFRI-KIDS ENTREPRENEUR (MODULE 14) */}
        {/* ========================================================================= */}
        {activeTab === 'kids' && (
          <div className="fade-in" style={{ background: 'var(--bg-deep)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div>
                <h1 style={{ fontSize: '2.2rem', color: 'var(--kids-primary)', marginBottom: '0.25rem', fontFamily: 'Outfit' }}>
                  🌟 AFRI-KIDS ENTREPRENEUR 🦄
                </h1>
                <p style={{ color: 'var(--kids-secondary)', fontWeight: 'bold' }}>Le coin fun des futurs créateurs de 8 à 18 ans !</p>
              </div>
              <span style={{ fontSize: '2.5rem' }}>🐷</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '2rem' }}>
              {/* Active Kids lesson */}
              <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)', borderColor: 'var(--kids-primary)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--kids-secondary)', fontWeight: 'bold', uppercase: true }}>
                  LEÇON {kidsLessonIndex + 1} DE {kidsLessons.length}
                </span>
                <h2 style={{ fontSize: '1.4rem', margin: '0.5rem 0 1rem', color: 'var(--kids-primary)' }}>
                  {kidsLessons[kidsLessonIndex].title}
                </h2>
                <p style={{ fontSize: '1rem', lineHeight: '1.6', color: 'var(--text-primary)', marginBottom: '2rem' }}>
                  {kidsLessons[kidsLessonIndex].content}
                </p>

                {/* Kids Interactive mini quiz */}
                <div className="glass-card" style={{ border: '2px dashed var(--kids-secondary)' }}>
                  <h4 style={{ color: 'var(--kids-secondary)', marginBottom: '0.75rem' }}>🎯 Défi Étoile ⭐️</h4>
                  <p style={{ fontWeight: 'bold', marginBottom: '1rem', fontSize: '0.95rem' }}>
                    {kidsLessons[kidsLessonIndex].quiz.q}
                  </p>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                    {kidsLessons[kidsLessonIndex].quiz.options.map((opt, idx) => (
                      <button
                        key={idx}
                        className={`btn ${kidsQuizAnswer === idx ? 'btn-primary' : 'btn-outline'}`}
                        style={{ justifyContent: 'flex-start', textAlign: 'left', borderRadius: 'var(--radius-md)' }}
                        disabled={kidsQuizFeedback !== null}
                        onClick={() => handleKidsQuiz(idx, kidsLessons[kidsLessonIndex].quiz.answer)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  {kidsQuizFeedback && (
                    <div style={{
                      padding: '0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      background: kidsQuizFeedback.includes('Super') ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                      border: `1px solid ${kidsQuizFeedback.includes('Super') ? 'var(--primary)' : '#ef4444'}`,
                      fontSize: '0.85rem',
                      fontWeight: 'bold'
                    }}>
                      {kidsQuizFeedback}
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                  <button
                    className="btn btn-outline"
                    disabled={kidsLessonIndex === 0}
                    onClick={() => {
                      setKidsLessonIndex(prev => prev - 1);
                      setKidsQuizAnswer(null);
                      setKidsQuizFeedback(null);
                    }}
                  >
                    Retour
                  </button>
                  {kidsLessonIndex < kidsLessons.length - 1 ? (
                    <button
                      className="btn btn-primary"
                      onClick={() => {
                        setKidsLessonIndex(prev => prev + 1);
                        setKidsQuizAnswer(null);
                        setKidsQuizFeedback(null);
                      }}
                    >
                      Suivant ➡️
                    </button>
                  ) : (
                    <button className="btn btn-accent" onClick={() => alert("Bravo ! Tu as fini le parcours d'initiation AFRI-KIDS 🐷🏆")}>
                      Terminer mon cours de grand ! 🎉
                    </button>
                  )}
                </div>
              </div>

              {/* Progress Panel for kids */}
              <div className="glass-panel" style={{ padding: '1.5rem', height: 'fit-content' }}>
                <h3 style={{ marginBottom: '1rem', color: 'var(--kids-primary)' }}>Coffre de badges 🔐</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span className="glass-panel" style={{ padding: '0.5rem', fontSize: '0.7rem' }}>👶 Mini Créateur</span>
                  <span className="glass-panel" style={{ padding: '0.5rem', fontSize: '0.7rem', opacity: 0.5 }}>💰 Épargnant Malin</span>
                  <span className="glass-panel" style={{ padding: '0.5rem', fontSize: '0.7rem', opacity: 0.5 }}>🚀 Jeune Inventeur</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    )}

      </main>

      {/* ========================================================================= */}
      {/* SUBSCRIPTION / PRICING MODAL DIALOG */}
      {/* ========================================================================= */}
      {pricingModalOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0, 0, 0, 0.85)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '1rem'
        }}>
          <div className="glass-panel fade-in" style={{ padding: '2rem', maxWidth: '800px', width: '100%', position: 'relative', overflowY: 'auto', maxHeight: '90vh' }}>
            <button
              className="btn btn-outline"
              style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '0.25rem 0.5rem' }}
              onClick={() => setPricingModalOpen(false)}
            >
              <X size={18} />
            </button>
            <h2 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Choisissez votre Forfait AFRI-ACADEMY AI</h2>
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Débloquez la puissance de l'IA pour créer et propulser votre entreprise africaine.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
              {/* Starter */}
              <div className="glass-card" style={{ border: user.plan === 'Starter' ? '2px solid var(--primary)' : '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem' }}>Starter</h3>
                  <span style={{ fontSize: '1.8rem', fontWeight: '800', display: 'block', margin: '0.5rem 0' }}>7 $ <span style={{ fontSize: '0.8rem', fontWeight: 'normal' }}>/ mois</span></span>
                  <ul style={{ paddingLeft: '1.25rem', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                    <li style={{ marginBottom: '0.25rem' }}>Accès limité aux cours</li>
                    <li style={{ marginBottom: '0.25rem' }}>Diagnostic basique</li>
                    <li style={{ marginBottom: '0.25rem' }}>Générateur de Docs IA</li>
                  </ul>
                </div>
                <button className={`btn ${user.plan === 'Starter' ? 'btn-outline' : 'btn-primary'}`} style={{ width: '100%' }} disabled={user.plan === 'Starter'} onClick={() => changePlan('Starter')}>
                  {user.plan === 'Starter' ? 'Actuel' : 'Sélectionner'}
                </button>
              </div>

              {/* Business */}
              <div className="glass-card" style={{ border: user.plan === 'Business' ? '2px solid var(--primary)' : '1px solid var(--accent)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <h3 style={{ fontSize: '1.25rem' }}>Business</h3>
                    <span style={{ background: 'var(--accent)', color: '#000', fontSize: '0.6rem', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>POPULAIRE</span>
                  </div>
                  <span style={{ fontSize: '1.8rem', fontWeight: '800', display: 'block', margin: '0.5rem 0', color: 'var(--accent)' }}>19 $ <span style={{ fontSize: '0.8rem', fontWeight: 'normal' }}>/ mois</span></span>
                  <ul style={{ paddingLeft: '1.25rem', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                    <li style={{ marginBottom: '0.25rem' }}>Accès complet aux cours</li>
                    <li style={{ marginBottom: '0.25rem' }}>Coach IA Personnel 24h/24</li>
                    <li style={{ marginBottom: '0.25rem' }}>Simulateur de Business</li>
                    <li style={{ marginBottom: '0.25rem' }}>Générateur de Docs IA</li>
                  </ul>
                </div>
                <button className={`btn ${user.plan === 'Business' ? 'btn-outline' : 'btn-accent'}`} style={{ width: '100%' }} disabled={user.plan === 'Business'} onClick={() => changePlan('Business')}>
                  {user.plan === 'Business' ? 'Actuel' : 'Sélectionner'}
                </button>
              </div>

              {/* Premium */}
              <div className="glass-card" style={{ border: user.plan === 'Premium' ? '2px solid var(--primary)' : '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem' }}>Premium</h3>
                  <span style={{ fontSize: '1.8rem', fontWeight: '800', display: 'block', margin: '0.5rem 0' }}>49 $ <span style={{ fontSize: '0.8rem', fontWeight: 'normal' }}>/ mois</span></span>
                  <ul style={{ paddingLeft: '1.25rem', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                    <li style={{ marginBottom: '0.25rem' }}>Toutes les Certifications</li>
                    <li style={{ marginBottom: '0.25rem' }}>Mentors IA Africains</li>
                    <li style={{ marginBottom: '0.25rem' }}>Marketplace d'Experts</li>
                    <li style={{ marginBottom: '0.25rem' }}>Accompagnement VIP</li>
                  </ul>
                </div>
                <button className={`btn ${user.plan === 'Premium' ? 'btn-outline' : 'btn-primary'}`} style={{ width: '100%' }} disabled={user.plan === 'Premium'} onClick={() => changePlan('Premium')}>
                  {user.plan === 'Premium' ? 'Actuel' : 'Sélectionner'}
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

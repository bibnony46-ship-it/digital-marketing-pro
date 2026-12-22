/* =========================================================
   Digital Marketing Pro — Configuration centralisée
   Modifiez uniquement l'objet CONFIG pour adapter tout le site.
   ========================================================= */
const CONFIG = {
  nomCentre: 'Digital Marketing Pro',
  slogan: 'Maîtrisez les compétences digitales qui génèrent des revenus concrets',
  description: 'Formations 100 % en ligne (replays + accompagnement WhatsApp) avec possibilité de sessions de groupe ou sur mesure pour entreprises.',
  zone: 'Togo & Afrique francophone',
  horaires: 'Support WhatsApp : Lun–Sam, 8h30 à 19h30 GMT',
  whatsapp: '22890634533', // Format international, chiffres uniquement sans + ni espaces
  lienPrincipal: 'https://tinyurl.com/dmpro560',
  devise: 'FCFA',
  brochureGeneraleUrl: '', // Exemple : './brochures/catalogue-digital-marketing-pro.pdf' (vide = demande WhatsApp)
  creditAgence: 'Réalisé par TYK01',

  // Renseignez uniquement vos vraies URL (laisser vide "" pour masquer le bouton)
  reseaux: [
    { label: 'Facebook', url: '' },
    { label: 'TikTok', url: '' },
    { label: 'Instagram', url: '' },
    { label: 'YouTube', url: '' }
  ],

  categories: [
    'Marketing Digital & Ads',
    'Intelligence Artificielle & Contenu',
    'E-commerce & Sourcing Chine',
    'Courtage d\'affaires',
    'Guides & E-books',
    'Packs Complets'
  ],

  reassurance: [
    {
      icone: 'target',
      titre: 'Pédagogie terrain',
      texte: 'Cas pratiques concrets immédiatement applicables à votre activité.'
    },
    {
      icone: 'wallet',
      titre: 'Paiement flexible',
      texte: 'Règlement en 1 fois ou en 3 tranches sur les parcours éligibles.'
    },
    {
      icone: 'message',
      titre: 'Suivi WhatsApp dédié',
      texte: 'Posez vos questions et avancez accompagné à chaque module.'
    },
    {
      icone: 'award',
      titre: 'Attestation & accès',
      texte: 'Attestation de fin de parcours et accès aux replays ou PDF.'
    }
  ],

  formations: [
    {
      id: 'pack-business-digital',
      titre: 'Pack Complet Business Digital',
      categorie: 'Packs Complets',
      badge: 'Populaire',
      theme: 'pack',
      modalite: 'En ligne + suivi WhatsApp',
      duree: '6 semaines',
      niveau: 'Débutant à intermédiaire',
      prixComptant: 45000,
      tranchesActives: true,
      nbTranches: 3,
      montantTranche: 16500,
      image: './images/pack-business-digital.jpg',
      descriptionCourte: 'Le parcours complet en 6 modules pour maîtriser l\'IA, le contenu, les Ads, le dropshipping, l\'achat en Chine et le courtage.',
      modules: [
        'Module 1 : Intelligence artificielle appliquée au business et à la productivité',
        'Module 2 : Création de contenu court et visuels qui vendent',
        'Module 3 : Marketing digital et tunnels de vente WhatsApp',
        'Module 4 : Dropshipping et lancement d\'une offre e-commerce',
        'Module 5 : Sourcing en Chine (1688, Pinduoduo) et suivi logistique',
        'Module 6 : Initiation au courtage d\'affaires digital et prospection'
      ],
      prerequis: 'Un smartphone récent (ou ordinateur) avec connexion internet et envie d\'appliquer.',
      certification: 'Attestation de fin de formation incluse',
      brochureUrl: ''
    },
    {
      id: 'ads-facebook-tiktok',
      titre: 'Publicité Facebook & TikTok rentable',
      categorie: 'Marketing Digital & Ads',
      badge: '',
      theme: 'ads',
      modalite: 'En ligne + cas pratiques',
      duree: '2 semaines',
      niveau: 'Débutant',
      prixComptant: 20000,
      tranchesActives: true,
      nbTranches: 3,
      montantTranche: 7500,
      image: './images/publicite-facebook-tiktok.jpg',
      descriptionCourte: 'Structurez vos campagnes, obtenez l\'approbation de vos publicités et convertissez vos clics en commandes WhatsApp.',
      modules: [
        'Paramétrer proprement son compte publicitaire et éviter les blocages',
        'Concevoir un visuel ou une vidéo d\'accroche qui stoppe le scroll',
        'Ciblage, budget de test et lecture simple des indicateurs clés',
        'Optimiser la conversion directe sur WhatsApp'
      ],
      prerequis: 'Disposer d\'une page Facebook ou TikTok active (ou être prêt à la créer).',
      certification: 'Attestation de fin de module incluse',
      brochureUrl: ''
    },
    {
      id: 'ia-montage-video',
      titre: 'IA & Montage vidéo court (CapCut / Réseaux)',
      categorie: 'Intelligence Artificielle & Contenu',
      badge: 'Pratique',
      theme: 'ia',
      modalite: 'En ligne',
      duree: '2 semaines',
      niveau: 'Débutant',
      prixComptant: 18000,
      tranchesActives: false,
      nbTranches: 1,
      montantTranche: 18000,
      image: './images/ia-montage-capcut.jpg',
      descriptionCourte: 'Produisez rapidement des scripts, visuels et vidéos 9:16 dynamiques avec l\'IA et CapCut pour vendre en organique.',
      modules: [
        'Rédiger des scripts accrocheurs (Hook, Démonstration, Appel à l\'action) avec l\'IA',
        'Générer des visuels produits propres et adaptés au format vertical',
        'Monter sur CapCut : coupes propres, sous-titres lisibles et rythme',
        'Publier une série cohérente sur TikTok, Facebook et Instagram'
      ],
      prerequis: 'Smartphone (Android/iPhone) ou PC Windows avec CapCut installé.',
      certification: 'Attestation de participation incluse',
      brochureUrl: ''
    },
    {
      id: 'sourcing-chine-logistique',
      titre: 'Sourcing Chine (1688 & Pinduoduo) et Logistique',
      categorie: 'E-commerce & Sourcing Chine',
      badge: '',
      theme: 'sourcing',
      modalite: 'En ligne',
      duree: '2 semaines',
      niveau: 'Débutant',
      prixComptant: 25000,
      tranchesActives: true,
      nbTranches: 3,
      montantTranche: 9000,
      image: './images/sourcing-chine-1688.jpg',
      descriptionCourte: 'Trouvez des fournisseurs fiables en Chine, calculez votre coût rendu exact et organisez l\'expédition jusqu\'en Afrique de l\'Ouest.',
      modules: [
        'Naviguer efficacement sur 1688 et Pinduoduo et repérer les vendeurs sérieux',
        'Vérifier la qualité, les dimensions et les variantes avant achat',
        'Structurer son adresse entrepôt et coordonner le transitaire',
        'Calculer la marge réelle (prix achat + transport + marge + pub)'
      ],
      prerequis: 'Aucun prérequis technique — idéal pour démarrer ou sécuriser ses achats.',
      certification: 'Attestation de fin de formation incluse',
      brochureUrl: ''
    },
    {
      id: 'courtage-affaires-digital',
      titre: 'Initiation au Courtage d\'affaires digital',
      categorie: 'Courtage d\'affaires',
      badge: '',
      theme: 'courtage',
      modalite: 'En ligne',
      duree: '1 semaine',
      niveau: 'Débutant',
      prixComptant: 15000,
      tranchesActives: false,
      nbTranches: 1,
      montantTranche: 15000,
      image: './images/courtage-affaires.jpg',
      descriptionCourte: 'Apprenez à mettre en relation vendeurs et acheteurs en ligne tout en sécurisant votre commission et votre crédibilité.',
      modules: [
        'Choisir des niches rentables et identifier des offreurs vérifiés',
        'Rédiger un accord simple de commissionnement et éviter les contournements',
        'Trouver des acheteurs via WhatsApp, Facebook et votre réseau',
        'Gérer la négociation et conclure proprement'
      ],
      prerequis: 'Aucun stock ni capital de départ important requis.',
      certification: 'Attestation de participation incluse',
      brochureUrl: ''
    },
    {
      id: 'ebook-marketing-whatsapp',
      titre: 'E-book Guide Pratique Marketing & Vente WhatsApp',
      categorie: 'Guides & E-books',
      badge: 'Accès immédiat',
      theme: 'ebook',
      modalite: 'PDF téléchargeable',
      duree: 'Lecture à votre rythme',
      niveau: 'Débutant',
      prixComptant: 5000,
      tranchesActives: false,
      nbTranches: 1,
      montantTranche: 5000,
      image: './images/ebook-marketing-whatsapp.jpg',
      descriptionCourte: 'Le guide concret pour présenter vos offres, répondre aux objections et conclure plus de ventes directement sur WhatsApp.',
      modules: [
        'Optimiser votre profil WhatsApp Business pour inspirer confiance',
        'Modèles de messages de réponse rapide et de relance polie',
        'Traiter les objections de prix et de livraison sans brader',
        'Checklist d\'organisation quotidienne de vos prospects'
      ],
      prerequis: 'Lecteur PDF standard sur téléphone ou ordinateur.',
      certification: 'Guide numérique PDF (non éligible au certificat)',
      brochureUrl: ''
    }
  ],

  brochures: [
    {
      titre: 'Programme complet — Pack Business Digital',
      description: 'Détail des 6 modules, calendrier indicatif et comparatif 1 fois vs 3 tranches.',
      formationId: 'pack-business-digital',
      url: ''
    },
    {
      titre: 'Fiche Sourcing Chine (1688 & Pinduoduo)',
      description: 'Étapes abordées, prérequis logistiques et outils recommandés.',
      formationId: 'sourcing-chine-logistique',
      url: ''
    },
    {
      titre: 'Présentation Publicité Facebook & TikTok',
      description: 'Structure du module, cas pratiques et suivi WhatsApp.',
      formationId: 'ads-facebook-tiktok',
      url: ''
    }
  ],

  // Exemples à personnaliser avec vos vrais témoignages vérifiés avant publication
  temoignages: [
    {
      initiales: 'KA',
      nom: 'Komla A.',
      role: 'Commerçant en ligne — Lomé',
      texte: 'Avant la formation, je postais au hasard sans structure. Grâce aux scripts WhatsApp et au ciblage simple, je réponds beaucoup plus vite aux vrais acheteurs.'
    },
    {
      initiales: 'AF',
      nom: 'Aïcha F.',
      role: 'Entrepreneure — Kara',
      texte: 'Le paiement en 3 tranches m\'a permis de démarrer sans attendre. Le module Sourcing Chine m\'a évité plusieurs erreurs coûteuses sur mes commandes.'
    },
    {
      initiales: 'YT',
      nom: 'Yannick T.',
      role: 'Débutant en création de contenu — Abidjan',
      texte: 'Les explications vont droit au but même sur smartphone. En deux semaines, j\'ai pu produire mes premières vidéos verticales propres pour mes clients.'
    }
  ],

  faq: [
    {
      question: 'Quels prérequis faut-il (et un simple smartphone suffit-il pour commencer) ?',
      reponse: 'Aucun diplôme ni expérience technique préalable n\'est exigé. Un smartphone récent avec connexion internet suffit pour démarrer l\'essentiel des modules et l\'e-book. Un ordinateur Windows ou Mac apporte un confort supplémentaire pour les campagnes avancées et le montage.'
    },
    {
      question: 'Comment fonctionnent le paiement en 1 fois et le paiement en 3 tranches ?',
      reponse: 'Le paiement en 1 fois offre le tarif comptant le plus avantageux. Sur les formations longues éligibles (comme le Pack Complet, Facebook/TikTok Ads ou Sourcing Chine), vous pouvez régler en 3 tranches : la première valide votre inscription et vos accès de départ. Les e-books et modules courts se règlent uniquement en une fois.'
    },
    {
      question: 'Comment recevoir mes accès aux cours, aux replays ou aux e-books après paiement ?',
      reponse: 'Dès confirmation de votre règlement (TMoney, Flooz, lien en ligne ou espèces), le conseiller vous envoie directement vos liens d\'accès aux vidéos, replays et fichiers PDF sur WhatsApp ainsi que par e-mail si vous l\'avez renseigné.'
    },
    {
      question: 'Quels sont les horaires des sessions et puis-je suivre la formation à mon rythme ?',
      reponse: 'Oui. Les contenus principaux et replays sont accessibles 24h/24 afin que vous puissiez avancer selon votre emploi du temps (matin, soir ou week-end). Les sessions live de groupe suivent des créneaux annoncés à l\'avance.'
    },
    {
      question: 'Délivrez-vous une attestation ou un certificat en fin de formation ?',
      reponse: 'Oui, chaque formation complète donne droit à une attestation de fin de parcours établie au nom et prénom exacts indiqués dans votre fiche de pré-inscription. Les guides PDF (e-books seuls) ne donnent pas lieu à une attestation.'
    },
    {
      question: 'Y a-t-il un accompagnement ou un groupe WhatsApp pour poser mes questions ?',
      reponse: 'Oui. Vous bénéficiez d\'un support WhatsApp réactif du lundi au samedi (8h30 à 19h30 GMT) pour débloquer vos exercices, vérifier vos réglages et poser vos questions pratiques.'
    },
    {
      question: 'Proposez-vous des tarifs de groupe ou des formations sur mesure pour les entreprises ?',
      reponse: 'Tout à fait. Dans « Ma sélection », vous pouvez augmenter le nombre de places pour une équipe ou un duo, puis préciser votre besoin dans le champ « Objectif / question particulière » afin d\'obtenir une proposition adaptée.'
    }
  ]
};

/* =========================================================
   État applicatif & utilitaires
   ========================================================= */
const STORAGE_KEY = 'dmpro_selection_v1';
let activeCategory = 'Tous';
let selection = [];
let lastFocusedElement = null;
let toastTimer = null;

function formatNumber(n) {
  return Math.round(Number(n) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function formatFCFA(amount) {
  return `${formatNumber(amount)} ${CONFIG.devise}`;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeUrl(url) {
  const trimmed = String(url || '').trim();
  if (!trimmed) return '';
  if (/^(https?:\/\/|\.\/|\.\.\/)/i.test(trimmed)) return trimmed;
  return '';
}

function buildWhatsAppUrl(message) {
  const cleanPhone = String(CONFIG.whatsapp || '').replace(/\D/g, '');
  return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`;
}

function getCourseById(id) {
  return CONFIG.formations.find((c) => c.id === id) || null;
}

function getTrancheAmount(course) {
  if (!course.tranchesActives) return course.prixComptant;
  if (typeof course.montantTranche === 'number' && course.montantTranche > 0) {
    return course.montantTranche;
  }
  const nb = course.nbTranches || 3;
  return Math.ceil(course.prixComptant / nb);
}

function getCourseIconSvg(theme) {
  const icons = {
    pack: '<svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>',
    ads: '<svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 11v2a1 1 0 0 0 1 1h3l4 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    ia: '<svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="14" rx="2"/><polygon points="10 9 15 12 10 15 10 9"/></svg>',
    sourcing: '<svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>',
    courtage: '<svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/></svg>',
    ebook: '<svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>'
  };
  return icons[theme] || icons.pack;
}

function getReassuranceIconSvg(name) {
  const icons = {
    target: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 12h.01"/><path d="M2 10h20"/></svg>',
    message: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 20l.9-5.7A8.5 8.5 0 1 1 21 11.5z"/></svg>',
    award: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="5"/><path d="m8.2 13-1.2 9 5-3 5 3-1.2-9"/></svg>'
  };
  return icons[name] || icons.award;
}

function loadSelection() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && getCourseById(item.id))
      .map((item) => ({
        id: item.id,
        places: Math.min(50, Math.max(1, parseInt(item.places, 10) || 1))
      }));
  } catch (err) {
    return [];
  }
}

function saveSelection() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
  } catch (err) {
    // Stockage désactivé (ex. navigation privée stricte)
  }
}

function showToast(text) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function openExternalOrWhatsApp(url, fallbackMessage) {
  const valid = safeUrl(url);
  if (valid) {
    window.open(valid, '_blank', 'noopener,noreferrer');
    return;
  }
  const waUrl = buildWhatsAppUrl(fallbackMessage);
  window.open(waUrl, '_blank', 'noopener,noreferrer');
}

/* =========================================================
   Initialisation de l'identité et des liens statiques
   ========================================================= */
function hydrateStaticContent() {
  document.title = `${CONFIG.nomCentre} — Formations digitales pratiques`;
  document.getElementById('brand-name').textContent = CONFIG.nomCentre;
  document.getElementById('hero-title').textContent = CONFIG.slogan;
  document.getElementById('hero-stat-courses').textContent = String(CONFIG.formations.length);
  document.getElementById('footer-brand').textContent = CONFIG.nomCentre;
  document.getElementById('footer-copy-brand').textContent = CONFIG.nomCentre;
  document.getElementById('footer-desc').textContent = CONFIG.description;
  document.getElementById('footer-zone').textContent = CONFIG.zone;
  document.getElementById('footer-hours').textContent = CONFIG.horaires;
  document.getElementById('footer-credit').textContent = CONFIG.creditAgence;
  document.getElementById('footer-year').textContent = String(new Date().getFullYear());

  const defaultWaUrl = buildWhatsAppUrl(`Bonjour ${CONFIG.nomCentre}, je souhaite obtenir des renseignements sur vos formations.`);
  ['header-wa-link', 'mobile-wa-link', 'hero-wa-link', 'footer-wa-link', 'floating-wa'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('href', defaultWaUrl);
  });

  const mainUrl = safeUrl(CONFIG.lienPrincipal);
  const mainWrap = document.getElementById('brochure-main-link-wrap');
  const mainLink = document.getElementById('brochure-main-link');
  const footerMainItem = document.getElementById('footer-main-link-item');
  const footerMainLink = document.getElementById('footer-main-link');
  if (mainUrl) {
    mainLink.href = mainUrl;
    footerMainLink.href = mainUrl;
    footerMainLink.textContent = CONFIG.lienPrincipal;
  } else {
    mainWrap.hidden = true;
    footerMainItem.hidden = true;
  }

  const socialsContainer = document.getElementById('footer-socials');
  const validSocials = CONFIG.reseaux.filter((r) => safeUrl(r.url));
  socialsContainer.innerHTML = validSocials
    .map((r) => `<a class="social-link" href="${escapeHtml(safeUrl(r.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.label)}</a>`)
    .join('');

  // Gestion propre de l'image Héro optionnelle
  const heroImg = document.getElementById('hero-visual-img');
  const heroCard = heroImg ? heroImg.closest('.hero-card-visual') : null;
  if (heroImg && heroCard) {
    const markBroken = () => {
      heroImg.classList.add('is-broken');
      heroCard.classList.remove('has-image');
    };
    const markLoaded = () => {
      heroImg.classList.remove('is-broken');
      heroCard.classList.add('has-image');
    };
    heroImg.addEventListener('error', markBroken);
    heroImg.addEventListener('load', markLoaded);
    if (heroImg.complete) {
      if (heroImg.naturalWidth > 0) markLoaded();
      else markBroken();
    }
  }
}

/* =========================================================
   Rendu des blocs dynamiques
   ========================================================= */
function renderReassurance() {
  const container = document.getElementById('reassurance-grid');
  container.innerHTML = CONFIG.reassurance
    .map((item) => `
      <article class="reassurance-card">
        <span class="reassurance-icon" aria-hidden="true">${getReassuranceIconSvg(item.icone)}</span>
        <div>
          <h3>${escapeHtml(item.titre)}</h3>
          <p>${escapeHtml(item.texte)}</p>
        </div>
      </article>
    `)
    .join('');
}

function renderFilters() {
  const bar = document.getElementById('filter-bar');
  const allCats = ['Tous', ...CONFIG.categories];
  bar.innerHTML = allCats
    .map((cat) => `
      <button
        type="button"
        class="filter-btn"
        data-category="${escapeHtml(cat)}"
        aria-pressed="${cat === activeCategory ? 'true' : 'false'}"
      >${escapeHtml(cat)}</button>
    `)
    .join('');

  bar.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category || 'Tous';
      renderFilters();
      renderCourses();
    });
  });
}

function attachMediaFallbacks(scope) {
  scope.querySelectorAll('.card-media img').forEach((img) => {
    const wrapper = img.closest('.card-media');
    if (!wrapper) return;
    const setBroken = () => wrapper.classList.add('is-broken');
    img.addEventListener('error', setBroken);
    if (img.complete && img.naturalWidth === 0) {
      setBroken();
    }
  });
}

function renderCourses() {
  const grid = document.getElementById('formations-grid');
  const countEl = document.getElementById('results-count');
  const list = activeCategory === 'Tous'
    ? CONFIG.formations
    : CONFIG.formations.filter((c) => c.categorie === activeCategory);

  countEl.textContent = list.length > 1
    ? `${list.length} programmes affichés`
    : `${list.length} programme affiché`;

  grid.innerHTML = list.map((course) => {
    const inSelection = selection.some((item) => item.id === course.id);
    const badgeClass = course.badge === 'Populaire'
      ? 'card-badge card-badge--populaire'
      : course.badge === 'Accès immédiat'
        ? 'card-badge card-badge--acces'
        : 'card-badge';

    const trancheLine = course.tranchesActives
      ? `<div class="price-sub">ou ${course.nbTranches || 3} tranches de ${formatFCFA(getTrancheAmount(course))}</div>`
      : `<div class="price-sub price-sub--single">Paiement unique</div>`;

    return `
      <article class="course-card">
        <div class="card-media" data-theme="${escapeHtml(course.theme || 'pack')}">
          ${course.badge ? `<span class="${badgeClass}">${escapeHtml(course.badge)}</span>` : ''}
          <img src="${escapeHtml(safeUrl(course.image) || './images/placeholder.jpg')}" alt="${escapeHtml(course.titre)}" loading="lazy">
          <div class="media-fallback" aria-hidden="true">
            ${getCourseIconSvg(course.theme)}
            <span>${escapeHtml(course.categorie)}</span>
          </div>
        </div>

        <div class="card-body">
          <span class="card-category">${escapeHtml(course.categorie)}</span>
          <h3 class="card-title">${escapeHtml(course.titre)}</h3>
          <p class="card-desc">${escapeHtml(course.descriptionCourte)}</p>

          <div class="card-meta">
            <span class="meta-pill">${escapeHtml(course.modalite)}</span>
            <span class="meta-pill">${escapeHtml(course.duree)}</span>
            <span class="meta-pill">${escapeHtml(course.niveau)}</span>
          </div>

          <div class="card-pricing">
            <div class="price-main">${formatFCFA(course.prixComptant)}</div>
            ${trancheLine}
          </div>

          <div class="card-actions">
            <button type="button" class="btn btn-outline btn-sm js-open-details" data-id="${escapeHtml(course.id)}">
              Voir le programme
            </button>
            <button
              type="button"
              class="btn btn-primary btn-sm js-add-course ${inSelection ? 'is-added' : ''}"
              data-id="${escapeHtml(course.id)}"
            >
              ${inSelection ? 'Dans ma sélection' : 'Sélectionner'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  attachMediaFallbacks(grid);

  grid.querySelectorAll('.js-open-details').forEach((btn) => {
    btn.addEventListener('click', () => openCourseModal(btn.dataset.id, btn));
  });
  grid.querySelectorAll('.js-add-course').forEach((btn) => {
    btn.addEventListener('click', () => addToSelection(btn.dataset.id));
  });
}

function renderBrochures() {
  const list = document.getElementById('brochures-list');
  const generalBtn = document.getElementById('brochure-general-btn');

  generalBtn.addEventListener('click', () => {
    openExternalOrWhatsApp(
      CONFIG.brochureGeneraleUrl,
      `Bonjour ${CONFIG.nomCentre}, merci de m'envoyer la brochure générale PDF présentant vos formations et tarifs.`
    );
  });

  list.innerHTML = CONFIG.brochures.map((b, idx) => {
    const course = getCourseById(b.formationId);
    const hasPdf = Boolean(safeUrl(b.url || (course && course.brochureUrl)));
    return `
      <article class="brochure-item">
        <div>
          <h3>${escapeHtml(b.titre)}</h3>
          <p>${escapeHtml(b.description)}</p>
        </div>
        <button type="button" class="btn btn-outline btn-sm js-brochure-btn" data-index="${idx}">
          ${hasPdf ? 'Télécharger PDF' : 'Demander sur WhatsApp'}
        </button>
      </article>
    `;
  }).join('');

  list.querySelectorAll('.js-brochure-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const b = CONFIG.brochures[Number(btn.dataset.index)];
      if (!b) return;
      const course = getCourseById(b.formationId);
      const url = b.url || (course ? course.brochureUrl : '');
      openExternalOrWhatsApp(
        url,
        `Bonjour ${CONFIG.nomCentre}, pouvez-vous m'envoyer le programme PDF pour : ${b.titre} ?`
      );
    });
  });
}

function renderTestimonials() {
  const container = document.getElementById('testimonials-grid');
  container.innerHTML = CONFIG.temoignages.map((t) => `
    <article class="testimonial-card">
      <p class="testimonial-quote">&ldquo;${escapeHtml(t.texte)}&rdquo;</p>
      <div class="testimonial-author">
        <span class="author-avatar" aria-hidden="true">${escapeHtml(t.initiales)}</span>
        <div>
          <strong>${escapeHtml(t.nom)}</strong>
          <span>${escapeHtml(t.role)}</span>
        </div>
      </div>
    </article>
  `).join('');
}

function renderFaq() {
  const list = document.getElementById('faq-list');
  list.innerHTML = CONFIG.faq.map((item, idx) => `
    <div class="faq-item">
      <button
        type="button"
        class="faq-trigger"
        id="faq-btn-${idx}"
        aria-expanded="false"
        aria-controls="faq-panel-${idx}"
      >
        <span>${escapeHtml(item.question)}</span>
        <span class="faq-chevron" aria-hidden="true">+</span>
      </button>
      <div
        class="faq-panel"
        id="faq-panel-${idx}"
        role="region"
        aria-labelledby="faq-btn-${idx}"
        hidden
      >
        <p>${escapeHtml(item.reponse)}</p>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panelId = btn.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });
}

/* =========================================================
   Modale Programme & Tiroir Sélection
   ========================================================= */
function syncOverlayBodyState() {
  const modalOpen = !document.getElementById('course-modal').hidden;
  const drawerOpen = !document.getElementById('selection-drawer').hidden;
  const anyOpen = modalOpen || drawerOpen;
  document.body.classList.toggle('no-scroll', anyOpen);
  document.body.classList.toggle('overlay-open', anyOpen);
}

function openCourseModal(courseId, triggerEl) {
  const course = getCourseById(courseId);
  if (!course) return;
  lastFocusedElement = triggerEl || document.activeElement;

  const modal = document.getElementById('course-modal');
  const body = document.getElementById('modal-body');
  const hasBrochure = Boolean(safeUrl(course.brochureUrl));
  const priceSub = course.tranchesActives
    ? `Ou ${course.nbTranches || 3} tranches de <strong>${formatFCFA(getTrancheAmount(course))}</strong> (total échelonné : ${formatFCFA(getTrancheAmount(course) * (course.nbTranches || 3))})`
    : 'Paiement unique (non éligible au paiement échelonné).';

  body.innerHTML = `
    <span class="card-category">${escapeHtml(course.categorie)}</span>
    <h2 class="modal-title" id="modal-course-title">${escapeHtml(course.titre)}</h2>
    <p class="section-desc">${escapeHtml(course.descriptionCourte)}</p>

    <div class="modal-meta">
      <span class="meta-pill">${escapeHtml(course.modalite)}</span>
      <span class="meta-pill">${escapeHtml(course.duree)}</span>
      <span class="meta-pill">${escapeHtml(course.niveau)}</span>
    </div>

    <div class="modal-price-box">
      <div class="price-main">${formatFCFA(course.prixComptant)} comptant</div>
      <p style="margin:6px 0 0; font-size:0.9rem; color:#1E3A8A;">${priceSub}</p>
    </div>

    <div class="modal-block">
      <h3>Programme détaillé</h3>
      <ul class="modal-modules">
        ${course.modules.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}
      </ul>
    </div>

    <div class="modal-block">
      <h3>Prérequis</h3>
      <p style="margin:0; color:var(--text-muted);">${escapeHtml(course.prerequis)}</p>
    </div>

    <div class="modal-block">
      <h3>Validation / Attestation</h3>
      <p style="margin:0; color:var(--text-muted);">${escapeHtml(course.certification)}</p>
    </div>

    <div class="modal-actions">
      <button type="button" class="btn btn-outline" id="modal-brochure-btn">
        ${hasBrochure ? 'Télécharger la brochure PDF' : 'Demander le PDF sur WhatsApp'}
      </button>
      <button type="button" class="btn btn-primary" id="modal-select-btn">
        Ajouter à ma pré-inscription
      </button>
    </div>
  `;

  modal.hidden = false;
  syncOverlayBodyState();
  document.getElementById('modal-close').focus();

  document.getElementById('modal-brochure-btn').addEventListener('click', () => {
    openExternalOrWhatsApp(
      course.brochureUrl,
      `Bonjour ${CONFIG.nomCentre}, pouvez-vous m'envoyer le programme PDF exact de la formation : ${course.titre} ?`
    );
  });

  document.getElementById('modal-select-btn').addEventListener('click', () => {
    addToSelection(course.id);
    closeCourseModal();
    openDrawer();
  });
}

function closeCourseModal() {
  const modal = document.getElementById('course-modal');
  if (modal.hidden) return;
  modal.hidden = true;
  syncOverlayBodyState();
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

function openDrawer(triggerEl) {
  if (triggerEl) lastFocusedElement = triggerEl;
  const drawer = document.getElementById('selection-drawer');
  document.getElementById('drawer-confirmation').hidden = true;
  renderSelectionState();
  drawer.hidden = false;
  syncOverlayBodyState();
  document.getElementById('drawer-close').focus();
}

function closeDrawer() {
  const drawer = document.getElementById('selection-drawer');
  if (drawer.hidden) return;
  drawer.hidden = true;
  syncOverlayBodyState();
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

/* =========================================================
   Logique Panier / Calcul 1× vs 3 tranches
   ========================================================= */
function addToSelection(courseId) {
  const course = getCourseById(courseId);
  if (!course) return;
  const existing = selection.find((item) => item.id === courseId);
  if (!existing) {
    selection.push({ id: courseId, places: 1 });
    showToast(`« ${course.titre} » ajouté à votre sélection.`);
  } else {
    showToast(`« ${course.titre} » est déjà dans votre sélection.`);
  }
  saveSelection();
  updateCounter();
  renderCourses();
}

function updatePlaces(courseId, delta) {
  const item = selection.find((entry) => entry.id === courseId);
  if (!item) return;
  item.places = Math.min(50, Math.max(1, item.places + delta));
  saveSelection();
  updateCounter();
  renderSelectionState();
}

function removeFromSelection(courseId) {
  selection = selection.filter((entry) => entry.id !== courseId);
  saveSelection();
  updateCounter();
  renderCourses();
  renderSelectionState();
}

function updateCounter() {
  const totalPlaces = selection.reduce((sum, item) => sum + item.places, 0);
  document.getElementById('selection-count').textContent = String(totalPlaces);
}

function computeTotals() {
  let totalComptant = 0;
  let totalTranches = 0;
  let dueTodayTranches = 0;
  let cashOnlySubtotal = 0;
  let eligibleRemainingPerTranche = 0;
  let hasEligible = false;
  let hasIneligible = false;

  selection.forEach((entry) => {
    const course = getCourseById(entry.id);
    if (!course) return;
    const subCash = course.prixComptant * entry.places;
    totalComptant += subCash;

    if (course.tranchesActives) {
      hasEligible = true;
      const nb = course.nbTranches || 3;
      const tranche = getTrancheAmount(course) * entry.places;
      totalTranches += tranche * nb;
      dueTodayTranches += tranche;
      eligibleRemainingPerTranche += tranche;
    } else {
      hasIneligible = true;
      totalTranches += subCash;
      dueTodayTranches += subCash;
      cashOnlySubtotal += subCash;
    }
  });

  return {
    totalComptant,
    totalTranches,
    dueTodayTranches,
    cashOnlySubtotal,
    eligibleRemainingPerTranche,
    hasEligible,
    hasIneligible
  };
}

function getSelectedPaymentMode() {
  const checked = document.querySelector('input[name="formulePaiement"]:checked');
  return checked ? checked.value : 'once';
}

function updatePricingSummary() {
  const totals = computeTotals();
  const payOnce = document.getElementById('pay-once');
  const payTranches = document.getElementById('pay-tranches');
  const tranchesLabel = document.getElementById('tranches-option-label');
  const tranchesSub = document.getElementById('tranches-option-sub');
  const onceSub = document.getElementById('once-option-sub');
  const hint = document.getElementById('tranches-hint');

  onceSub.textContent = `Total au tarif comptant : ${formatFCFA(totals.totalComptant)}`;

  if (!totals.hasEligible) {
    payOnce.checked = true;
    payTranches.disabled = true;
    tranchesLabel.classList.add('is-disabled');
    tranchesSub.textContent = 'Non disponible sur les éléments sélectionnés';
    hint.textContent = 'Les e-books et modules courts sélectionnés se règlent uniquement en une fois.';
    hint.hidden = false;
  } else {
    payTranches.disabled = false;
    tranchesLabel.classList.remove('is-disabled');
    tranchesSub.textContent = `1er versement estimé : ${formatFCFA(totals.dueTodayTranches)}`;
    if (totals.hasIneligible) {
      hint.textContent = `Votre sélection inclut ${formatFCFA(totals.cashOnlySubtotal)} payables comptant (e-book ou module court) + 2 tranches suivantes de ${formatFCFA(totals.eligibleRemainingPerTranche)}.`;
      hint.hidden = false;
    } else {
      hint.hidden = true;
    }
  }

  const mode = getSelectedPaymentMode();
  const totalLabel = document.getElementById('summary-total-label');
  const totalValue = document.getElementById('summary-total-value');
  const extraNote = document.getElementById('summary-extra-note');
  const dueToday = document.getElementById('summary-due-today');

  if (mode === 'tranches' && totals.hasEligible) {
    totalLabel.textContent = 'Total global (échelonné)';
    totalValue.textContent = formatFCFA(totals.totalTranches);
    dueToday.textContent = formatFCFA(totals.dueTodayTranches);
    extraNote.textContent = `Puis 2 échéances de ${formatFCFA(totals.eligibleRemainingPerTranche)} (tarif comptant équivalent : ${formatFCFA(totals.totalComptant)}).`;
    extraNote.hidden = false;
  } else {
    totalLabel.textContent = 'Total global (1 fois)';
    totalValue.textContent = formatFCFA(totals.totalComptant);
    dueToday.textContent = formatFCFA(totals.totalComptant);
    extraNote.hidden = true;
  }
}

function renderSelectionState() {
  const emptyView = document.getElementById('drawer-empty');
  const contentView = document.getElementById('drawer-content');
  const confirmView = document.getElementById('drawer-confirmation');
  const itemsEl = document.getElementById('selection-items');

  if (!confirmView.hidden) {
    emptyView.hidden = true;
    contentView.hidden = true;
    return;
  }

  if (selection.length === 0) {
    emptyView.hidden = false;
    contentView.hidden = true;
    return;
  }

  emptyView.hidden = true;
  contentView.hidden = false;

  itemsEl.innerHTML = selection.map((entry) => {
    const course = getCourseById(entry.id);
    if (!course) return '';
    const subCash = course.prixComptant * entry.places;
    const subTrancheText = course.tranchesActives
      ? `<small>ou ${course.nbTranches || 3}× ${formatFCFA(getTrancheAmount(course) * entry.places)}</small>`
      : '<small>Paiement unique</small>';

    return `
      <div class="sel-item">
        <div class="sel-item-top">
          <div>
            <h4>${escapeHtml(course.titre)}</h4>
            <div class="sel-item-meta">${escapeHtml(course.modalite)} • ${escapeHtml(course.duree)}</div>
          </div>
          <button type="button" class="remove-btn js-remove-item" data-id="${escapeHtml(course.id)}">Retirer</button>
        </div>

        <div class="sel-item-bottom">
          <div class="qty-control" aria-label="Nombre de places pour ${escapeHtml(course.titre)}">
            <span class="qty-label">Places :</span>
            <button type="button" class="qty-btn js-qty-minus" data-id="${escapeHtml(course.id)}" aria-label="Diminuer le nombre de places">&minus;</button>
            <span class="qty-val">${entry.places}</span>
            <button type="button" class="qty-btn js-qty-plus" data-id="${escapeHtml(course.id)}" aria-label="Augmenter le nombre de places">+</button>
          </div>
          <div class="sel-item-price">
            ${formatFCFA(subCash)}
            ${subTrancheText}
          </div>
        </div>
      </div>
    `;
  }).join('');

  itemsEl.querySelectorAll('.js-remove-item').forEach((btn) => {
    btn.addEventListener('click', () => removeFromSelection(btn.dataset.id));
  });
  itemsEl.querySelectorAll('.js-qty-minus').forEach((btn) => {
    btn.addEventListener('click', () => updatePlaces(btn.dataset.id, -1));
  });
  itemsEl.querySelectorAll('.js-qty-plus').forEach((btn) => {
    btn.addEventListener('click', () => updatePlaces(btn.dataset.id, 1));
  });

  updatePricingSummary();
}

/* =========================================================
   Validation & Tunnel WhatsApp anti-échec
   ========================================================= */
function clearFieldErrors() {
  document.getElementById('form-error-summary').hidden = true;
  document.querySelectorAll('.field-error').forEach((el) => {
    el.textContent = '';
  });
  document.querySelectorAll('#registration-form .is-invalid').forEach((el) => {
    el.classList.remove('is-invalid');
  });
}

function setFieldError(name, inputEl, message) {
  const errEl = document.querySelector(`[data-error-for="${name}"]`);
  if (errEl) errEl.textContent = message;
  if (inputEl) inputEl.classList.add('is-invalid');
}

function copyTextSafely(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text) {
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch (err) {
    return false;
  }
}

function buildRegistrationMessage(data, mode, totals) {
  const lines = selection.map((entry) => {
    const c = getCourseById(entry.id);
    if (!c) return '';
    const unitCash = formatFCFA(c.prixComptant);
    const subCash = formatFCFA(c.prixComptant * entry.places);
    const placeTxt = entry.places > 1 ? `${entry.places} places` : '1 place';
    if (mode === 'tranches' && c.tranchesActives) {
      const tr = formatFCFA(getTrancheAmount(c) * entry.places);
      return `- ${c.titre} (${placeTxt} | ${c.modalite}) : ${c.nbTranches || 3} tranches (${tr}/tranche) ou ${unitCash} comptant`;
    }
    return `- ${c.titre} (${placeTxt} | ${c.modalite}) : ${subCash}`;
  }).filter(Boolean);

  const isTranche = mode === 'tranches' && totals.hasEligible;
  const totalGlobal = isTranche ? totals.totalTranches : totals.totalComptant;
  const dueToday = isTranche ? totals.dueTodayTranches : totals.totalComptant;

  const messageLines = [
    `Bonjour ${CONFIG.nomCentre}, je souhaite finaliser ma pré-inscription :`,
    ...lines,
    '',
    `Formule choisie : ${isTranche ? 'Paiement en 3 tranches' : 'Paiement en 1 fois'}`,
    `Total global : ${formatFCFA(totalGlobal)}`,
    `Montant estimé 1er versement : ${formatFCFA(dueToday)}`,
    ...(isTranche ? [`Reste estimé : 2 échéances de ${formatFCFA(totals.eligibleRemainingPerTranche)}`] : []),
    '',
    `Nom complet (attestation) : ${data.nom}`,
    `WhatsApp : ${data.whatsapp}`,
    `E-mail : ${data.email || 'Non renseigné'}`,
    `Ville / Pays : ${data.ville}`,
    `Créneau souhaité : ${data.creneau}`,
    `Niveau actuel : ${data.niveau}`,
    `Moyen de paiement souhaité : ${data.moyenPaiement}`
  ];

  if (data.objectif) {
    messageLines.push(`Objectif / Question : ${data.objectif}`);
  }

  return messageLines.join('\n');
}

function handleRegistrationSubmit(event) {
  event.preventDefault();
  clearFieldErrors();

  if (selection.length === 0) {
    renderSelectionState();
    return;
  }

  const nomEl = document.getElementById('field-nom');
  const waEl = document.getElementById('field-whatsapp');
  const villeEl = document.getElementById('field-ville');
  const emailEl = document.getElementById('field-email');

  const data = {
    nom: nomEl.value.trim(),
    whatsapp: waEl.value.trim(),
    ville: villeEl.value.trim(),
    email: emailEl.value.trim(),
    creneau: document.getElementById('field-creneau').value,
    niveau: document.getElementById('field-niveau').value,
    moyenPaiement: document.getElementById('field-moyen').value,
    objectif: document.getElementById('field-objectif').value.trim()
  };

  let firstInvalid = null;
  if (data.nom.length < 2) {
    setFieldError('nom', nomEl, 'Veuillez renseigner votre nom et prénom complets.');
    firstInvalid = firstInvalid || nomEl;
  }
  if (data.whatsapp.replace(/\D/g, '').length < 8) {
    setFieldError('whatsapp', waEl, 'Indiquez un numéro WhatsApp valide avec indicatif (ex. +228 90...).');
    firstInvalid = firstInvalid || waEl;
  }
  if (data.ville.length < 2) {
    setFieldError('ville', villeEl, 'Précisez votre ville et votre pays.');
    firstInvalid = firstInvalid || villeEl;
  }
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    setFieldError('email', emailEl, 'Ce format d\'adresse e-mail semble invalide.');
    firstInvalid = firstInvalid || emailEl;
  }

  if (firstInvalid) {
    const summary = document.getElementById('form-error-summary');
    summary.textContent = 'Merci de vérifier les champs signalés en rouge avant de continuer.';
    summary.hidden = false;
    firstInvalid.focus();
    return;
  }

  const totals = computeTotals();
  const mode = getSelectedPaymentMode();
  const message = buildRegistrationMessage(data, mode, totals);
  const url = buildWhatsAppUrl(message);

  // Ouverture immédiate + affichage systématique des solutions de secours
  window.open(url, '_blank', 'noopener,noreferrer');

  document.getElementById('confirm-wa-link').setAttribute('href', url);
  document.getElementById('confirm-preview').textContent = message;
  document.getElementById('drawer-content').hidden = true;
  document.getElementById('drawer-confirmation').hidden = false;

  const copyBtn = document.getElementById('confirm-copy-btn');
  copyBtn.textContent = 'Copier ma fiche d\'inscription';
  copyBtn.onclick = () => {
    copyTextSafely(message).then((ok) => {
      if (ok) {
        copyBtn.textContent = 'Copié !';
        showToast('Fiche d\'inscription copiée.');
        setTimeout(() => {
          copyBtn.textContent = 'Copier ma fiche d\'inscription';
        }, 2500);
      } else {
        showToast('Sélectionnez le texte ci-dessous pour le copier.');
      }
    });
  };
}

/* =========================================================
   Menu mobile & Écouteurs globaux
   ========================================================= */
function bindGlobalEvents() {
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('is-open');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    navMenu.classList.toggle('is-open', !isOpen);
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.getElementById('header-selection-btn').addEventListener('click', (e) => {
    closeMenu();
    openDrawer(e.currentTarget);
  });

  document.getElementById('modal-close').addEventListener('click', closeCourseModal);
  document.getElementById('drawer-close').addEventListener('click', closeDrawer);

  document.getElementById('course-modal').addEventListener('click', (e) => {
    if (e.target.id === 'course-modal') closeCourseModal();
  });

  document.getElementById('selection-drawer').addEventListener('click', (e) => {
    if (e.target.id === 'selection-drawer') closeDrawer();
  });

  document.getElementById('drawer-empty-btn').addEventListener('click', () => {
    closeDrawer();
    document.getElementById('formations').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('confirm-edit-btn').addEventListener('click', () => {
    document.getElementById('drawer-confirmation').hidden = true;
    renderSelectionState();
  });

  document.getElementById('confirm-clear-btn').addEventListener('click', () => {
    selection = [];
    saveSelection();
    updateCounter();
    renderCourses();
    document.getElementById('registration-form').reset();
    document.getElementById('drawer-confirmation').hidden = true;
    closeDrawer();
  });

  document.querySelectorAll('input[name="formulePaiement"]').forEach((radio) => {
    radio.addEventListener('change', updatePricingSummary);
  });

  document.getElementById('registration-form').addEventListener('submit', handleRegistrationSubmit);

  ['field-nom', 'field-whatsapp', 'field-ville', 'field-email'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      el.classList.remove('is-invalid');
      const err = document.querySelector(`[data-error-for="${el.name}"]`);
      if (err) err.textContent = '';
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCourseModal();
      closeDrawer();
      closeMenu();
    }
  });
}

/* =========================================================
   Démarrage
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  selection = loadSelection();
  hydrateStaticContent();
  renderReassurance();
  renderFilters();
  renderCourses();
  renderBrochures();
  renderTestimonials();
  renderFaq();
  updateCounter();
  bindGlobalEvents();
});

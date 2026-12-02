/* ============================================================
   BENO_SL Saint-Louis — Scripts principaux
   ============================================================ */

// ============================================================
// DONNÉES PAR DÉFAUT (utilisées si localStorage est vide)
// ============================================================
const DEFAULT_NEWS = [
  {
    id: 1, color: 1, category: 'annonce', date: '2025-04-10',
    photo: 'images/actualites/reunion.jpg',
    title: 'Réunion générale des étudiants — Convocation officielle',
    excerpt: 'Le bureau des étudiants vous convie à une réunion générale pour discuter des projets du semestre.',
    content: 'Le bureau des étudiants vous convie à une réunion générale le jeudi 15 avril 2025 à 10h00 à l\'Amphi. Ordre du jour : présentation des activités du semestre, élection des délégués de promotion, questions diverses.\n\nLa présence de tous les étudiants est fortement recommandée.'
  },
  {
    id: 2, color: 2, category: 'opportunite', date: '2025-04-05',
    photo: 'images/actualites/clubs.jpg',
    title: 'Appel à candidatures — Clubs étudiants 2025',
    excerpt: 'Les inscriptions pour rejoindre les clubs étudiants sont désormais ouvertes. Ne manquez pas cette chance !',
    content: 'Les inscriptions pour rejoindre les clubs étudiants de l\'Espace Numérique Ouvert de Saint-Louis sont désormais ouvertes. Que tu sois passionné de numérique, de débat, de sport, de culture ou de leadership, un club est fait pour toi !\n\nRemplis le formulaire en ligne ou dépose ton dossier au bureau des étudiants avant le 20 avril 2025.'
  },
  {
    id: 3, color: 3, category: 'formation', date: '2025-04-01',
    photo: 'images/actualites/atelier.jpg',
    title: 'Atelier de développement personnel et leadership',
    excerpt: 'Un atelier de développement personnel et de leadership est organisé pour les étudiants volontaires.',
    content: 'Un atelier interactif sur le leadership, la communication et le développement personnel est organisé pour les étudiants volontaires. Animé par des formateurs expérimentés, cet atelier vous donnera des outils concrets pour votre vie professionnelle.\n\nDate : 30 Avril 2025 — 15h00 à 18h00. Places limitées à 30 participants.'
  },
  {
    id: 4, color: 4, category: 'info', date: '2025-03-28',
    photo: 'images/actualites/examens.jpg',
    title: 'Calendrier des examens du 2ème semestre',
    excerpt: 'Le calendrier officiel des examens du deuxième semestre 2024-2025 est disponible.',
    content: 'Le calendrier officiel des examens du deuxième semestre 2024-2025 est disponible. Consultez les dates et salles d\'examen pour votre filière sur le tableau d\'affichage ou auprès du bureau des étudiants.'
  },
  {
    id: 5, color: 5, category: 'annonce', date: '2025-03-25',
    photo: 'images/actualites/integration.jpg',
    title: 'Résultats de la Journée d\'intégration 2025',
    excerpt: 'La journée d\'intégration des nouveaux étudiants a été un franc succès !',
    content: 'La journée d\'intégration des nouveaux étudiants a été un franc succès ! Plus de 200 étudiants y ont participé. Retrouvez les photos et vidéos de l\'événement dans la galerie du site.'
  },
  {
    id: 6, color: 6, category: 'opportunite', date: '2025-03-20',
    photo: 'images/actualites/bourse.jpg',
    title: 'Bourse de mobilité — Université Numérique CHK',
    excerpt: 'L\'Université Numérique Cheikh Hamidou Kane propose des bourses de mobilité pour les étudiants méritants.',
    content: 'L\'Université Numérique Cheikh Hamidou Kane propose des bourses de mobilité pour les étudiants méritants souhaitant suivre des formations en ligne certifiantes. Renseignez-vous auprès du bureau des étudiants.'
  }
];

const DEFAULT_EVENTS = [
  {
    id: 1, color: 1, featured: true,
    title: 'Hackathon BENO_SL', type: 'Hackathon',
    photo: 'images/activites/hackathon.jpg',
    day: '', month: '', year: '',
    time: '', location: 'Open A', audience: 'Tous les étudiants, toutes filières',
    description: 'Des équipes d\'étudiants de toutes les filières relèvent un défi numérique en temps limité : idée, prototype et présentation devant un jury.'
  },
  {
    id: 2, color: 2, featured: false,
    title: 'Débattons', type: 'Débat',
    photo: 'images/activites/debat.jpg',
    day: '', month: '', year: '',
    time: '', location: 'Amphi', audience: '',
    description: 'Des débats entre étudiants sur des sujets d\'actualité, de société et de la vie universitaire.'
  },
  {
    id: 3, color: 3, featured: false,
    title: 'Génie en herbe', type: 'Culture générale',
    photo: 'images/activites/genie-en-herbe.jpg',
    day: '', month: '', year: '',
    time: '', location: 'Amphi', audience: '',
    description: 'Un jeu de questions-réponses de culture générale où les équipes des filières s\'affrontent.'
  },
  {
    id: 4, color: 4, featured: false,
    title: 'Concours d\'éloquence', type: 'Éloquence',
    photo: 'images/activites/eloquence.jpg',
    day: '', month: '', year: '',
    time: '', location: 'Amphi', audience: '',
    description: 'Les étudiants prennent la parole devant le public et un jury pour convaincre et émouvoir.'
  },
  {
    id: 5, color: 5, featured: false,
    title: 'Tournoi inter-filières de football et de handball', type: 'Sportif',
    photo: 'images/activites/tournoi.jpg',
    day: '', month: '', year: '',
    time: '', location: 'Terrain sportif', audience: 'Équipes des filières',
    description: 'Les filières de l\'ENO s\'affrontent dans un tournoi de football et de handball.'
  },
  {
    id: 6, color: 6, featured: false,
    title: 'Soirée ciné', type: 'Loisirs',
    photo: 'images/activites/soiree-cine.jpg',
    day: '', month: '', year: '',
    time: '', location: 'Amphi', audience: '',
    description: 'Une projection de film entre étudiants, suivie d\'un moment d\'échange.'
  }
];

const DEFAULT_MEMBERS = [
  { id: 1, name: '[Nom du Président]',     role: 'Président',                filiere: '[Filière — Niveau]', description: 'Assure la coordination générale des activités, représente les étudiants auprès des instances concernées et veille à la bonne marche du bureau.', facebook: '#', twitter: '#', linkedin: '#', featured: true,  order: 1 },
  { id: 2, name: '[Nom du VP]',            role: 'Vice-Président',           filiere: '[Filière]',          description: 'Seconde le président et le remplace en cas d\'absence. Supervise les commissions.',                                                              facebook: '',  twitter: '',  linkedin: '',  featured: false, order: 2 },
  { id: 3, name: '[Nom du SG]',            role: 'Secrétaire Général',       filiere: '[Filière]',          description: 'Gère la documentation, les archives et les procès-verbaux des réunions du bureau.',                                                              facebook: '',  twitter: '',  linkedin: '',  featured: false, order: 3 },
  { id: 4, name: '[Nom du Trésorier]',     role: 'Trésorier',                filiere: '[Filière]',          description: 'Gère les finances du bureau, suit le budget et assure la transparence financière.',                                                               facebook: '',  twitter: '',  linkedin: '',  featured: false, order: 4 },
  { id: 5, name: '[Nom du Chargé Com.]',   role: 'Chargé de Communication',  filiere: '[Filière]',          description: 'Gère les réseaux sociaux, la communication interne et externe du bureau.',                                                                        facebook: '',  twitter: '',  linkedin: '',  featured: false, order: 5 },
  { id: 6, name: '[Nom du Responsable]',   role: 'Resp. Clubs & Associations',filiere: '[Filière]',         description: 'Coordonne les clubs étudiants et assure le lien entre eux et le bureau exécutif.',                                                               facebook: '',  twitter: '',  linkedin: '',  featured: false, order: 6 },
  { id: 7, name: '[Nom du Responsable]',   role: 'Resp. Événements',         filiere: '[Filière]',          description: 'Planifie et organise tous les événements officiels du bureau des étudiants.',                                                                     facebook: '',  twitter: '',  linkedin: '',  featured: false, order: 7 }
];

const ROLE_BADGE = {
  'Président':                 'president-badge',
  'Vice-Président':            'vp-badge',
  'Secrétaire Général':        'sg-badge',
  'Trésorier':                 'tres-badge',
};

function getRoleBadge(role) {
  return ROLE_BADGE[role] || 'com-badge';
}

const DEFAULT_CLUBS = [
  { id: 1, color: 1, icon: 'fas fa-laptop-code',  name: 'Club Numérique',    responsible: '[Nom]', description: 'Explorer le monde du numérique à travers des ateliers de programmation, hackathons, et projets innovants. Idéal pour les passionnés de technologie.', activities: 'Hackathons,Coding sessions,Projets web' },
  { id: 2, color: 2, icon: 'fas fa-comments',      name: 'Club Débat',        responsible: '[Nom]', description: 'Développez vos capacités oratoires, d\'argumentation et de pensée critique à travers des joutes verbales sur des sujets d\'actualité.', activities: 'Débats,Conférences,Compétitions' },
  { id: 3, color: 3, icon: 'fas fa-futbol',         name: 'Club Sport',        responsible: '[Nom]', description: 'Pratiquez et compétitez dans différentes disciplines sportives : football, basketball, volleyball, athlétisme et bien plus encore.', activities: 'Football,Basketball,Tournois' },
  { id: 4, color: 4, icon: 'fas fa-palette',        name: 'Club Culturel',     responsible: '[Nom]', description: 'Célébrez et valorisez la richesse culturelle à travers l\'art, la musique, la danse, le théâtre et les expositions artistiques.', activities: 'Art,Théâtre,Musique' },
  { id: 5, color: 5, icon: 'fas fa-lightbulb',      name: 'Club Leadership',   responsible: '[Nom]', description: 'Développez vos compétences de leadership, de management et d\'entrepreneuriat pour préparer votre future carrière professionnelle.', activities: 'Leadership,Entrepreneuriat,Coaching' },
  { id: 6, color: 6, icon: 'fas fa-flask',          name: 'Club Sciences',     responsible: '[Nom]', description: 'Explorez les sciences à travers des expériences, des projets de recherche, des expositions scientifiques et des concours académiques.', activities: 'Expériences,Recherche,Expositions' },
  { id: 7, color: 7, icon: 'fas fa-camera',         name: 'Club Média',        responsible: '[Nom]', description: 'Créez du contenu multimédia de qualité : reportages, podcasts, vidéos et articles pour documenter la vie estudiantine du BENO_SL.', activities: 'Photographie,Vidéo,Podcasts' },
  { id: 8, color: 8, icon: 'fas fa-music',          name: 'Club Arts & Lettres', responsible: '[Nom]', description: 'Exprimez votre créativité à travers la littérature, la poésie, la musique et les arts plastiques dans un environnement stimulant.', activities: 'Poésie,Littérature,Musique' }
];

// Gradients pour les clubs (couleurs 1–8)
const CLUB_COLORS = [
  '', // index 0 vide
  'linear-gradient(135deg,#1e3a8a,#3b82f6)',
  'linear-gradient(135deg,#7c2d12,#f97316)',
  'linear-gradient(135deg,#14532d,#22c55e)',
  'linear-gradient(135deg,#831843,#ec4899)',
  'linear-gradient(135deg,#451a03,#f59e0b)',
  'linear-gradient(135deg,#312e81,#6366f1)',
  'linear-gradient(135deg,#0c4a6e,#0ea5e9)',
  'linear-gradient(135deg,#3b0764,#a855f7)'
];

const CAT_ICONS = { annonce: 'fas fa-bullhorn', formation: 'fas fa-chalkboard-teacher', opportunite: 'fas fa-rocket', info: 'fas fa-graduation-cap' };

const CAT_LABELS = { annonce: 'Annonce', formation: 'Formation', opportunite: 'Opportunité', info: 'Info académique' };

// ============================================================
// HELPERS DONNÉES (localStorage)
// ============================================================
// Actualités et membres publiés depuis l'admin (Supabase), prioritaires sur les valeurs par défaut
const publishedData = {};

function getData(key, defaults) {
  if (publishedData[key]) return publishedData[key];
  try {
    const s = localStorage.getItem(key);
    return s ? JSON.parse(s) : defaults;
  } catch { return defaults; }
}

function safeUrl(url) {
  return String(url || '').trim().replace(/["'()<>\\\s]/g, c => encodeURIComponent(c));
}

function isWhatsappLink(url) {
  return /^https:\/\/(chat\.whatsapp\.com|wa\.me|(www\.)?whatsapp\.com)\/.+/.test(String(url || '').trim());
}

function whatsappLabel(url) {
  const u = String(url || '').trim();
  if (/^https:\/\/chat\.whatsapp\.com\//.test(u)) return 'Groupe WhatsApp';
  if (/^https:\/\/(www\.)?whatsapp\.com\/channel\//.test(u)) return 'Chaîne WhatsApp';
  return 'Contacter sur WhatsApp';
}

function photoOr(photo, iconClass, alt) {
  return photo
    ? `<img src="${safeUrl(photo)}" alt="${String(alt || '').replace(/"/g, '&quot;')}" loading="lazy">`
    : `<i class="${iconClass}"></i>`;
}

function photoBg(photo) {
  return photo ? ` style="background-image:linear-gradient(rgba(11,19,48,0.25),rgba(11,19,48,0.7)),url('${safeUrl(photo)}')"` : '';
}

function fmtDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

// ============================================================
// RENDU DYNAMIQUE
// ============================================================
function renderHomeNews() {
  const el = document.getElementById('homeNewsGrid');
  if (!el) return;
  const news = getData('benosl_news', DEFAULT_NEWS).slice(0, 3);
  el.innerHTML = news.map(n => `
    <div class="card news-card">
      <div class="card-img news-img-${n.color}${n.photo ? ' has-photo' : ''}"${photoBg(n.photo)}>${n.photo ? '' : `<i class="${CAT_ICONS[n.category] || 'fas fa-newspaper'}"></i>`}</div>
      <div class="card-body">
        <span class="card-tag">${CAT_LABELS[n.category] || n.category}</span>
        <h3>${n.title}</h3>
        <p>${n.excerpt}</p>
        <div class="card-footer">
          <span><i class="fas fa-calendar"></i> ${fmtDate(n.date)}</span>
          <button class="btn-link" onclick="showPage('actualites')">Lire plus <i class="fas fa-arrow-right"></i></button>
        </div>
      </div>
    </div>`).join('');
}

function renderHomeEvents() {
  const el = document.getElementById('homeEventsList');
  if (!el) return;
  const events = getData('benosl_events', DEFAULT_EVENTS).slice(0, 3);
  el.innerHTML = events.map(ev => `
    <div class="event-item">
      ${hasEventDate(ev)
        ? `<div class="event-date-box"><span class="event-day">${ev.day}</span><span class="event-month">${ev.month}</span></div>`
        : ev.photo
          ? `<div class="event-date-box event-thumb" style="background-image:url('${safeUrl(ev.photo)}')"></div>`
          : `<div class="event-date-box"><i class="fas fa-star"></i></div>`}
      <div class="event-info">
        <h3>${ev.title}</h3>
        <div class="event-meta">${[
          ev.time ? `<i class="fas fa-clock"></i> ${ev.time}` : '',
          ev.location ? `<i class="fas fa-map-marker-alt"></i> ${ev.location}` : ''
        ].filter(Boolean).join(' &nbsp;|&nbsp; ')}</div>
        <p>${ev.description}</p>
      </div>
      ${needsRegistration(ev)
        ? `<button class="btn btn-sm" onclick="openInscription(${Number(ev.id)})">S'inscrire</button>`
        : `<button class="btn btn-sm btn-outline" onclick="showPage('evenements')">Détails</button>`}
    </div>`).join('');
}

function renderAllNews() {
  const el = document.getElementById('newsGrid');
  if (!el) return;
  const news = getData('benosl_news', DEFAULT_NEWS);
  if (news.length === 0) {
    el.innerHTML = '<p style="text-align:center;color:#6b7280;padding:40px 0;">Aucune actualité pour le moment.</p>';
    return;
  }
  el.innerHTML = news.map(n => `
    <article class="news-article" data-category="${n.category}">
      <div class="article-img news-img-${n.color}${n.photo ? ' has-photo' : ''}"${photoBg(n.photo)}>${n.photo ? '' : `<i class="${CAT_ICONS[n.category] || 'fas fa-newspaper'}"></i>`}</div>
      <div class="article-body">
        <div class="article-meta">
          <span class="article-tag ${n.category}">${CAT_LABELS[n.category] || n.category}</span>
          <span class="article-date"><i class="fas fa-calendar"></i> ${fmtDate(n.date)}</span>
        </div>
        <h2>${n.title}</h2>
        <p>${n.content.replace(/\n/g, '<br>')}</p>
        <button class="btn btn-sm">Lire l'article complet</button>
      </div>
    </article>`).join('');
}

function renderBureau() {
  const members  = getData('benosl_members', DEFAULT_MEMBERS).sort((a,b) => (a.order||99) - (b.order||99));
  const president = members.find(m => m.featured);
  const others    = members.filter(m => !m.featured);

  const homePhoto = document.getElementById('homePresidentPhoto');
  if (homePhoto) {
    homePhoto.innerHTML = photoOr(president && president.photo, 'fas fa-user-tie', president && president.name);
    homePhoto.classList.toggle('has-img', !!(president && president.photo));
  }
  const homeName = document.getElementById('homePresidentName');
  if (homeName && president && president.name && !president.name.startsWith('[')) {
    homeName.textContent = `${president.name}, Président du BENO_SL`;
  }

  const presEl = document.getElementById('presidentFeatured');
  if (presEl) {
    if (president) {
      const socials = [
        president.facebook ? `<a href="${president.facebook}" target="_blank"><i class="fab fa-facebook"></i></a>` : '',
        president.twitter  ? `<a href="${president.twitter}"  target="_blank"><i class="fab fa-twitter"></i></a>`  : '',
        president.linkedin ? `<a href="${president.linkedin}" target="_blank"><i class="fab fa-linkedin"></i></a>` : ''
      ].join('');
      presEl.innerHTML = `
        <div class="president-featured">
          <div class="member-photo-large">${photoOr(president.photo, 'fas fa-user', president.name)}</div>
          <div class="president-details">
            <span class="role-badge ${getRoleBadge(president.role)}">${president.role}</span>
            <h2>${president.name}</h2>
            <p class="member-filiere"><i class="fas fa-graduation-cap"></i> ${president.filiere}</p>
            <p>${president.description}</p>
            ${socials ? `<div class="member-socials">${socials}</div>` : ''}
          </div>
        </div>`;
    } else {
      presEl.innerHTML = '';
    }
  }

  const gridEl = document.getElementById('teamGrid');
  if (gridEl) {
    gridEl.innerHTML = others.map(m => `
      <div class="team-card">
        <div class="member-photo">${photoOr(m.photo, 'fas fa-user', m.name)}</div>
        <div class="team-card-body">
          <span class="role-badge ${getRoleBadge(m.role)}">${m.role}</span>
          <h3>${m.name}</h3>
          <p class="member-filiere"><i class="fas fa-graduation-cap"></i> ${m.filiere}</p>
          <p>${m.description}</p>
        </div>
      </div>`).join('');
  }
}

function renderClubs() {
  const grid  = document.getElementById('clubsGrid');
  const chips = document.getElementById('homeClubsChips');
  const title = document.getElementById('clubsPageTitle');
  const clubs = getData('benosl_clubs', DEFAULT_CLUBS);

  if (title) title.textContent = `Nos ${clubs.length} club${clubs.length > 1 ? 's' : ''} étudiant${clubs.length > 1 ? 's' : ''}`;

  if (chips) {
    chips.innerHTML = clubs.map(c => `
      <div class="club-chip" onclick="showPage('clubs')">
        <i class="${c.icon}"></i> ${c.name}
      </div>`).join('');
  }

  if (!grid) return;
  if (clubs.length === 0) {
    grid.innerHTML = '<p style="text-align:center;color:#6b7280;padding:40px 0;grid-column:1/-1">Aucun club pour le moment.</p>';
    return;
  }
  grid.innerHTML = clubs.map(c => {
    const bg = CLUB_COLORS[c.color] || CLUB_COLORS[1];
    const acts = c.activities ? c.activities.split(',').map(a => `<span>${a.trim()}</span>`).join('') : '';
    return `
      <div class="club-card">
        <div class="club-header${c.photo ? ' has-photo' : ''}"${c.photo ? photoBg(c.photo) : ` style="background:${bg}"`}>
          <i class="${c.icon}"></i>
        </div>
        <div class="club-body">
          <h3>${c.name}</h3>
          <p class="club-resp"><i class="fas fa-user-circle"></i> Responsable : ${c.responsible}</p>
          <p>${c.description}</p>
          <div class="club-activities">${acts}</div>
          <div class="club-actions">
            ${isWhatsappLink(c.whatsapp) ? `<a class="btn btn-whatsapp btn-full" href="${safeUrl(c.whatsapp)}" target="_blank" rel="noopener noreferrer">
              <i class="fab fa-whatsapp"></i> ${whatsappLabel(c.whatsapp)}
            </a>` : ''}
            <button class="btn btn-primary btn-full" onclick="showPage('formulaires')">
              <i class="fas fa-plus"></i> Rejoindre le club
            </button>
          </div>
        </div>
      </div>`;
  }).join('');
}

function renderAllEvents() {
  const el = document.getElementById('eventsPageGrid');
  if (!el) return;
  const events = getData('benosl_events', DEFAULT_EVENTS);
  if (events.length === 0) {
    el.innerHTML = '<p style="text-align:center;color:#6b7280;padding:40px 0;">Aucun événement pour le moment.</p>';
    return;
  }
  const filterEl = document.getElementById('eventsFilter');
  if (filterEl) {
    const types = [...new Set(events.map(ev => ev.type).filter(Boolean))];
    filterEl.innerHTML = [`<button class="filter-btn active" data-type="">Tous</button>`]
      .concat(types.map(t => `<button class="filter-btn" data-type="${escapeAttr(t)}">${escapeAttr(t)}</button>`))
      .join('');
    filterEl.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => filterEvents(btn.dataset.type, btn));
    });
  }
  el.innerHTML = events.map(ev => `
    <div class="event-card ${ev.featured ? 'featured-event' : ''}" data-type="${escapeAttr(ev.type || '')}">
      <div class="event-card-header event-color-${ev.color}${ev.photo ? ' has-photo' : ''}"${photoBg(ev.photo)}>
        ${hasEventDate(ev)
          ? `<div class="event-card-date"><span class="big-day">${ev.day}</span><span class="big-month">${ev.month} ${ev.year}</span></div>`
          : ''}
        <span class="event-type-badge">${ev.type}</span>
      </div>
      <div class="event-card-body">
        ${ev.featured ? `<h2>${ev.title}</h2>` : `<h3>${ev.title}</h3>`}
        <div class="event-details">
          ${ev.time ? `<div><i class="fas fa-clock"></i> ${ev.time}</div>` : ''}
          <div><i class="fas fa-map-marker-alt"></i> ${ev.location}</div>
          ${ev.audience ? `<div><i class="fas fa-users"></i> ${ev.audience}</div>` : ''}
        </div>
        <p>${ev.description}</p>
        ${!needsRegistration(ev)
          ? `<div class="event-free"><i class="fas fa-door-open"></i> Entrée libre, sans inscription</div>`
          : ev.featured
          ? `<div class="event-actions">
               <button class="btn btn-primary" onclick="openInscription(${Number(ev.id)})"><i class="fas fa-user-plus"></i> S'inscrire</button>
               <button class="btn btn-outline"><i class="fas fa-share-alt"></i> Partager</button>
             </div>`
          : `<button class="btn btn-primary btn-full" onclick="openInscription(${Number(ev.id)})">S'inscrire</button>`
        }
      </div>
    </div>`).join('');
}

// ============================================================
// NAVIGATION SPA
// ============================================================
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('.nav-menu a[data-page]').forEach(a => {
    a.classList.toggle('active', a.dataset.page === pageId);
  });
  document.getElementById('navMenu').classList.remove('open');
  if (document.getElementById('navToggle')) syncNavToggle();

  if (pageId === 'accueil')    setTimeout(animateStats, 300);
  if (pageId === 'actualites') renderAllNews();
  if (pageId === 'evenements') renderAllEvents();
  if (pageId === 'clubs')      renderClubs();
  if (pageId === 'formulaires') populateInscriptionSelects();
  if (pageId === 'bureau')     renderBureau();

  return false;
}

// ---- Menu mobile ----
function syncNavToggle() {
  const open = document.getElementById('navMenu').classList.contains('open');
  const toggle = document.getElementById('navToggle');
  toggle.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navMenu').classList.toggle('open');
  syncNavToggle();
});
document.addEventListener('click', (e) => {
  const navbar = document.querySelector('.navbar');
  if (!navbar.contains(e.target)) document.getElementById('navMenu').classList.remove('open');
  syncNavToggle();
});

// ---- Navbar scroll shadow ----
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

// ============================================================
// COMPTEUR ANIMÉ (Stats)
// ============================================================
function animateStats() {
  document.querySelectorAll('.stat-number[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    const start = performance.now();
    function update(now) {
      const p = Math.min((now - start) / 1800, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target).toLocaleString('fr-FR');
      if (p < 1) requestAnimationFrame(update);
      else el.textContent = target.toLocaleString('fr-FR') + (target < 1000 ? '+' : '');
    }
    requestAnimationFrame(update);
  });
}

// ============================================================
// FILTRE ACTUALITÉS
// ============================================================
function filterNews(category, btn) {
  btn.parentElement.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('#newsGrid .news-article').forEach(article => {
    article.style.display = (category === 'all' || article.dataset.category === category) ? '' : 'none';
  });
}

function filterEvents(type, btn) {
  document.querySelectorAll('#eventsFilter .filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('#eventsPageGrid .event-card').forEach(card => {
    card.style.display = (!type || card.dataset.type === type) ? '' : 'none';
  });
}

// ============================================================
// FAQ ACCORDION
// ============================================================
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = btn.classList.contains('open');
  document.querySelectorAll('.faq-question.open').forEach(q => {
    q.classList.remove('open');
    q.nextElementSibling.classList.remove('open');
  });
  if (!isOpen) { btn.classList.add('open'); answer.classList.add('open'); }
}

// ============================================================
// ONGLETS FORMULAIRES
// ============================================================
function showForm(formId, tab) {
  document.querySelectorAll('.form-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.form-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(formId).classList.add('active');
  tab.classList.add('active');
}

// ============================================================
// GALERIE / LIGHTBOX
// ============================================================
function openLightbox(item) {
  const caption = item.querySelector('.gallery-overlay span')?.textContent || '';
  const photo = item.querySelector('.gallery-placeholder img');
  const img = document.getElementById('lightboxImg');
  const placeholder = document.querySelector('.lightbox-img-placeholder');
  img.hidden = !photo;
  placeholder.hidden = !!photo;
  if (photo) { img.src = photo.currentSrc || photo.src; img.alt = photo.alt || caption; }
  document.getElementById('lightboxCaption').textContent = caption;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

// ============================================================
// FORMULAIRES (démo)
// ============================================================
function needsRegistration(ev) {
  return ev.registration !== false;
}

function hasEventDate(ev) {
  return Boolean(ev.day && ev.month);
}

function eventDateText(ev) {
  return hasEventDate(ev) ? `${ev.day} ${ev.month} ${ev.year || ''}`.trim() : '';
}

function eventLabel(ev) {
  return hasEventDate(ev) ? `${ev.title} (${eventDateText(ev)})` : ev.title;
}

function openInscription(eventId) {
  showPage('formulaires');
  showForm('event-form', document.querySelector('.form-tab'));
  const sel = document.getElementById('eventSelect');
  const opt = sel && sel.querySelector(`option[data-id="${Number(eventId)}"]`);
  if (opt) sel.value = opt.value;
}

function populateInscriptionSelects() {
  const evSel = document.getElementById('eventSelect');
  if (evSel) {
    const events = getData('benosl_events', DEFAULT_EVENTS).filter(needsRegistration);
    evSel.innerHTML = (events.length
      ? '<option value="">Choisissez un événement</option>'
      : '<option value="">Aucune activité ouverte aux inscriptions</option>') + events.map(ev => {
      const label = eventLabel(ev);
      return `<option value="${escapeAttr(label)}" data-id="${Number(ev.id)}">${escapeAttr(label)}</option>`;
    }).join('');
  }
  const clubSel = document.getElementById('clubSelect');
  if (clubSel) {
    const clubs = getData('benosl_clubs', DEFAULT_CLUBS);
    clubSel.innerHTML = '<option value="">Choisissez un club</option>' +
      clubs.map(c => `<option value="${escapeAttr(c.name)}">${escapeAttr(c.name)}</option>`).join('');
  }
}

function escapeAttr(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

async function submitInscription(e, type) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  const data = Object.fromEntries(new FormData(form).entries());
  const trim = v => (v || '').trim() || null;
  let message = trim(data.message);
  if (type === 'club') {
    message = [data.motivation && `Motivation : ${data.motivation.trim()}`, data.competences && `Compétences : ${data.competences.trim()}`]
      .filter(Boolean).join('\n\n') || null;
  }
  const row = {
    type,
    activite: trim(data.activite),
    prenom: trim(data.prenom),
    nom: trim(data.nom),
    email: trim(data.email),
    telephone: trim(data.telephone),
    filiere: trim(data.filiere),
    niveau: trim(data.niveau),
    message
  };
  if (!window.benoSupabase) {
    showToast('Les inscriptions sont momentanément indisponibles. Contactez le bureau.');
    return;
  }
  btn.disabled = true;
  const { error } = await window.benoSupabase.from('beno_inscriptions').insert(row);
  btn.disabled = false;
  if (error) {
    showToast("Erreur : l'inscription n'a pas pu être enregistrée. Réessayez.");
    return;
  }
  showToast(type === 'club'
    ? `✓ Candidature envoyée pour ${row.activite} !`
    : `✓ Inscription enregistrée pour ${row.activite} !`);
  form.reset();
}

function submitForm(e, type) {
  e.preventDefault();
  showToast(`✓ ${type} soumis avec succès ! Nous vous contacterons bientôt.`);
  e.target.reset();
}

// ============================================================
// TOAST
// ============================================================
function showToast(message, duration = 4000) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ============================================================
// ANIMATIONS D'ENTRÉE
// ============================================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

function initAnimations() {
  document.querySelectorAll(
    '.card, .team-card, .club-card, .event-card, .event-item, .service-card, .mvv-card, .value-card, .commission-card, .news-article'
  ).forEach((el, i) => {
    if (el.style.opacity === '1') return; // déjà animé
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.04}s, transform 0.5s ease ${i * 0.04}s`;
    observer.observe(el);
  });
}

// ============================================================
// INITIALISATION
// ============================================================
async function loadPublishedContent() {
  const sb = window.benoSupabase;
  if (!sb) return;
  const { data, error } = await sb.from('beno_contenus').select('kind, id, data');
  if (error || !data || !data.length) return;
  const news = data.filter(r => r.kind === 'news').map(r => r.data)
    .sort((a, b) => String(b.date).localeCompare(String(a.date)) || b.id - a.id);
  const members = data.filter(r => r.kind === 'members').map(r => r.data);
  if (news.length) publishedData.benosl_news = news;
  if (members.length) publishedData.benosl_members = members;
  renderHomeNews();
  renderAllNews();
  renderBureau();
  setTimeout(initAnimations, 50);
}

document.addEventListener('DOMContentLoaded', () => {
  loadPublishedContent();
  showPage('accueil');
  renderHomeNews();
  renderHomeEvents();
  renderClubs();
  renderBureau();
  populateInscriptionSelects();
  animateStats();

  // Ré-animer après rendu dynamique
  setTimeout(initAnimations, 100);

  document.querySelectorAll('a[href="#"]').forEach(a => {
    if (!a.hasAttribute('onclick')) a.addEventListener('click', e => e.preventDefault());
  });

  console.log('🎓 BENO_SL — Site chargé avec succès !');
});

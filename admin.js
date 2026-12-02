/* ============================================================
   BENO_SL — Script Administration
   Mot de passe par défaut : benosl2025
   ============================================================ */

const KEYS = { news: 'benosl_news', events: 'benosl_events', clubs: 'benosl_clubs', members: 'benosl_members', session: 'benosl_admin' };

const CAT_LABELS = { annonce: 'Annonce', formation: 'Formation', opportunite: 'Opportunité', info: 'Info académique' };
const CAT_CLASSES = { annonce: 'badge-annonce', formation: 'badge-formation', opportunite: 'badge-opportunite', info: 'badge-info' };

// Données par défaut (synchronisées avec main.js)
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
    excerpt: 'Le calendrier officiel des examens du deuxième semestre 2026-2027 est disponible.',
    content: 'Le calendrier officiel des examens du deuxième semestre 2026-2027 est disponible. Consultez les dates et salles d\'examen pour votre filière sur le tableau d\'affichage ou auprès du bureau des étudiants.'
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

const DEFAULT_MEMBERS = [
  { id: 1, name: '[Nom du Président]',   role: 'Président',                 filiere: '[Filière — Niveau]', description: 'Assure la coordination générale des activités, représente les étudiants auprès des instances concernées et veille à la bonne marche du bureau.', facebook: '#', twitter: '#', linkedin: '#', featured: true,  order: 1 },
  { id: 2, name: '[Nom du VP]',          role: 'Vice-Président',            filiere: '[Filière]',          description: 'Seconde le président et le remplace en cas d\'absence. Supervise les commissions.',                                                              facebook: '',  twitter: '',  linkedin: '',  featured: false, order: 2 },
  { id: 3, name: '[Nom du SG]',          role: 'Secrétaire Général',        filiere: '[Filière]',          description: 'Gère la documentation, les archives et les procès-verbaux des réunions du bureau.',                                                              facebook: '',  twitter: '',  linkedin: '',  featured: false, order: 3 },
  { id: 4, name: '[Nom du Trésorier]',   role: 'Trésorier',                 filiere: '[Filière]',          description: 'Gère les finances du bureau, suit le budget et assure la transparence financière.',                                                               facebook: '',  twitter: '',  linkedin: '',  featured: false, order: 4 },
  { id: 5, name: '[Nom du Chargé Com.]', role: 'Chargé de Communication',   filiere: '[Filière]',          description: 'Gère les réseaux sociaux, la communication interne et externe du bureau.',                                                                        facebook: '',  twitter: '',  linkedin: '',  featured: false, order: 5 },
  { id: 6, name: '[Nom du Responsable]', role: 'Resp. Clubs & Associations', filiere: '[Filière]',         description: 'Coordonne les clubs étudiants et assure le lien entre eux et le bureau exécutif.',                                                               facebook: '',  twitter: '',  linkedin: '',  featured: false, order: 6 },
  { id: 7, name: '[Nom du Responsable]', role: 'Resp. Événements',          filiere: '[Filière]',          description: 'Planifie et organise tous les événements officiels du bureau des étudiants.',                                                                     facebook: '',  twitter: '',  linkedin: '',  featured: false, order: 7 }
];

const ROLE_BADGES = {
  'Président':          'gold',
  'Vice-Président':     'blue',
  'Secrétaire Général': 'green',
  'Trésorier':          'purple',
};

const DEFAULT_CLUBS = [
  { id: 1, color: 1, icon: 'fas fa-laptop-code',  name: 'Club Numérique',      responsible: '[Nom]', description: 'Explorer le monde du numérique à travers des ateliers de programmation, hackathons, et projets innovants.', activities: 'Hackathons,Coding sessions,Projets web' },
  { id: 2, color: 2, icon: 'fas fa-comments',      name: 'Club Débat',          responsible: '[Nom]', description: 'Développez vos capacités oratoires, d\'argumentation et de pensée critique à travers des joutes verbales.', activities: 'Débats,Conférences,Compétitions' },
  { id: 3, color: 3, icon: 'fas fa-futbol',         name: 'Club Sport',          responsible: '[Nom]', description: 'Pratiquez et compétitez dans différentes disciplines sportives : football, basketball, volleyball et plus.', activities: 'Football,Basketball,Tournois' },
  { id: 4, color: 4, icon: 'fas fa-palette',        name: 'Club Culturel',       responsible: '[Nom]', description: 'Célébrez la richesse culturelle à travers l\'art, la musique, la danse, le théâtre et les expositions.', activities: 'Art,Théâtre,Musique' },
  { id: 5, color: 5, icon: 'fas fa-lightbulb',      name: 'Club Leadership',     responsible: '[Nom]', description: 'Développez vos compétences de leadership, de management et d\'entrepreneuriat pour votre future carrière.', activities: 'Leadership,Entrepreneuriat,Coaching' },
  { id: 6, color: 6, icon: 'fas fa-flask',          name: 'Club Sciences',       responsible: '[Nom]', description: 'Explorez les sciences à travers des expériences, des projets de recherche et des concours académiques.', activities: 'Expériences,Recherche,Expositions' },
  { id: 7, color: 7, icon: 'fas fa-camera',         name: 'Club Média',          responsible: '[Nom]', description: 'Créez du contenu multimédia : reportages, podcasts, vidéos pour documenter la vie estudiantine.', activities: 'Photographie,Vidéo,Podcasts' },
  { id: 8, color: 8, icon: 'fas fa-music',          name: 'Club Arts & Lettres', responsible: '[Nom]', description: 'Exprimez votre créativité à travers la littérature, la poésie, la musique et les arts plastiques.', activities: 'Poésie,Littérature,Musique' }
];

const CLUB_COLORS = [
  '',
  'linear-gradient(135deg,#1e3a8a,#3b82f6)',
  'linear-gradient(135deg,#7c2d12,#f97316)',
  'linear-gradient(135deg,#14532d,#22c55e)',
  'linear-gradient(135deg,#831843,#ec4899)',
  'linear-gradient(135deg,#451a03,#f59e0b)',
  'linear-gradient(135deg,#312e81,#6366f1)',
  'linear-gradient(135deg,#0c4a6e,#0ea5e9)',
  'linear-gradient(135deg,#3b0764,#a855f7)'
];

const CLUB_ICONS = [
  'fas fa-laptop-code','fas fa-comments','fas fa-futbol','fas fa-palette',
  'fas fa-lightbulb','fas fa-flask','fas fa-camera','fas fa-music',
  'fas fa-book-open','fas fa-globe','fas fa-microphone','fas fa-paint-brush',
  'fas fa-chess','fas fa-running','fas fa-theater-masks','fas fa-robot'
];

const ENO_SALLES = ['Amphi', 'Open A', 'Open B', 'Cafétéria', 'Visio-conférence'];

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

// ============================================================
// UTILITAIRES
// ============================================================
// Actualités et membres du bureau : publiés dans Supabase (visibles par tous)
const REMOTE_KINDS = { benosl_news: 'news', benosl_members: 'members' };
const remoteCache = {};
let benoRole = 'editeur';

function getData(key, defaults) {
  if (remoteCache[key]) return JSON.parse(JSON.stringify(remoteCache[key]));
  try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : defaults; } catch { return defaults; }
}
function saveData(key, data) {
  if (REMOTE_KINDS[key] && sb) { pushRemote(key, data); return; }
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    adminToast('Espace de stockage plein : retirez ou réduisez certaines photos.', 'error');
    throw err;
  }
}
function genId() { return Date.now() + Math.floor(Math.random() * 1000); }
function fmtDate(d) {
  if (!d) return '';
  const dt = new Date(d + 'T00:00:00');
  return dt.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}
function escape(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ============================================================
// PHOTOS (import depuis la galerie / l'ordinateur)
// ============================================================
const PHOTO_MAX_SIDE = 800;
const PHOTO_MAX_CHARS = 350000;

function photoField(item, placeholder) {
  const photo = item.photo || '';
  const isUpload = photo.startsWith('data:');
  return `
      <div class="form-group">
        <label><i class="fas fa-image"></i> Photo <span style="font-weight:400;color:#6b7280">(facultatif)</span></label>
        <input type="hidden" id="f_photo" value="${escape(photo)}">
        <div class="photo-field">
          <div class="photo-preview" id="photoPreview">${photo ? `<img src="${escape(photo)}" alt="Aperçu">` : '<i class="fas fa-image"></i>'}</div>
          <div class="photo-actions">
            <label class="btn-photo">
              <i class="fas fa-upload"></i> Importer une photo
              <input type="file" accept="image/*" onchange="handlePhotoFile(this)" hidden>
            </label>
            <button type="button" class="btn-photo-remove" id="photoRemove" onclick="setPhoto('')" ${photo ? '' : 'hidden'}><i class="fas fa-trash"></i> Retirer</button>
          </div>
        </div>
        <input type="text" id="f_photo_url" value="${isUpload ? '' : escape(photo)}" placeholder="ou collez un lien : ${placeholder}" maxlength="300" oninput="setPhoto(this.value.trim(), true)" style="margin-top:10px">
        <div class="form-hint">Depuis la galerie du téléphone ou les fichiers de l'ordinateur. La photo est réduite automatiquement. Sans photo, l'icône est affichée.</div>
      </div>`;
}

function setPhoto(value, fromUrl = false) {
  document.getElementById('f_photo').value = value;
  if (!fromUrl) document.getElementById('f_photo_url').value = '';
  const preview = document.getElementById('photoPreview');
  preview.innerHTML = value ? `<img src="${escape(value)}" alt="Aperçu">` : '<i class="fas fa-image"></i>';
  document.getElementById('photoRemove').hidden = !value;
}

function handlePhotoFile(input) {
  const file = input.files && input.files[0];
  input.value = '';
  if (!file) return;
  if (!file.type.startsWith('image/')) { adminToast('Choisissez un fichier image.', 'error'); return; }
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    URL.revokeObjectURL(url);
    const scale = Math.min(1, PHOTO_MAX_SIDE / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    let quality = 0.82;
    let data = canvas.toDataURL('image/jpeg', quality);
    while (data.length > PHOTO_MAX_CHARS && quality > 0.4) {
      quality -= 0.1;
      data = canvas.toDataURL('image/jpeg', quality);
    }
    setPhoto(data);
    adminToast('✓ Photo importée', 'success');
  };
  img.onerror = () => { URL.revokeObjectURL(url); adminToast('Impossible de lire cette image.', 'error'); };
  img.src = url;
}

// ============================================================
// AUTHENTIFICATION
// ============================================================
const sb = window.benoSupabase;

async function handleLogin(e) {
  e.preventDefault();
  const errEl = document.getElementById('loginError');
  const errText = document.getElementById('loginErrorText');
  const showError = msg => {
    errText.textContent = msg;
    errEl.classList.add('show');
    setTimeout(() => errEl.classList.remove('show'), 4000);
  };
  if (!sb) { showError('Connexion indisponible : Supabase n\'est pas configuré.'); return; }
  const email = document.getElementById('emailInput').value.trim();
  const password = document.getElementById('pwdInput').value;
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) {
    document.getElementById('pwdInput').value = '';
    document.getElementById('pwdInput').focus();
    showError('E-mail ou mot de passe incorrect.');
    return;
  }
  if (!(await checkIsAdmin())) {
    await sb.auth.signOut();
    showError("Ce compte n'a pas les droits d'administration.");
    return;
  }
  enterApp(data.user);
}

async function checkIsAdmin() {
  const { data, error } = await sb.rpc('beno_is_admin');
  return !error && data === true;
}

async function loadRemote() {
  const { data, error } = await sb.from('beno_contenus').select('kind, id, data');
  if (error) { adminToast('Impossible de charger les contenus publiés.', 'error'); return; }
  for (const [key, kind] of Object.entries(REMOTE_KINDS)) {
    const items = data.filter(r => r.kind === kind).map(r => r.data);
    if (kind === 'news') items.sort((a, b) => String(b.date).localeCompare(String(a.date)) || b.id - a.id);
    if (items.length) {
      remoteCache[key] = items;
    } else {
      const local = getData(key, key === KEYS.news ? DEFAULT_NEWS : DEFAULT_MEMBERS);
      remoteCache[key] = [];
      await pushRemote(key, local);
    }
  }
}

async function uploadPhoto(kind, id, dataUrl) {
  const blob = await (await fetch(dataUrl)).blob();
  const ext = blob.type === 'image/png' ? 'png' : blob.type === 'image/webp' ? 'webp' : 'jpg';
  const path = `${kind}/${id}-${Date.now()}.${ext}`;
  const { error } = await sb.storage.from('beno-photos').upload(path, blob, { contentType: blob.type, upsert: true });
  if (error) throw error;
  return sb.storage.from('beno-photos').getPublicUrl(path).data.publicUrl;
}

async function pushRemote(key, data) {
  const kind = REMOTE_KINDS[key];
  const before = remoteCache[key] || [];
  const items = JSON.parse(JSON.stringify(data));
  remoteCache[key] = items;
  const oldById = new Map(before.map(i => [i.id, JSON.stringify(i)]));
  const changed = items.filter(i => oldById.get(i.id) !== JSON.stringify(i));
  const removed = before.filter(i => !items.some(d => d.id === i.id)).map(i => i.id);
  try {
    for (const item of changed) {
      if (String(item.photo || '').startsWith('data:')) item.photo = await uploadPhoto(kind, item.id, item.photo);
    }
    if (changed.length) {
      const now = new Date().toISOString();
      const { error } = await sb.from('beno_contenus')
        .upsert(changed.map(i => ({ kind, id: i.id, data: i, updated_at: now })));
      if (error) throw error;
    }
    if (removed.length) {
      const { error } = await sb.from('beno_contenus').delete().eq('kind', kind).in('id', removed);
      if (error) throw error;
    }
  } catch (err) {
    console.error(err);
    adminToast('Échec de la publication en ligne. Vérifie ta connexion puis réessaie.', 'error');
    remoteCache[key] = before;
    renderNewsTable();
    renderBureauTable();
    renderDashboard();
  }
}

function enterApp(user) {
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('adminApp').style.display = 'flex';
  if (user && user.email) document.getElementById('headerUser').textContent = user.email;
  initApp();
}

async function loadRole() {
  const { data } = await sb.rpc('beno_role');
  benoRole = data === 'super' ? 'super' : 'editeur';
  document.body.classList.toggle('role-editeur', benoRole !== 'super');
}

async function logout() {
  if (sb) await sb.auth.signOut();
  document.getElementById('adminApp').style.display = 'none';
  document.getElementById('loginScreen').classList.remove('hidden');
  document.getElementById('pwdInput').value = '';
}

function togglePwd() {
  const input = document.getElementById('pwdInput');
  const icon = document.getElementById('eyeIcon');
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'fas fa-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'fas fa-eye';
  }
}

// ============================================================
// NAVIGATION SECTIONS
// ============================================================
function showSection(name, navEl) {
  document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const sec = document.getElementById('section-' + name);
  if (sec) sec.classList.add('active');

  if (benoRole !== 'super' && SUPER_SECTIONS.includes(name)) name = 'dashboard';
  const sec0 = document.getElementById('section-' + name);
  document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
  if (sec0) sec0.classList.add('active');
  const titles = { dashboard: 'Tableau de bord', news: 'Actualités', events: 'Événements', clubs: 'Clubs', bureau: 'Le Bureau Exécutif', inscrits: 'Inscrits', admins: 'Admins' };
  document.getElementById('headerTitle').textContent = titles[name] || name;

  if (navEl) navEl.classList.add('active');
  else {
    const el = document.querySelector(`[data-section="${name}"]`);
    if (el) el.classList.add('active');
  }

  if (name === 'dashboard') renderDashboard();
  if (name === 'news')      renderNewsTable();
  if (name === 'events')    renderEventsTable();
  if (name === 'clubs')     renderClubsTable();
  if (name === 'bureau')    renderBureauTable();
  if (name === 'inscrits')  loadInscriptions();
  if (name === 'admins')    loadAdmins();

  // Fermer sidebar sur mobile
  if (window.innerWidth <= 900) {
    document.getElementById('adminSidebar').classList.remove('open');
  }
  return false;
}

function toggleSidebar() {
  const sb = document.getElementById('adminSidebar');
  if (window.innerWidth <= 900) {
    sb.classList.toggle('open');
  } else {
    sb.classList.toggle('closed');
    document.getElementById('adminMain').classList.toggle('expanded');
  }
}

// ============================================================
// INITIALISATION
// ============================================================
const SUPER_SECTIONS = ['events', 'clubs', 'inscrits', 'admins'];

async function initApp() {
  if (sb) {
    await loadRole();
    await loadRemote();
  }
  if (!localStorage.getItem(KEYS.events))  saveData(KEYS.events,  DEFAULT_EVENTS);
  if (!localStorage.getItem(KEYS.clubs))   saveData(KEYS.clubs,   DEFAULT_CLUBS);

  updateCounts();
  renderDashboard();
  renderNewsTable();
  renderEventsTable();
  renderClubsTable();
  renderBureauTable();
  if (benoRole === 'super') loadInscriptions();
}

function updateCounts() {
  const news    = getData(KEYS.news,    DEFAULT_NEWS);
  const events  = getData(KEYS.events,  DEFAULT_EVENTS);
  const clubs   = getData(KEYS.clubs,   DEFAULT_CLUBS);
  const members = getData(KEYS.members, DEFAULT_MEMBERS);
  document.getElementById('navNewsCount').textContent    = news.length;
  document.getElementById('navEventsCount').textContent  = events.length;
  document.getElementById('navClubsCount').textContent   = clubs.length;
  document.getElementById('navBureauCount').textContent  = members.length;
  document.getElementById('dashNewsCount').textContent   = news.length;
  document.getElementById('dashEventsCount').textContent = events.length;
  document.getElementById('dashClubsCount').textContent  = clubs.length;
  document.getElementById('dashBureauCount').textContent = members.length;
}

// ============================================================
// DASHBOARD
// ============================================================
function renderDashboard() {
  updateCounts();
  const news   = getData(KEYS.news,   DEFAULT_NEWS).slice(0, 5);
  const events = getData(KEYS.events, DEFAULT_EVENTS).slice(0, 5);

  const newsList = document.getElementById('dashNewsList');
  if (news.length === 0) {
    newsList.innerHTML = '<div class="panel-empty">Aucune actualité publiée.</div>';
  } else {
    newsList.innerHTML = news.map(n => `
      <div class="panel-item" onclick="showSection('news');editItem('news',${n.id})">
        <div class="panel-item-dot ${n.category}"></div>
        <div class="panel-item-text">
          <div class="panel-item-title">${escape(n.title)}</div>
          <div class="panel-item-date">${fmtDate(n.date)} · ${CAT_LABELS[n.category] || n.category}</div>
        </div>
        <i class="fas fa-chevron-right" style="color:#d1d5db;font-size:0.75rem"></i>
      </div>`).join('');
  }

  const eventsList = document.getElementById('dashEventsList');
  if (events.length === 0) {
    eventsList.innerHTML = '<div class="panel-empty">Aucun événement programmé.</div>';
  } else {
    eventsList.innerHTML = events.map(ev => `
      <div class="panel-item" onclick="showSection('events');editItem('events',${ev.id})">
        <div class="panel-item-dot event"></div>
        <div class="panel-item-text">
          <div class="panel-item-title">${escape(ev.title)}</div>
          <div class="panel-item-date">${ev.day && ev.month ? `${ev.day} ${ev.month} ${ev.year} · ` : ''}${escape(ev.type)}</div>
        </div>
        <i class="fas fa-chevron-right" style="color:#d1d5db;font-size:0.75rem"></i>
      </div>`).join('');
  }

  const members = getData(KEYS.members, DEFAULT_MEMBERS).sort((a,b) => (a.order||99)-(b.order||99)).slice(0, 5);
  const bureauList = document.getElementById('dashBureauList');
  if (bureauList) {
    if (members.length === 0) {
      bureauList.innerHTML = '<div class="panel-empty">Aucun membre enregistré.</div>';
    } else {
      bureauList.innerHTML = members.map(m => `
        <div class="panel-item" onclick="showSection('bureau');editItem('bureau',${m.id})">
          <div class="panel-item-dot ${m.featured ? 'annonce' : 'info'}"></div>
          <div class="panel-item-text">
            <div class="panel-item-title">${escape(m.name)}</div>
            <div class="panel-item-date">${escape(m.role)}${m.featured ? ' · ⭐ Président' : ''}</div>
          </div>
          <i class="fas fa-chevron-right" style="color:#d1d5db;font-size:0.75rem"></i>
        </div>`).join('');
    }
  }

  const clubs = getData(KEYS.clubs, DEFAULT_CLUBS).slice(0, 5);
  const clubsList = document.getElementById('dashClubsList');
  if (clubsList) {
    if (clubs.length === 0) {
      clubsList.innerHTML = '<div class="panel-empty">Aucun club enregistré.</div>';
    } else {
      clubsList.innerHTML = clubs.map(c => `
        <div class="panel-item" onclick="showSection('clubs');editItem('clubs',${c.id})">
          <div class="panel-item-dot" style="background:${CLUB_COLORS[c.color]||CLUB_COLORS[1]};width:18px;height:18px;border-radius:4px;flex-shrink:0"></div>
          <div class="panel-item-text">
            <div class="panel-item-title"><i class="${c.icon}" style="margin-right:6px"></i>${escape(c.name)}</div>
            <div class="panel-item-date">Resp. : ${escape(c.responsible)}</div>
          </div>
          <i class="fas fa-chevron-right" style="color:#d1d5db;font-size:0.75rem"></i>
        </div>`).join('');
    }
  }
}

// ============================================================
// TABLE ACTUALITÉS
// ============================================================
function renderNewsTable(filter = '') {
  const news = getData(KEYS.news, DEFAULT_NEWS);
  const tbody = document.getElementById('newsTableBody');
  const empty = document.getElementById('newsEmpty');
  const filtered = filter ? news.filter(n =>
    n.title.toLowerCase().includes(filter.toLowerCase()) ||
    (CAT_LABELS[n.category] || '').toLowerCase().includes(filter.toLowerCase())
  ) : news;

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';
  tbody.innerHTML = filtered.map((n, i) => `
    <tr>
      <td class="row-num">${i + 1}</td>
      <td class="row-title">
        ${escape(n.title)}
        <span>${escape(n.excerpt)}</span>
      </td>
      <td><span class="badge ${CAT_CLASSES[n.category] || ''}">${CAT_LABELS[n.category] || n.category}</span></td>
      <td>${fmtDate(n.date)}</td>
      <td>
        <div class="row-actions">
          <button class="btn-edit" onclick="editItem('news',${n.id})" title="Modifier"><i class="fas fa-pen"></i></button>
          <button class="btn-del"  onclick="confirmDelete('news',${n.id},'${escape(n.title).replace(/'/g,"\\'")}') " title="Supprimer"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>`).join('');
}

// ============================================================
// TABLE ÉVÉNEMENTS
// ============================================================
function renderEventsTable(filter = '') {
  const events = getData(KEYS.events, DEFAULT_EVENTS);
  const tbody = document.getElementById('eventsTableBody');
  const empty = document.getElementById('eventsEmpty');
  const filtered = filter ? events.filter(ev =>
    ev.title.toLowerCase().includes(filter.toLowerCase()) ||
    ev.type.toLowerCase().includes(filter.toLowerCase()) ||
    ev.location.toLowerCase().includes(filter.toLowerCase())
  ) : events;

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';
  tbody.innerHTML = filtered.map((ev, i) => `
    <tr>
      <td class="row-num">${i + 1}</td>
      <td class="row-title">
        ${escape(ev.title)}
        ${ev.featured ? '<span class="badge badge-featured" style="margin-top:4px">À la une</span>' : ''}
        ${ev.registration !== false ? '<span class="badge badge-formation" style="margin-top:4px">Inscription requise</span>' : ''}
      </td>
      <td><span class="badge badge-event">${escape(ev.type)}</span></td>
      <td>${ev.day && ev.month ? `${ev.day} ${ev.month} ${ev.year}` : 'À venir'}</td>
      <td>${escape(ev.location)}</td>
      <td>
        <div class="row-actions">
          <button class="btn-edit" onclick="editItem('events',${ev.id})" title="Modifier"><i class="fas fa-pen"></i></button>
          <button class="btn-del"  onclick="confirmDelete('events',${ev.id},'${escape(ev.title).replace(/'/g,"\\'")}') " title="Supprimer"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>`).join('');
}

// ============================================================
// TABLE BUREAU
// ============================================================
function renderBureauTable(filter = '') {
  const members = getData(KEYS.members, DEFAULT_MEMBERS).sort((a,b) => (a.order||99)-(b.order||99));
  const tbody   = document.getElementById('bureauTableBody');
  const empty   = document.getElementById('bureauEmpty');
  const filtered = filter
    ? members.filter(m =>
        m.name.toLowerCase().includes(filter.toLowerCase()) ||
        m.role.toLowerCase().includes(filter.toLowerCase()))
    : members;

  if (filtered.length === 0) { tbody.innerHTML = ''; empty.style.display = 'block'; return; }
  empty.style.display = 'none';
  tbody.innerHTML = filtered.map((m, i) => {
    const badgeColor = ROLE_BADGES[m.role] || 'gray';
    const badgeStyle = {
      gold:   'background:#fef3c7;color:#92400e',
      blue:   'background:#eff6ff;color:#1e3a8a',
      green:  'background:#f0fdf4;color:#16a34a',
      purple: 'background:#f5f3ff;color:#7c3aed',
      gray:   'background:#f3f4f6;color:#374151'
    }[badgeColor] || 'background:#f3f4f6;color:#374151';

    return `
      <tr>
        <td class="row-num">${i + 1}</td>
        <td class="row-title">
          ${escape(m.name)}
          <span>${escape(m.filiere)}</span>
        </td>
        <td><span class="badge" style="${badgeStyle}">${escape(m.role)}</span></td>
        <td>${escape(m.filiere)}</td>
        <td style="text-align:center">${m.featured ? '<span style="color:#f59e0b;font-size:1.1rem">⭐</span>' : '—'}</td>
        <td>
          <div class="row-actions">
            <button class="btn-edit" onclick="editItem('bureau',${m.id})" title="Modifier"><i class="fas fa-pen"></i></button>
            <button class="btn-del"  onclick="confirmDelete('bureau',${m.id},'${escape(m.name).replace(/'/g,"\\'")}') " title="Supprimer"><i class="fas fa-trash"></i></button>
          </div>
        </td>
      </tr>`;
  }).join('');
}

// ============================================================
// TABLE CLUBS
// ============================================================
function renderClubsTable(filter = '') {
  const clubs  = getData(KEYS.clubs, DEFAULT_CLUBS);
  const tbody  = document.getElementById('clubsTableBody');
  const empty  = document.getElementById('clubsEmpty');
  const filtered = filter
    ? clubs.filter(c =>
        c.name.toLowerCase().includes(filter.toLowerCase()) ||
        c.responsible.toLowerCase().includes(filter.toLowerCase()))
    : clubs;

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';
  tbody.innerHTML = filtered.map((c, i) => {
    const bg   = CLUB_COLORS[c.color] || CLUB_COLORS[1];
    const acts = c.activities ? c.activities.split(',').slice(0,3).map(a => `<span class="badge badge-event" style="margin-right:4px">${escape(a.trim())}</span>`).join('') : '—';
    return `
      <tr>
        <td class="row-num">${i + 1}</td>
        <td>
          <div style="width:32px;height:32px;border-radius:8px;background:${bg};display:flex;align-items:center;justify-content:center;color:white;font-size:0.9rem">
            <i class="${c.icon}"></i>
          </div>
        </td>
        <td class="row-title">${escape(c.name)}</td>
        <td>${escape(c.responsible)}</td>
        <td>${acts}</td>
        <td>
          <div class="row-actions">
            <button class="btn-edit" onclick="editItem('clubs',${c.id})" title="Modifier"><i class="fas fa-pen"></i></button>
            <button class="btn-del"  onclick="confirmDelete('clubs',${c.id},'${escape(c.name).replace(/'/g,"\\'")}') " title="Supprimer"><i class="fas fa-trash"></i></button>
          </div>
        </td>
      </tr>`;
  }).join('');
}

// ============================================================
// RECHERCHE
// ============================================================
function searchTable(type, value) {
  if (type === 'news')   renderNewsTable(value);
  if (type === 'events') renderEventsTable(value);
  if (type === 'clubs')  renderClubsTable(value);
  if (type === 'bureau') renderBureauTable(value);
}

// ============================================================
// MODAL — ACTUALITÉS
// ============================================================
function newsForm(item = {}) {
  const isEdit = !!item.id;
  const colors = [1,2,3,4,5,6].map(c => `
    <div class="color-opt c${c} ${(item.color || 1) == c ? 'selected' : ''}"
         onclick="selectColor(${c}, this)" data-val="${c}"></div>`).join('');

  return `
    <form id="itemForm" onsubmit="saveNewsItem(event)">
      <input type="hidden" id="itemId" value="${item.id || ''}">
      <div class="form-group">
        <label>Titre *</label>
        <input type="text" id="f_title" value="${escape(item.title || '')}" placeholder="Titre de l'actualité" required maxlength="120">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Catégorie *</label>
          <select id="f_category" required>
            <option value="annonce"    ${item.category==='annonce'    ?'selected':''}>Annonce</option>
            <option value="formation"  ${item.category==='formation'  ?'selected':''}>Formation</option>
            <option value="opportunite"${item.category==='opportunite'?'selected':''}>Opportunité</option>
            <option value="info"       ${item.category==='info'       ?'selected':''}>Info académique</option>
          </select>
        </div>
        <div class="form-group">
          <label>Date de publication *</label>
          <input type="date" id="f_date" value="${item.date || ''}" required>
        </div>
      </div>
      <div class="form-group">
        <label>Résumé (affiché en aperçu) *</label>
        <textarea id="f_excerpt" rows="2" placeholder="Courte description visible sur la page d'accueil..." required maxlength="200">${item.excerpt || ''}</textarea>
      </div>
      <div class="form-group">
        <label>Contenu complet *</label>
        <textarea id="f_content" rows="5" placeholder="Texte complet de l'actualité..." required>${item.content || ''}</textarea>
      </div>
      ${photoField(item, 'images/actualites/reunion.jpg')}
      <div class="form-group">
        <label>Couleur (sans photo)</label>
        <div class="color-preview">${colors}</div>
        <input type="hidden" id="f_color" value="${item.color || 1}">
      </div>
      <div class="modal-footer">
        <button type="button" class="btn-cancel-modal" onclick="closeModal()">Annuler</button>
        <button type="submit" class="btn-save">
          <i class="fas fa-${isEdit ? 'save' : 'plus'}"></i> ${isEdit ? 'Enregistrer' : 'Publier'}
        </button>
      </div>
    </form>`;
}

function saveNewsItem(e) {
  e.preventDefault();
  const id    = document.getElementById('itemId').value;
  const color = parseInt(document.getElementById('f_color').value) || 1;
  const item  = {
    id:       id ? parseInt(id) : genId(),
    title:    document.getElementById('f_title').value.trim(),
    category: document.getElementById('f_category').value,
    date:     document.getElementById('f_date').value,
    excerpt:  document.getElementById('f_excerpt').value.trim(),
    content:  document.getElementById('f_content').value.trim(),
    photo:    document.getElementById('f_photo').value.trim(),
    color
  };
  let news = getData(KEYS.news, DEFAULT_NEWS);
  if (id) {
    news = news.map(n => n.id === parseInt(id) ? item : n);
    adminToast('✓ Actualité mise à jour avec succès', 'success');
  } else {
    news.unshift(item);
    adminToast('✓ Actualité publiée avec succès', 'success');
  }
  saveData(KEYS.news, news);
  closeModal();
  renderNewsTable();
  renderDashboard();
}

// ============================================================
// MODAL — ÉVÉNEMENTS
// ============================================================
function eventsForm(item = {}) {
  const isEdit = !!item.id;
  const colors = [1,2,3,4,5,6].map(c => `
    <div class="color-opt c${c} ${(item.color || 1) == c ? 'selected' : ''}"
         onclick="selectColor(${c}, this)" data-val="${c}"></div>`).join('');
  const types = ['Intégration','Sportif','Débat','Formation','Culturel','Conférence','Réunion','Sortie pédagogique','Autre'];

  return `
    <form id="itemForm" onsubmit="saveEventItem(event)">
      <input type="hidden" id="itemId" value="${item.id || ''}">
      <div class="form-group">
        <label>Titre *</label>
        <input type="text" id="f_title" value="${escape(item.title || '')}" placeholder="Titre de l'événement" required maxlength="120">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Type *</label>
          <select id="f_type" required>
            ${types.map(t => `<option value="${t}" ${item.type===t?'selected':''}>${t}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>Couleur</label>
          <div class="color-preview">${colors}</div>
          <input type="hidden" id="f_color" value="${item.color || 1}">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Jour</label>
          <input type="text" id="f_day" value="${item.day || ''}" placeholder="15" maxlength="2">
        </div>
        <div class="form-group">
          <label>Mois</label>
          <input type="text" id="f_month" value="${item.month || ''}" placeholder="AVR" maxlength="4">
          <div class="form-hint">Abréviation : JAN, FEV, MAR, AVR, MAI, JUN, JUL, AOU, SEP, OCT, NOV, DEC. Laisser jour et mois vides si la date n'est pas fixée.</div>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Année</label>
          <input type="text" id="f_year" value="${item.year || ''}" placeholder="2026" maxlength="4">
        </div>
        <div class="form-group">
          <label>Horaire</label>
          <input type="text" id="f_time" value="${item.time || ''}" placeholder="9h00 — 17h00 (facultatif)" maxlength="30">
        </div>
      </div>
      <div class="form-group">
        <label>Lieu *</label>
        <input type="text" id="f_location" list="enoSalles" value="${escape(item.location || '')}" placeholder="Choisir une salle ou saisir un lieu" required maxlength="100">
        <datalist id="enoSalles">
          ${ENO_SALLES.map(salle => `<option value="${salle}">`).join('')}
        </datalist>
      </div>
      <div class="form-group">
        <label>Public cible</label>
        <input type="text" id="f_audience" value="${escape(item.audience || '')}" placeholder="Tous les étudiants, Licence 1..." maxlength="80">
      </div>
      <div class="form-group">
        <label>Description *</label>
        <textarea id="f_desc" rows="4" placeholder="Description complète de l'événement..." required>${item.description || ''}</textarea>
      </div>
      ${photoField(item, 'images/activites/hackathon.jpg')}
      <label class="checkbox-row">
        <input type="checkbox" id="f_featured" ${item.featured ? 'checked' : ''}>
        <span>Mettre à la une (affiché en grand sur la page Événements)</span>
      </label>
      <label class="checkbox-row">
        <input type="checkbox" id="f_registration" ${item.registration !== false ? 'checked' : ''}>
        <span>Inscription requise (affiche le bouton « S'inscrire » sur le site)</span>
      </label>
      <div class="modal-footer">
        <button type="button" class="btn-cancel-modal" onclick="closeModal()">Annuler</button>
        <button type="submit" class="btn-save">
          <i class="fas fa-${isEdit ? 'save' : 'plus'}"></i> ${isEdit ? 'Enregistrer' : 'Ajouter'}
        </button>
      </div>
    </form>`;
}

function saveEventItem(e) {
  e.preventDefault();
  const id    = document.getElementById('itemId').value;
  const color = parseInt(document.getElementById('f_color').value) || 1;
  const item  = {
    id:          id ? parseInt(id) : genId(),
    title:       document.getElementById('f_title').value.trim(),
    type:        document.getElementById('f_type').value,
    day:         document.getElementById('f_day').value.trim(),
    month:       document.getElementById('f_month').value.trim().toUpperCase(),
    year:        document.getElementById('f_year').value.trim(),
    time:        document.getElementById('f_time').value.trim(),
    location:    document.getElementById('f_location').value.trim(),
    audience:    document.getElementById('f_audience').value.trim(),
    description: document.getElementById('f_desc').value.trim(),
    featured:    document.getElementById('f_featured').checked,
    registration: document.getElementById('f_registration').checked,
    photo:       document.getElementById('f_photo').value.trim(),
    color
  };
  let events = getData(KEYS.events, DEFAULT_EVENTS);
  if (id) {
    events = events.map(ev => ev.id === parseInt(id) ? item : ev);
    adminToast('✓ Événement mis à jour avec succès', 'success');
  } else {
    events.push(item);
    adminToast('✓ Événement ajouté avec succès', 'success');
  }
  saveData(KEYS.events, events);
  closeModal();
  renderEventsTable();
  renderDashboard();
}

// ============================================================
// MODAL — BUREAU
// ============================================================
const ROLES_LIST = [
  'Président', 'Vice-Président', 'Secrétaire Général', 'Trésorier',
  'Chargé de Communication', 'Resp. Clubs & Associations', 'Resp. Événements',
  'Resp. Sport', 'Resp. Culturel', 'Commissaire aux Comptes', 'Autre'
];

function bureauForm(item = {}) {
  const isEdit = !!item.id;
  return `
    <form id="itemForm" onsubmit="saveMemberItem(event)">
      <input type="hidden" id="itemId" value="${item.id || ''}">
      <div class="form-row">
        <div class="form-group">
          <label>Prénom *</label>
          <input type="text" id="f_firstname" value="${escape((item.name||'').split(' ')[0])}" placeholder="Prénom" required maxlength="40">
        </div>
        <div class="form-group">
          <label>Nom *</label>
          <input type="text" id="f_lastname" value="${escape((item.name||'').split(' ').slice(1).join(' '))}" placeholder="Nom de famille" required maxlength="40">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Poste / Rôle *</label>
          <select id="f_role" required onchange="handleRoleOther(this)">
            ${ROLES_LIST.map(r => `<option value="${r}" ${item.role===r?'selected':''}>${r}</option>`).join('')}
          </select>
        </div>
        <div class="form-group" id="roleOtherGroup" style="${!ROLES_LIST.includes(item.role)||item.role==='Autre'?'':'display:none'}">
          <label>Précisez le poste</label>
          <input type="text" id="f_role_other" value="${escape(!ROLES_LIST.slice(0,-1).includes(item.role) ? item.role : '')}" placeholder="Nom du poste..." maxlength="60">
        </div>
      </div>
      <div class="form-group">
        <label>Filière & Niveau *</label>
        <input type="text" id="f_filiere" value="${escape(item.filiere||'')}" placeholder="Ex : Informatique — Licence 2" required maxlength="80">
      </div>
      <div class="form-group">
        <label>Description / Rôle détaillé *</label>
        <textarea id="f_desc" rows="3" placeholder="Décrivez le rôle de ce membre au sein du bureau..." required maxlength="300">${item.description||''}</textarea>
      </div>
      <div class="form-group">
        <label>Ordre d'affichage</label>
        <input type="number" id="f_order" value="${item.order||99}" min="1" max="99">
        <div class="form-hint">1 = affiché en premier. Le Président doit être marqué "À la une" ci-dessous.</div>
      </div>
      <div style="border-top:1px solid #e5e7eb;padding-top:16px;margin-top:8px">
        <label style="margin-bottom:10px;display:block">Réseaux sociaux <span style="font-weight:400;color:#6b7280">(optionnels)</span></label>
        <div class="form-row">
          <div class="form-group">
            <label><i class="fab fa-facebook" style="color:#1877f2"></i> Facebook</label>
            <input type="url" id="f_facebook" value="${item.facebook === '#' ? '' : escape(item.facebook||'')}" placeholder="https://facebook.com/...">
          </div>
          <div class="form-group">
            <label><i class="fab fa-twitter" style="color:#1da1f2"></i> Twitter</label>
            <input type="url" id="f_twitter" value="${item.twitter === '#' ? '' : escape(item.twitter||'')}" placeholder="https://twitter.com/...">
          </div>
        </div>
        <div class="form-group">
          <label><i class="fab fa-linkedin" style="color:#0077b5"></i> LinkedIn</label>
          <input type="url" id="f_linkedin" value="${item.linkedin === '#' ? '' : escape(item.linkedin||'')}" placeholder="https://linkedin.com/in/...">
        </div>
      </div>
      ${photoField(item, 'images/membres/prenom-nom.jpg')}
      <label class="checkbox-row">
        <input type="checkbox" id="f_featured" ${item.featured?'checked':''}>
        <span>⭐ Afficher en tant que Président (mis en vedette en haut de page)</span>
      </label>
      <div class="modal-footer">
        <button type="button" class="btn-cancel-modal" onclick="closeModal()">Annuler</button>
        <button type="submit" class="btn-save">
          <i class="fas fa-${isEdit?'save':'plus'}"></i> ${isEdit?'Enregistrer':'Ajouter au bureau'}
        </button>
      </div>
    </form>`;
}

function handleRoleOther(sel) {
  document.getElementById('roleOtherGroup').style.display = sel.value === 'Autre' ? '' : 'none';
}

function saveMemberItem(e) {
  e.preventDefault();
  const id        = document.getElementById('itemId').value;
  const roleVal   = document.getElementById('f_role').value;
  const roleOther = document.getElementById('f_role_other')?.value.trim();
  const role      = roleVal === 'Autre' && roleOther ? roleOther : roleVal;
  const firstname = document.getElementById('f_firstname').value.trim();
  const lastname  = document.getElementById('f_lastname').value.trim();
  const item = {
    id:          id ? parseInt(id) : genId(),
    name:        [firstname, lastname].filter(Boolean).join(' '),
    role,
    filiere:     document.getElementById('f_filiere').value.trim(),
    description: document.getElementById('f_desc').value.trim(),
    order:       parseInt(document.getElementById('f_order').value) || 99,
    facebook:    document.getElementById('f_facebook').value.trim(),
    twitter:     document.getElementById('f_twitter').value.trim(),
    linkedin:    document.getElementById('f_linkedin').value.trim(),
    featured:    document.getElementById('f_featured').checked,
    photo:       document.getElementById('f_photo').value.trim()
  };
  let members = getData(KEYS.members, DEFAULT_MEMBERS);
  // Un seul président à la fois
  if (item.featured) members = members.map(m => ({ ...m, featured: false }));
  if (id) {
    members = members.map(m => m.id === parseInt(id) ? item : m);
    adminToast('✓ Membre mis à jour avec succès', 'success');
  } else {
    members.push(item);
    adminToast('✓ Membre ajouté au bureau', 'success');
  }
  saveData(KEYS.members, members);
  closeModal();
  renderBureauTable();
  renderDashboard();
}

// ============================================================
// MODAL — CLUBS
// ============================================================
function clubsForm(item = {}) {
  const isEdit = !!item.id;
  const colorPicker = [1,2,3,4,5,6,7,8].map(c => `
    <div class="color-opt" data-val="${c}"
         style="background:${CLUB_COLORS[c]};${(item.color||1)==c?'border:3px solid #111827;transform:scale(1.1)':''}"
         onclick="selectColor(${c}, this)"></div>`).join('');
  const iconPicker = CLUB_ICONS.map(ico => `
    <div class="icon-opt ${item.icon===ico?'selected':''}" data-val="${ico}" onclick="selectIcon('${ico}',this)" title="${ico}">
      <i class="${ico}"></i>
    </div>`).join('');

  return `
    <form id="itemForm" onsubmit="saveClubItem(event)">
      <input type="hidden" id="itemId" value="${item.id || ''}">
      <div class="form-row">
        <div class="form-group">
          <label>Nom du club *</label>
          <input type="text" id="f_name" value="${escape(item.name || '')}" placeholder="Club Numérique..." required maxlength="60">
        </div>
        <div class="form-group">
          <label>Responsable *</label>
          <input type="text" id="f_responsible" value="${escape(item.responsible || '')}" placeholder="Prénom Nom" required maxlength="60">
        </div>
      </div>
      <div class="form-group">
        <label>Description *</label>
        <textarea id="f_desc" rows="3" placeholder="Décrivez les objectifs et activités du club..." required maxlength="300">${item.description || ''}</textarea>
      </div>
      <div class="form-group">
        <label>Activités <span style="font-weight:400;color:#6b7280">(séparées par des virgules)</span></label>
        <input type="text" id="f_activities" value="${escape(item.activities || '')}" placeholder="Hackathons, Coding sessions, Projets web" maxlength="150">
        <div class="form-hint">Ex : Football, Basketball, Tournois</div>
      </div>
      <div class="form-group">
        <label><i class="fab fa-whatsapp" style="color:#25d366"></i> Lien du groupe WhatsApp <span style="font-weight:400;color:#6b7280">(facultatif)</span></label>
        <input type="url" id="f_whatsapp" value="${escape(item.whatsapp || '')}" placeholder="https://chat.whatsapp.com/..." maxlength="200" pattern="https://(chat\\.whatsapp\\.com|wa\\.me|(www\\.)?whatsapp\\.com)/.+" title="Lien WhatsApp commençant par https://chat.whatsapp.com/ ou https://wa.me/">
        <div class="form-hint">Dans WhatsApp : infos du groupe → Inviter via un lien → Copier le lien. Un bouton « Groupe WhatsApp » s'affiche alors sur la page Clubs.</div>
      </div>
      ${photoField(item, 'images/clubs/club-numerique.jpg')}
      <div class="form-group">
        <label>Icône</label>
        <input type="hidden" id="f_icon" value="${item.icon || 'fas fa-users'}">
        <div class="icon-picker">${iconPicker}</div>
      </div>
      <div class="form-group">
        <label>Couleur du club</label>
        <div class="color-preview">${colorPicker}</div>
        <input type="hidden" id="f_color" value="${item.color || 1}">
      </div>
      <div class="modal-footer">
        <button type="button" class="btn-cancel-modal" onclick="closeModal()">Annuler</button>
        <button type="submit" class="btn-save">
          <i class="fas fa-${isEdit ? 'save' : 'plus'}"></i> ${isEdit ? 'Enregistrer' : 'Créer le club'}
        </button>
      </div>
    </form>`;
}

function saveClubItem(e) {
  e.preventDefault();
  const id   = document.getElementById('itemId').value;
  const color = parseInt(document.getElementById('f_color').value) || 1;
  const item  = {
    id:          id ? parseInt(id) : genId(),
    name:        document.getElementById('f_name').value.trim(),
    responsible: document.getElementById('f_responsible').value.trim(),
    description: document.getElementById('f_desc').value.trim(),
    activities:  document.getElementById('f_activities').value.trim(),
    icon:        document.getElementById('f_icon').value || 'fas fa-users',
    photo:       document.getElementById('f_photo').value.trim(),
    whatsapp:    document.getElementById('f_whatsapp').value.trim(),
    color
  };
  let clubs = getData(KEYS.clubs, DEFAULT_CLUBS);
  if (id) {
    clubs = clubs.map(c => c.id === parseInt(id) ? item : c);
    adminToast('✓ Club mis à jour avec succès', 'success');
  } else {
    clubs.push(item);
    adminToast('✓ Club créé avec succès', 'success');
  }
  saveData(KEYS.clubs, clubs);
  closeModal();
  renderClubsTable();
  renderDashboard();
}

function selectIcon(val, el) {
  el.closest('.icon-picker').querySelectorAll('.icon-opt').forEach(i => i.classList.remove('selected'));
  el.classList.add('selected');
  document.getElementById('f_icon').value = val;
}

// ============================================================
// MODAL — OPEN / CLOSE
// ============================================================
function openModal(type, item = null) {
  const backdrop  = document.getElementById('modalBackdrop');
  const title     = document.getElementById('modalTitle');
  const body      = document.getElementById('modalBody');
  const isEdit    = !!item;

  if (type === 'news') {
    title.innerHTML = `<i class="fas fa-newspaper"></i> ${isEdit ? 'Modifier l\'actualité' : 'Nouvelle actualité'}`;
    body.innerHTML  = newsForm(item || {});
  } else if (type === 'clubs') {
    title.innerHTML = `<i class="fas fa-users"></i> ${isEdit ? 'Modifier le club' : 'Nouveau club'}`;
    body.innerHTML  = clubsForm(item || {});
  } else if (type === 'bureau') {
    title.innerHTML = `<i class="fas fa-user-tie"></i> ${isEdit ? 'Modifier le membre' : 'Nouveau membre du bureau'}`;
    body.innerHTML  = bureauForm(item || {});
  } else {
    title.innerHTML = `<i class="fas fa-calendar-alt"></i> ${isEdit ? 'Modifier l\'événement' : 'Nouvel événement'}`;
    body.innerHTML  = eventsForm(item || {});
  }
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Focus sur le premier input
  setTimeout(() => { const first = body.querySelector('input[type="text"]'); if (first) first.focus(); }, 100);
}

function closeModal(e) {
  if (e && e.target !== document.getElementById('modalBackdrop')) return;
  document.getElementById('modalBackdrop').classList.remove('open');
  document.body.style.overflow = '';
}

// Fermer avec Escape
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeConfirm(); } });

// ============================================================
// MODIFIER UN ÉLÉMENT
// ============================================================
function editItem(type, id) {
  const keyMap  = { news: KEYS.news, events: KEYS.events, clubs: KEYS.clubs, bureau: KEYS.members };
  const defMap  = { news: DEFAULT_NEWS, events: DEFAULT_EVENTS, clubs: DEFAULT_CLUBS, bureau: DEFAULT_MEMBERS };
  const data = getData(keyMap[type], defMap[type]);
  const item = data.find(d => d.id === id);
  if (item) openModal(type, item);
}

// ============================================================
// SÉLECTION COULEUR
// ============================================================
function selectColor(val, el) {
  el.closest('.color-preview').querySelectorAll('.color-opt').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  document.getElementById('f_color').value = val;
}

// ============================================================
// SUPPRESSION
// ============================================================
let _pendingDelete = null;

function confirmDelete(type, id, title) {
  _pendingDelete = { type, id };
  document.getElementById('confirmMsg').textContent = `Voulez-vous supprimer "${title}" ? Cette action est irréversible.`;
  document.getElementById('confirmBackdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeConfirm() {
  document.getElementById('confirmBackdrop').classList.remove('open');
  document.body.style.overflow = '';
  _pendingDelete = null;
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('confirmBtn').addEventListener('click', () => {
    if (!_pendingDelete) return;
    const { type, id } = _pendingDelete;
    const keyMap  = { news: KEYS.news, events: KEYS.events, clubs: KEYS.clubs, bureau: KEYS.members };
    const defMap  = { news: DEFAULT_NEWS, events: DEFAULT_EVENTS, clubs: DEFAULT_CLUBS, bureau: DEFAULT_MEMBERS };
    const key      = keyMap[type]  || KEYS.news;
    const defaults = defMap[type]  || DEFAULT_NEWS;
    const data     = getData(key, defaults).filter(d => d.id !== id);
    saveData(key, data);
    closeConfirm();
    if (type === 'news')   renderNewsTable();
    if (type === 'events') renderEventsTable();
    if (type === 'clubs')  renderClubsTable();
    if (type === 'bureau') renderBureauTable();
    renderDashboard();
    adminToast('Élément supprimé.', 'error');
  });
});

// ============================================================
// TOAST
// ============================================================
function adminToast(msg, type = '') {
  const el = document.getElementById('adminToast');
  el.textContent = msg;
  el.className = 'admin-toast show' + (type ? ' ' + type : '');
  setTimeout(() => { el.className = 'admin-toast'; }, 3500);
}

// ============================================================
// INSCRITS (Supabase)
// ============================================================
let inscriptions = [];

async function loadInscriptions() {
  if (!sb) return;
  const { data, error } = await sb.from('beno_inscriptions').select('*').order('created_at', { ascending: false });
  if (error) { adminToast('Impossible de charger les inscrits.', 'error'); return; }
  inscriptions = data || [];
  document.getElementById('navInscritsCount').textContent = inscriptions.length;
  const sel = document.getElementById('inscritsActivite');
  const current = sel.value;
  const activites = [...new Set(inscriptions.map(i => i.activite))].sort((a, b) => a.localeCompare(b, 'fr'));
  sel.innerHTML = '<option value="">Toutes les activités</option>' + activites.map(a => {
    const n = inscriptions.filter(i => i.activite === a).length;
    return `<option value="${escape(a)}"${a === current ? ' selected' : ''}>${escape(a)} (${n})</option>`;
  }).join('');
  renderInscriptions();
}

function filteredInscriptions() {
  const act = document.getElementById('inscritsActivite').value;
  const q = document.getElementById('inscritsSearch').value.trim().toLowerCase();
  return inscriptions.filter(i =>
    (!act || i.activite === act) &&
    (!q || [i.prenom, i.nom, i.email, i.telephone, i.filiere, i.niveau, i.activite].join(' ').toLowerCase().includes(q))
  );
}

function renderInscriptions() {
  const rows = filteredInscriptions();
  const tbody = document.getElementById('inscritsTableBody');
  const empty = document.getElementById('inscritsEmpty');
  document.getElementById('inscritsSummary').textContent =
    `${rows.length} inscrit${rows.length > 1 ? 's' : ''}` + (rows.length !== inscriptions.length ? ` sur ${inscriptions.length}` : '');
  empty.style.display = rows.length ? 'none' : 'block';
  document.getElementById('inscritsEmptyText').textContent = inscriptions.length
    ? 'Aucun inscrit ne correspond à ce filtre.' : 'Aucune inscription pour le moment.';
  tbody.innerHTML = rows.map(i => `
    <tr>
      <td style="white-space:nowrap">${new Date(i.created_at).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })}</td>
      <td><strong>${escape(i.prenom)} ${escape(i.nom)}</strong>${i.message ? `<div class="inscrit-msg" title="${escape(i.message)}">${escape(i.message)}</div>` : ''}</td>
      <td style="white-space:nowrap">${i.telephone ? `<a href="tel:${escape(i.telephone)}">${escape(i.telephone)}</a>` : '—'}</td>
      <td><a href="mailto:${escape(i.email)}">${escape(i.email)}</a></td>
      <td>${escape(i.filiere || '—')}${i.niveau ? `<br><span class="inscrit-niveau">${escape(i.niveau)}</span>` : ''}</td>
      <td><span class="badge ${i.type === 'club' ? 'badge-formation' : 'badge-event'}">${i.type === 'club' ? 'Club' : 'Événement'}</span><br>${escape(i.activite)}</td>
      <td><div class="action-btns"><button class="btn-del" onclick="deleteInscription(${Number(i.id)})" title="Supprimer"><i class="fas fa-trash"></i></button></div></td>
    </tr>`).join('');
}

async function deleteInscription(id) {
  if (!confirm('Supprimer cette inscription ?')) return;
  const { error } = await sb.from('beno_inscriptions').delete().eq('id', id);
  if (error) { adminToast('Suppression impossible.', 'error'); return; }
  adminToast('Inscription supprimée.', 'error');
  loadInscriptions();
}

function exportInscriptionsCsv() {
  const rows = filteredInscriptions();
  if (!rows.length) { adminToast('Aucun inscrit à exporter.', 'error'); return; }
  const cols = [['created_at', 'Date'], ['type', 'Type'], ['activite', 'Activité'], ['prenom', 'Prénom'], ['nom', 'Nom'],
    ['email', 'E-mail'], ['telephone', 'Téléphone'], ['filiere', 'Filière'], ['niveau', 'Niveau'], ['message', 'Message']];
  const cell = v => {
    let t = String(v ?? '');
    if (/^[=+\-@\t\r]/.test(t) && !/^\+?[\d\s().-]+$/.test(t)) t = "'" + t;
    return '"' + t.replace(/"/g, '""') + '"';
  };
  const lines = [cols.map(c => cell(c[1])).join(';')].concat(rows.map(r => cols.map(([k]) =>
    cell(k === 'created_at' ? new Date(r[k]).toLocaleString('fr-FR') : k === 'type' ? (r[k] === 'club' ? 'Club' : 'Événement') : r[k])
  ).join(';')));
  const act = document.getElementById('inscritsActivite').value;
  const name = 'inscrits-' + (act ? act.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : 'tous') + '.csv';
  const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

// ============================================================
// VÉRIFICATION SESSION & DÉMARRAGE
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  if (sb) {
    sb.auth.getSession().then(async ({ data }) => {
      if (data.session && await checkIsAdmin()) enterApp(data.session.user);
    });
  }
  // Fermer sidebar si clic extérieur sur mobile
  document.addEventListener('click', e => {
    if (window.innerWidth <= 900) {
      const sb = document.getElementById('adminSidebar');
      const toggle = document.querySelector('.sidebar-toggle');
      if (sb && !sb.contains(e.target) && toggle && !toggle.contains(e.target)) {
        sb.classList.remove('open');
      }
    }
  });
});

// ============================================================
// ADMINS (super admin uniquement)
// ============================================================
async function callAdminsFn(body) {
  const { data, error } = await sb.functions.invoke('beno-admins', { body });
  if (error) {
    let msg = 'Action impossible.';
    try { msg = (await error.context.json()).error || msg; } catch {}
    throw new Error(msg);
  }
  return data;
}

async function loadAdmins() {
  const tbody = document.getElementById('adminsTableBody');
  try {
    const { admins } = await callAdminsFn({ action: 'list' });
    tbody.innerHTML = admins.map(a => `
      <tr>
        <td>${escape(a.email || '')}</td>
        <td><span class="role-badge ${a.role}">${a.role === 'super' ? 'Super admin' : 'Éditeur'}</span></td>
        <td>${fmtDate(String(a.created_at).slice(0, 10))}</td>
        <td>${a.role === 'super' ? '' : `<button class="btn-del" title="Retirer" onclick="removeAdmin('${escape(a.user_id)}', '${escape(a.email || '')}')"><i class="fas fa-user-minus"></i></button>`}</td>
      </tr>`).join('');
  } catch (err) {
    adminToast(err.message, 'error');
  }
}

async function addAdmin(e) {
  e.preventDefault();
  const btn = document.getElementById('adminAddBtn');
  btn.disabled = true;
  try {
    const res = await callAdminsFn({
      action: 'add',
      email: document.getElementById('newAdminEmail').value.trim(),
      password: document.getElementById('newAdminPwd').value
    });
    adminToast(res.existant
      ? '✓ Éditeur ajouté. Ce compte existait déjà : il garde son mot de passe actuel.'
      : '✓ Éditeur ajouté. Donne-lui son e-mail et le mot de passe provisoire.', 'success');
    e.target.reset();
    loadAdmins();
  } catch (err) {
    adminToast(err.message, 'error');
  } finally {
    btn.disabled = false;
  }
}

async function removeAdmin(userId, email) {
  if (!confirm(`Retirer ${email} des admins ?`)) return;
  try {
    await callAdminsFn({ action: 'remove', user_id: userId });
    adminToast('Éditeur retiré.', 'success');
    loadAdmins();
  } catch (err) {
    adminToast(err.message, 'error');
  }
}

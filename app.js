/* ===== Application Collège & Lycée — Maths / Physique-Chimie ===== */
const $ = sel => document.querySelector(sel);
const view = $('#view');
const backBtn = $('#backBtn');
const drawer = $('#drawer');
const overlay = $('#overlay');
const drawerCats = $('#drawerCats');
const menuBtn = $('#menuBtn');
const closeMenu = $('#closeMenu');

const state = { subject: null, cat: null, classe: '3e', item: null };

const SUBJECTS = {
  math: { name: 'MATHÉMATIQUES', data: MATH_DATA, cls: 'math', red: false },
  pc: { name: 'PHYSIQUE-CHIMIE', data: PC_DATA, cls: 'pc', red: true }
};
const CATS = [
  { id: 'lecons', label: 'Leçons', icon: '📘', desc: 'Cours et formules' },
  { id: 'exos', label: 'Exercices', icon: '✏️', desc: 'Avec corrigés' },
  { id: 'sujets', label: 'Sujets types', icon: '📑', desc: 'Devoirs surveillés' },
  { id: 'bepc', label: 'Sujets BEPC', icon: '🎓', desc: '3e — collège' },
  { id: 'bacc', label: 'Sujets Bacc', icon: '🎓', desc: 'Terminale — lycée' }
];
const CLASSES = [
  { id: '6e', label: '6e' }, { id: '5e', label: '5e' }, { id: '4e', label: '4e' }, { id: '3e', label: '3e' },
  { id: '2nde', label: '2nde' }, { id: '1re', label: '1re' }, { id: 'Tle', label: 'Terminale' }
];

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function contentHTML(c) {
  if (Array.isArray(c)) return c.map(contentHTML).join('');
  if (typeof c === 'string') return '<p>' + esc(c) + '</p>';
  if (c.h3) return '<h3>' + esc(c.h3) + '</h3>' + (c.p ? '<p>' + esc(c.p) + '</p>' : '');
  if (c.formula) return '<div class="formula">' + c.formula + '</div>';
  if (c.list) return '<ul>' + c.list.map(li => '<li>' + esc(li) + '</li>').join('') + '</ul>';
  if (c.box) return '<div class="box">' + esc(c.box) + '</div>';
  return '';
}

function renderHome() {
  view.classList.remove('lesson-view');
  state.subject = null; state.cat = null; state.item = null;
  backBtn.classList.add('hidden');
  view.innerHTML = `
    <div class="home-intro">
      <h2>Choisissez la <span class="hl">matière</span></h2>
      <p>Leçons, exercices corrigés, sujets types, BEPC et Baccalauréat</p>
    </div>
    <div class="subjects">
      <button class="subject-card math" data-s="math">
        <div class="icon">📐</div>
        <h3>MATHÉMATIQUES</h3>
        <p>Nombres · Géométrie · Équations · Fonctions · Suites · Complexes · Probabilités</p>
      </button>
      <button class="subject-card pc" data-s="pc">
        <div class="icon">⚛️</div>
        <h3>PHYSIQUE-CHIMIE</h3>
        <p>Atome · Circuits · Forces · Mouvements · Chimie organique · Acides-bases</p>
      </button>
    </div>`;
  view.querySelectorAll('.subject-card').forEach(b => b.addEventListener('click', () => { state.subject = b.dataset.s; renderCat(); }));
}

/* ===== Menu hamburger ===== */
function openDrawer() {
  if (drawer.classList.contains('open')) return;
  drawer.inert = false;
  drawer.setAttribute('aria-hidden', 'false');
  drawer.classList.add('open');
  overlay.classList.remove('hidden');
  document.body.classList.add('menu-open');
  menuBtn.setAttribute('aria-expanded', 'true');
  menuBtn.setAttribute('aria-label', 'Fermer le menu');
  closeMenu.focus();
}

function closeDrawer(restoreFocus = true) {
  if (!drawer.classList.contains('open')) return;
  if (restoreFocus) menuBtn.focus();
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  drawer.inert = true;
  overlay.classList.add('hidden');
  document.body.classList.remove('menu-open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.setAttribute('aria-label', 'Ouvrir le menu');
}

drawerCats.innerHTML = CATS.map(c => `
  <button class="cat drawer-cat" type="button" data-cat="${c.id}">
    <div class="ic" aria-hidden="true">${c.icon}</div>
    <div class="txt"><b>${c.label}</b><small>${c.desc}</small></div>
  </button>`).join('');

drawerCats.querySelectorAll('.drawer-cat').forEach(b => b.addEventListener('click', () => {
  const cat = CATS.find(c => c.id === b.dataset.cat);
  closeDrawer();
  view.classList.remove('lesson-view');
  state.subject = null; state.cat = null; state.item = null;
  backBtn.classList.remove('hidden');
  view.innerHTML = `<div class="page-title" tabindex="-1">Quel contenu pour « ${cat.label} » ?</div>
    <div class="page-sub">Choisissez la matière.</div>
    <div class="subjects">${Object.entries(SUBJECTS).map(([k, s]) => `
      <button class="subject-card ${s.cls}" data-s="${k}">
        <div class="icon">${k === 'math' ? '📐' : '⚛️'}</div>
        <h3>${s.name}</h3><p>${cat.label} — ${cat.desc}</p>
      </button>`).join('')}
    </div>`;
  view.querySelectorAll('.subject-card').forEach(b => b.addEventListener('click', () => { state.subject = b.dataset.s; state.cat = cat.id; renderList(); }));
  view.querySelector('.page-title').focus();
}));

menuBtn.addEventListener('click', () => {
  if (drawer.classList.contains('open')) closeDrawer();
  else openDrawer();
});
closeMenu.addEventListener('click', () => closeDrawer());
overlay.addEventListener('click', () => closeDrawer());

document.addEventListener('keydown', event => {
  if (!drawer.classList.contains('open')) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    closeDrawer();
  } else if (event.key === 'Tab') {
    const buttons = drawer.querySelectorAll('button');
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first.focus();
    }
  }
});

function renderCat() {
  view.classList.remove('lesson-view');
  const s = SUBJECTS[state.subject];
  state.cat = null; state.item = null;
  backBtn.classList.remove('hidden');
  view.innerHTML = `
    <div class="page-title">${s.name}</div>
    <div class="page-sub">Que souhaitez-vous réviser ?</div>
    <div class="cats">
      ${CATS.map(c => `
        <button class="cat ${s.cls}-cat" data-cat="${c.id}">
          <div class="ic">${c.icon}</div><b>${c.label}</b><small>${c.desc}</small>
        </button>`).join('')}
    </div>`;
  view.querySelectorAll('.cat').forEach(b => b.addEventListener('click', () => { state.cat = b.dataset.cat; renderList(); }));
}

function levelForCat() {
  if (state.cat === 'bepc') return 'college';
  if (state.cat === 'bacc') return 'lycee';
  return null;
}

function classMatches(it, cls) {
  const c = it.classe || '';
  if (Array.isArray(it.niveaux)) return it.niveaux.includes(cls);
  return c.includes(cls);
}

function renderList() {
  view.classList.remove('lesson-view');
  const s = SUBJECTS[state.subject];
  backBtn.classList.remove('hidden');
  const labels = { lecons: 'Leçons', exos: 'Exercices', sujets: 'Sujets types', bepc: 'Sujets BEPC', bacc: 'Sujets Bacc' };

  let data, header = '';
  const lvl = levelForCat();
  if (lvl) {
    data = s.data[lvl][state.cat];
    header = `<div class="page-sub">${state.cat === 'bepc' ? 'Troisième — BEPC' : 'Terminale — Baccalauréat'}</div>`;
  } else {
    const merged = [...s.data.college[state.cat], ...s.data.lycee[state.cat]];
    data = merged.filter(it => classMatches(it, state.classe));
    header = `<div class="segbar ${s.red ? 'red' : ''}">` +
      CLASSES.map(c => `<button class="seg ${state.classe === c.id ? 'active' : ''}" data-l="${c.id}">${c.label}</button>`).join('') +
      `</div><div class="page-sub">Contenus de la ${state.classe === 'Tle' ? 'Terminale' : 'classe de ' + state.classe}</div>`;
  }

  view.innerHTML = `
    <div class="page-title">${s.name} · ${labels[state.cat]}</div>
    ${header}
    <div class="list">
      ${data.length ? data.map((it, i) => `
        <button class="item ${s.cls}-b" data-i="${i}">
          <div><div class="t">${esc(it.titre)}</div><div class="c">${esc(it.classe || '')}</div></div>
          <span class="arrow">›</span>
        </button>`).join('') : `<div class="empty-msg">Aucun contenu en ${state.classe} pour l'instant — choisissez une autre classe ci-dessus.</div>`}
    </div>`;
  view.querySelectorAll('.seg').forEach(b => b.addEventListener('click', () => {
    state.classe = b.dataset.l; renderList();
  }));
  view.querySelectorAll('.item').forEach(b => b.addEventListener('click', () => { state.item = +b.dataset.i; renderDetail(); }));
  state.currentList = data;
}

function pageFrame(it, p) {
  const src = `${it.pagesDir}page-${p}.jpg`;
  const size = it.pageSize;
  const crop = Array.isArray(it.pageCrops) ? it.pageCrops[p - 1] : it.pageCrop;
  let frameClass = 'pdf-page-frame', frameStyle = '', dimensions = '';
  if (Array.isArray(size) && size.length === 2) {
    dimensions = ` width="${size[0]}" height="${size[1]}"`;
    if (Array.isArray(crop) && crop.length === 4) {
      const [width, height] = size;
      const [x, y, w, h] = crop;
      if (w > 0 && h > 0 && x >= 0 && y >= 0 && x + w <= width && y + h <= height) {
        frameClass += ' cropped';
        frameStyle = ` style="--page-padding:${h / w * 100}%;--page-width:${width / w * 100}%;--page-height:${height / h * 100}%;--page-left:${-x / w * 100}%;--page-top:${-y / h * 100}%;"`;
      }
    }
  }
  return `<figure class="pdf-page">
    <figcaption class="pdf-page-label">Page ${p} / ${it.nbPages}</figcaption>
    <a href="${esc(src)}" target="_blank" rel="noopener" title="Ouvrir la page ${p} en taille réelle" aria-label="Ouvrir la page ${p} sur ${it.nbPages} en taille réelle">
      <span class="${frameClass}"${frameStyle}><img src="${esc(src)}" alt="Page ${p} sur ${it.nbPages}"${dimensions} loading="${p === 1 ? 'eager' : 'lazy'}" decoding="async"></span>
    </a>
  </figure>`;
}

function renderDetail() {
  const s = SUBJECTS[state.subject];
  const it = state.currentList[state.item];
  const isLesson = state.cat === 'lecons';
  view.classList.toggle('lesson-view', isLesson);
  let exoHTML = '';
  if (it.exercice) {
    exoHTML = '<h3>Exercice</h3>' + contentHTML(it.exercice);
    if (it.questions) {
      exoHTML += '<ol>' + it.questions.map(q => '<li>' + esc(q) + '</li>').join('') + '</ol>';
    }
  }
  let solHTML = '';
  if (it.correction) {
    solHTML = '<details class="sol"><summary>Voir la correction</summary><div style="margin-top:10px">' +
      contentHTML(it.correction) + '</div></details>';
  }
  let bar = it.bareme ? `<div class="bar">Barème : ${esc(it.bareme)}</div>` : '';
  let pdfHTML = '';
  if (it.pdf) {
    pdfHTML = `<a class="pdf-btn" href="${esc(it.pdf)}" target="_blank" rel="noopener" download>
      <span class="pdf-ic">📄</span> ${esc(it.pdfLabel || 'Ouvrir le document PDF')}</a>
      <p class="pdf-hint">Touchez le bouton : le PDF s'ouvre directement (aucune connexion externe nécessaire).</p>`;
  }
  let pagesHTML = '';
  if (it.pagesDir && it.nbPages) {
    let imgs = '';
    for (let p = 1; p <= it.nbPages; p++) imgs += pageFrame(it, p);
    pagesHTML = `<section class="pdf-viewer" aria-labelledby="pdf-pages-title">
      <h3 id="pdf-pages-title">Contenu du document — lisible directement</h3>
      <div class="pdf-pages">${imgs}</div>
    </section>`;
  }
  view.innerHTML = `
    <div class="detail ${s.red ? 'red-t' : ''}${isLesson ? ' lesson-detail' : ''}">
      <h2>${esc(it.titre)}</h2>
      <div class="meta">${esc(it.classe || '')}${it.duree ? ' · ' + esc(it.duree) : ''}${bar ? ' · ' + bar : ''}</div>
      ${pdfHTML}
      ${pagesHTML}
      ${it.contenu ? contentHTML(it.contenu) : ''}
      ${exoHTML}
      ${solHTML}
    </div>`;
}

backBtn.addEventListener('click', () => {
  if (state.item !== null) { state.item = null; renderList(); }
  else if (state.cat && state.subject) { renderCat(); }
  else { renderHome(); }
});

renderHome();

/* ===== Application Collège & Lycée — Maths / Physique-Chimie ===== */
const $ = sel => document.querySelector(sel);
const view = $('#view');
const backBtn = $('#backBtn');

const state = { subject: null, cat: null, level: 'college', item: null };

const SUBJECTS = {
  math: { name: 'MATHÉMATIQUES', data: 'MATH_DATA', cls: 'math', red: false },
  pc: { name: 'PHYSIQUE-CHIMIE', data: 'PC_DATA', cls: 'pc', red: true }
};
const CATS = [
  { id: 'lecons', label: 'Leçons', icon: '📘', desc: 'Cours et formules' },
  { id: 'exos', label: 'Exercices', icon: '✏️', desc: 'Avec corrigés' },
  { id: 'sujets', label: 'Sujets types', icon: '📑', desc: 'Devoirs surveillés' },
  { id: 'bepc', label: 'Sujets BEPC', icon: '🎓', desc: '3e — collège' },
  { id: 'bacc', label: 'Sujets Bacc', icon: '🎓', desc: 'Terminale — lycée' }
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
    </div>
    <div class="cats">
      ${CATS.map(c => `
        <button class="cat" data-cat="${c.id}">
          <div class="ic">${c.icon}</div><b>${c.label}</b><small>${c.desc}</small>
        </button>`).join('')}
    </div>`;
  view.querySelectorAll('.subject-card').forEach(b => b.addEventListener('click', () => { state.subject = b.dataset.s; renderCat(); }));
  view.querySelectorAll('.cat').forEach(b => b.addEventListener('click', () => {
    const cat = CATS.find(c => c.id === b.dataset.cat);
    view.innerHTML = `<div class="page-title">Quel contenu pour « ${cat.label} » ?</div>
      <div class="page-sub">Choisissez la matière.</div>
      <div class="subjects">${Object.entries(SUBJECTS).map(([k, s]) => `
        <button class="subject-card ${s.cls}" data-s="${k}">
          <div class="icon">${k === 'math' ? '📐' : '⚛️'}</div>
          <h3>${s.name}</h3><p>${cat.label} — ${cat.desc}</p>
        </button>`).join('')}
      </div>`;
    view.querySelectorAll('.subject-card').forEach(b => b.addEventListener('click', () => { state.subject = b.dataset.s; state.cat = cat.id; renderList(); }));
  }));
}

function renderCat() {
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
  return state.level;
}

function renderList() {
  const s = SUBJECTS[state.subject];
  const data = window[s.data][levelForCat()][state.cat];
  backBtn.classList.remove('hidden');
  const labels = { lecons: 'Leçons', exos: 'Exercices', sujets: 'Sujets types', bepc: 'Sujets BEPC', bacc: 'Sujets Bacc' };
  let levelSeg = '';
  if (!['bepc', 'bacc'].includes(state.cat)) {
    levelSeg = `<div class="segbar ${s.red ? 'red' : ''}">
      <button class="seg ${state.level === 'college' ? 'active' : ''}" data-l="college">Collège (6e–3e)</button>
      <button class="seg ${state.level === 'lycee' ? 'active' : ''}" data-l="lycee">Lycée (2nde–Tle)</button>
    </div>`;
  }
  const sub = state.cat === 'bepc' ? 'Troisième — BEPC' : state.cat === 'bacc' ? 'Terminale — Baccalauréat' : '';
  view.innerHTML = `
    <div class="page-title">${s.name} · ${labels[state.cat]}</div>
    <div class="page-sub">${sub || (state.level === 'college' ? 'Niveau collège' : 'Niveau lycée')}</div>
    ${levelSeg}
    <div class="list">
      ${data.map((it, i) => `
        <button class="item ${s.cls}-b" data-i="${i}">
          <div><div class="t">${esc(it.titre)}</div><div class="c">${esc(it.classe || '')}</div></div>
          <span class="arrow">›</span>
        </button>`).join('')}
    </div>`;
  view.querySelectorAll('.seg').forEach(b => b.addEventListener('click', () => {
    state.level = b.dataset.l; renderList();
  }));
  view.querySelectorAll('.item').forEach(b => b.addEventListener('click', () => { state.item = +b.dataset.i; renderDetail(); }));
}

function renderDetail() {
  const s = SUBJECTS[state.subject];
  const it = window[s.data][levelForCat()][state.cat][state.item];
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
  view.innerHTML = `
    <div class="detail ${s.red ? 'red-t' : ''}">
      <h2>${esc(it.titre)}</h2>
      <div class="meta">${esc(it.classe || '')}${it.duree ? ' · ' + esc(it.duree) : ''}${bar ? ' · ' + bar : ''}</div>
      ${it.contenu ? contentHTML(it.contenu) : ''}
      ${exoHTML}
      ${solHTML}
    </div>`;
}

backBtn.addEventListener('click', () => {
  if (state.item !== null) { state.item = null; renderList(); }
  else if (state.cat) { renderCat(); }
  else { renderHome(); }
});

renderHome();

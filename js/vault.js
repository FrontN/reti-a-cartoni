/* Front’N — interfaccia «vault»: esplora file, nota aperta, collegamenti, grafo locale e vista grafo.
   Usa i dati di engine.js (ANIMS, mountScene...) e di app.js (ORDER, CATS, CAT_INFO, dayKey, ricerca). */
(function(){
const $ = id => document.getElementById(id);
const norm = t => (t || '').toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const esc = t => (t || '').toString().replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const col = c => (CAT_INFO[c] && CAT_INFO[c].c) || '#5236E0';
const mem = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('rac-v-' + k) || 'null'); localStorage.setItem('rac-v-' + k, JSON.stringify(v)); } catch(e) { return null; } };
const NOTE = ANIMS;
const PER_ID = Object.fromEntries(NOTE.map(a => [a.id, a]));
const AREE = CATS.concat([...new Set(NOTE.map(a => a.cat))].filter(c => !CATS.includes(c))).filter(c => NOTE.some(a => a.cat === c));

/* ------------------------------------------------------------------ collegamenti
   Una nota A è collegata a una nota B quando nel testo di A compare il titolo di B (o la sua prima parte,
   prima di «:», «—», «(»...). Più i collegamenti scritti a mano nel campo links:[...] di una nota.
   I titoli troppo comuni (presenti in più di 45 note) non contano, per non collegare tutto con tutto. */
const piatto = t => ' ' + norm(t).replace(/<[^>]+>/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
const TESTO = {};
NOTE.forEach(a => {
  let t = [a.title, a.summary, a.start || '', a.body || ''].join(' ');
  if (Array.isArray(a.steps)) t += ' ' + a.steps.map(f => { try { return String(f).replace(/s\.(say|kind|sub)\([^)]*\)/g, ''); } catch(e) { return ''; } }).join(' ');
  TESTO[a.id] = piatto(t);
});
const PAROLE_VUOTE = new Set(['comandi','esercizi','exercices','glossaire','quiz','programma','la','il','le','les','des','une','con','per','come','che','cosa','dal','del','della']);
const termini = {};
NOTE.forEach(a => {
  const pezzi = [a.title, a.title.split(/[:—–(·,«»"]/)[0]];
  termini[a.id] = [...new Set(pezzi.map(p => piatto(p).trim()).filter(t => {
    if (!t || PAROLE_VUOTE.has(t)) return false;
    const acronimo = /^[A-Z0-9]{3,6}$/.test(a.title.split(/[:—–(·,]/)[0].trim());
    return t.length >= 4 || acronimo;
  }))];
});
const freq = {};
Object.values(termini).flat().forEach(t => { if (freq[t] === undefined) freq[t] = NOTE.reduce((n, b) => n + (TESTO[b.id].includes(' ' + t + ' ') ? 1 : 0), 0); });
const OUT = {}, IN = {};
NOTE.forEach(a => { OUT[a.id] = new Set(); IN[a.id] = new Set(); });
NOTE.forEach(a => {
  const trovati = [];
  NOTE.forEach(b => {
    if (a === b) return;
    // le note delle funzioni Python (get(), system(), machine()…) hanno nomi comuni: le collega solo chi parla di programmazione
    if (b.cat === 'Programmazione' && /\(\)$/.test(b.title) && !['Programmazione', 'Algoritmi'].includes(a.cat)) return;
    const t = termini[b.id].filter(x => freq[x] <= 45).find(x => TESTO[a.id].includes(' ' + x + ' '));
    if (t) trovati.push([b.id, t.length]);
  });
  trovati.sort((x, y) => y[1] - x[1]).slice(0, 10).forEach(([id]) => OUT[a.id].add(id));
  (a.links || []).forEach(id => { if (PER_ID[id] && id !== a.id) OUT[a.id].add(id); });
});
NOTE.forEach(a => OUT[a.id].forEach(b => IN[b].add(a.id)));
const ARCHI = [];
NOTE.forEach(a => OUT[a.id].forEach(b => { if (!(OUT[b].has(a.id) && b < a.id)) ARCHI.push([a.id, b]); }));
const grado = id => OUT[id].size + IN[id].size;

/* ------------------------------------------------------------------ esplora file */
const chiuse = new Set(mem('chiuse') || AREE.slice(1));
let attuale = null;
function albero(){
  const f = norm($('filtro').value.trim());
  $('index').innerHTML = AREE.map(cat => {
    const lista = NOTE.filter(a => a.cat === cat && (!f || norm(a.title + ' ' + a.summary).includes(f)));
    if (!lista.length) return '';
    const chiusa = !f && chiuse.has(cat) && !(attuale && PER_ID[attuale].cat === cat);
    return `<div class="cart${chiusa ? ' chiusa' : ''}" data-cat="${esc(cat)}"><button data-cart="${esc(cat)}"><span class="fr">▾</span><span class="pt" style="background:${col(cat)}"></span>${esc(cat)}<span class="n">${lista.length}</span></button><ul>` +
      lista.map(a => `<li><button data-id="${a.id}" title="${esc(a.summary)}" aria-current="${a.id === attuale}">${esc(a.title)}</button></li>`).join('') + '</ul></div>';
  }).join('') || '<p class="hint">Nessuna nota con questo nome.</p>';
  const cur = $('index').querySelector('[aria-current="true"]');
  if (cur) cur.scrollIntoView({block:'nearest'});
}
$('index').addEventListener('click', e => {
  const n = e.target.closest('button[data-id]');
  if (n) { apri(n.dataset.id); if (matchMedia('(max-width:720px)').matches) $('ob').classList.add('senza-lato'); return; }
  const c = e.target.closest('button[data-cart]');
  if (c) { const k = c.dataset.cart; chiuse.has(k) ? chiuse.delete(k) : chiuse.add(k); mem('chiuse', [...chiuse]); c.parentElement.classList.toggle('chiusa'); }
});
$('filtro').addEventListener('input', albero);
$('conta-note').textContent = NOTE.length + ' note · ' + ARCHI.length + ' collegamenti';

/* ------------------------------------------------------------------ nota aperta */
let distruggi = null;
const storia = [];
function voce(id){ const a = PER_ID[id]; return `<li><button data-vai="${id}"><span class="pt" style="background:${col(a.cat)}"></span>${esc(a.title)}</button></li>`; }
function apri(id, indietro){
  const a = PER_ID[id] || NOTE[0];
  if (distruggi) { try { distruggi(); } catch(e) {} distruggi = null; }
  if (!indietro && attuale && attuale !== a.id) storia.push(attuale);
  attuale = a.id;
  $('t-indietro').hidden = false; $('barra').classList.remove('in-copertina'); $('ob').classList.remove('logo-su');
  const p = $('player');
  const passi = Array.isArray(a.steps) ? a.steps.length : null;
  p.innerHTML = `<h2>${esc(a.title)}</h2>
    <dl class="proprieta"><dt>Area</dt><dd><span class="etichetta" style="background:${col(a.cat)}22;color:${col(a.cat)}">${esc(a.cat)}</span></dd>
    <dt>In breve</dt><dd>${esc(a.summary)}</dd>${a.created ? `<dt>Creata</dt><dd>${esc(a.created)}</dd>` : ''}${passi ? `<dt>Passi</dt><dd>${passi}</dd>` : ''}
    <dt>Collegamenti</dt><dd>${IN[a.id].size} in entrata · ${OUT[a.id].size} in uscita</dd></dl>
    <div class="stage"></div>
    ${OUT[a.id].size ? `<p class="inline-links"><b>Vedi anche:</b> ${[...OUT[a.id]].map(b => `<button class="link-int" data-vai="${b}">[[${esc(PER_ID[b].title)}]]</button>`).join(' · ')}</p>` : ''}`;
  distruggi = (a.mount || mountScene)(p.querySelector('.stage'), a);
  $('crumb').innerHTML = `${esc(a.cat)} / <b>${esc(a.title)}</b>`;
  $('in').innerHTML = [...IN[a.id]].map(voce).join('') || '<li class="vuoto">Nessuna nota rimanda qui.</li>';
  $('out').innerHTML = [...OUT[a.id]].map(voce).join('') || '<li class="vuoto">Nessun collegamento trovato.</li>';
  $('sotto').innerHTML = (IN[a.id].size ? `<h3>Collegamenti in entrata</h3><ul>${[...IN[a.id]].map(voce).join('')}</ul>` : '');
  albero(); grafoLocale();
  document.title = a.title + ' · Front’N Studio';
  try { history.replaceState(null, '', '#' + a.id); } catch(e) {}
  $('scorri').scrollTop = 0;
}
document.addEventListener('click', e => { const v = e.target.closest('[data-vai]'); if (v) { e.preventDefault(); apri(v.dataset.vai); } });
$('t-indietro').onclick = () => { const id = storia.pop(); if (id) apri(id, true); else casa(); };

/* ------------------------------------------------------------------ copertina */
function casa(){
  if (distruggi) { try { distruggi(); } catch(e) {} distruggi = null; }
  attuale = null; storia.length = 0; albero();
  $('t-indietro').hidden = true; $('barra').classList.add('in-copertina');
  $('player').innerHTML = `<div class="home">
    <h1 class="insegna"><img src="img/logo.svg?v=20261228-5" alt="Front’N" width="230" height="61"></h1>
    <p class="motto" lang="en">bringing the web to the forefront</p>
    <button class="scene" id="hero-scene"></button>
    <h3>Le aree</h3>
    <div class="aree">${AREE.map(c => { const l = NOTE.filter(a => a.cat === c); return `<button data-vai="${l[0].id}"><b><span class="pt" style="background:${col(c)}"></span>${esc(c)}</b><span>${l.length} note · ${esc((CAT_INFO[c] || {}).ex || '')}</span></button>`; }).join('')}</div>
  </div>`;
  $('crumb').innerHTML = '';
  $('in').innerHTML = $('out').innerHTML = '<li class="vuoto">Apri una nota.</li>';
  $('sotto').innerHTML = '';
  scenaCasa(); grafoLocale(); logoInBarra();
  document.title = 'Front’N Studio';
  try { history.replaceState(null, '', location.pathname + location.search); } catch(e) {}
}
/* quando il logo grande esce dalla vista, ne compare uno piccolo nella barra in alto */
function logoInBarra(){
  const img = document.querySelector('.home .insegna img');
  $('ob').classList.toggle('logo-su', !!img && img.getBoundingClientRect().bottom <= $('scorri').getBoundingClientRect().top + 4);
}
$('scorri').addEventListener('scroll', logoInBarra, {passive:true});
addEventListener('resize', logoInBarra);
document.querySelectorAll('.logino').forEach(b => b.onclick = () => $('scorri').scrollTo({top:0, behavior:reduce ? 'auto' : 'smooth'}));

/* la scena in copertina: una nota a caso fra quelle animate, che cambia ogni mezzo minuto; il clic apre quella nota */
const SCENE = NOTE.filter(a => a.actors && a.actors.length > 1);
let mazzo = [], cambio = null;
function pesca(){
  if (!mazzo.length) {
    const prima = $('hero-scene').dataset.vai;
    mazzo = SCENE.filter(a => a.id !== prima);
    for (let i = mazzo.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [mazzo[i], mazzo[j]] = [mazzo[j], mazzo[i]]; }
  }
  return mazzo.pop();
}
function scenaCasa(){
  const box = $('hero-scene');
  disegnaScena(box, pesca());
  clearInterval(cambio);
  cambio = setInterval(() => {
    if (!document.body.contains(box)) { clearInterval(cambio); return; }
    if (document.hidden || box.matches(':focus-visible')) return;
    box.classList.add('cambia');
    setTimeout(() => { disegnaScena(box, pesca()); box.classList.remove('cambia'); }, 300);
  }, 30000);
}
function disegnaScena(box, n){
  const xs = n.actors.map(a => a.x);
  let svg = '<svg viewBox="0 30 680 280" aria-hidden="true">';
  (n.zones || []).forEach(z => { svg += `<rect x="${z.x}" y="40" width="${z.w}" height="262" rx="12" fill="none" stroke="${z.color}" stroke-width="1.2" stroke-dasharray="6 5"/><text class="ts" x="${z.x + 14}" y="62">${z.label}</text>`; });
  svg += `<line x1="${Math.min(...xs)}" y1="258" x2="${Math.max(...xs)}" y2="258" stroke="#888780" stroke-width="3" stroke-linecap="round"/>`;
  n.actors.forEach((a, k) => { svg += `<g class="bob d${k % 4}">${DRAW[a.type](a)}</g><text class="th" x="${a.x}" y="286" text-anchor="middle">${a.name}</text>`; });
  svg += '<g class="hero-pkt"><rect x="-20" y="-14" width="40" height="28" rx="4" fill="#FAC775" stroke="#854F0B" stroke-width="1.5"/><path d="M-20 -12 L0 3 L20 -12" fill="none" stroke="#854F0B" stroke-width="1.5"/><circle cx="-7" cy="6" r="2.5" fill="#412402"/><circle cx="7" cy="6" r="2.5" fill="#412402"/><path d="M-4 10 Q0 13 4 10" fill="none" stroke="#412402" stroke-width="1.5" stroke-linecap="round"/></g></svg>';
  box.innerHTML = svg + `<span class="titolo">${esc(n.title)}</span>`;
  box.dataset.vai = n.id;
  box.setAttribute('aria-label', 'Apri la nota: ' + n.title);
  const pkt = box.querySelector('.hero-pkt'), metti = (x, y) => pkt.setAttribute('transform', `translate(${x},${y})`);
  /* la busta va da un personaggio all'altro e torna indietro */
  const giro = xs.slice().sort((a, b) => a - b), tappe = giro.concat(giro.slice(1, -1).reverse());
  metti(giro[0], 240);
  if (reduce) return;
  const t0 = performance.now(), DUR = 1900;
  requestAnimationFrame(function f(now){
    if (!document.body.contains(pkt)) return;
    const t = Math.max(0, now - t0) / DUR, i = Math.floor(t) % tappe.length, k = Math.min((t % 1) / .75, 1), e = k < .5 ? 2*k*k : 1 - Math.pow(-2*k + 2, 2) / 2;
    const da = tappe[i], a = tappe[(i + 1) % tappe.length];
    metti(da + (a - da) * e, 240 - Math.sin(k * Math.PI) * 34);
    requestAnimationFrame(f);
  });
}

/* ------------------------------------------------------------------ grafo locale (nota + vicini) */
function grafoLocale(){
  const c = $('mini'); if (!c || !c.offsetParent) return;
  const dpr = devicePixelRatio || 1, W = c.clientWidth, H = c.clientHeight;
  c.width = W * dpr; c.height = H * dpr;
  const g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
  if (!attuale) { g.fillStyle = '#615C78'; g.font = '13px sans-serif'; g.textAlign = 'center'; g.fillText('Apri una nota per vedere i suoi collegamenti', W / 2, H / 2); c._nodi = []; return; }
  const vicini = [...new Set([...OUT[attuale], ...IN[attuale]])].slice(0, 16);
  const nodi = [{id:attuale, x:W / 2, y:H / 2}].concat(vicini.map((id, k) => { const t = k / vicini.length * Math.PI * 2 - Math.PI / 2, r = Math.min(W, H) * .36; return {id, x:W / 2 + Math.cos(t) * r, y:H / 2 + Math.sin(t) * r}; }));
  g.strokeStyle = '#C3BCE2'; g.lineWidth = 1;
  nodi.slice(1).forEach(n => { g.beginPath(); g.moveTo(W / 2, H / 2); g.lineTo(n.x, n.y); g.stroke(); });
  nodi.forEach((n, k) => {
    g.beginPath(); g.arc(n.x, n.y, k ? 5 : 8, 0, Math.PI * 2); g.fillStyle = col(PER_ID[n.id].cat); g.fill();
    if (!k) { g.lineWidth = 2.5; g.strokeStyle = '#1C1640'; g.stroke(); g.lineWidth = 1; g.strokeStyle = '#C3BCE2'; }
  });
  g.fillStyle = '#1C1640'; g.font = '11px sans-serif'; g.textAlign = 'center';
  const tutte = nodi.length <= 9;
  nodi.forEach((n, k) => { if (k && !tutte) return; const t = PER_ID[n.id].title; g.fillText(t.length > 22 ? t.slice(0, 21) + '…' : t, n.x, n.y + (k ? 16 : 22)); });
  if (!tutte) { g.fillStyle = '#615C78'; g.fillText('Passa sopra o tocca un pallino', W / 2, H - 8); }
  c._nodi = nodi;
}
$('mini').addEventListener('mousemove', e => {
  const c = $('mini'), r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  const n = (c._nodi || []).find(n => Math.hypot(n.x - x, n.y - y) < 12);
  c.title = n ? PER_ID[n.id].title : 'Apri la vista grafo';
});
$('mini').addEventListener('click', e => {
  const c = $('mini'), r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  const n = (c._nodi || []).find(n => Math.hypot(n.x - x, n.y - y) < 12);
  if (n && n.id !== attuale) apri(n.id); else if (!n) apriGrafo();
});
/* si ridisegna quando cambia la sua larghezza (finestra, zoom, barra aperta o chiusa), così non viene stirato */
if (window.ResizeObserver) { let largo = 0; new ResizeObserver(() => { const w = $('mini').clientWidth; if (w && w !== largo) { largo = w; grafoLocale(); } }).observe($('mini')); }
addEventListener('resize', grafoLocale);

/* ------------------------------------------------------------------ vista grafo (tutte le note) */
let POS = null, vista = {x:0, y:0, k:1}, nascoste = new Set(), sopra = null, evid = '';
function layout(){
  if (POS) return;
  const N = NOTE.length, idx = Object.fromEntries(NOTE.map((a, i) => [a.id, i]));
  const x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N);
  NOTE.forEach((a, i) => { const t = AREE.indexOf(a.cat) / AREE.length * Math.PI * 2, r = 260 + (i % 7) * 18; x[i] = Math.cos(t) * r + (Math.random() - .5) * 80; y[i] = Math.sin(t) * r + (Math.random() - .5) * 80; });
  const E = ARCHI.map(([a, b]) => [idx[a], idx[b]]);
  for (let it = 0; it < 260; it++){
    const temp = 1 - it / 260;
    for (let i = 0; i < N; i++){ for (let j = i + 1; j < N; j++){
      let dx = x[i] - x[j], dy = y[i] - y[j], d2 = dx * dx + dy * dy + .01;
      if (d2 > 90000) continue;
      const f = 900 / d2; vx[i] += dx * f; vy[i] += dy * f; vx[j] -= dx * f; vy[j] -= dy * f;
    } }
    E.forEach(([i, j]) => { const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.sqrt(dx * dx + dy * dy) + .01, f = (d - 60) * .02; vx[i] += dx / d * f; vy[i] += dy / d * f; vx[j] -= dx / d * f; vy[j] -= dy / d * f; });
    for (let i = 0; i < N; i++){ vx[i] -= x[i] * .004; vy[i] -= y[i] * .004; const m = 12 * temp + .5, v = Math.hypot(vx[i], vy[i]); if (v > m) { vx[i] *= m / v; vy[i] *= m / v; } x[i] += vx[i]; y[i] += vy[i]; vx[i] *= .5; vy[i] *= .5; }
  }
  POS = {}; NOTE.forEach((a, i) => POS[a.id] = {x:x[i], y:y[i]});
}
function disegnaGrafo(){
  const c = $('g-tela'), dpr = devicePixelRatio || 1, W = c.clientWidth, H = c.clientHeight;
  if (c.width !== W * dpr) { c.width = W * dpr; c.height = H * dpr; }
  const g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
  const P = id => ({x:W / 2 + (POS[id].x + vista.x) * vista.k, y:H / 2 + (POS[id].y + vista.y) * vista.k});
  const vis = id => !nascoste.has(PER_ID[id].cat);
  const vicini = sopra ? new Set([sopra, ...OUT[sopra], ...IN[sopra]]) : null;
  const trova = evid ? new Set(NOTE.filter(a => norm(a.title).includes(evid)).map(a => a.id)) : null;
  ARCHI.forEach(([a, b]) => {
    if (!vis(a) || !vis(b)) return;
    const acceso = vicini && vicini.has(a) && vicini.has(b) && (a === sopra || b === sopra);
    g.strokeStyle = acceso ? '#5236E0' : (vicini || trova ? 'rgba(150,142,190,.18)' : 'rgba(150,142,190,.45)');
    g.lineWidth = acceso ? 1.6 : .8;
    const p = P(a), q = P(b); g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke();
  });
  NOTE.forEach(a => {
    if (!vis(a.id)) return;
    const p = P(a.id), r = (2.5 + Math.sqrt(grado(a.id)) * 1.3) * Math.max(.7, Math.min(vista.k, 2));
    const spento = (vicini && !vicini.has(a.id)) || (trova && !trova.has(a.id));
    g.globalAlpha = spento ? .2 : 1;
    g.beginPath(); g.arc(p.x, p.y, r, 0, Math.PI * 2); g.fillStyle = col(a.cat); g.fill();
    if (a.id === attuale) { g.lineWidth = 2; g.strokeStyle = '#1C1640'; g.stroke(); }
    const etichetta = (vicini && vicini.has(a.id)) || (trova && trova.has(a.id)) || vista.k > 1.6 || (vista.k > .9 && grado(a.id) >= 8);
    if (etichetta && !spento) { g.fillStyle = '#1C1640'; g.font = (a.id === sopra ? 'bold ' : '') + '11.5px sans-serif'; g.textAlign = 'center'; g.fillText(a.title.length > 28 ? a.title.slice(0, 27) + '…' : a.title, p.x, p.y + r + 12); }
    g.globalAlpha = 1;
  });
}
function nodoA(mx, my){
  const c = $('g-tela'), W = c.clientWidth, H = c.clientHeight;
  let best = null, bd = 14;
  NOTE.forEach(a => { if (nascoste.has(a.cat)) return; const x = W / 2 + (POS[a.id].x + vista.x) * vista.k, y = H / 2 + (POS[a.id].y + vista.y) * vista.k, d = Math.hypot(x - mx, y - my); if (d < bd) { bd = d; best = a.id; } });
  return best;
}
function apriGrafo(){
  $('grafo').hidden = false;
  requestAnimationFrame(() => {
    layout();
    if (attuale && POS[attuale]) { vista.x = -POS[attuale].x; vista.y = -POS[attuale].y; vista.k = 1.2; }
    else { const W = $('g-tela').clientWidth, H = $('g-tela').clientHeight; vista = {x:0, y:0, k:Math.min(W, H) / 900}; }
    $('g-leg').innerHTML = AREE.map(c => `<label><input type="checkbox" data-area="${esc(c)}" ${nascoste.has(c) ? '' : 'checked'}><i style="background:${col(c)}"></i>${esc(c)}</label>`).join('');
    disegnaGrafo();
  });
}
const chiudiGrafo = () => { $('grafo').hidden = true; };
(function(){
  const c = $('g-tela'); let tira = null;
  c.addEventListener('pointerdown', e => { tira = {x:e.clientX, y:e.clientY, vx:vista.x, vy:vista.y, mosso:false}; c.setPointerCapture(e.pointerId); });
  c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    if (tira) { const dx = e.clientX - tira.x, dy = e.clientY - tira.y; if (Math.abs(dx) + Math.abs(dy) > 3) tira.mosso = true; vista.x = tira.vx + dx / vista.k; vista.y = tira.vy + dy / vista.k; disegnaGrafo(); return; }
    const n = nodoA(e.clientX - r.left, e.clientY - r.top);
    if (n !== sopra) { sopra = n; c.style.cursor = n ? 'pointer' : 'grab'; disegnaGrafo(); }
  });
  c.addEventListener('pointerup', e => {
    const r = c.getBoundingClientRect();
    if (tira && !tira.mosso) { const n = nodoA(e.clientX - r.left, e.clientY - r.top); if (n) { chiudiGrafo(); apri(n); } }
    tira = null;
  });
  c.addEventListener('wheel', e => { e.preventDefault(); const f = e.deltaY < 0 ? 1.12 : 1 / 1.12; vista.k = Math.max(.2, Math.min(5, vista.k * f)); disegnaGrafo(); }, {passive:false});
  let pinza = null;
  c.addEventListener('touchstart', e => { if (e.touches.length === 2) pinza = {d:Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY), k:vista.k}; }, {passive:true});
  c.addEventListener('touchmove', e => { if (pinza && e.touches.length === 2) { const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); vista.k = Math.max(.2, Math.min(5, pinza.k * d / pinza.d)); disegnaGrafo(); } }, {passive:true});
  c.addEventListener('touchend', () => { pinza = null; });
  $('g-leg').addEventListener('change', e => { const a = e.target.dataset.area; if (!a) return; e.target.checked ? nascoste.delete(a) : nascoste.add(a); disegnaGrafo(); });
  $('g-cerca').addEventListener('input', e => { evid = norm(e.target.value.trim()); disegnaGrafo(); });
  $('g-chiudi').onclick = chiudiGrafo;
  addEventListener('resize', () => { if (!$('grafo').hidden) disegnaGrafo(); });
})();

/* ------------------------------------------------------------------ cerca (Ctrl+K) */
function apriCerca(){ $('cerca').hidden = false; const i = $('landing-search'); i.value = ''; i.dispatchEvent(new Event('input')); setTimeout(() => i.focus(), 0); }
window.chiudiCerca = () => { $('cerca').hidden = true; };
$('cerca').addEventListener('click', e => { if (e.target === $('cerca')) chiudiCerca(); });
window.showApp = id => { chiudiCerca(); chiudiGrafo(); apri(id); };

/* ------------------------------------------------------------------ barra delle icone e tasti */
$('r-lato').onclick = () => $('ob').classList.toggle('senza-lato');
$('r-cerca').onclick = apriCerca;
$('r-grafo').onclick = apriGrafo;
$('t-grafo').onclick = apriGrafo;
$('r-casa').onclick = casa;
$('r-caso').onclick = () => apri(NOTE[Math.floor(Math.random() * NOTE.length)].id);
document.addEventListener('keydown', e => {
  const mod = e.ctrlKey || e.metaKey;
  if (mod && (e.key === 'k' || e.key === 'o')) { e.preventDefault(); apriCerca(); }
  else if (mod && e.key === 'g') { e.preventDefault(); apriGrafo(); }
  else if (e.key === 'Escape') { if (!$('cerca').hidden) chiudiCerca(); else if (!$('grafo').hidden) chiudiGrafo(); }
});
if (matchMedia('(max-width:720px)').matches) $('ob').classList.add('senza-lato');

/* ------------------------------------------------------------------ avvio */
const inizio = (location.hash || '').slice(1);
if (PER_ID[inizio]) apri(inizio); else casa();

/* il telefono può tenere in memoria una copia vecchia del sito: all'apertura, e quando si torna sulla scheda,
   si guarda se online c'è una versione nuova e in quel caso si ricarica (una volta sola per versione) */
const VERS = (document.querySelector('script[src*="vault.js"]').src.match(/v=([\w-]+)/) || [])[1];
async function aggiorna(){
  if (document.hidden || !location.protocol.startsWith('http')) return;
  try {
    const r = await fetch(location.pathname, {cache:'no-store'}); if (!r.ok) return;
    const v = ((await r.text()).match(/vault\.js\?v=([\w-]+)/) || [])[1];
    if (!v || v === VERS || sessionStorage.getItem('rac-vers') === v) return;
    sessionStorage.setItem('rac-vers', v);
    await fetch(location.pathname + location.search, {cache:'reload'});
    location.reload();
  } catch(e) {}
}
aggiorna();
document.addEventListener('visibilitychange', aggiorna);
addEventListener('hashchange', () => { const id = (location.hash || '').slice(1); if (PER_ID[id] && id !== attuale) apri(id); });
})();

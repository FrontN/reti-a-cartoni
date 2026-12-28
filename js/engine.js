/* Front’N — motore condiviso: grafica, audio, voci, mountScene e animazioni generiche */
const ANIMS = [];


const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const COL = {
  ARP:'#CECBF6', ping:'#FAC775', ok:'#9FE1CB', tcp:'#F5C4B3', dns:'#B5D4F4', tls:'#F4C0D1', enc:'#D3D1C7', drop:'#F7C1C1', dhcp:'#C0DD97', udp:'#B5D4F4', att:'#F0997B', turn:'#EEEDFE'
};
const LEG = {
  udp:'Pacchetto UDP', att:'Traffico malevolo', turn:'Turno o compito',
  ARP:'Richiesta ARP', ping:'Ping, richiesta o dati', ok:'Risposta', tcp:'Connessione TCP', dns:'Domanda DNS', tls:'Saluto TLS', enc:'Dati cifrati', drop:'Pacchetto scartato', dhcp:'Messaggio DHCP a tutti (broadcast)'
};
const PAL = {
  blue:{body:'#378ADD',screen:'#E6F1FB',ink:'#042C53',base:'#185FA5'},
  teal:{body:'#1D9E75',screen:'#E1F5EE',ink:'#04342C',base:'#0F6E56'},
  purple:{body:'#7F77DD',screen:'#EEEDFE',ink:'#26215C',base:'#534AB7'},
  gray:{body:'#888780',screen:'#D3D1C7',ink:'#2C2C2A',base:'#5F5E5A'},
  coral:{body:'#D85A30',screen:'#FAECE7',ink:'#4A1B0C',base:'#993C1D'},
  amber:{body:'#BA7517',screen:'#FAEEDA',ink:'#412402',base:'#854F0B'},
  pink:{body:'#D4537E',screen:'#FBEAF0',ink:'#4B1528',base:'#993556'}
};

function face(x, y, ink, sleep, mask){
  if (mask) return `<rect x="${x-24}" y="${y-7}" width="48" height="14" rx="7" fill="#2C2C2A"/>
<circle cx="${x-12}" cy="${y}" r="4.5" fill="#fff"/><circle cx="${x+12}" cy="${y}" r="4.5" fill="#fff"/>
<circle cx="${x-11}" cy="${y+1}" r="2.2" fill="${ink}"/><circle cx="${x+13}" cy="${y+1}" r="2.2" fill="${ink}"/>
<path d="M${x-8} ${y+14} Q${x+2} ${y+18} ${x+9} ${y+11}" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>`;
  if (sleep) return `<path d="M${x-16} ${y} h8 M${x+8} ${y} h8" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>
<path d="M${x-5} ${y+12} h10" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>`;
  return `<circle cx="${x-12}" cy="${y}" r="4" fill="${ink}"/><circle cx="${x+12}" cy="${y}" r="4" fill="${ink}"/>
<circle cx="${x-10}" cy="${y-2}" r="1.3" fill="#fff"/><circle cx="${x+14}" cy="${y-2}" r="1.3" fill="#fff"/>
<path d="M${x-8} ${y+11} Q${x} ${y+18} ${x+8} ${y+11}" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>`;
}
function drawComputer(a){
  const x = a.x, c = PAL[a.sleep ? 'gray' : (a.color || 'blue')];
  let s = `<rect x="${x-40}" y="168" width="80" height="58" rx="10" fill="${c.body}"/>
<rect x="${x-32}" y="176" width="64" height="42" rx="6" fill="${c.screen}"/>${face(x,193,c.ink,a.sleep,a.mask)}`;
  if (!a.sleep && !a.mask) s += `<circle cx="${x-20}" cy="203" r="3" fill="#F4C0D1"/><circle cx="${x+20}" cy="203" r="3" fill="#F4C0D1"/>`;
  s += `<rect x="${x-6}" y="226" width="12" height="14" fill="${c.base}"/><rect x="${x-22}" y="240" width="44" height="8" rx="4" fill="${c.base}"/>`;
  if (a.sleep) s += `<text class="th zz" x="${x+34}" y="166">z</text><text class="th zz d1" x="${x+44}" y="152">z</text>`;
  return s;
}
function drawServer(a){
  const x = a.x, c = PAL[a.color || 'teal'];
  let s = `<rect x="${x-34}" y="146" width="68" height="102" rx="10" fill="${c.body}"/>
<rect x="${x-26}" y="154" width="52" height="40" rx="6" fill="${c.screen}"/>${face(x,170,c.ink,false,a.mask)}`;
  [204,218,232].forEach(y => { s += `<rect x="${x-24}" y="${y}" width="48" height="7" rx="3" fill="${c.base}"/><circle cx="${x+17}" cy="${y+3.5}" r="2" fill="#97C459"/>`; });
  return s;
}
function drawRouter(a){
  const d = a.x - 340;
  const X = n => n + d;
  return `<line x1="${X(318)}" y1="200" x2="${X(310)}" y2="172" stroke="#5F5E5A" stroke-width="4" stroke-linecap="round"/>
<line x1="${X(362)}" y1="200" x2="${X(370)}" y2="172" stroke="#5F5E5A" stroke-width="4" stroke-linecap="round"/>
<circle cx="${X(310)}" cy="170" r="5" fill="#EF9F27"/><circle cx="${X(370)}" cy="170" r="5" fill="#EF9F27"/>
<rect x="${X(290)}" y="198" width="100" height="50" rx="12" fill="#EF9F27"/>
<path d="M${X(312)} 186 Q${X(340)} 172 ${X(368)} 186 L${X(368)} 192 L${X(312)} 192 Z" fill="#993C1D"/><rect x="${X(306)}" y="190" width="68" height="6" rx="3" fill="#712B13"/>
<circle cx="${X(326)}" cy="216" r="4.5" fill="#412402"/><circle cx="${X(354)}" cy="216" r="4.5" fill="#412402"/>
<circle cx="${X(328)}" cy="214" r="1.4" fill="#fff"/><circle cx="${X(356)}" cy="214" r="1.4" fill="#fff"/>
<path d="M${X(330)} 228 Q${X(340)} 236 ${X(350)} 228" fill="none" stroke="#412402" stroke-width="2" stroke-linecap="round"/>
<circle cx="${X(302)}" cy="238" r="3" fill="#97C459"/><circle cx="${X(314)}" cy="238" r="3" fill="#97C459"/><circle cx="${X(366)}" cy="238" r="3" fill="#97C459"/><circle cx="${X(378)}" cy="238" r="3" fill="#97C459"/>`;
}
function drawSwitch(a){
  const x = a.x;
  let s = `<rect x="${x-55}" y="200" width="110" height="48" rx="10" fill="#534AB7"/>
<rect x="${x-32}" y="206" width="64" height="24" rx="6" fill="#EEEDFE"/>
<circle cx="${x-11}" cy="215" r="3.5" fill="#26215C"/><circle cx="${x+11}" cy="215" r="3.5" fill="#26215C"/>
<path d="M${x-6} 222 Q${x} 227 ${x+6} 222" fill="none" stroke="#26215C" stroke-width="1.8" stroke-linecap="round"/>`;
  for (let k = 0; k < 6; k++) s += `<rect x="${x-46+k*16}" y="235" width="11" height="8" rx="1.5" fill="#26215C"/><circle cx="${x-40.5+k*16}" cy="233" r="1.3" fill="#97C459"/>`;
  return s;
}
function drawWall(a){
  const x = a.x;
  let s = `<rect x="${x-38}" y="150" width="76" height="98" rx="6" fill="#D85A30"/>`;
  for (let k = 0; k < 6; k++){
    const y = 150 + k * 16;
    if (k) s += `<line x1="${x-38}" y1="${y}" x2="${x+38}" y2="${y}" stroke="#993C1D" stroke-width="1.5"/>`;
    const off = k % 2 ? 0 : 19;
    for (let j = -38 + off; j < 38; j += 38) if (j > -38) s += `<line x1="${x+j}" y1="${y}" x2="${x+j}" y2="${y+16}" stroke="#993C1D" stroke-width="1.5"/>`;
  }
  s += `<rect x="${x-26}" y="170" width="52" height="34" rx="6" fill="#FAECE7"/>
<path d="M${x-19} 179 L${x-7} 183 M${x+19} 179 L${x+7} 183" stroke="#4A1B0C" stroke-width="2.5" stroke-linecap="round"/>
<circle cx="${x-12}" cy="187" r="3.5" fill="#4A1B0C"/><circle cx="${x+12}" cy="187" r="3.5" fill="#4A1B0C"/>
<path d="M${x-7} 198 h14" stroke="#4A1B0C" stroke-width="2" stroke-linecap="round"/>`;
  return s;
}
function drawPhone(a){
  const x = a.x, c = PAL[a.color || 'purple'];
  return `<rect x="${x-22}" y="156" width="44" height="92" rx="9" fill="${c.body}"/>
<rect x="${x-17}" y="166" width="34" height="64" rx="4" fill="${c.screen}"/>
<circle cx="${x-7}" cy="186" r="3" fill="${c.ink}"/><circle cx="${x+7}" cy="186" r="3" fill="${c.ink}"/>
<path d="M${x-5} 195 Q${x} 200 ${x+5} 195" fill="none" stroke="${c.ink}" stroke-width="1.8" stroke-linecap="round"/>
<rect x="${x-11}" y="208" width="22" height="12" rx="3" fill="${c.body}"/><circle cx="${x}" cy="239" r="3" fill="${c.screen}"/>`;
}
const DRAW = { computer: drawComputer, server: drawServer, router: drawRouter, switch: drawSwitch, wall: drawWall, phone: drawPhone };

function loadPref(k, d){ try { const v = localStorage.getItem('rac-' + k); return v === null ? d : v === '1'; } catch(e) { return d; } }
const AUDIO = {
  sfx: loadPref('sfx', true), voice: loadPref('voice', true), narr: loadPref('narr', false), ctx: null,
  ac(){ if (!this.sfx) return null; try { this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)(); if (this.ctx.state === 'suspended') this.ctx.resume(); return this.ctx; } catch(e) { return null; } },
  tone(f1, f2, dur, type, vol){ const c = this.ac(); if (!c) return; try { const o = c.createOscillator(), g = c.createGain(), t = c.currentTime; o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.02); } catch(e) {} },
  pop(){ this.tone(500, 900, 0.12, 'triangle', 0.12); },
  whoosh(d){ this.tone(280, 720, Math.min(d / 1000, 0.6), 'sine', 0.07); },
  land(){ this.tone(720, 340, 0.16, 'triangle', 0.1); },
  buzz(){ this.tone(170, 80, 0.5, 'sawtooth', 0.07); },
  _say(t, pitch, rate, narr){ try { const u = new SpeechSynthesisUtterance(t); u.lang = 'it-IT'; const v = narr ? VOICES.narrator() : VOICES.forPitch(pitch); if (v) u.voice = v; u.pitch = VOICES.pitch(v, pitch); u.rate = VOICES.isNatural(v) ? Math.min(rate, 1) : rate; speechSynthesis.speak(u); } catch(e) {} },
  speak(t, pitch){ if (this.voice) this._say(t, pitch, 1.05); },
  narrate(t){ if (!this.narr) return; this.stop(); this._say(t, 1, 1, true); },
  stop(){ try { speechSynthesis.cancel(); } catch(e) {} },
  async idle(){ for (let k = 0; k < 300; k++) { let busy = false; try { busy = speechSynthesis.speaking || speechSynthesis.pending; } catch(e) {} if (!busy) return; await new Promise(r => setTimeout(r, 100)); } }
};
const VOICES = {
  list: [], chosen: null,
  MALE: /diego|giuseppe|benigno|calimero|cosimo|gianni|lupo|rinaldo|luca|paolo|marco|giorgio|roberto|stefano|riccardo|matteo|fabio|leonardo|francesco/i,
  FEMALE: /elsa|isabella|alice|federica|paola|emma|fiamma|imelda|irma|palmira|pierina|elena|giulia|lucia|bianca|carla|chiara|sara|cosima|silvia|lisa/i,
  isNatural(v){ return !!v && /natural|neural|online|premium|enhanced|migliorat|wavenet|google/i.test(v.name); },
  score(v){ let s = 0; if (/natural|neural|wavenet/i.test(v.name)) s += 6; if (/online/i.test(v.name)) s += 3; if (/premium/i.test(v.name)) s += 5; if (/enhanced|migliorat/i.test(v.name)) s += 4; if (/google/i.test(v.name)) s += 3; if (/^it[-_]IT/i.test(v.lang)) s += 1; if (/compact|espeak/i.test(v.name)) s -= 4; return s; },
  load(){
    let all = []; try { all = speechSynthesis.getVoices() || []; } catch(e) {}
    this.list = all.filter(v => /^it/i.test(v.lang)).sort((a, b) => this.score(b) - this.score(a));
    let saved = null; try { saved = localStorage.getItem('rac-voice'); } catch(e) {}
    this.chosen = this.list.find(v => v.name === saved) || this.list[0] || null;
    this.render();
  },
  gender(v){ return this.MALE.test(v.name) ? 'm' : this.FEMALE.test(v.name) ? 'f' : '?'; },
  narrator(){ return this.chosen || this.list[0] || null; },
  forPitch(p){
    const best = this.list.filter(v => this.score(v) >= this.score(this.list[0] || {name:''}) - 3);
    const pool = best.length ? best : this.list;
    if (!pool.length) return null;
    const want = p < 0.95 ? 'm' : 'f';
    const g = pool.filter(v => this.gender(v) === want);
    const use = g.length ? g : pool;
    const k = Math.abs(Math.round(p * 10)) % use.length;
    return use[k];
  },
  pitch(v, p){ return this.isNatural(v) ? 1 + (p - 1) * 0.15 : 1 + (p - 1) * 0.45; },
  render(){
    const sel = document.getElementById('voice-pick'), hint = document.getElementById('voice-hint');
    if (!sel || !hint) return;
    if (!this.list.length) { sel.innerHTML = '<option>Nessuna voce italiana su questo dispositivo</option>'; }
    else sel.innerHTML = this.list.map(v => '<option value="' + v.name.replace(/"/g, '&quot;') + '"' + (v === this.chosen ? ' selected' : '') + '>' + (this.isNatural(v) ? '★ ' : '') + v.name + '</option>').join('');
    const good = this.list.some(v => this.isNatural(v));
    hint.innerHTML = good
      ? 'Le voci con <b>★</b> sono quelle naturali, le più realistiche disponibili su questo dispositivo. I personaggi usano le migliori, divise tra voci maschili e femminili.'
      : 'Su questo dispositivo ci sono solo voci di base, per questo suonano meccaniche. Per voci molto più realistiche: <b>su PC</b> apri la pagina con Microsoft Edge e scegli una voce «Online (Natural)», come Isabella, Elsa o Diego; <b>su iPhone o Mac</b> vai in Impostazioni › Accessibilità › Contenuti letti › Voci › Italiano e scarica una voce «Premium» o «Migliorata»; <b>su Android</b> installa la voce italiana ad alta qualità di Servizi di sintesi vocale Google. Poi ricarica la pagina.';
  }
};
try { VOICES.load(); speechSynthesis.addEventListener('voiceschanged', () => VOICES.load()); } catch(e) {}
setTimeout(() => { if (!VOICES.list.length) VOICES.load(); }, 800);
document.getElementById('voice-pick').onchange = e => { VOICES.chosen = VOICES.list.find(v => v.name === e.target.value) || VOICES.chosen; try { localStorage.setItem('rac-voice', VOICES.chosen ? VOICES.chosen.name : ''); } catch(err) {} };
document.getElementById('voice-test').onclick = () => { AUDIO.stop(); AUDIO._say('Ciao! Sono il narratore di Front N. Ora il pacchetto parte dal tuo computer.', 1, 1, true); };

const pitchOf = a => a.type === 'router' ? 0.7 : a.type === 'server' ? (a.color === 'purple' ? 1.2 : 0.95) : a.sleep ? 0.8 : a.color === 'teal' ? 1.55 : 1.3;

// un id che comincia con una cifra (es. 2fa) va scritto con l'escape, altrimenti querySelector dà errore
const perId = s => s.replace(/^#(\d)/, '#\\3$1 ');
function mountScene(stage, cfg){
  const X = {}, PITCH = {};
  cfg.actors.forEach(a => { X[a.id] = a.x; PITCH[a.id] = pitchOf(a); });
  const xs = cfg.actors.map(a => a.x);
  let svg = `<svg viewBox="0 0 680 320" role="img" aria-label="${cfg.title}">`;
  (cfg.zones || []).forEach(z => {
    svg += `<rect x="${z.x}" y="40" width="${z.w}" height="265" rx="12" fill="none" stroke="${z.color}" stroke-width="1.2" stroke-dasharray="6 5"/><text class="ts" x="${z.x+14}" y="62">${z.label}</text>`;
  });
  svg += `<line x1="${Math.min(...xs)}" y1="258" x2="${Math.max(...xs)}" y2="258" stroke="#888780" stroke-width="3" stroke-linecap="round"/>`;
  cfg.actors.forEach((a, k) => {
    svg += `<g class="bob d${k % 4}">${DRAW[a.type](a)}</g>`;
    svg += `<text class="th" x="${a.x}" y="282" text-anchor="middle">${a.name}</text><text class="ts" data-sub="${a.id}" x="${a.x}" y="298" text-anchor="middle">${a.sub || ''}</text>`;
  });
  cfg.actors.forEach(a => {
    svg += `<g data-b="${a.id}" class="bubble hid"><rect rx="10" height="30" y="112" stroke-width="1"/><text class="t" y="132" text-anchor="middle"></text></g>`;
  });
  svg += `<g class="pkt hid" style="transition:opacity .2s">
<text class="th pl" x="0" y="-22" text-anchor="middle"></text>
<rect class="pb" x="-20" y="-14" width="40" height="28" rx="4" fill="#FAC775" stroke="#854F0B" stroke-width="1.5"/>
<path d="M-20 -12 L0 3 L20 -12" fill="none" stroke="#854F0B" stroke-width="1.5"/>
<circle cx="-7" cy="6" r="2.5" fill="#412402"/><circle cx="7" cy="6" r="2.5" fill="#412402"/>
<path d="M-4 10 Q0 13 4 10" fill="none" stroke="#412402" stroke-width="1.5" stroke-linecap="round"/>
<g class="lock hid"><path d="M15 -14 v-5 a5 5 0 0 1 10 0 v5" fill="none" stroke="#412402" stroke-width="2"/><rect x="12" y="-14" width="16" height="12" rx="2" fill="#EF9F27" stroke="#412402" stroke-width="1.5"/></g>
</g></svg>
<p class="cap"></p>
<div class="bar">
  <button class="ctl primary" id="${cfg.id}-next">Avanti</button>
  <button class="ctl" id="${cfg.id}-all">Guarda tutto</button>
  <button class="ctl" id="${cfg.id}-reset">Ricomincia</button>
  <span class="count"></span>
</div>
<div class="bar audio">
  <span class="lab">Audio</span>
  <button class="ctl tog" id="${cfg.id}-sfx">Effetti sonori</button>
  <button class="ctl tog" id="${cfg.id}-voice">Voci dei personaggi</button>
  <button class="ctl tog" id="${cfg.id}-narr">Narratore</button>
</div>
<div class="legend">${cfg.legend.map(k => `<span><i style="background:${COL[k]}"></i>${LEG[k]}</span>`).join('')}</div>`;
  stage.innerHTML = svg;

  const q = s => stage.querySelector(perId(s));
  const pkt = q('.pkt'), pl = q('.pl'), pb = q('.pb'), lock = q('.lock'), cap = q('.cap'), cnt = q('.count'), nextBtn = q('#' + cfg.id + '-next');
  let px = cfg.actors[0].x, busy = false, i = 0, run = 0;
  const wait = ms => new Promise(r => setTimeout(r, reduce ? Math.min(ms, 250) : ms));
  const place = (x, y) => { px = x; pkt.setAttribute('transform', 'translate(' + x + ',' + y + ')'); };
  const api = {
    wait,
    cap: t => { cap.textContent = t; AUDIO.narrate(t); },
    at: id => place(X[id], 240),
    show: v => pkt.classList.toggle('hid', !v),
    kind: (label, col, locked) => { pl.textContent = label; pb.setAttribute('fill', COL[col]); lock.classList.toggle('hid', !locked); if (col === 'drop') AUDIO.buzz(); },
    sub: (id, t) => { q('[data-sub="' + id + '"]').textContent = t; },
    say(id, t){
      const g = q('[data-b="' + id + '"]'), r = g.querySelector('rect'), tx = g.querySelector('text');
      if (!t) { g.classList.add('hid'); return; }
      tx.textContent = t;
      const wd = Math.round(t.length * 7.4 + 26);
      const c = Math.min(Math.max(X[id], wd / 2 + 6), 674 - wd / 2);
      r.setAttribute('x', c - wd / 2); r.setAttribute('width', wd); tx.setAttribute('x', c);
      g.classList.remove('hid');
      AUDIO.pop(); AUDIO.speak(t, PITCH[id]);
    },
    quiet(){ cfg.actors.forEach(a => api.say(a.id)); },
    async move(to, dur = 1300){
      if (AUDIO.narr) await AUDIO.idle();
      const id = run, x0 = px, x1 = X[to]; dur = reduce ? 250 : dur;
      AUDIO.whoosh(dur);
      return new Promise(res => {
        const t0 = performance.now();
        function f(now){
          if (id !== run) return res();
          const k = Math.min((now - t0) / dur, 1), e = k < .5 ? 2*k*k : 1 - Math.pow(-2*k + 2, 2) / 2;
          place(x0 + (x1 - x0) * e, 240 - Math.sin(k * Math.PI) * 34);
          if (k < 1) requestAnimationFrame(f); else { AUDIO.land(); res(); }
        }
        requestAnimationFrame(f);
      });
    }
  };
  const steps = cfg.steps;
  const upd = () => { cnt.textContent = 'Passo ' + i + ' di ' + steps.length; nextBtn.textContent = i >= steps.length ? 'Fine' : 'Avanti'; };
  async function next(){
    if (busy || i >= steps.length) return;
    busy = true; const id = run;
    api.quiet();
    await steps[i](api);
    await AUDIO.idle();
    if (id !== run) return;
    i++; busy = false; upd();
  }
  async function all(){
    if (busy) return;
    if (i >= steps.length) reset();
    const id = run;
    while (i < steps.length && id === run) { await next(); await wait(1500); }
  }
  function reset(){
    AUDIO.stop(); run++; busy = false; i = 0; api.quiet(); api.show(false); api.at(cfg.actors[0].id);
    (cfg.actors).forEach(a => api.sub(a.id, a.sub || ''));
    cap.textContent = cfg.start; upd();
  }
  nextBtn.onclick = next;
  q('#' + cfg.id + '-all').onclick = all;
  q('#' + cfg.id + '-reset').onclick = reset;
  ['sfx', 'voice', 'narr'].forEach(k => {
    const b = q('#' + cfg.id + '-' + k);
    const set = () => b.setAttribute('aria-pressed', AUDIO[k] ? 'true' : 'false');
    set();
    b.onclick = () => {
      AUDIO[k] = !AUDIO[k];
      try { localStorage.setItem('rac-' + k, AUDIO[k] ? '1' : '0'); } catch(e) {}
      if (!AUDIO[k] && k !== 'sfx') AUDIO.stop();
      if (AUDIO[k] && k === 'sfx') AUDIO.pop();
      if (AUDIO[k] && k !== 'sfx') AUDIO._say(k === 'voice' ? 'Ciao!' : 'Narratore attivo', k === 'voice' ? 1.3 : 1, 1.05);
      set();
    };
  });
  reset();
  return () => { run++; AUDIO.stop(); };
}

const LAYERS = {
  osi: [
    {n:7, name:'Applicazione', ex:'HTTP, DNS, email', lab:'GET /', col:'ping', say:'preparo la richiesta', rx:'ecco la richiesta: GET /',
     cap:'Strato 7, applicazione: il browser prepara la richiesta della pagina. È lo strato dei protocolli che usi direttamente, come HTTP, DNS ed email.'},
    {n:6, name:'Presentazione', ex:'TLS, JPEG, UTF-8', lab:'GET / (cifrato)', col:'ping', say:'la formatto e la cifro', rx:'la decifro',
     cap:'Strato 6, presentazione: decide il formato dei dati e li cifra. In HTTPS qui lavora TLS.'},
    {n:5, name:'Sessione', ex:'apre e chiude il dialogo', lab:'GET / (cifrato)', col:'ping', say:'tengo aperto il dialogo', rx:'dialogo riconosciuto',
     cap:'Strato 5, sessione: apre, mantiene e chiude il dialogo tra i due programmi.'},
    {n:4, name:'Trasporto', ex:'TCP, UDP · porte', lab:'[TCP] dati', col:'ping', say:'aggiungo porte e numero', rx:'porta 443: al server web',
     cap:'Strato 4, trasporto: TCP aggiunge le porte (51000 → 443) e il numero di sequenza che serve per gli ACK. Ora il messaggio si chiama segmento.'},
    {n:3, name:'Rete', ex:'IP, ICMP · router', lab:'[IP][TCP] dati', col:'ping', say:'aggiungo gli IP', rx:'IP giusto: è per me',
     cap:'Strato 3, rete: si aggiungono gli IP di mittente e destinatario. Ora è un pacchetto. È lo strato dei router.'},
    {n:2, name:'Collegamento', ex:'Ethernet, Wi-Fi · switch', lab:'[MAC][IP][TCP] dati', col:'ping', say:'aggiungo i MAC', rx:'MAC giusto, nessun errore',
     cap:'Strato 2, collegamento: si aggiungono i MAC per il prossimo tratto e, in coda, un controllo degli errori. Ora è un frame. È lo strato degli switch.'},
    {n:1, name:'Fisico', ex:'cavi, fibra, onde radio', lab:'0110 1010 1101…', col:'enc', say:'trasformo tutto in segnali', rx:'ricevo i segnali',
     cap:'Strato 1, fisico: il frame diventa una sequenza di bit, cioè impulsi elettrici, luce nella fibra o onde radio del Wi-Fi.'}
  ],
  tcpip: [
    {n:4, name:'Applicazione', ex:'HTTP, TLS, DNS · OSI 5-7', lab:'GET / (cifrato)', col:'ping', say:'richiesta pronta e cifrata', rx:'ecco la richiesta: GET /',
     cap:'Strato applicazione: in TCP/IP raccoglie gli strati OSI 7, 6 e 5. Il browser prepara la richiesta e TLS la cifra.'},
    {n:3, name:'Trasporto', ex:'TCP, UDP · OSI 4', lab:'[TCP] dati', col:'ping', say:'aggiungo porte e numero', rx:'porta 443: al server web',
     cap:'Strato di trasporto: identico allo strato 4 di OSI. TCP aggiunge le porte e i numeri di sequenza.'},
    {n:2, name:'Internet', ex:'IP, ICMP · OSI 3', lab:'[IP][TCP] dati', col:'ping', say:'aggiungo gli IP', rx:'IP giusto: è per me',
     cap:'Strato internet: corrisponde allo strato 3 di OSI e aggiunge gli indirizzi IP.'},
    {n:1, name:'Accesso alla rete', ex:'Ethernet, Wi-Fi · OSI 1-2', lab:'[MAC][IP][TCP] dati', col:'ping', say:'MAC e poi segnali', rx:'segnali ricevuti, MAC giusto',
     cap:'Strato di accesso alla rete: unisce gli strati OSI 2 e 1. Aggiunge i MAC e trasforma il frame in segnali sul cavo o nell’aria.'}
  ]
};

function mountLayers(stage, cfg){
  let mode = 'osi', run = 0, busy = false, i = 0, px = 270, py = 100, steps = [];
  const LX = 16, RX = 454, W = 210, TOP = 74, H = 306, SX = 270, DX = 410;
  stage.innerHTML = `<svg viewBox="0 0 680 440" role="img" aria-label="Pile degli strati di mittente e destinatario">
<text class="th" x="${LX + W/2}" y="64" text-anchor="middle">Mittente</text>
<text class="th" x="${RX + W/2}" y="64" text-anchor="middle">Destinatario</text>
<g class="rows"></g>
<polyline points="${LX + W/2},384 ${LX + W/2},414 ${RX + W/2},414 ${RX + W/2},384" fill="none" stroke="#888780" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<text class="ts" x="340" y="432" text-anchor="middle">cavo, fibra o Wi-Fi</text>
<g class="bubble hid lb"><rect rx="10" height="32" y="10" stroke-width="1"/><text class="t" y="31" text-anchor="middle"></text></g>
<g class="pkt hid" style="transition:opacity .2s">
<text class="th pl" x="-20" y="-20"></text>
<rect class="pb" x="-20" y="-14" width="40" height="28" rx="4" fill="#FAC775" stroke="#854F0B" stroke-width="1.5"/>
<path d="M-20 -12 L0 3 L20 -12" fill="none" stroke="#854F0B" stroke-width="1.5"/>
<circle cx="-7" cy="6" r="2.5" fill="#412402"/><circle cx="7" cy="6" r="2.5" fill="#412402"/>
<path d="M-4 10 Q0 13 4 10" fill="none" stroke="#412402" stroke-width="1.5" stroke-linecap="round"/>
</g></svg>
<p class="cap"></p>
<div class="bar">
  <button class="ctl primary" id="${cfg.id}-next">Avanti</button>
  <button class="ctl" id="${cfg.id}-all">Guarda tutto</button>
  <button class="ctl" id="${cfg.id}-reset">Ricomincia</button>
  <span class="count"></span>
</div>
<div class="bar audio">
  <span class="lab">Vista</span>
  <button class="ctl tog" id="${cfg.id}-osi">OSI · 7 strati</button>
  <button class="ctl tog" id="${cfg.id}-tcpip">TCP/IP · 4 strati</button>
</div>
<div class="bar audio">
  <span class="lab">Audio</span>
  <button class="ctl tog" id="${cfg.id}-sfx">Effetti sonori</button>
  <button class="ctl tog" id="${cfg.id}-voice">Voci dei personaggi</button>
  <button class="ctl tog" id="${cfg.id}-narr">Narratore</button>
</div>`;
  const q = s => stage.querySelector(perId(s));
  const pkt = q('.pkt'), pl = q('.pl'), pb = q('.pb'), cap = q('.cap'), cnt = q('.count'), nextBtn = q('#' + cfg.id + '-next'), rows = q('.rows');
  const wait = ms => new Promise(r => setTimeout(r, reduce ? Math.min(ms, 250) : ms));
  const L = () => LAYERS[mode];
  const rowH = () => (H - (L().length - 1) * 6) / L().length;
  const rowY = k => TOP + k * (rowH() + 6) + rowH() / 2;
  function draw(){
    const h = rowH();
    let s = '';
    [['L', LX], ['R', RX]].forEach(([side, x]) => {
      L().forEach((l, k) => {
        const y = TOP + k * (h + 6), cy = y + h / 2;
        s += `<g class="lay" data-side="${side}" data-k="${k}"><rect x="${x}" y="${y}" width="${W}" height="${h}" rx="10"/>
<text class="th" x="${x + 12}" y="${cy - 3}">${l.n}. ${l.name}</text><text class="ts" x="${x + 12}" y="${cy + 13}">${l.ex}</text>
<circle cx="${x + 180}" cy="${cy - 4}" r="2.6" style="fill:var(--ink)"/><circle cx="${x + 194}" cy="${cy - 4}" r="2.6" style="fill:var(--ink)"/>
<path d="M${x + 182} ${cy + 3} Q${x + 187} ${cy + 7} ${x + 192} ${cy + 3}" fill="none" style="stroke:var(--ink)" stroke-width="1.6" stroke-linecap="round"/></g>`;
      });
    });
    rows.innerHTML = s;
  }
  function hi(side, k){
    rows.querySelectorAll('.lay').forEach(g => g.classList.remove('on'));
    if (side) { const g = rows.querySelector('[data-side="' + side + '"][data-k="' + k + '"]'); if (g) g.classList.add('on'); }
  }
  const place = (x, y) => { px = x; py = y; pkt.setAttribute('transform', 'translate(' + x + ',' + y + ')'); };
  const show = v => pkt.classList.toggle('hid', !v);
  function kind(label, col, side){
    pl.textContent = label; pb.setAttribute('fill', COL[col]);
    if (side === 'R') { pl.setAttribute('x', '20'); pl.setAttribute('text-anchor', 'end'); }
    else { pl.setAttribute('x', '-20'); pl.setAttribute('text-anchor', 'start'); }
  }
  function say(t, pitch){
    const g = q('.lb'), r = g.querySelector('rect'), tx = g.querySelector('text');
    if (!t) { g.classList.add('hid'); return; }
    tx.textContent = t;
    const wd = Math.min(Math.round(t.length * 7.4 + 26), 660);
    r.setAttribute('x', 340 - wd / 2); r.setAttribute('width', wd); tx.setAttribute('x', 340);
    g.classList.remove('hid');
    AUDIO.pop(); AUDIO.speak(t, pitch || 1.2);
  }
  async function go(x, y, dur = 700){
    if (AUDIO.narr) await AUDIO.idle();
    const id = run, x0 = px, y0 = py; dur = reduce ? 200 : dur;
    AUDIO.whoosh(dur);
    return new Promise(res => {
      const t0 = performance.now();
      function f(now){
        if (id !== run) return res();
        const k = Math.min((now - t0) / dur, 1), e = k < .5 ? 2*k*k : 1 - Math.pow(-2*k + 2, 2) / 2;
        place(x0 + (x - x0) * e, y0 + (y - y0) * e);
        if (k < 1) requestAnimationFrame(f); else { AUDIO.land(); res(); }
      }
      requestAnimationFrame(f);
    });
  }
  const setCap = t => { cap.textContent = t; AUDIO.narrate(t); };
  function build(){
    const ls = L(), last = ls.length - 1;
    steps = [];
    ls.forEach((l, k) => steps.push(async () => {
      setCap(l.cap); hi('L', k); kind(l.lab, l.col, 'L');
      if (k === 0) { place(SX, rowY(0)); show(true); } else await go(SX, rowY(k));
      say(l.n + '. ' + l.name + ': ' + l.say, 1.3);
    }));
    steps.push(async () => {
      setCap('Il messaggio viaggia sul mezzo fisico. Lungo la strada switch e router aprono solo le buste che servono a loro: lo switch fino allo strato dei MAC, il router fino a quello degli IP, poi le richiudono.');
      hi(null); say('In viaggio…', 1);
      await go(SX, 414, 500); await go(DX, 414, 1300); kind(ls[last].lab, ls[last].col, 'R'); await go(DX, rowY(last), 500);
    });
    steps.push(async () => {
      setCap('Il destinatario fa il percorso al contrario: ogni strato legge la sua busta, la toglie e passa il resto allo strato sopra, finché il server riceve la richiesta originale.');
      for (let k = last; k >= 0; k--) {
        const id = run;
        hi('R', k); kind(ls[k].lab, ls[k].col, 'R');
        if (k !== last) await go(DX, rowY(k), 600);
        if (id !== run) return;
        say(ls[k].n + '. ' + ls[k].name + ': ' + ls[k].rx, 0.95);
        await wait(900);
        if (AUDIO.voice) await AUDIO.idle();
      }
    });
    steps.push(async () => {
      hi(null); show(false);
      if (mode === 'osi') { setCap('Questo è il modello OSI: 7 strati, ottimo per studiare e per dire dove sta un problema («guasto di strato 2»). Per ricordarli dal basso: Please Do Not Throw Sausage Pizza Away. Prova ora la vista TCP/IP.'); say('Fisico, Collegamento, Rete, Trasporto, Sessione, Presentazione, Applicazione', 1); }
      else { setCap('Questo è il modello TCP/IP, quello su cui funziona davvero internet: gli stessi passi, ma in 4 strati. Gli strati OSI 5, 6 e 7 diventano «applicazione», gli strati 1 e 2 diventano «accesso alla rete».'); say('4 strati: applicazione, trasporto, internet, accesso', 1); }
    });
  }
  const upd = () => { cnt.textContent = 'Passo ' + i + ' di ' + steps.length; nextBtn.textContent = i >= steps.length ? 'Fine' : 'Avanti'; };
  async function next(){
    if (busy || i >= steps.length) return;
    busy = true; const id = run;
    say(null);
    await steps[i]();
    await AUDIO.idle();
    if (id !== run) return;
    i++; busy = false; upd();
  }
  async function all(){
    if (busy) return;
    if (i >= steps.length) reset();
    const id = run;
    while (i < steps.length && id === run) { await next(); await wait(1300); }
  }
  function reset(){
    AUDIO.stop(); run++; busy = false; i = 0; say(null); show(false); hi(null); place(SX, rowY(0));
    setCap(mode === 'osi'
      ? 'Il browser del mittente chiede una pagina al server. Premi «Avanti» per seguire la richiesta mentre scende i 7 strati del modello OSI, viaggia sul cavo e risale dall’altra parte.'
      : 'Stesso viaggio, ma con il modello TCP/IP a 4 strati. Premi «Avanti» per confrontarlo con OSI.');
    upd();
  }
  function setMode(m){
    mode = m; draw(); build();
    q('#' + cfg.id + '-osi').setAttribute('aria-pressed', m === 'osi' ? 'true' : 'false');
    q('#' + cfg.id + '-tcpip').setAttribute('aria-pressed', m === 'tcpip' ? 'true' : 'false');
    reset();
  }
  nextBtn.onclick = next;
  q('#' + cfg.id + '-all').onclick = all;
  q('#' + cfg.id + '-reset').onclick = reset;
  q('#' + cfg.id + '-osi').onclick = () => setMode('osi');
  q('#' + cfg.id + '-tcpip').onclick = () => setMode('tcpip');
  ['sfx', 'voice', 'narr'].forEach(k => {
    const b = q('#' + cfg.id + '-' + k);
    const set = () => b.setAttribute('aria-pressed', AUDIO[k] ? 'true' : 'false');
    set();
    b.onclick = () => {
      AUDIO[k] = !AUDIO[k];
      try { localStorage.setItem('rac-' + k, AUDIO[k] ? '1' : '0'); } catch(e) {}
      if (!AUDIO[k] && k !== 'sfx') AUDIO.stop();
      if (AUDIO[k] && k === 'sfx') AUDIO.pop();
      set();
    };
  });
  setMode('osi');
  return () => { run++; AUDIO.stop(); };
}

const TOPO = {
  star:{ start:'Topologia a stella: ogni PC ha il suo cavo verso un punto centrale, lo switch. Premi «Avanti» per farla funzionare e poi romperla.',
    nodes:{A:[120,110],B:[340,80],C:[560,110],D:[560,320],E:[340,350],F:[120,320]}, hub:[340,215], lab:{B:'u'} },
  bus:{ start:'Topologia a bus: tutti attaccati a un unico cavo condiviso, chiuso da due terminatori. Premi «Avanti» per vederla all’opera.',
    nodes:{A:[90,120],B:[215,120],C:[340,120],D:[465,120],E:[590,120]}, y:260, lab:{A:'u',B:'u',C:'u',D:'u',E:'u'} },
  ring:{ start:'Topologia ad anello: ogni PC è collegato ai due vicini e i dati girano in un solo verso. Premi «Avanti» per seguire il gettone.',
    nodes:{A:[340,80],B:[550,148],C:[550,283],D:[340,350],E:[130,283],F:[130,148]}, lab:{A:'u',B:'r',C:'r',E:'l',F:'l'} }
};

function miniPC(id, x, y, pos){
  const L = {u:[x, y-26, 'middle'], d:[x, y+36, 'middle'], r:[x+32, y+5, 'start'], l:[x-32, y+5, 'end']}[pos || 'd'];
  return `<g class="nd" data-n="${id}"><rect class="nb" x="${x-24}" y="${y-17}" width="48" height="34" rx="8"/>
<rect x="${x-17}" y="${y-11}" width="34" height="20" rx="4" fill="#E6F1FB"/>
<circle cx="${x-6}" cy="${y-3}" r="2.4" fill="#042C53"/><circle cx="${x+6}" cy="${y-3}" r="2.4" fill="#042C53"/>
<path d="M${x-4} ${y+3} Q${x} ${y+6} ${x+4} ${y+3}" fill="none" stroke="#042C53" stroke-width="1.5" stroke-linecap="round"/>
<text class="th lbl" x="${L[0]}" y="${L[1]}" text-anchor="${L[2]}">PC ${id}</text></g>`;
}

function mountTopo(stage, cfg){
  let mode = 'star', run = 0, busy = false, i = 0, steps = [], px = 0, py = 0;
  stage.innerHTML = `<svg viewBox="0 0 680 400" role="img" aria-label="Topologie di rete a stella, a bus e ad anello">
<g class="links"></g><g class="nodes"></g>
<g class="bubble hid lb"><rect rx="10" height="32" y="6" stroke-width="1"/><text class="t" y="27" text-anchor="middle"></text></g>
<g class="pkt hid" style="transition:opacity .2s">
<text class="th pl lbl" x="0" y="-20" text-anchor="middle"></text>
<rect class="pb" x="-16" y="-11" width="32" height="22" rx="4" fill="#FAC775" stroke="#854F0B" stroke-width="1.5"/>
<path d="M-16 -9 L0 2 L16 -9" fill="none" stroke="#854F0B" stroke-width="1.5"/>
</g></svg>
<p class="cap"></p>
<div class="bar">
  <button class="ctl primary" id="${cfg.id}-next">Avanti</button>
  <button class="ctl" id="${cfg.id}-all">Guarda tutto</button>
  <button class="ctl" id="${cfg.id}-reset">Ricomincia</button>
  <span class="count"></span>
</div>
<div class="bar audio">
  <span class="lab">Topologia</span>
  <button class="ctl tog" id="${cfg.id}-star">Stella</button>
  <button class="ctl tog" id="${cfg.id}-bus">Bus</button>
  <button class="ctl tog" id="${cfg.id}-ring">Anello</button>
</div>
<div class="bar audio">
  <span class="lab">Audio</span>
  <button class="ctl tog" id="${cfg.id}-sfx">Effetti sonori</button>
  <button class="ctl tog" id="${cfg.id}-voice">Voci dei personaggi</button>
  <button class="ctl tog" id="${cfg.id}-narr">Narratore</button>
</div>
<div class="legend">${['ping','turn','drop'].map(k => `<span><i style="background:${COL[k]}"></i>${LEG[k]}</span>`).join('')}</div>`;
  const q = s => stage.querySelector(perId(s));
  const pkt = q('.pkt'), pl = q('.pl'), pb = q('.pb'), cap = q('.cap'), cnt = q('.count'), nextBtn = q('#' + cfg.id + '-next');
  const links = q('.links'), nodes = q('.nodes');
  const wait = ms => new Promise(r => setTimeout(r, reduce ? Math.min(ms, 250) : ms));
  const T = () => TOPO[mode];
  const P = id => id === 'H' ? T().hub : T().nodes[id];
  const line = (id, x1, y1, x2, y2, extra) => `<line class="lk ${extra || ''}" data-l="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  function draw(){
    let L = '', S = '';
    const t = T(), ids = Object.keys(t.nodes);
    if (mode === 'star'){
      const [hx, hy] = t.hub;
      ids.forEach(id => { const [x, y] = t.nodes[id]; L += line(id + '-H', x, y, hx, hy); });
      S += `<g class="nd" data-n="H"><rect class="nb hub" x="${hx-48}" y="${hy-20}" width="96" height="40" rx="9"/>
<rect x="${hx-26}" y="${hy-13}" width="52" height="18" rx="5" fill="#EEEDFE"/>
<circle cx="${hx-9}" cy="${hy-5}" r="2.6" fill="#26215C"/><circle cx="${hx+9}" cy="${hy-5}" r="2.6" fill="#26215C"/>
<path d="M${hx-5} ${hy+1} Q${hx} ${hy+4} ${hx+5} ${hy+1}" fill="none" stroke="#26215C" stroke-width="1.5" stroke-linecap="round"/>
<text class="th lbl" x="${hx+56}" y="${hy+5}" text-anchor="start">Switch</text></g>`;
    } else if (mode === 'bus'){
      const by = t.y;
      ids.forEach(id => { const [x, y] = t.nodes[id]; L += line(id + '-drop', x, y + 17, x, by); });
      const xs = [50, ...ids.map(id => t.nodes[id][0]), 630], names = ['T1', ...ids, 'T2'];
      for (let k = 0; k < xs.length - 1; k++) L += line(names[k] + '-' + names[k + 1], xs[k], by, xs[k + 1], by);
      [50, 630].forEach(x => { S += `<rect x="${x-6}" y="${by-11}" width="12" height="22" rx="3" fill="#5F5E5A"/>`; });
      S += `<text class="ts lbl" x="340" y="${by+32}" text-anchor="middle">cavo condiviso (dorsale) · ai lati i terminatori</text>`;
    } else {
      ids.forEach((id, k) => { const nx = ids[(k + 1) % ids.length], a = t.nodes[id], b = t.nodes[nx]; L += line(id + '-' + nx, a[0], a[1], b[0], b[1]); });
      const inner = ids.map(id => I(id));
      inner.forEach((p, k) => { const r = inner[(k + 1) % inner.length]; L += line('alt' + k, p[0], p[1], r[0], r[1], 'alt hid'); });
    }
    ids.forEach(id => { const [x, y] = t.nodes[id]; S += miniPC(id, x, y, (t.lab || {})[id]); });
    links.innerHTML = L; nodes.innerHTML = S;
  }
  // punti del secondo anello (piu' interno)
  const I = id => { const [x, y] = TOPO.ring.nodes[id]; return [340 + (x - 340) * .82, 215 + (y - 215) * .82]; };
  const B = id => [T().nodes[id][0], T().y];
  const cut = id => { const l = links.querySelector('[data-l="' + id + '"]'); if (l) l.classList.add('cut'); AUDIO.buzz(); };
  const off = id => { const g = nodes.querySelector('[data-n="' + id + '"]'); if (g) g.classList.add('off'); };
  const got = (id, v = true) => { const g = nodes.querySelector('[data-n="' + id + '"]'); if (g) g.classList.toggle('got', v); };
  const dead = () => links.querySelectorAll('.lk:not(.cut)').forEach(l => l.classList.add('dead'));
  const showAlt = () => links.querySelectorAll('.alt').forEach(l => l.classList.remove('hid'));
  const place = (x, y) => { px = x; py = y; pkt.setAttribute('transform', 'translate(' + x + ',' + y + ')'); };
  const show = v => pkt.classList.toggle('hid', !v);
  const kind = (label, col) => { pl.textContent = label; pb.setAttribute('fill', COL[col]); if (col === 'drop') AUDIO.buzz(); };
  function say(t, pitch){
    const g = q('.lb'), r = g.querySelector('rect'), tx = g.querySelector('text');
    if (!t) { g.classList.add('hid'); return; }
    tx.textContent = t;
    const wd = Math.min(Math.round(t.length * 7.4 + 26), 660);
    r.setAttribute('x', 340 - wd / 2); r.setAttribute('width', wd); tx.setAttribute('x', 340);
    g.classList.remove('hid');
    AUDIO.pop(); AUDIO.speak(t, pitch || 1.2);
  }
  async function go(x, y, dur = 700){
    if (AUDIO.narr) await AUDIO.idle();
    const id = run, x0 = px, y0 = py; dur = reduce ? 200 : dur;
    AUDIO.whoosh(dur);
    return new Promise(res => {
      const t0 = performance.now();
      function f(now){
        if (id !== run) return res();
        const k = Math.min((now - t0) / dur, 1), e = k < .5 ? 2*k*k : 1 - Math.pow(-2*k + 2, 2) / 2;
        place(x0 + (x - x0) * e, y0 + (y - y0) * e);
        if (k < 1) requestAnimationFrame(f); else { AUDIO.land(); res(); }
      }
      requestAnimationFrame(f);
    });
  }
  const setCap = t => { cap.textContent = t; AUDIO.narrate(t); };
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  function build(){
    if (mode === 'star') steps = [
      async () => { setCap('Ogni PC ha un cavo suo che arriva allo switch al centro. È la topologia di quasi tutte le reti di oggi: lo switch dell’ufficio, il router Wi-Fi di casa.'); say('Ognuno ha il suo cavo'); },
      async () => { setCap('PC A scrive a PC D. Il messaggio va allo switch, che lo manda solo sul cavo di D: gli altri non lo vedono nemmeno.'); kind('A → D','ping'); place(...P('A')); show(true); await go(...P('H')); say('Switch: solo verso D'); await go(...P('D')); got('D'); },
      async () => { setCap('Si rompe il cavo di PC B. Resta isolato solo B: tutti gli altri continuano a lavorare. E il guasto si trova subito, perché riguarda un solo cavo.'); got('D', false); cut('B-H'); off('B'); say('Cade solo B, gli altri lavorano'); kind('A → D','ping'); place(...P('A')); show(true); await go(...P('H')); await go(...P('D')); got('D'); },
      async () => { setCap('Ora si guasta lo switch. Senza il centro nessuno parla più con nessuno: è il «single point of failure» della stella. Per questo nelle aziende si mettono switch e alimentazione di riserva.'); got('D', false); off('H'); dead(); say('Switch guasto: rete ferma'); kind('A → D','ping'); place(...P('A')); show(true); await go(...P('H')); kind('nessuno risponde','drop'); await wait(900); show(false); },
      async () => { setCap('Stella in breve: un cavo rotto isola un solo PC e aggiungere dispositivi è facile, ma il centro va protetto. È il punto migliore per monitorare il traffico, ed è anche il bersaglio ideale per bloccare tutto (la «disponibilità» del triangolo CIA).'); say('Pro: robusta. Contro: il centro'); }
    ];
    else if (mode === 'bus') steps = [
      async () => { setCap('Tutti i PC sono attaccati allo stesso cavo, la dorsale. Alle due estremità ci sono i terminatori, che assorbono il segnale perché non rimbalzi indietro. Era la vecchia Ethernet su cavo coassiale.'); say('Un cavo per tutti'); },
      async () => { setCap('PC A scrive a PC D. Il segnale corre lungo tutto il cavo e arriva a tutti: ogni PC lo legge e solo D lo tiene. Chiunque sia collegato può leggere il traffico degli altri.'); kind('A → D','ping'); place(...P('A')); show(true); await go(...B('A'), 500); await go(...B('D'), 1300); await go(...P('D'), 500); got('D'); say('B, C, E: non è per noi'); },
      async () => { setCap('Se due PC trasmettono nello stesso momento i segnali si scontrano: è una collisione e il messaggio va perso. Ognuno aspetta un tempo casuale e riprova (CSMA/CD). Più PC aggiungi, più collisioni ci sono e più la rete rallenta.'); got('D', false); kind('B trasmette','ping'); place(...P('B')); show(true); await go(...B('B'), 500); await go(...mid(B('B'), B('C')), 500); kind('collisione!','drop'); say('B e C insieme: scontro!'); await wait(900); show(false); },
      async () => { setCap('Si rompe la dorsale tra B e C. Il segnale non passa più e, senza terminatore, rimbalza: di fatto cade tutta la rete. E su un cavo lungo è difficile trovare il punto esatto del guasto.'); cut('B-C'); dead(); say('Dorsale rotta: cade tutto'); kind('A → D','ping'); place(...P('A')); show(true); await go(...B('A'), 500); await go(...mid(B('B'), B('C')), 900); kind('non passa','drop'); await wait(900); show(false); },
      async () => { setCap('Bus in breve: economica e con pochissimo cavo, ma un guasto alla dorsale ferma tutti, le collisioni la rallentano e ognuno vede il traffico degli altri. Oggi è quasi scomparsa; sopravvive nelle auto (CAN bus) e in alcuni impianti industriali.'); say('Pro: costa poco. Contro: fragile'); }
    ];
    else steps = [
      async () => { setCap('Ogni PC è collegato ai due vicini e i dati girano in un solo verso. Nella versione classica (Token Ring) gira un «gettone»: può trasmettere solo chi lo tiene, quindi niente collisioni.'); kind('token','turn'); place(...P('A')); show(true); for (const id of ['B','C','D','E','F','A']) await go(...P(id), 420); say('Il gettone fa il giro'); },
      async () => { setCap('PC A prende il gettone e manda un messaggio a D. Il messaggio passa da B e da C, che lo ricevono e lo ripassano avanti, finché arriva a D.'); kind('A → D','ping'); place(...P('A')); show(true); await go(...P('B')); say('B: non è per me, passo'); await go(...P('C')); say('C: passo avanti'); await go(...P('D')); got('D'); say('D: è per me!'); },
      async () => { setCap('Si rompe il collegamento tra B e C. In un anello singolo il messaggio non ha un’altra strada: si ferma e la rete è interrotta. Anche aggiungere o togliere un PC richiede di aprire l’anello.'); got('D', false); cut('B-C'); say('Anello aperto: tutto fermo'); kind('A → D','ping'); place(...P('A')); show(true); await go(...P('B')); await go(...mid(P('B'), P('C')), 600); kind('non passa','drop'); await wait(900); show(false); },
      async () => { setCap('La soluzione è il doppio anello: un secondo anello gira nel verso opposto e prende il posto del primo quando si rompe. Così funzionano FDDI e le dorsali in fibra dei provider.'); showAlt(); say('Secondo anello: si gira dall’altra parte'); kind('A → D','ping'); place(...P('A')); show(true); await go(...I('A'), 400); for (const id of ['F','E','D']) await go(...I(id), 800); await go(...P('D'), 400); got('D'); },
      async () => { setCap('Anello in breve: accesso ordinato e prestazioni prevedibili anche con tanto traffico, ma basta un guasto a fermarlo se non è doppio. Oggi si usa soprattutto nelle reti in fibra di provider e città. Le reti reali spesso combinano più forme (ibride), e internet tra i grandi router è a maglia (mesh).'); say('Pro: ordine. Contro: basta un guasto'); }
    ];
  }
  const upd = () => { cnt.textContent = 'Passo ' + i + ' di ' + steps.length; nextBtn.textContent = i >= steps.length ? 'Fine' : 'Avanti'; };
  async function next(){
    if (busy || i >= steps.length) return;
    busy = true; const id = run;
    say(null);
    await steps[i]();
    await AUDIO.idle();
    if (id !== run) return;
    i++; busy = false; upd();
  }
  async function all(){
    if (busy) return;
    if (i >= steps.length) reset();
    const id = run;
    while (i < steps.length && id === run) { await next(); await wait(1300); }
  }
  function reset(){
    AUDIO.stop(); run++; busy = false; i = 0; say(null); show(false);
    draw(); build(); place(...P('A'));
    setCap(T().start); upd();
  }
  function setMode(m){
    mode = m;
    ['star', 'bus', 'ring'].forEach(k => q('#' + cfg.id + '-' + k).setAttribute('aria-pressed', k === m ? 'true' : 'false'));
    reset();
  }
  nextBtn.onclick = next;
  q('#' + cfg.id + '-all').onclick = all;
  q('#' + cfg.id + '-reset').onclick = reset;
  ['star', 'bus', 'ring'].forEach(k => { q('#' + cfg.id + '-' + k).onclick = () => setMode(k); });
  ['sfx', 'voice', 'narr'].forEach(k => {
    const b = q('#' + cfg.id + '-' + k);
    const set = () => b.setAttribute('aria-pressed', AUDIO[k] ? 'true' : 'false');
    set();
    b.onclick = () => {
      AUDIO[k] = !AUDIO[k];
      try { localStorage.setItem('rac-' + k, AUDIO[k] ? '1' : '0'); } catch(e) {}
      if (!AUDIO[k] && k !== 'sfx') AUDIO.stop();
      if (AUDIO[k] && k === 'sfx') AUDIO.pop();
      set();
    };
  });
  setMode('star');
  return () => { run++; AUDIO.stop(); };
}

const QUIZ_CIA = [
  {q:'Un dipendente lascia il PC sbloccato in pausa pranzo e un collega curioso legge le buste paga di tutti.', a:'C',
   why:'Qualcuno non autorizzato ha letto dati riservati. Nessun dato è stato cambiato e il sistema funziona: è colpita la riservatezza.', def:'Difesa: blocco automatico dello schermo e permessi minimi sulle cartelle.'},
  {q:'Un malware modifica l’IBAN nelle fatture prima che vengano inviate ai clienti, che pagano il truffatore.', a:'I',
   why:'I dati sono stati alterati di nascosto. È un attacco all’integrità, anche se il danno finale è economico.', def:'Difesa: firme digitali sui documenti e conferma dell’IBAN per telefono.'},
  {q:'Durante il Black Friday il sito di un negozio online va giù per un attacco DDoS e per ore nessuno riesce a comprare.', a:'A',
   why:'Nessun dato è stato letto o modificato, ma il servizio non funziona quando serve: è colpita la disponibilità.', def:'Difesa: protezione anti-DDoS, CDN e load balancer.'},
  {q:'Un attaccante entra nel registro elettronico di una scuola e alza i voti di alcuni studenti.', a:'I',
   why:'I dati esistono ancora e sono raggiungibili, ma non sono più corretti: è un attacco all’integrità.', def:'Difesa: log delle modifiche, controllo degli accessi e verifica in due passaggi.'},
  {q:'Qualcuno intercetta la password di un utente collegato a un Wi-Fi pubblico, mentre fa login su un sito senza HTTPS.', a:'C',
   why:'Un estraneo ha letto un’informazione segreta mentre viaggiava: è colpita la riservatezza.', def:'Difesa: HTTPS ovunque, VPN sulle reti pubbliche, verifica in due passaggi.'},
  {q:'Un’alluvione allaga la sala server di una piccola azienda, che non aveva backup in un altro luogo.', a:'A',
   why:'Non c’è nessun attaccante, ma i dati e i servizi non sono più utilizzabili: anche i disastri naturali colpiscono la disponibilità.', def:'Difesa: backup in un altro luogo o nel cloud e un piano di ripristino provato.'},
  {q:'Il database dei clienti di un’azienda viene rubato e messo in vendita su un forum del dark web.', a:'C',
   why:'I dati sono finiti in mano a chi non doveva vederli. È una violazione della riservatezza, il data breach classico.', def:'Difesa: cifratura del database, accessi minimi e monitoraggio delle esportazioni.'},
  {q:'Scarichi un programma e l’hash SHA-256 del file non corrisponde a quello pubblicato sul sito ufficiale.', a:'I',
   why:'L’impronta diversa significa che il file è stato cambiato, magari con un malware inserito: il controllo serve proprio a verificare l’integrità.', def:'Difesa: non aprire il file e scaricarlo di nuovo dal sito ufficiale.'},
  {q:'Un ransomware cifra tutti i file del server aziendale e chiede un riscatto per restituirli.', a:'A',
   why:'L’azienda non può più usare i propri dati: è colpita soprattutto la disponibilità. Se gli attaccanti minacciano anche di pubblicarli, è colpita pure la riservatezza (doppia estorsione).', def:'Difesa: backup scollegati dalla rete e testati, aggiornamenti, antivirus.'},
  {q:'Un aggiornamento difettoso del software della banca registra alcuni bonifici con l’importo sbagliato.', a:'I',
   why:'Non serve un attaccante: anche un errore che rende i dati scorretti è un problema di integrità.', def:'Difesa: test prima del rilascio, controlli di coerenza e possibilità di tornare alla versione precedente.'}
];
const QLAB = {C:'Riservatezza', I:'Integrità', A:'Disponibilità'};

function mountQuiz(stage, cfg){
  const list = QUIZ_CIA;
  let i = 0, score = 0, answered = false;
  function render(){
    if (i >= list.length) {
      const msg = score === list.length ? 'Perfetto: sai già riconoscere i tre lati del triangolo.' : score >= 7 ? 'Ottimo lavoro. Rileggi le spiegazioni delle risposte sbagliate e riprova.' : 'Buon inizio. Riguarda l’animazione «Il triangolo CIA» e riprova il quiz.';
      stage.innerHTML = `<div class="qwrap"><div class="qtop"><span>Quiz completato</span><span>${list.length} domande</span></div>
<div class="qprog"><i style="width:100%"></i></div>
<div class="qend">${score} / ${list.length}</div><p class="cap" style="min-height:0">${msg}</p>
<div class="bar"><button class="ctl primary" id="q-again">Ricomincia il quiz</button></div></div>`;
      stage.querySelector('#q-again').onclick = () => { i = 0; score = 0; render(); };
      return;
    }
    const it = list[i];
    answered = false;
    stage.innerHTML = `<div class="qwrap">
<div class="qtop"><span>Domanda ${i + 1} di ${list.length}</span><span>Punti: ${score}</span></div>
<div class="qprog"><i style="width:${Math.round(i / list.length * 100)}%"></i></div>
<p class="lab" style="margin:0">Quale lato del triangolo CIA è colpito?</p>
<p class="qcase">${it.q}</p>
<div class="qopts">
  <button class="qopt" data-k="C"><b>Riservatezza</b><span>chi può leggere</span></button>
  <button class="qopt" data-k="I"><b>Integrità</b><span>se i dati sono corretti</span></button>
  <button class="qopt" data-k="A"><b>Disponibilità</b><span>se funziona quando serve</span></button>
</div>
<div class="qfb" hidden></div>
<div class="bar"><button class="ctl primary" id="q-next" hidden>${i + 1 < list.length ? 'Prossima domanda' : 'Vedi il risultato'}</button></div>
</div>`;
    const fb = stage.querySelector('.qfb'), nx = stage.querySelector('#q-next');
    stage.querySelectorAll('.qopt').forEach(b => b.onclick = () => {
      if (answered) return;
      answered = true;
      const ok = b.dataset.k === it.a;
      if (ok) score++;
      stage.querySelectorAll('.qopt').forEach(o => { o.disabled = true; if (o.dataset.k === it.a) o.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      fb.className = 'qfb ' + (ok ? 'ok' : 'no');
      fb.innerHTML = '<strong>' + (ok ? 'Giusto!' : 'Non proprio: è ' + QLAB[it.a].toLowerCase() + '.') + '</strong><p>' + it.why + '</p><p class="def">' + it.def + '</p>';
      fb.hidden = false; nx.hidden = false;
      AUDIO.tone(ok ? 520 : 220, ok ? 880 : 150, 0.25, ok ? 'triangle' : 'sawtooth', 0.08);
      stage.querySelector('.qtop span:last-child').textContent = 'Punti: ' + score;
      nx.focus();
    });
    nx.onclick = () => { i++; render(); };
  }
  render();
  return () => {};
}

// Comandi Linux: scheda di riferimento con ricerca. Riempita a mano man mano.

function mountNota(stage, cfg){
  stage.innerHTML = '<div class="nota">' + (cfg.body || '') + '</div>';
  return () => {};
}

function mountSqli(stage, cfg){
  let run = 0, busy = false, i = 0;
  stage.innerHTML = `
  <div class="esclev" id="sq-badge">Form di login</div>
  <div id="sq-rows">
    <div class="snfrow on" data-r="in"><div class="l">Quello che scrivi nel form</div><div class="v" id="sq-in">utente: anna &middot; password: 1234</div></div>
    <div class="snfrow on" data-r="q"><div class="l">La query che il sito costruisce</div><div class="v" id="sq-q">SELECT * FROM users WHERE username='anna' AND password='1234'</div></div>
    <div class="snfrow on" data-r="res"><div class="l">Risultato</div><div class="v" id="sq-res">&mdash; premi Avanti &mdash;</div></div>
  </div>
  <p class="cap"></p>
  <div class="bar">
    <button class="ctl primary" id="${cfg.id}-next">Avanti</button>
    <button class="ctl" id="${cfg.id}-all">Guarda tutto</button>
    <button class="ctl" id="${cfg.id}-reset">Ricomincia</button>
    <span class="count"></span>
  </div>
  <div class="bar audio">
    <span class="lab">Audio</span>
    <button class="ctl tog" id="${cfg.id}-sfx">Effetti sonori</button>
    <button class="ctl tog" id="${cfg.id}-narr">Narratore</button>
  </div>`;
  const q = s => stage.querySelector(perId(s));
  const cap = q('.cap'), cnt = q('.count'), nextBtn = q('#' + cfg.id + '-next'), badge = q('#sq-badge');
  const wait = ms => new Promise(r => setTimeout(r, reduce ? Math.min(ms, 250) : ms));
  const setCap = t => { cap.textContent = t; AUDIO.narrate(t); };
  const setBadge = (t, cls) => { badge.textContent = t; badge.className = 'esclev' + (cls ? ' ' + cls : ''); };
  const setQ = (html, enc) => { const e = q('#sq-q'); e.innerHTML = html; q('[data-r="q"]').classList.toggle('enc', !!enc); };
  const steps = [
    async () => { setCap('Quando fai login, il sito prende quello che scrivi e lo infila in una query SQL che chiede al database: esiste un utente con QUESTO nome E QUESTA password?'); AUDIO.pop(); },
    async () => { setCap('Password giusta: la query trova 1 riga, quindi ti fa entrare. Tutto regolare.'); q('#sq-res').textContent = '1 riga trovata → accesso consentito'; q('[data-r="res"]').classList.add('clear'); setBadge('Accesso: utente anna', 'user'); AUDIO.pop(); },
    async () => { setCap('Password sbagliata: nessuna riga corrisponde, quindi accesso negato. Fin qui il login funziona come deve.'); q('#sq-in').textContent = 'utente: anna · password: xxxx'; setQ("SELECT * FROM users WHERE username='anna' AND password='xxxx'"); q('#sq-res').textContent = '0 righe → accesso negato'; q('[data-r="res"]').classList.remove('clear'); q('[data-r="res"]').classList.add('enc'); setBadge('Accesso: negato', ''); },
    async () => { setCap('Il difetto: quello che scrivi finisce DIRETTAMENTE nella query, senza controlli. E se al posto del nome scrivessi del codice SQL?'); q('[data-r="res"]').classList.remove('enc'); q('#sq-res').textContent = '—'; setBadge('E se inietto codice?', ''); },
    async () => { setCap("Nel campo utente scrivi:  admin'--  . L'apice chiude la stringa del nome, e i due trattini -- commentano (cioè cancellano) tutto il resto della riga."); q('#sq-in').textContent = "utente: admin'--   · password: (qualsiasi)"; setQ("SELECT * FROM users WHERE username='admin'<mark>'-- ' AND password='...'</mark>", false); AUDIO.pop(); },
    async () => { setCap('La parte commentata sparisce: il controllo della password non viene più eseguito. Resta solo: trova l\'utente admin. Il database lo trova ed entri come admin, senza conoscere la password.'); setQ("SELECT * FROM users WHERE username='admin'"); q('#sq-res').textContent = '1 riga (admin) → accesso come AMMINISTRATORE'; q('[data-r="res"]').classList.add('clear'); setBadge('Accesso: ADMIN ✓ (bypass)', 'root'); },
    async () => { setCap("Variante classica:  ' OR '1'='1  . Aggiunge una condizione sempre vera, quindi la query torna comunque delle righe. La difesa vera: query parametrizzate (prepared statement) e validazione dell'input, che tengono separati i dati dal codice SQL. Solo su siti tuoi o autorizzati."); setQ("... WHERE username='' OR '1'='1' AND password='...'"); q('#sq-res').textContent = "'1'='1' è sempre vero → la query restituisce righe"; }
  ];
  const upd = () => { cnt.textContent = 'Passo ' + i + ' di ' + steps.length; nextBtn.textContent = i >= steps.length ? 'Fine' : 'Avanti'; };
  async function next(){ if (busy || i >= steps.length) return; busy = true; const id = run; await steps[i](); await AUDIO.idle(); if (id !== run) return; i++; busy = false; upd(); }
  async function all(){ if (busy) return; if (i >= steps.length) reset(); const id = run; while (i < steps.length && id === run) { await next(); await wait(1600); } }
  function reset(){
    AUDIO.stop(); run++; busy = false; i = 0;
    q('[data-r="res"]').classList.remove('enc','clear');
    q('#sq-in').textContent = 'utente: anna · password: 1234';
    setQ("SELECT * FROM users WHERE username='anna' AND password='1234'");
    q('#sq-res').textContent = '— premi Avanti —';
    setBadge('Form di login', '');
    setCap('Come un apice e due trattini possono far saltare un login. Premi «Avanti».'); upd();
  }
  nextBtn.onclick = next;
  q('#' + cfg.id + '-all').onclick = all;
  q('#' + cfg.id + '-reset').onclick = reset;
  ['sfx','narr'].forEach(k => {
    const b = q('#' + cfg.id + '-' + k);
    const set = () => b.setAttribute('aria-pressed', AUDIO[k] ? 'true' : 'false');
    set();
    b.onclick = () => { AUDIO[k] = !AUDIO[k]; try { localStorage.setItem('rac-' + k, AUDIO[k] ? '1' : '0'); } catch(e) {} if (!AUDIO[k] && k !== 'sfx') AUDIO.stop(); if (AUDIO[k] && k === 'sfx') AUDIO.pop(); set(); };
  });
  reset();
  return () => { run++; AUDIO.stop(); };
}

function mountLfi(stage, cfg){
  let run = 0, busy = false, i = 0;
  stage.innerHTML = `
  <div class="esclev" id="lf-badge">pagina: home</div>
  <div id="lf-rows">
    <div class="snfrow on" data-r="url"><div class="l">L'URL che visiti</div><div class="v" id="lf-url">http://sito/index.php?page=home.php</div></div>
    <div class="snfrow on" data-r="srv"><div class="l">Cosa fa il server (PHP)</div><div class="v" id="lf-srv">include("home.php")</div></div>
    <div class="snfrow on" data-r="out"><div class="l">Cosa compare nella pagina</div><div class="v" id="lf-out">&mdash; premi Avanti &mdash;</div></div>
  </div>
  <p class="cap"></p>
  <div class="bar">
    <button class="ctl primary" id="${cfg.id}-next">Avanti</button>
    <button class="ctl" id="${cfg.id}-all">Guarda tutto</button>
    <button class="ctl" id="${cfg.id}-reset">Ricomincia</button>
    <span class="count"></span>
  </div>
  <div class="bar audio">
    <span class="lab">Audio</span>
    <button class="ctl tog" id="${cfg.id}-sfx">Effetti sonori</button>
    <button class="ctl tog" id="${cfg.id}-narr">Narratore</button>
  </div>`;
  const q = s => stage.querySelector(perId(s));
  const cap = q('.cap'), cnt = q('.count'), nextBtn = q('#' + cfg.id + '-next'), badge = q('#lf-badge');
  const wait = ms => new Promise(r => setTimeout(r, reduce ? Math.min(ms, 250) : ms));
  const setCap = t => { cap.textContent = t; AUDIO.narrate(t); };
  const setBadge = (t, cls) => { badge.textContent = t; badge.className = 'esclev' + (cls ? ' ' + cls : ''); };
  const steps = [
    async () => { setCap('Molti siti caricano le loro sotto-pagine passando il nome in un parametro dell\'URL, come ?page=home.php. Premi Avanti per vedere cosa succede dietro le quinte.'); AUDIO.pop(); },
    async () => { setCap('Uso normale: chiedi page=home.php, il server fa include("home.php") e ti mostra la home. Fin qui tutto regolare.'); q('#lf-out').textContent = '(contenuto della pagina home)'; q('[data-r="out"]').classList.add('clear'); setBadge('pagina: home', 'user'); AUDIO.pop(); },
    async () => { setCap('Il difetto: il server passa il tuo parametro dritto a include(), SENZA controllare che sia davvero una pagina del sito. Qualsiasi percorso gli dai, lui prova ad aprirlo.'); q('[data-r="out"]').classList.remove('clear'); q('#lf-out').textContent = '—'; setBadge('nessun controllo su page', ''); },
    async () => { setCap('Path traversal: al posto della pagina scrivi ../../../../etc/passwd . Ogni ../ risale di una cartella, finché arrivi alla radice e poi scendi in /etc/passwd.'); q('#lf-url').textContent = 'http://sito/index.php?page=../../../../etc/passwd'; q('#lf-srv').textContent = 'include("../../../../etc/passwd")'; AUDIO.pop(); },
    async () => { setCap('Il server legge quel file e lo stampa nella pagina: ora vedi /etc/passwd, cioè l\'elenco degli utenti del sistema. Hai letto un file interno dal di fuori.'); q('#lf-out').innerHTML = '<span style="color:#D85A30">root:x:0:0:root:/root:/bin/bash<br>www-data:x:33:33:/var/www:/usr/sbin/nologin<br>…</span>'; q('[data-r="out"]').classList.add('enc'); setBadge('LETTO: /etc/passwd ✓', 'root'); },
    async () => { setCap('Su Windows funziona uguale, puntando ad altri file: ..\\..\\..\\Windows\\System32\\drivers\\etc\\hosts . E la LFI non si ferma alla lettura: con qualche trucco (log poisoning, wrapper php) può diventare esecuzione di codice (RCE).'); q('#lf-url').textContent = 'http://sito/index.php?page=..\\..\\..\\Windows\\...\\etc\\hosts'; q('#lf-srv').textContent = 'include(...)'; q('#lf-out').innerHTML = '<span style="color:#D85A30">(contenuto del file hosts di Windows)</span>'; },
    async () => { setCap('La difesa: non passare mai input dell\'utente dritto a include(); accetta solo una lista chiusa di pagine valide (whitelist) e valida il parametro. Prova tutto questo solo su siti tuoi o autorizzati.'); q('[data-r="out"]').classList.remove('enc'); q('#lf-url').textContent = 'whitelist: page ∈ {home, about, contact}'; q('#lf-srv').textContent = 'if (!consentita(page)) blocca();'; q('#lf-out').innerHTML = '<span style="color:#0F6E56">percorso rifiutato → niente file interni</span>'; q('[data-r="out"]').classList.add('clear'); setBadge('con la difesa: bloccato', 'user'); }
  ];
  const upd = () => { cnt.textContent = 'Passo ' + i + ' di ' + steps.length; nextBtn.textContent = i >= steps.length ? 'Fine' : 'Avanti'; };
  async function next(){ if (busy || i >= steps.length) return; busy = true; const id = run; await steps[i](); await AUDIO.idle(); if (id !== run) return; i++; busy = false; upd(); }
  async function all(){ if (busy) return; if (i >= steps.length) reset(); const id = run; while (i < steps.length && id === run) { await next(); await wait(1600); } }
  function reset(){
    AUDIO.stop(); run++; busy = false; i = 0;
    q('[data-r="out"]').classList.remove('enc','clear');
    q('#lf-url').textContent = 'http://sito/index.php?page=home.php';
    q('#lf-srv').textContent = 'include("home.php")';
    q('#lf-out').textContent = '— premi Avanti —';
    setBadge('pagina: home', '');
    setCap('Come un parametro dell\'URL può far leggere i file interni del server. Premi «Avanti».'); upd();
  }
  nextBtn.onclick = next;
  q('#' + cfg.id + '-all').onclick = all;
  q('#' + cfg.id + '-reset').onclick = reset;
  ['sfx','narr'].forEach(k => {
    const b = q('#' + cfg.id + '-' + k);
    const set = () => b.setAttribute('aria-pressed', AUDIO[k] ? 'true' : 'false');
    set();
    b.onclick = () => { AUDIO[k] = !AUDIO[k]; try { localStorage.setItem('rac-' + k, AUDIO[k] ? '1' : '0'); } catch(e) {} if (!AUDIO[k] && k !== 'sfx') AUDIO.stop(); if (AUDIO[k] && k === 'sfx') AUDIO.pop(); set(); };
  });
  reset();
  return () => { run++; AUDIO.stop(); };
}

function mountSsti(stage, cfg){
  let run = 0, busy = false, i = 0;
  stage.innerHTML = `
  <div class="esclev" id="st-badge">pagina di benvenuto</div>
  <div id="st-rows">
    <div class="snfrow on" data-r="in"><div class="l">Quello che scrivi (es. il tuo nome)</div><div class="v" id="st-in">Mario</div></div>
    <div class="snfrow on" data-r="tpl"><div class="l">Come il server costruisce la pagina</div><div class="v" id="st-tpl">template: "Ciao " + nome</div></div>
    <div class="snfrow on" data-r="out"><div class="l">Cosa compare nella pagina</div><div class="v" id="st-out">&mdash; premi Avanti &mdash;</div></div>
  </div>
  <p class="cap"></p>
  <div class="bar">
    <button class="ctl primary" id="${cfg.id}-next">Avanti</button>
    <button class="ctl" id="${cfg.id}-all">Guarda tutto</button>
    <button class="ctl" id="${cfg.id}-reset">Ricomincia</button>
    <span class="count"></span>
  </div>
  <div class="bar audio">
    <span class="lab">Audio</span>
    <button class="ctl tog" id="${cfg.id}-sfx">Effetti sonori</button>
    <button class="ctl tog" id="${cfg.id}-narr">Narratore</button>
  </div>`;
  const q = s => stage.querySelector(perId(s));
  const cap = q('.cap'), cnt = q('.count'), nextBtn = q('#' + cfg.id + '-next'), badge = q('#st-badge');
  const wait = ms => new Promise(r => setTimeout(r, reduce ? Math.min(ms, 250) : ms));
  const setCap = t => { cap.textContent = t; AUDIO.narrate(t); };
  const setBadge = (t, cls) => { badge.textContent = t; badge.className = 'esclev' + (cls ? ' ' + cls : ''); };
  const steps = [
    async () => { setCap('Molti siti usano un "template engine" (Jinja, Twig...) per costruire le pagine: un modello con dei buchi che vengono riempiti con i tuoi dati, come il tuo nome in una pagina di benvenuto.'); AUDIO.pop(); },
    async () => { setCap('Uso normale: scrivi Mario, il server lo mette nel template e la pagina mostra "Ciao Mario". Tutto regolare.'); q('#st-out').textContent = 'Ciao Mario'; q('[data-r="out"]').classList.add('clear'); setBadge('tutto normale', 'user'); AUDIO.pop(); },
    async () => { setCap('Il difetto nasce se il server infila il tuo input DENTRO il template invece di trattarlo come semplice dato. In quel caso il motore potrebbe interpretare quello che scrivi come codice del template.'); q('[data-r="out"]').classList.remove('clear'); q('#st-out').textContent = '—'; setBadge('e se scrivo codice del template?', ''); },
    async () => { setCap('Il test classico: invece del nome scrivi  {{7*7}}  . Se la pagina ti risponde 49, vuol dire che il server ha CALCOLATO l\'espressione: non ti ha mostrato il testo, l\'ha eseguito. È vulnerabile a SSTI.'); q('#st-in').textContent = '{{7*7}}'; q('#st-tpl').textContent = 'template: "Ciao " + {{7*7}}'; q('#st-out').innerHTML = '<span style="color:#D85A30">Ciao 49</span>'; q('[data-r="out"]').classList.add('enc'); setBadge('VULNERABILE: ha calcolato 49', 'root'); },
    async () => { setCap('Da qui si sale: se il motore esegue le tue espressioni, puoi raggiungere gli oggetti interni del linguaggio e arrivare a leggere file o ESEGUIRE comandi di sistema (RCE). Il {{7*7}} è solo la spia che la porta è aperta.'); q('#st-in').textContent = "{{ ...accesso agli oggetti interni... }}"; q('#st-out').innerHTML = '<span style="color:#D85A30">(output di un comando di sistema) → RCE</span>'; setBadge('da 49 a esecuzione codice', 'root'); },
    async () => { setCap('La difesa: tratta l\'input dell\'utente come DATO, mai come parte del template; usa l\'auto-escape e, se serve, un motore in modalità sandbox. Come sempre: prova solo su siti tuoi o autorizzati.'); q('[data-r="out"]').classList.remove('enc'); q('#st-in').textContent = '{{7*7}}'; q('#st-tpl').textContent = 'render(template_fisso, nome=input)  // input = dato'; q('#st-out').innerHTML = '<span style="color:#0F6E56">Ciao {{7*7}}  (mostrato come testo, non calcolato)</span>'; q('[data-r="out"]').classList.add('clear'); setBadge('con la difesa: solo testo', 'user'); }
  ];
  const upd = () => { cnt.textContent = 'Passo ' + i + ' di ' + steps.length; nextBtn.textContent = i >= steps.length ? 'Fine' : 'Avanti'; };
  async function next(){ if (busy || i >= steps.length) return; busy = true; const id = run; await steps[i](); await AUDIO.idle(); if (id !== run) return; i++; busy = false; upd(); }
  async function all(){ if (busy) return; if (i >= steps.length) reset(); const id = run; while (i < steps.length && id === run) { await next(); await wait(1600); } }
  function reset(){
    AUDIO.stop(); run++; busy = false; i = 0;
    q('[data-r="out"]').classList.remove('enc','clear');
    q('#st-in').textContent = 'Mario';
    q('#st-tpl').textContent = 'template: "Ciao " + nome';
    q('#st-out').textContent = '— premi Avanti —';
    setBadge('pagina di benvenuto', '');
    setCap('Come {{7*7}} rivela che un sito esegue quello che scrivi. Premi «Avanti».'); upd();
  }
  nextBtn.onclick = next;
  q('#' + cfg.id + '-all').onclick = all;
  q('#' + cfg.id + '-reset').onclick = reset;
  ['sfx','narr'].forEach(k => {
    const b = q('#' + cfg.id + '-' + k);
    const set = () => b.setAttribute('aria-pressed', AUDIO[k] ? 'true' : 'false');
    set();
    b.onclick = () => { AUDIO[k] = !AUDIO[k]; try { localStorage.setItem('rac-' + k, AUDIO[k] ? '1' : '0'); } catch(e) {} if (!AUDIO[k] && k !== 'sfx') AUDIO.stop(); if (AUDIO[k] && k === 'sfx') AUDIO.pop(); set(); };
  });
  reset();
  return () => { run++; AUDIO.stop(); };
}

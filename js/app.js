/* Reti a cartoni — assemblaggio finale: ordine, indice, ricerca, copertina e avvio */
const ORDER = ['dhcp-dora','osi','strati','tcp-udp','ack','nic','switch-router','router','topologie','vlan','router-on-a-stick','port-security','due-reti-dhcp-dns','routing-statico','wlan','ping-due-lan','ping-timeout','porte','ip-pubblico-privato','subnetting','ipv4-ipv6','nat','dns','dns-record','traceroute','n-gan','n-gateway','n-icmp','n-isp','n-mac','n-pan','n-osi-pratico','n-proxy','n-tcpip','n-topology','n-wan','n-arp','n-tcp','n-udp','sito-web','http','cookie','https','burp','email','load-balancer','w-apache','w-nginx','w-nodejs','w-express','w-php','w-database','w-server','w-frameworks','w-template-engines','w-ssti','ssti-anim','w-xss','w-idor','w-sql','sqli-anim','w-sqli-bypass','w-lfi','lfi-anim','w-rfi','w-file-inclusion','w-include','w-url','w-fqdn','w-subdomain','w-vhost','w-magento','w-wappalyzer','w-mysql','avvio','filesystem','filesystem-win','processi','permessi','cmd-powershell','it-ad-dc','it-anydesk-rdp','it-putty','it-raid','it-sata-sas','it-swap','it-cache','it-hypervisor','it-ncpa','lnx-comandi-sistema','lnx-manutenzione','lnx-hosts','it-cli','it-gui','cia','dad','quiz-cia','firewall','waf','enumerazione','checklist-enum','sec-metodo-box','exploit-map','checklist-escala','exploit-flow','sec-vuln-exploit-payload','sec-eternalblue','escalation','wireshark','vpn','ssh','malware','phishing','ingegneria-sociale','sec-prompt-injection','crittografia','hash','brute-force','crack-lookup','2fa','sec-evil-winrm','sec-netbios','sec-ntlm','sec-nthash','sec-netntlmv2','sec-responder','sec-monikerlink','sec-mitm','mitm-anim','sec-spoofing','sec-dmz','sec-pret','sec-ncat','sec-xfreerdp','sec-winrm','sec-sock-puppet','sec-google-dork','sec-geo-exif','sec-hash','sec-openvpn','sec-binari','sec-file-nascosti','yeti-anim','sec-dicom-osint','sec-debuter','sec-reverse-shell','revshell-anim','sec-payload','sec-mongodb','sec-redis','sec-rsync','sec-rpc','sec-rdp','sec-ddos','sec-hacking','sec-malware','sec-pharming','sec-phishing','sec-ransomware','sec-spam','sec-spyware','sec-trojan','sec-virus','sec-wifi-eaves','sec-worm','sec-metodo-1','sec-metodo-2','sec-metodo-3','comandi-linux','comandi-windows','porte-comuni','algo-algorithme-factorielle','algo-complexit-d-un-algorithme','algo-creer-un-algorithme','algo-esponenziale-o-fattoriale','algo-integrer-l-algorithme-dans-le-code','algo-programma','algo-tableaux','algo-caesar-cypher','algo-hangman','algo-password-generator','algo-puissance','algo-sum-two-smallest-numbers','algo-coda-del-supermercato','algo-product-of-consecutive-fibonacci-numbers','prog-glossaire','prog-caricare-su-git','prog-commit-form-plaintext','prog-readme-form','prog-oop-implementation','prog-pow','prog-main','prog-pandas-cheat-sheet','prog-assert','prog-boolean-expression','prog-built-in-functions','prog-callbacks-et-lambdas','prog-chr','prog-collections-counter','prog-continue','prog-count','prog-dictionary-comprehension','prog-divmod','prog-enumerate','prog-errors-names-and-exceptions','prog-filter','prog-fonctions-recursives','prog-fonctions','prog-generator','prog-gestione-dei-file-in-python','prog-get','prog-getattr','prog-groupby','prog-headq','prog-inferieur-inferieur','prog-isalnum','prog-islower','prog-isspace','prog-issubset','prog-isupper','prog-iter','prog-itertools','prog-lambda','prog-list','prog-lista-di-configurazioni','prog-machine','prog-map','prog-math-ceil','prog-modulo-string','prog-ord','prog-parametre-de-fonction','prog-platform','prog-prettytable','prog-processor','prog-random','prog-replace','prog-return-break-exit','prog-setattr','prog-sort-e-sorted','prog-split','prog-startswith','prog-strip','prog-swapcase','prog-system','prog-title-vs-capwords','prog-title','prog-try-except-else','prog-tuple-unpacking','prog-turtle-concetti-e-comandi-base','prog-variable','prog-vars','prog-version','prog-zip','prog-boucle-for','prog-boucle-while-not','prog-boucle-while','prog-any-et-all','prog-append-extend-insert','prog-dictionnaire','prog-exercices','prog-fonctions-et-tuples','prog-index-find-et-count','prog-join-et-split','prog-le-set','prog-list-comprehension','prog-liste-vs-dictionnaire','prog-listes','prog-slices','prog-sort-and-sorted','prog-tuples','prog-zip-x','prog-boolean','prog-while-true','prog-a-quoi-sa-sert','prog-exercices-x','prog-isinstance','prog-mises-en-situations','prog-mini-snake-testuale','prog-coffee-machine-oop-version','prog-coffee-machine','prog-convertisseur','prog-cuisson-des-ufs','prog-d-placer-la-tortue','prog-higher-lower-game','prog-le-jeu-de-maths','prog-nombre-magique','prog-pizzas-v1','prog-pizzas-v2-objets','prog-quelle-est-la-capitale','prog-quiz','prog-simon','prog-texttyper-effetto-digitazione-in-python','prog-turtle-crossing-game'];
ANIMS.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

const CATS = ['Reti', 'Web', 'Sistemi operativi', 'Sicurezza', 'Programmazione', 'Algoritmi', 'Comandi Linux', 'Comandi Windows', 'Porte'];

function buildIndex(current){
  const nav = document.getElementById('index');
  nav.innerHTML = '';
  let n = 0;
  CATS.forEach(cat => {
    const list = ANIMS.filter(a => a.cat === cat);
    if (!list.length) return;
    const sec = document.createElement('section');
    sec.className = 'cat';
    sec.innerHTML = '<h2>' + cat + '</h2>';
    const ol = document.createElement('ol');
    list.forEach(a => {
      n++;
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.className = 'item';
      b.id = 'nav-' + a.id;
      b.setAttribute('aria-current', a.id === current ? 'true' : 'false');
      b.innerHTML = '<span class="num">' + String(n).padStart(2,'0') + '</span><span><strong>' + a.title + '</strong><span class="s">' + a.summary + '</span></span>';
      b.onclick = () => open(a.id);
      li.appendChild(b); ol.appendChild(li);
    });
    sec.appendChild(ol);
    nav.appendChild(sec);
  });
  const p = document.createElement('p');
  p.className = 'hint';
  p.textContent = 'Le nuove animazioni create in chat vengono aggiunte qui, nella categoria giusta.';
  nav.appendChild(p);
}

let destroy = null;
function open(id){
  const a = ANIMS.find(x => x.id === id) || ANIMS[0];
  if (destroy) destroy();
  const p = document.getElementById('player');
  p.innerHTML = '<h2>' + a.title + '</h2><p class="meta">' + a.cat + ' · ' + a.summary + '</p><div class="stage"></div>';
  destroy = (a.mount || mountScene)(p.querySelector('.stage'), a);
  buildIndex(a.id);
  try { history.replaceState(null, '', '#' + a.id); } catch(e) {}
}

// ---- Copertina ----
const CAT_INFO = {
  'Reti': {c:'#378ADD', ex:'IP, DHCP, DNS, NAT, switch, router, VLAN e Wi-Fi'},
  'Web': {c:'#1D9E75', ex:'HTTP, cookie e cosa succede quando apri un sito in HTTPS'},
  'Sistemi operativi': {c:'#BA7517', ex:'Accensione del PC, processi e permessi in Linux'},
  'Sicurezza': {c:'#D85A30', ex:'Triangolo CIA, firewall, malware, phishing, password'},
  'Comandi Linux': {c:'#534AB7', ex:'Scheda cercabile dei comandi del terminale, che cresce col corso'},
  'Comandi Windows': {c:'#185FA5', ex:'Prompt dei comandi e PowerShell, cercabili, con i corrispondenti Linux'},
  'Comandi Cisco': {c:'#2F6FD6', ex:'La CLI di router e switch Cisco in Packet Tracer: VLAN, trunk, router on a stick, DHCP, ACL, rotte e NAT'},
  'Programmazione': {c:'#C65D9E', ex:'Python: funzioni, strutture dati, OOP, moduli e progetti'},
  'Algoritmi': {c:'#2BA7A0', ex:'Pensare in algoritmi: complessità, ricorsione, esercizi'},
  'Porte': {c:'#0F6E56', ex:'Le porte comuni e i loro servizi, cercabili, con i rischi segnalati'}
};
const MESI = {gennaio:1,febbraio:2,marzo:3,aprile:4,maggio:5,giugno:6,luglio:7,agosto:8,settembre:9,ottobre:10,novembre:11,dicembre:12};
const dayKey = s => { const [d, m, y] = (s || '').split(' '); return (+y || 0) * 10000 + (MESI[m] || 0) * 100 + (+d || 0); };

function showApp(id){
  document.getElementById('landing').hidden = true;
  document.getElementById('app').hidden = false;
  open(id);
  window.scrollTo(0, 0);
}
function showLanding(){
  if (destroy) { destroy(); destroy = null; }
  document.getElementById('app').hidden = true;
  document.getElementById('landing').hidden = false;
  try { history.replaceState(null, '', location.pathname + location.search); } catch(e) {}
  window.scrollTo(0, 0);
}

function buildLanding(){
  const st = document.getElementById('stats');
  const steps = ANIMS.reduce((t, a) => t + (a.steps ? a.steps.length : 5), 0);
  st.innerHTML = '<div><b>' + ANIMS.length + '</b><span>animazioni</span></div><div><b>' + CATS.length + '</b><span>aree</span></div><div><b>' + steps + '</b><span>passi da seguire</span></div>';

  const cats = document.getElementById('cats');
  CATS.forEach(cat => {
    const list = ANIMS.filter(a => a.cat === cat);
    if (!list.length) return;
    const b = document.createElement('button');
    b.className = 'catcard';
    b.innerHTML = '<span class="dot" style="background:' + CAT_INFO[cat].c + '"></span><strong>' + cat + '</strong><span class="n">' + list.length + (list.length === 1 ? ' animazione' : ' animazioni') + '</span><span class="ex">' + CAT_INFO[cat].ex + '</span>';
    b.onclick = () => showApp(list[0].id);
    cats.appendChild(b);
  });

  const recent = document.getElementById('recent');
  ANIMS.map((a, k) => ({a, k})).sort((x, y) => dayKey(y.a.created) - dayKey(x.a.created) || y.k - x.k).slice(0, 4).forEach(({a}) => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.innerHTML = '<span class="t1">' + a.title + '</span><span class="t2">' + a.cat + ' · ' + a.summary + '</span><span class="d">' + a.created.replace(' 2026', '') + '</span>';
    b.onclick = () => showApp(a.id);
    li.appendChild(b); recent.appendChild(li);
  });

  // scena: PC, router e server con un pacchetto che fa avanti e indietro
  const actors = [
    {type:'computer', x:110}, {type:'router', x:340}, {type:'server', x:570}
  ];
  let svg = '<svg viewBox="0 30 680 280">';
  svg += '<line x1="110" y1="258" x2="570" y2="258" stroke="#888780" stroke-width="3" stroke-linecap="round"/>';
  actors.forEach((a, k) => { svg += '<g class="bob d' + k + '">' + DRAW[a.type](a) + '</g>'; });
  svg += '<text class="th" x="110" y="290" text-anchor="middle">Il tuo PC</text><text class="th" x="340" y="290" text-anchor="middle">Router</text><text class="th" x="570" y="290" text-anchor="middle">Sito web</text>';
  svg += '<g data-b="hb" class="bubble"><rect rx="10" height="30" y="44" x="230" width="220" stroke-width="1"/><text class="t" y="64" x="340" text-anchor="middle">Pacchetto in viaggio!</text></g>';
  svg += '<g id="hero-pkt" transform="translate(110,140)"><rect x="-20" y="-14" width="40" height="28" rx="4" fill="#FAC775" stroke="#854F0B" stroke-width="1.5"/><path d="M-20 -12 L0 3 L20 -12" fill="none" stroke="#854F0B" stroke-width="1.5"/><circle cx="-7" cy="6" r="2.5" fill="#412402"/><circle cx="7" cy="6" r="2.5" fill="#412402"/><path d="M-4 10 Q0 13 4 10" fill="none" stroke="#412402" stroke-width="1.5" stroke-linecap="round"/></g>';
  svg += '</svg>';
  document.getElementById('hero-scene').innerHTML = svg;
  const pkt = document.getElementById('hero-pkt');
  if (reduce) { pkt.setAttribute('transform', 'translate(340,120)'); return; }
  const t0 = performance.now();
  (function f(now){
    if (document.getElementById('landing').hidden) { requestAnimationFrame(f); return; }
    const k = ((now - t0) / 4200) % 1, p = k < .5 ? k * 2 : 2 - k * 2, e = p < .5 ? 2*p*p : 1 - Math.pow(-2*p + 2, 2) / 2;
    pkt.setAttribute('transform', 'translate(' + (110 + 460 * e) + ',' + (140 - Math.sin(e * Math.PI) * 34) + ')');
    requestAnimationFrame(f);
  })(t0);
}

buildLanding();
document.getElementById('go-first').onclick = () => showApp(ANIMS[0].id);
document.getElementById('go-index').onclick = () => { showApp(ANIMS[0].id); const n = document.getElementById('index'); if (n) n.scrollIntoView({block:'start'}); };
document.getElementById('go-home').onclick = showLanding;

(function(){
  const inp = document.getElementById('landing-search');
  const box = document.getElementById('search-results');
  if (!inp || !box) return;
  const norm = t => (t || '').toString().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const esc = t => (t || '').toString().replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const catCol = c => (CAT_INFO[c] && CAT_INFO[c].c) || 'var(--accent)';
  let hl = -1, cur = [];
  // indice dei comandi e delle porte (dentro le schede), così anche "nmap", "gobuster", "443" si trovano
  const CMDIDX = [];
  try {
    COMMANDS.forEach(x => CMDIDX.push({ id:'comandi-linux', q:x.c, title:x.c, sub:'Comando Linux · ' + x.g, dot:catCol('Comandi Linux'), hay:norm(x.c + ' ' + x.d + ' ' + x.g) }));
    WINCOMMANDS.forEach(x => CMDIDX.push({ id:'comandi-windows', q:x.c, title:x.c, sub:'Comando Windows · ' + x.g, dot:catCol('Comandi Windows'), hay:norm(x.c + ' ' + x.d + ' ' + x.g) }));
    CISCOCOMMANDS.forEach(x => CMDIDX.push({ id:'comandi-cisco', q:x.c, title:x.c, sub:'Comando Cisco · ' + x.g, dot:catCol('Comandi Cisco'), hay:norm(x.c + ' ' + x.d + ' ' + x.g) }));
    PORTS.forEach(x => CMDIDX.push({ id:'porte-comuni', q:('' + x.p).split(/[\s/]/)[0], title:'Porta ' + x.p + ' · ' + x.s, sub:'Porta · ' + x.t, dot:catCol('Porte'), hay:norm(x.p + ' ' + x.s + ' ' + x.t + ' ' + x.n) }));
  } catch(e) {}
  const hit = (hay, words) => words.every(w => hay.includes(w.length >= 4 ? w.slice(0, 4) : w));
  function results(qs){
    const words = norm(qs).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const w0 = words[0], w0p = w0.length >= 4 ? w0.slice(0, 4) : w0;
    const sc = title => { const t = norm(title); return t.startsWith(w0p) ? 2 : (t.includes(w0p) ? 1 : 0); };
    const topics = ORDER.map(id => ANIMS.find(a => a.id === id)).filter(Boolean)
      .filter(a => hit(norm(a.title + ' ' + a.summary + ' ' + a.cat), words))
      .map(a => ({ id:a.id, q:'', title:a.title, sub:a.cat + ' · ' + a.summary, dot:catCol(a.cat), kind:0, s:sc(a.title) }));
    const cmds = CMDIDX.filter(x => hit(x.hay, words)).map(x => ({ id:x.id, q:x.q, title:x.title, sub:x.sub, dot:x.dot, kind:1, s:sc(x.title) }));
    return topics.concat(cmds).sort((a, b) => b.s - a.s || a.kind - b.kind).slice(0, 12);
  }
  function render(){
    cur = results(inp.value); hl = -1;
    if (!inp.value.trim()) { box.hidden = true; box.innerHTML = ''; inp.setAttribute('aria-expanded', 'false'); return; }
    if (!cur.length) { box.innerHTML = '<li class="snomatch">Nessun risultato. Prova con un’altra parola.</li>'; box.hidden = false; inp.setAttribute('aria-expanded', 'true'); return; }
    box.innerHTML = cur.map((r, k) => '<li role="option"><button type="button" data-k="' + k + '"><span class="sdot" style="background:' + (r.dot || 'var(--accent)') + '"></span><span class="stx"><strong>' + esc(r.title) + '</strong><span>' + esc(r.sub) + '</span></span></button></li>').join('');
    box.hidden = false; inp.setAttribute('aria-expanded', 'true');
  }
  function setHl(n){
    const btns = box.querySelectorAll('button[data-k]');
    if (!btns.length) return;
    hl = (n + btns.length) % btns.length;
    btns.forEach((b, k) => b.classList.toggle('hl', k === hl));
    btns[hl].scrollIntoView({ block: 'nearest' });
  }
  function pick(r){
    if (!r) return;
    showApp(r.id);
    if (r.q) { const term = r.q; setTimeout(() => { const ci = document.querySelector('#player .cmdbar input'); if (ci) { ci.value = term; ci.dispatchEvent(new Event('input', { bubbles: true })); try { ci.focus(); } catch(e) {} } }, 0); }
  }
  inp.addEventListener('input', render);
  box.addEventListener('click', e => { const b = e.target.closest('button[data-k]'); if (b) pick(cur[+b.getAttribute('data-k')]); });
  inp.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setHl(hl + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHl(hl - 1); }
    else if (e.key === 'Enter') { pick(hl >= 0 ? cur[hl] : cur[0]); }
    else if (e.key === 'Escape') { inp.value = ''; render(); }
  });
  document.addEventListener('click', e => { if (!e.target.closest('.hsearch')) { box.hidden = true; inp.setAttribute('aria-expanded', 'false'); } });
})();

const start = (location.hash || '').slice(1);
if (ANIMS.some(a => a.id === start)) showApp(start);

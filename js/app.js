/* Front’N — dati condivisi: ordine delle note, aree, colori e ricerca.
   L'interfaccia (esplora file, nota, collegamenti, grafo) sta in js/vault.js. */
const ORDER = ['dhcp-dora','osi','strati','tcp-udp','ack','nic','switch-router','router','topologie','vlan','router-on-a-stick','port-security','due-reti-dhcp-dns','routing-statico','wlan','ping-due-lan','ping-timeout','porte','ip-pubblico-privato','subnetting','ipv4-ipv6','nat','dns','dns-record','traceroute','n-gan','n-gateway','n-icmp','n-isp','n-mac','n-pan','n-osi-pratico','n-proxy','n-tcpip','n-topology','n-wan','n-arp','n-tcp','n-udp','sito-web','http','cookie','https','burp','email','load-balancer','w-apache','w-nginx','w-nodejs','w-express','w-php','w-database','w-server','w-frameworks','w-template-engines','w-ssti','ssti-anim','w-xss','w-idor','w-sql','sqli-anim','w-sqli-bypass','w-lfi','lfi-anim','w-rfi','w-file-inclusion','w-include','w-url','w-fqdn','w-subdomain','w-vhost','w-magento','w-wappalyzer','w-mysql','avvio','filesystem','filesystem-win','processi','permessi','cmd-powershell','it-ad-dc','it-anydesk-rdp','it-putty','it-raid','it-sata-sas','it-swap','it-cache','it-hypervisor','it-ncpa','lnx-comandi-sistema','lnx-manutenzione','lnx-hosts','it-cli','it-gui','cia','dad','quiz-cia','firewall','waf','enumerazione','checklist-enum','sec-metodo-box','exploit-map','checklist-escala','exploit-flow','basic-pentest','sec-vuln-exploit-payload','sec-eternalblue','escalation','sec-suid','sec-sudo-chroot','wireshark','vpn','ssh','malware','phishing','ingegneria-sociale','sec-prompt-injection','crittografia','hash','brute-force','crack-lookup','2fa','sec-evil-winrm','sec-netbios','sec-ntlm','sec-nthash','sec-mimikatz','sec-netntlmv2','sec-responder','sec-monikerlink','sec-mitm','mitm-anim','sec-spoofing','sec-dmz','sec-pret','sec-ncat','sec-xfreerdp','sec-winrm','sec-sock-puppet','sec-google-dork','sec-geo-exif','sec-hash','sec-openvpn','sec-binari','sec-file-nascosti','yeti-anim','sec-dicom-osint','sec-debuter','sec-reverse-shell','revshell-anim','shell-web','sec-payload','sec-payloadsallthethings','sec-mongodb','sec-redis','sec-rsync','sec-rpc','sec-rdp','sec-ddos','sec-hacking','sec-malware','sec-pharming','sec-phishing','sec-ransomware','sec-spam','sec-spyware','sec-trojan','sec-virus','sec-wifi-eaves','sec-worm','sec-metodo-1','sec-metodo-2','sec-metodo-3','comandi-linux','comandi-windows','comandi-cisco','porte-comuni','algo-algorithme-factorielle','algo-complexit-d-un-algorithme','algo-creer-un-algorithme','algo-esponenziale-o-fattoriale','algo-integrer-l-algorithme-dans-le-code','algo-programma','algo-tableaux','algo-caesar-cypher','algo-hangman','algo-password-generator','algo-puissance','algo-sum-two-smallest-numbers','algo-coda-del-supermercato','algo-product-of-consecutive-fibonacci-numbers','prog-glossaire','prog-a-quoi-sa-sert','prog-variable','prog-boolean','prog-boolean-expression','prog-inferieur-inferieur','prog-isinstance','prog-return-break-exit','prog-continue','prog-errors-names-and-exceptions','prog-try-except-else','prog-assert','prog-main','prog-boucle-for','prog-boucle-while','prog-boucle-while-not','prog-while-true','prog-enumerate','prog-zip','prog-zip-x','prog-iter','prog-itertools','prog-generator','prog-fonctions','prog-parametre-de-fonction','prog-fonctions-et-tuples','prog-fonctions-recursives','prog-lambda','prog-callbacks-et-lambdas','prog-map','prog-filter','prog-any-et-all','prog-built-in-functions','prog-modulo-string','prog-chr','prog-ord','prog-isalnum','prog-islower','prog-isupper','prog-isspace','prog-startswith','prog-title','prog-title-vs-capwords','prog-swapcase','prog-strip','prog-replace','prog-split','prog-join-et-split','prog-index-find-et-count','prog-count','prog-listes','prog-list','prog-append-extend-insert','prog-slices','prog-list-comprehension','prog-sort-and-sorted','prog-sort-e-sorted','prog-tuples','prog-tuple-unpacking','prog-le-set','prog-issubset','prog-dictionnaire','prog-get','prog-dictionary-comprehension','prog-liste-vs-dictionnaire','prog-lista-di-configurazioni','prog-collections-counter','prog-groupby','prog-headq','prog-pow','prog-divmod','prog-math-ceil','prog-random','prog-oop-implementation','prog-getattr','prog-setattr','prog-vars','prog-gestione-dei-file-in-python','prog-platform','prog-system','prog-version','prog-machine','prog-processor','prog-prettytable','prog-pandas-cheat-sheet','prog-turtle-concetti-e-comandi-base','prog-caricare-su-git','prog-commit-form-plaintext','prog-readme-form','prog-exercices','prog-exercices-x','prog-mises-en-situations','prog-mini-snake-testuale','prog-coffee-machine-oop-version','prog-coffee-machine','prog-convertisseur','prog-cuisson-des-ufs','prog-d-placer-la-tortue','prog-higher-lower-game','prog-le-jeu-de-maths','prog-nombre-magique','prog-pizzas-v1','prog-pizzas-v2-objets','prog-quelle-est-la-capitale','prog-quiz','prog-simon','prog-texttyper-effetto-digitazione-in-python','prog-turtle-crossing-game'];
ANIMS.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

const CATS = ['Reti', 'Web', 'Sistemi operativi', 'Sicurezza', 'Programmazione', 'Algoritmi', 'Comandi Linux', 'Comandi Windows', 'Comandi Cisco', 'Porte'];

// ---- Aree: colore e descrizione ----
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

// ---- Ricerca (Ctrl+K): note, comandi e porte ----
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
    else if (e.key === 'Escape') { inp.value = ''; render(); chiudiCerca(); }
  });
  document.addEventListener('click', e => { if (!e.target.closest('.cerca')) { box.hidden = true; inp.setAttribute('aria-expanded', 'false'); } });
})();


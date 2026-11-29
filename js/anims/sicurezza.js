/* Reti a cartoni — animazioni · Sicurezza */
ANIMS.push(
  {
    id:'crack-lookup', cat:'Sicurezza', title:'Craccare un hash: lookup vs forza bruta', summary:'Perché CrackStation è istantaneo e perché il sale lo batte', created:'29 novembre 2026',
    mount: mountCrack
  },
  {
    id:'checklist-enum', cat:'Sicurezza', title:'Checklist di enumerazione', summary:'Il metodo passo-passo per le macchine palestra', created:'18 novembre 2026',
    mount: mountChecklist
  },
  {
    id:'exploit-map', cat:'Sicurezza', title:'Exploitation: cosa ho trovato, cosa uso', summary:'La tabella dall\'enumerazione allo strumento giusto', created:'22 novembre 2026',
    mount: mountExploitMap
  },
  {
    id:'checklist-escala', cat:'Sicurezza', title:'Checklist di privilege escalation', summary:'I primi controlli per salire da utente a root', created:'22 novembre 2026',
    mount: mountChecklist, data: ESCALATION_CHECK, store: 'rac-escala', resetLabel: 'Azzera', note: 'I primi controlli per salire a root, su macchine tue o palestra. Le spunte restano salvate su questo dispositivo.'
  },
  {
    id:'wireshark', cat:'Sicurezza', title:'Wireshark: leggere i pacchetti', summary:'Un pacchetto strato per strato, in chiaro o cifrato', created:'18 novembre 2026',
    mount: mountSniff
  },
  {
    id:'exploit-flow', cat:'Sicurezza', title:'Dal servizio alla shell: il flusso di un CTF', summary:'nmap \u2192 CVE \u2192 searchsploit \u2192 exploit \u2192 shell \u2192 root', created:'21 novembre 2026',
    mount: mountChain
  },
  {
    id:'escalation', cat:'Sicurezza', title:'Privilege escalation: da utente a root', summary:'La scala dei privilegi con sudo -l e GTFOBins', created:'21 novembre 2026',
    mount: mountEscala
  },
  {
    id:'shell-web', cat:'Sicurezza', title:'Reverse shell web: dalla pagina di upload a root', summary:'Upload bloccato → .phtml → netcat → www-data → SUID → root', created:'25 novembre 2026',
    zones:[
      {x:20, w:300, color:'#378ADD', label:'La tua AttackBox'},
      {x:360, w:300, color:'#D85A30', label:'Macchina bersaglio'}
    ],
    actors:[
      {id:'A', type:'computer', x:130, name:'AttackBox', sub:'tu · nc in ascolto'},
      {id:'T', type:'server', x:540, color:'coral', name:'Sito /panel', sub:'pagina di upload'}
    ],
    legend:['ping','att','ok','drop'],
    start:'Hai trovato con gobuster una pagina di upload (per esempio /panel con /uploads). L’idea: caricare un file che È una shell, aprirlo dal sito e farti «richiamare» sul tuo computer. Poi da dentro sali a root. Premi «Avanti». Sempre solo su macchine palestra o autorizzate.',
    steps:[
      async s => { s.cap('Punto di partenza: gobuster ti ha mostrato /panel (301) e /uploads (301). /panel è una pagina che accetta file. Qui proverai a caricare una reverse shell in PHP, perché il sito gira in PHP e quindi esegue i file .php.'); s.at('T'); s.sub('T','/panel · accetta file'); },
      async s => { s.cap('Prepari la shell. Su Kali la trovi con find / -name "php-reverse-shell*" 2>/dev/null (esce quella di laudanum in SecLists). La apri e cambi due cose: l’IP con quello della TUA AttackBox (lo leggi con ip a, interfaccia tun0) e la porta, per esempio 4444. Nella versione laudanum togli anche la riga che limita gli IP permessi.'); s.at('A'); s.sub('A','shell pronta: mia IP + porta 4444'); },
      async s => { s.cap('Primo tentativo: carichi shell.php. Ma il sito filtra l’estensione e risponde «non permesso». Non è un vicolo cieco: vuol dire solo che controlla la parola «.php».'); s.kind('upload shell.php','att'); s.at('A'); s.show(true); await s.move('T'); s.say('T','non permesso'); s.kind('rifiutato','drop'); await s.wait(500); s.show(false); },
      async s => { s.cap('Il bypass: rinomini il file con un’estensione che il server esegue lo stesso come PHP ma che il filtro non guarda. Provi .phtml. mv shell.php shell.phtml, e ricarichi.'); s.kind('shell.phtml','att'); s.at('A'); s.show(true); await s.move('T'); s.say('T','caricato in /uploads'); s.kind('200 OK','ok'); await s.move('A'); },
      async s => { s.cap('Prima di aprirla, apri l’orecchio: sul tuo computer lanci il listener nc -lvnp 4444 (la stessa porta che hai messo nel file). Sembra bloccato, ma è giusto: sta aspettando la connessione.'); s.at('A'); s.sub('A','nc -lvnp 4444 · in ascolto'); s.show(false); },
      async s => { s.cap('Ora fai scattare la trappola: dal browser vai in /uploads e apri shell.phtml. Il server esegue il tuo codice, che si collega al tuo netcat. La shell «torna indietro»: sei dentro la macchina.'); s.kind('apri /uploads/shell.phtml','ping'); s.at('T'); s.show(true); await s.move('A'); s.say('A','Connection received!'); s.sub('A','shell: www-data'); },
      async s => { s.cap('Sei dentro, ma come www-data: l’utente debole del server web, non root. Lo confermi con whoami. Il file che cerchi (user.txt) spesso è già leggibile da qui: find / -name user.txt 2>/dev/null, poi cat sul percorso.'); s.at('A'); s.say('A','whoami → www-data'); s.sub('A','dentro · ma non root'); },
      async s => { s.cap('Per root serve la privilege escalation. Enumeri i file col bit SUID: find / -perm -4000 2>/dev/null. Nella lista — in mezzo a tanti nomi normali (passwd, sudo, mount...) — spunta python2.7: quello NON è normale, è la tua via. Verifica: ls -la /usr/bin/python2.7, c’è la «s» nei permessi.'); s.kind('find / -perm -4000','ping'); s.at('A'); s.show(true); await s.wait(500); s.say('A','SUID: python2.7 !'); s.show(false); },
      async s => { s.cap('L’evasione: python gira coi poteri di root, quindi gli dici di impostare l’identità a 0 (root) e aprirti una shell. Due dettagli che stasera ti hanno fatto sbagliare: serve setuid(0) (senza, resti www-data), e os.system vuole UN solo argomento, quindi "/bin/bash" e basta.'); s.at('A'); s.sub('A','python2.7 -c ...setuid(0)...'); },
      async s => { s.cap('whoami → root. Ora leggi la flag finale: find / -name root.txt 2>/dev/null e cat sul percorso (di solito /root/root.txt). ATTENZIONE: il root.txt dev’essere su questa shell del bersaglio, non sul terminale della tua AttackBox — lì un find trova solo file dentro le wordlist. Macchina completata!'); s.kind('whoami → root','ok'); s.at('A'); s.sub('A','ROOT ✓ · cat /root/root.txt'); s.say('A','Sei root. Stanza risolta!'); }
    ]
  },
  {
    id:'basic-pentest', cat:'Sicurezza', title:'SMB, Hydra e John: la catena di Basic Pentesting', summary:'Dalla porta 445 a root, passando per una chiave SSH', created:'22 novembre 2026',
    zones:[
      {x:20, w:300, color:'#378ADD', label:'La tua AttackBox'},
      {x:360, w:300, color:'#D85A30', label:'Macchina bersaglio'}
    ],
    actors:[
      {id:'A', type:'computer', x:130, name:'AttackBox', sub:'tu'},
      {id:'T', type:'server', x:540, color:'coral', name:'Bersaglio', sub:'porta 445 aperta'}
    ],
    legend:['ping','ok'],
    start:'La stanza «Basic Pentesting» mette in fila i mattoni veri del pentesting: enumerazione SMB, brute force con Hydra e cracking di una chiave con John. Premi «Avanti» per ripercorrere la catena.',
    steps:[
      async s => { s.cap('nmap ha trovato la porta 445 aperta: è SMB, il protocollo delle cartelle condivise (stile Windows). È spesso mal configurato, quindi vale sempre la pena curiosare. Il primo passo è chiedere quali condivisioni ci sono.'); s.say('A','445 aperta: guardo le share'); },
      async s => { s.cap('smbclient -L //IP/ -N elenca le condivisioni provando l\'accesso anonimo (-N = senza password). Spunta una share «Anonymous»: aperta a chiunque, nessuna password. Un invito a entrare.'); s.kind('smbclient -L -N','ping'); s.at('A'); s.show(true); await s.move('T'); s.say('T','Share: Anonymous, IPC$'); },
      async s => { s.cap('Entri nella condivisione con smbclient //IP/Anonymous -N e dentro ti muovi come in un FTP: ls, poi get per scaricare. Trovi staff.txt, una nota interna che nomina due dipendenti: jan e kay. Due nomi utente da attaccare.'); s.kind('get staff.txt','ok'); await s.move('A'); s.say('A','Utenti: jan e kay'); s.say('T'); },
      async s => { s.cap('Ora Hydra prova tante password dalla lista rockyou contro il login SSH di jan. È lento perché l\'SSH risponde piano, serve pazienza. Dopo un po\', riga verde: la password di jan è «armando». (Su kay invece non uscirà mai nulla: kay non usa una password, ma una chiave.)'); s.kind('hydra -l jan -P rockyou','ping'); s.at('A'); s.show(true); await s.move('T'); s.say('T','login: jan · pass: armando'); },
      async s => { s.cap('Entri davvero nella macchina: ssh jan@IP, password armando. La home di jan è vuota, è solo un trampolino. Ma nella home di kay trovi .ssh/id_rsa: la chiave privata di kay, il vero bersaglio.'); s.kind('ssh jan@IP','ok'); await s.move('A'); s.sub('A','dentro come jan'); s.say('A','Ho la chiave di kay (id_rsa)'); s.say('T'); },
      async s => { s.cap('La chiave è protetta da una passphrase, quindi da sola non basta. ssh2john la trasforma in un hash che John sa masticare, poi john con rockyou la trova in un lampo (lavora in locale, niente rete): la passphrase è «beeswax».'); s.kind('ssh2john → john','ping'); s.at('A'); s.show(true); s.say('A','passphrase: beeswax'); await s.wait(600); s.show(false); },
      async s => { s.cap('Con chiave + passphrase entri come kay: ssh -i chiave kay@IP. Da kay poi sali fino a root. Catena completa: SMB per i nomi, Hydra per la prima password, John per la chiave. Sono gli stessi passi che ritrovi in decine di macchine.'); s.kind('ssh -i chiave kay@IP','ok'); s.at('A'); s.show(true); await s.move('T'); s.sub('T','accesso come kay → root'); s.say('T','Sei dentro. Macchina completata!'); }
    ]
  },
  {
    id:'cia', cat:'Sicurezza', title:'Il triangolo CIA', summary:'Riservatezza, integrità, disponibilità', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'A', type:'computer', x:90, name:'Anna', sub:'cliente'},
      {id:'M', type:'computer', x:340, color:'coral', mask:true, name:'Intruso', sub:'sta in mezzo'},
      {id:'B', type:'server', x:590, name:'Banca', sub:'servizio online'}
    ],
    legend:['ping','att','drop'],
    start:`La sicurezza informatica protegge tre cose: riservatezza, integrità e disponibilità (in inglese CIA). Premi «Avanti» per vedere cosa succede quando salta ognuna.`,
    steps:[
      async s => { s.cap(`Anna manda un bonifico alla sua banca. In mezzo c’è qualcuno che vorrebbe approfittarne.`); s.say('A',`Bonifico di 100 € a Luca`); },
      async s => { s.cap(`Riservatezza: solo chi è autorizzato deve poter leggere. Se la connessione non è cifrata, l’intruso legge tutto. Difesa: cifratura, come HTTPS.`); s.kind(`bonifico 100 € a Luca`,'ping'); s.at('A'); s.show(true); await s.move('M'); s.say('M',`Leggo tutto!`); },
      async s => { s.cap(`Integrità: i dati non devono essere modificati di nascosto. L’intruso cambia importo e destinatario, ma un controllo di integrità (hash e firme digitali) rivela la modifica e la banca rifiuta.`); s.kind(`bonifico 900 € a Intruso`,'att'); s.say('M',`E ora lo modifico…`); await s.move('B'); s.say('B',`Il controllo non torna!`); s.kind(`rifiutato`,'drop'); await s.wait(800); s.show(false); },
      async s => { s.cap(`Disponibilità: il servizio deve funzionare quando serve. L’intruso inonda la banca di richieste (un attacco DDoS) e il sito non risponde più. Difese: protezioni anti-DDoS, server di riserva, backup.`); s.kind(`1000 richieste al secondo`,'att'); s.at('M'); s.show(true); await s.move('B'); s.say('B',`Troppo traffico…`); s.say('A',`La banca non risponde!`); },
      async s => { s.cap(`Ogni misura di sicurezza protegge almeno uno dei tre lati del triangolo. È il primo modello che si studia in cybersicurezza ed è nel percorso Pre Security.`); s.show(false); s.say('A',`Riservatezza, Integrità, Disponibilità`); }
    ]
  },
  {
    id:'dad', cat:'Sicurezza', title:'La triade DAD', summary:'Il triangolo CIA visto dall’attaccante', created:'6 novembre 2026',
    zones:[{x:20, w:150, color:'#D85A30', label:'Fuori'}, {x:190, w:470, color:'#1D9E75', label:'Azienda'}],
    actors:[
      {id:'H', type:'computer', x:95, color:'coral', mask:true, name:'Attaccante', sub:'vuole fare danni'},
      {id:'D', type:'server', x:290, color:'purple', name:'Database', sub:'clienti e fatture'},
      {id:'U', type:'computer', x:445, name:'Ufficio', sub:'usa i dati'},
      {id:'B', type:'server', x:600, color:'gray', name:'Backup', sub:'copia scollegata'}
    ],
    legend:['att','ok','drop'],
    start:`Il triangolo CIA dice cosa proteggere. La triade DAD dice cosa vuole ottenere chi attacca: Divulgazione, Alterazione, Distruzione. Premi «Avanti».`,
    steps:[
      async s => { s.cap(`DAD sta per Disclosure, Alteration, Destruction. Ogni lettera è il contrario di una lettera di CIA: la divulgazione colpisce la riservatezza, l’alterazione l’integrità, la distruzione la disponibilità.`); s.say('H',`Divulgare, alterare, distruggere`); },
      async s => { s.cap(`D come Divulgazione (Disclosure). L’attaccante entra nel database e porta fuori i dati dei clienti per venderli o pubblicarli. Il contrario della riservatezza. Difese: cifratura, accessi minimi, controllo di chi esporta grandi quantità di dati.`); s.kind(`copia dei dati clienti`,'att'); s.at('D'); s.show(true); s.say('D',`Qualcuno mi sta copiando!`); await s.move('H', 1500); s.say('H',`Li metto in vendita`); },
      async s => { s.cap(`A come Alterazione (Alteration). Senza farsi notare cambia l’IBAN nelle fatture: i clienti pagano lui. Il contrario dell’integrità. Difese: hash e firme digitali, log delle modifiche, controlli incrociati.`); s.kind(`IBAN cambiato`,'att'); s.at('H'); s.show(true); await s.move('D', 1500); await s.move('U'); s.say('U',`La fattura sembra normale…`); },
      async s => { s.cap(`D come Distruzione (Destruction). Un ransomware cifra o cancella tutto: l’ufficio non può più lavorare. Il contrario della disponibilità.`); s.kind(`ransomware`,'att'); s.at('H'); s.show(true); await s.move('D', 1500); s.sub('D','cifrato!'); s.say('D',`Non riesco più ad aprire niente`); s.kind(`dati irraggiungibili`,'drop'); await s.move('U'); s.say('U',`Siamo fermi!`); s.show(false); },
      async s => { s.cap(`La difesa contro la distruzione è il backup scollegato dalla rete, che il ransomware non può raggiungere. Si ripristinano i dati e si riparte. Un backup va provato davvero, prima che serva.`); s.kind(`ripristino`,'ok'); s.at('B'); s.show(true); await s.move('D', 1500); s.sub('D','ripristinato'); s.say('B',`Ecco la copia di ieri`); await s.move('U'); s.say('U',`Si riparte!`); s.show(false); },
      async s => { s.cap(`I ransomware di oggi usano la doppia estorsione: prima copiano i dati (divulgazione), poi li cifrano (distruzione). Così il backup da solo non basta: minacciano comunque di pubblicarli. In sintesi: chi attacca (red team) ragiona in DAD, chi difende (blue team) in CIA.`); s.say('H',`Prima copio, poi cifro`); s.say('B',`E io difendo con CIA`); }
    ]
  },
  {
    id:'quiz-cia', cat:'Sicurezza', title:'Quiz: quale lato della CIA?', summary:'10 casi reali da classificare', created:'6 novembre 2026',
    steps:QUIZ_CIA, mount: mountQuiz
  },
  {
    id:'firewall', cat:'Sicurezza', title:'Il firewall', summary:'Il buttafuori che legge le regole', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'S', type:'server', x:80, name:'Il tuo server', sub:'rete interna'},
      {id:'F', type:'wall', x:265, name:'Firewall', sub:'regole'},
      {id:'G', type:'computer', x:445, color:'teal', name:'Visitatore', sub:'internet'},
      {id:'H', type:'computer', x:600, color:'coral', mask:true, name:'Malintenzionato', sub:'internet'}
    ],
    legend:['ping','att','ok','drop'],
    start:`Il firewall controlla ogni pacchetto che entra o esce e decide in base a regole scritte prima. Premi «Avanti» per metterlo alla prova.`,
    steps:[
      async s => { s.cap(`Le regole di questo firewall: in entrata è aperta solo la porta 443 (il sito web), tutto il resto è bloccato.`); s.say('F',`Regole: 443 sì, resto no`); },
      async s => { s.cap(`Un visitatore apre il sito sulla porta 443: la regola lo permette e il pacchetto passa.`); s.kind(`→ porta 443`,'ping'); s.at('G'); s.show(true); await s.move('F'); s.say('F',`443? Passa pure`); await s.move('S'); s.say('S',`Ecco la pagina`); },
      async s => { s.cap(`Il malintenzionato prova la porta 3389, il desktop remoto di Windows: la regola non lo permette e il pacchetto viene scartato.`); s.kind(`→ porta 3389`,'att'); s.at('H'); await s.move('F'); s.say('F',`3389? Chiusa!`); s.kind(`bloccato`,'drop'); await s.wait(800); s.show(false); },
      async s => { s.cap(`Poi prova una scansione di mille porte. Il firewall blocca e registra tutto nei log, che sono proprio ciò che un analista di sicurezza (SAL1) studia ogni giorno.`); s.kind(`scansione porte 1-1000`,'att'); s.at('H'); s.show(true); await s.move('F'); s.say('F',`Bloccato e registrato`); s.kind(`bloccato`,'drop'); await s.wait(800); s.show(false); },
      async s => { s.cap(`Il firewall controlla anche ciò che esce. Il traffico permesso esce, e la risposta può rientrare perché il firewall ricorda la connessione aperta dall’interno. Regole in uscita ben fatte possono fermare un malware che prova a chiamare casa.`); s.kind(`aggiornamenti →`,'ping'); s.at('S'); s.show(true); await s.move('F'); s.say('F',`In uscita: consentito`); await s.move('G'); s.kind(`risposta`,'ok'); await s.move('S'); },
      async s => { s.cap(`Un firewall ce l’hai già: quello di Windows (o di macOS) e quello del router di casa. Tienili attivi.`); s.show(false); s.say('S',`Grazie, buttafuori`); }
    ]
  },
  {
    id:'enumerazione', cat:'Sicurezza', title:'Enumerazione: riconoscerla nei log', summary:'La raffica di 404 e come fermarla', created:'6 novembre 2026',
    zones:[{x:20, w:230, color:'#BA7517', label:'Chi scansiona'}, {x:270, w:390, color:'#1D9E75', label:'Il tuo sito e chi lo difende'}],
    actors:[
      {id:'T', type:'computer', x:120, color:'coral', name:'Strumento', sub:'prova una lista'},
      {id:'W', type:'wall', x:350, name:'WAF', sub:'conta le richieste'},
      {id:'S', type:'server', x:500, name:'Sito', sub:'esempio.it'},
      {id:'L', type:'computer', x:620, color:'teal', name:'Analista', sub:'guarda i log'}
    ],
    legend:['ping','ok','att','drop'],
    start:`Prima di attaccare un sito, chi ci prova cerca di scoprire cosa c’è dietro: cartelle, pagine, sottodomini nascosti. Si chiama enumerazione. Premi «Avanti» per vederla dai due lati: chi la fa e chi la riconosce.`,
    steps:[
      async s => { s.cap(`Uno strumento come gobuster prova tanti nomi da una lista (una wordlist) e guarda la risposta. Va usato solo su sistemi propri o con permesso scritto, o sulle macchine palestra: su siti altrui è reato.`); s.say('T',`Provo /admin, /backup, /test…`); },
      async s => { s.cap(`Le risposte usano i codici HTTP che già conosci. /admin esiste ma è protetto: il server risponde 403 Forbidden. È un’informazione utile: la pagina c’è.`); s.kind(`/admin`,'att'); s.at('T'); s.show(true); await s.move('S'); s.say('S',`403: esiste, ma vietato`); s.kind(`403`,'ok'); await s.move('T'); },
      async s => { s.cap(`/vecchio-backup non c’è: 404 Not Found. La maggior parte dei tentativi fa 404, e questo è proprio il segnale che tradisce una scansione.`); s.kind(`/vecchio-backup`,'att'); s.at('T'); await s.move('S'); s.say('S',`404: non esiste`); s.kind(`404`,'drop'); await s.move('T'); },
      async s => { s.cap(`Lo strumento è veloce e manda centinaia di richieste al minuto. Dal lato del sito non è un visitatore: è una raffica di 404 quasi tutti dallo stesso indirizzo IP, in pochi secondi.`); for (let k = 0; k < 3; k++){ s.kind(`/parola${k+1}`,'att'); s.at('T'); s.show(true); await s.move('S', 420); s.kind(`404`,'drop'); } s.show(false); s.say('S',`Centinaia di 404 da un IP`); },
      async s => { s.cap(`L’analista guarda i log e riconosce subito lo schema: tanti 404 di fila, stesso IP, nomi presi da una wordlist nota. È esattamente il tipo di evento che si studia nel percorso da analista (SAL1).`); s.kind(`log: raffica di 404`,'ping'); s.at('S'); s.show(true); await s.move('L'); s.say('L',`Questa è una scansione!`); },
      async s => { s.cap(`Le difese: il WAF con il rate limiting blocca o rallenta chi fa troppe richieste; non lasciare online cartelle di backup o pagine di prova; non fidarsi del fatto che un indirizzo sia «nascosto», perché la sicurezza per oscurità non basta.`); s.kind(`IP bloccato`,'ok'); s.at('L'); await s.move('W'); s.say('W',`Troppe richieste: bloccato`); s.kind(`429`,'drop'); s.show(false); s.say('L',`Pagine sensibili: offline`); }
    ]
  },
  {
    id:'waf', cat:'Sicurezza', title:'WAF: il firewall per i siti web', summary:'Legge le richieste e blocca gli attacchi', created:'6 novembre 2026',
    zones:[{x:20, w:270, color:'#BA7517', label:'Internet'}, {x:310, w:350, color:'#1D9E75', label:'Davanti al sito'}],
    actors:[
      {id:'V', type:'computer', x:75, color:'teal', name:'Visitatore', sub:'cerca scarpe'},
      {id:'H', type:'computer', x:215, color:'coral', mask:true, name:'Attaccante', sub:'prova trucchi'},
      {id:'W', type:'wall', x:390, name:'WAF', sub:'legge ogni richiesta'},
      {id:'S', type:'server', x:590, name:'Negozio online', sub:'esempio.it'}
    ],
    legend:['ping','ok','att','drop'],
    start:`Il firewall normale guarda indirizzi e porte. Ma gli attacchi ai siti arrivano sulla porta 443, come tutti i visitatori onesti. Premi «Avanti» per vedere chi li ferma.`,
    steps:[
      async s => { s.cap(`Il WAF (Web Application Firewall) lavora sullo strato 7: apre ogni richiesta HTTP e ne legge il contenuto, cioè indirizzo, parametri, moduli e cookie, confrontandolo con le sue regole.`); s.say('W',`Io leggo cosa c’è dentro`); },
      async s => { s.cap(`Un visitatore cerca un prodotto. La richiesta è normale: il WAF la lascia passare e il sito risponde.`); s.kind(`GET /cerca?q=scarpe`,'ping'); s.at('V'); s.show(true); await s.move('W'); s.say('W',`Tutto normale: passa`); await s.move('S'); s.kind(`risultati`,'ok'); await s.move('V', 1700); },
      async s => { s.cap(`L’attaccante prova una SQL injection: nel parametro mette un pezzo di comando per il database. Il WAF riconosce lo schema e risponde 403 Forbidden, prima che la richiesta arrivi al sito.`); s.kind(`?id=1' OR 1=1 --`,'att'); s.at('H'); s.show(true); await s.move('W'); s.say('W',`SQL injection: bloccata`); s.kind(`403 Forbidden`,'drop'); await s.move('H'); await s.wait(500); s.show(false); },
      async s => { s.cap(`Ci riprova con un XSS: scrive del codice JavaScript in un commento, sperando che il sito lo mostri ad altri utenti e lo faccia eseguire nei loro browser. Bloccato anche questo.`); s.kind(`<script>ruba()<\/script>`,'att'); s.at('H'); s.show(true); await s.move('W'); s.say('W',`Codice nel commento: no`); s.kind(`403 Forbidden`,'drop'); await s.move('H'); await s.wait(500); s.show(false); },
      async s => { s.cap(`Infine lancia un bot che prova cento password al minuto. Il WAF limita la frequenza (rate limiting): dopo troppi tentativi rallenta, chiede un CAPTCHA o blocca l’indirizzo.`); s.kind(`100 login al minuto`,'att'); s.at('H'); s.show(true); await s.move('W'); s.say('W',`Troppi tentativi: CAPTCHA`); s.kind(`429 Too Many Requests`,'drop'); await s.move('H'); await s.wait(500); s.show(false); },
      async s => { s.cap(`Le regole vengono da elenchi di attacchi noti, come l’OWASP Core Rule Set. Spesso si parte in modalità «solo registrazione» per scoprire i falsi positivi, cioè i visitatori onesti scambiati per attaccanti. Ogni blocco finisce nei log che un analista SOC studia.`); s.say('W',`Prima osservo, poi blocco`); },
      async s => { s.cap(`Il WAF è uno strato in più, non la cura: il sito deve comunque controllare da solo i dati che riceve, perché un attacco nuovo o ben camuffato può sfuggire. Si trova spesso dentro il load balancer o nella CDN. Esempi: Cloudflare, AWS WAF, ModSecurity.`); s.say('S',`E io controllo comunque l’input`); }
    ]
  },
  {
    id:'vpn', cat:'Sicurezza', title:'VPN: il tunnel cifrato', summary:'Cosa nasconde e cosa no', created:'5 novembre 2026',
    zones:[],
    actors:[
      {id:'P', type:'computer', x:75, name:'Il tuo PC', sub:'al Wi-Fi del bar'},
      {id:'W', type:'router', x:240, name:'Wi-Fi pubblico', sub:'vede chi passa'},
      {id:'V', type:'server', x:425, color:'purple', name:'Server VPN', sub:'198.51.100.7'},
      {id:'S', type:'server', x:600, name:'esempio.it', sub:'203.0.113.10'}
    ],
    legend:['ping','tls','enc','ok'],
    start:`Sei collegato al Wi-Fi di un bar e vuoi aprire un sito. Premi «Avanti» per vedere cosa cambia con una VPN.`,
    steps:[
      async s => { s.cap(`Senza VPN chi gestisce il Wi-Fi, e poi il tuo provider, vede a quali siti ti colleghi. Il contenuto è protetto solo se il sito usa HTTPS. Il sito vede il tuo indirizzo IP.`); s.kind(`verso esempio.it`,'ping'); s.at('P'); s.show(true); await s.move('W'); s.say('W',`Stai andando su esempio.it`); await s.move('S'); s.say('S',`Mi scrive il Wi-Fi del bar`); },
      async s => { s.cap(`Accendi la VPN. Il PC crea una connessione cifrata con il server VPN: il tunnel. Si accordano su chiavi segrete, come in HTTPS.`); s.kind(`apro il tunnel`,'tls'); s.at('P'); s.show(true); await s.move('V', 1500); s.say('V',`Tunnel aperto, chiavi pronte`); },
      async s => { s.cap(`Ora ogni pacchetto viene chiuso dentro un’altra busta cifrata, indirizzata al server VPN. Il Wi-Fi vede solo che parli con un server VPN, non quale sito visiti né cosa invii.`); s.kind(`busta cifrata per la VPN`,'enc', true); s.at('P'); await s.move('W'); s.say('W',`Vedo solo: va al server VPN`); await s.move('V'); },
      async s => { s.cap(`Il server VPN apre la busta esterna e inoltra la richiesta al sito con il proprio indirizzo IP. Il sito vede l’IP della VPN, non il tuo, e se il server è in un altro paese ti crede lì.`); s.kind(`verso esempio.it`,'ping'); s.say('V',`La inoltro io`); await s.move('S'); s.sub('S','vede: 198.51.100.7'); s.say('S',`Mi scrive il server VPN`); },
      async s => { s.cap(`La risposta torna al server VPN, che la richiude nel tunnel cifrato e te la rimanda.`); s.kind(`pagina`,'ok'); await s.move('V'); s.kind(`pagina cifrata`,'enc', true); await s.move('P', 1700); s.say('P',`Arrivata, e nessuno l’ha letta`); },
      async s => { s.cap(`Cosa non fa una VPN: non ti rende anonimo, perché il fornitore della VPN vede quello che prima vedeva il provider, e se fai login o hai cookie il sito sa comunque chi sei. Non ferma malware né phishing. Le aziende la usano soprattutto per far entrare i dipendenti nella rete interna da casa. Protocolli comuni: WireGuard, OpenVPN, IPsec.`); s.show(false); s.say('V',`Ora sono io a vedere i tuoi siti`); }
    ]
  },
  {
    id:'ssh', cat:'Sicurezza', title:'SSH: la sessione remota', summary:'Comandare un server a distanza, in sicurezza', created:'7 novembre 2026',
    zones:[{x:20, w:270, color:'#378ADD', label:'Il tuo PC'}, {x:310, w:350, color:'#1D9E75', label:'Il server, da qualche parte'}],
    actors:[
      {id:'P', type:'computer', x:120, name:'Il tuo PC', sub:'il client'},
      {id:'M', type:'router', x:360, color:'coral', mask:true, name:'Rete in mezzo', sub:'Wi-Fi, internet'},
      {id:'S', type:'server', x:590, name:'Server', sub:'senza schermo'}
    ],
    legend:['tls','enc','ok','att','drop'],
    start:`Un server di solito non ha né schermo né tastiera: lo si comanda a distanza con SSH. Premi «Avanti» per vedere come, e perché è sicuro.`,
    steps:[
      async s => { s.cap(`Scrivi ssh utente@indirizzo. Il tuo PC (il client) apre una connessione verso il server, di norma sulla porta 22.`); s.kind(`ssh anna@server`,'tls'); s.at('P'); s.show(true); await s.move('S'); s.say('S',`Richiesta di connessione`); },
      async s => { s.cap(`Prima cosa, il server si presenta con la sua chiave. La prima volta il client ti chiede se fidarti e la salva; le volte dopo controlla che sia la stessa, così sai di parlare col server giusto e non con un impostore.`); s.kind(`chiave del server`,'tls'); await s.move('P'); s.say('P',`È il server giusto: mi fido`); },
      async s => { s.cap(`Client e server si accordano su una chiave segreta e aprono un canale cifrato. Da qui in poi tutto quello che scrivi viaggia protetto: chi è in mezzo vede solo caratteri senza senso.`); s.kind(`canale cifrato`,'enc', true); s.at('P'); await s.move('M'); s.say('M',`Vedo solo #k9$Q…`); await s.move('S'); },
      async s => { s.cap(`Ora ti autentichi. Con la password è comodo ma attaccabile a forza bruta. Meglio le chiavi SSH: la chiave privata resta sul tuo PC e non parte mai, quella pubblica sta sul server. Il server manda una sfida, solo la tua privata sa rispondere.`); s.kind(`risposta con chiave privata`,'enc', true); s.at('P'); await s.move('S'); s.say('S',`Chiave riconosciuta: entra`); },
      async s => { s.cap(`Sei dentro: il prompt ora è quello del server. I comandi che scrivi girano là, non sul tuo PC. Con scp copi i file, con exit chiudi la sessione.`); s.kind(`comandi sul server`,'ok'); s.at('P'); await s.move('S'); s.say('S',`anna@server:~$`); },
      async s => { s.cap(`La porta 22 su internet riceve di continuo tentativi di login automatici. Un attaccante prova utenti e password a raffica, ma con le chiavi non c’è password da indovinare.`); s.kind(`admin : 123456`,'att'); s.at('M'); s.show(true); await s.move('S'); s.say('S',`Niente password: solo chiavi`); s.kind(`negato`,'drop'); await s.wait(700); s.show(false); },
      async s => { s.cap(`Le difese tipiche: disattivare l’accesso diretto come root, accettare solo le chiavi (niente password), a volte cambiare porta, e fail2ban che blocca l’IP dopo troppi tentativi. SSH sostituisce i vecchi Telnet e FTP, che mandavano tutto in chiaro.`); s.say('S',`root off, solo chiavi, fail2ban`); }
    ]
  },
  {
    id:'malware', cat:'Sicurezza', title:'Il malware che chiama casa', summary:'Perché cambiare IP non basta', created:'16 ottobre 2026',
    zones:[{x:20, w:330, color:'#378ADD', label:'Casa'}, {x:370, w:290, color:'#BA7517', label:'Internet'}],
    actors:[
      {id:'V', type:'computer', x:85, color:'coral', name:'PC infetto', sub:'192.168.1.10'},
      {id:'R', type:'router', x:265, name:'Router', sub:'IP 151.20.30.40'},
      {id:'C', type:'server', x:560, color:'coral', mask:true, name:'Server dell’attaccante', sub:'comando e controllo'}
    ],
    legend:['att','drop'],
    start:`Un allegato aperto per sbaglio ha installato un malware. Premi «Avanti» per vedere come l’attaccante resta in contatto anche quando il tuo IP cambia.`,
    steps:[
      async s => { s.cap(`Il malware si avvia a ogni accensione del PC e resta nascosto.`); s.say('V',`Sono attivo e nascosto`); },
      async s => { s.cap(`È il malware a chiamare l’attaccante, con una connessione in uscita. Il router la lascia passare come qualsiasi altra connessione dall’interno, e lascia rientrare le risposte.`); s.kind(`ciao, sono il bot 42`,'att'); s.at('V'); s.show(true); await s.move('R'); s.say('R',`In uscita: ok`); await s.move('C'); s.say('C',`Bot 42 online!`); },
      async s => { s.cap(`L’attaccante risponde dentro la stessa connessione con degli ordini: rubare password, scaricare altro malware, cifrare i file.`); s.kind(`ordine: invia le password`,'att'); await s.move('R'); await s.move('V'); s.say('V',`Eseguo!`); },
      async s => { s.cap(`Il provider cambia l’IP pubblico del router. Per l’attaccante non cambia niente.`); s.show(false); s.sub('R','IP 93.45.12.7'); s.say('R',`Ho un IP nuovo`); },
      async s => { s.cap(`Il malware richiama dal nuovo indirizzo e si presenta con lo stesso codice. L’attaccante lo riconosce dal codice, non dall’IP.`); s.kind(`ciao, sono il bot 42`,'att'); s.at('V'); s.show(true); await s.move('R'); await s.move('C'); s.say('C',`Bot 42, nuovo IP. Bentornato`); },
      async s => { s.cap(`La soluzione è togliere la causa: antivirus aggiornato e scansione completa, firewall che controlla anche l’uscita, nei casi gravi reinstallare il sistema. Poi cambiare tutte le password da un dispositivo pulito e attivare la verifica in due passaggi.`); s.kind(`connessione bloccata`,'drop'); s.at('V'); await s.move('R'); s.say('R',`Bloccato!`); await s.wait(600); s.show(false); s.sub('V','ripulito'); s.say('V',`Antivirus: rimosso`); }
    ]
  },
  {
    id:'phishing', cat:'Sicurezza', title:'Phishing', summary:'Riconoscere un’email falsa', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'U', type:'computer', x:90, name:'Tu', sub:'la tua email'},
      {id:'M', type:'server', x:340, color:'purple', name:'Casella di posta', sub:'filtro antispam'},
      {id:'H', type:'server', x:590, color:'coral', mask:true, name:'Finta banca', sub:'bnaca-login.xyz'}
    ],
    legend:['att','ok'],
    start:`Arriva un’email che sembra della tua banca. Premi «Avanti» per smascherarla.`,
    steps:[
      async s => { s.cap(`L’attaccante manda un’email che mette fretta e fa paura: è il trucco principale del phishing.`); s.kind(`Urgente: conto bloccato!`,'att'); s.at('H'); s.show(true); await s.move('M'); await s.move('U'); s.say('U',`Oddio, il mio conto!`); },
      async s => { s.cap(`Primo indizio: il mittente. Il nome sembra giusto, ma l’indirizzo è strano, con lettere scambiate o un dominio diverso da quello vero.`); s.say('U',`Il mittente è strano…`); },
      async s => { s.cap(`Secondo indizio: il link. Passandoci sopra con il mouse, senza cliccare, si vede che porta a un sito che non c’entra con la banca.`); s.say('U',`Il link porta altrove!`); },
      async s => { s.cap(`Lo scopo: una pagina falsa, identica a quella vera, dove inserisci la password. Altri segnali: errori di scrittura, saluti generici, allegati inattesi, richiesta di codici o dati della carta.`); s.say('H',`Inserisci la password qui…`); },
      async s => { s.cap(`Cosa fare: non cliccare, apri il sito vero digitando tu l’indirizzo e segnala l’email. Se hai già inserito la password, cambiala subito e attiva la verifica in due passaggi.`); s.kind(`segnalo come phishing`,'ok'); s.at('U'); await s.move('M'); s.say('M',`Spostata nello spam`); s.show(false); }
    ]
  },
  {
    id:'ingegneria-sociale', cat:'Sicurezza', title:'Ingegneria sociale', summary:'Ingannare la persona, non la macchina', created:'7 novembre 2026',
    zones:[],
    actors:[
      {id:'H', type:'computer', x:90, color:'coral', mask:true, name:'Attaccante', sub:'si finge fidato'},
      {id:'U', type:'computer', x:340, name:'Tu', sub:'la vittima'},
      {id:'A', type:'server', x:590, name:'Account', sub:'banca, azienda'}
    ],
    legend:['att','ok','drop'],
    start:`Il firewall più robusto non serve se qualcuno convince una persona ad aprire la porta. Premi «Avanti» per vedere come funziona l’inganno e come difendersi.`,
    steps:[
      async s => { s.cap(`L’ingegneria sociale non attacca i computer: attacca le persone. Le convince a fare da sole ciò che serve all’attaccante. Nessun antivirus ferma un utente che consegna la password.`); s.say('H',`Non attacco il PC, attacco te`); },
      async s => { s.cap(`Primo passo, il pretesto: l’attaccante si finge qualcuno di fidato. L’assistenza IT, la banca, un collega, un corriere. «Salve, sono il tecnico, devo sistemare il suo account.»`); s.kind(`«sono l’assistenza IT»`,'att'); s.at('H'); s.show(true); await s.move('U'); s.say('U',`Ah, l’assistenza…`); },
      async s => { s.cap(`Seconda leva: urgenza e paura. «Il suo conto sarà bloccato tra un’ora!» Mette fretta apposta, così non ti fermi a ragionare. È la stessa molla del phishing.`); s.kind(`«conto bloccato tra 1 ora!»`,'att'); s.at('H'); await s.move('U'); s.say('U',`Oddio, faccio subito!`); },
      async s => { s.cap(`La vittima, convinta, consegna la password (o clicca il link, o installa il programma). L’attaccante non ha forzato niente: ora ha delle credenziali vere.`); s.kind(`ecco la mia password`,'att'); s.at('U'); await s.move('H'); s.say('H',`Grazie, gentilissimo :)`); },
      async s => { s.cap(`Entra nell’account con la password giusta. Per il sistema è un accesso perfettamente legittimo: nessun allarme, nessun login fallito da notare nei log.`); s.kind(`login con password vera`,'att'); s.at('H'); await s.move('A'); s.say('A',`Accesso corretto, nessun allarme`); },
      async s => { s.cap(`Ha tante forme: phishing (email), vishing (telefonata), smishing (SMS), baiting (una chiavetta USB «persa» lasciata apposta), tailgating (entrare in un edificio dietro a qualcuno). Anche la bufala «cancella System32» è ingegneria sociale: convincere qualcuno a danneggiarsi da solo.`); s.say('H',`Email, telefono, SMS, USB…`); },
      async s => { s.cap(`Le difese sono umane, non tecniche: diffidare di chi mette fretta; verificare l’identità su un altro canale (riaggancia e richiama il numero ufficiale); ricordare che nessuno dell’assistenza chiede la password. E la verifica in due passaggi limita il danno se la password sfugge.`); s.kind(`richiamo il numero ufficiale`,'ok'); s.at('U'); await s.move('A'); s.say('U',`Verifico prima di fidarmi`); s.show(false); }
    ]
  },
  {
    id:'crittografia', cat:'Sicurezza', title:'Crittografia: chiavi e firme', summary:'Simmetrica, asimmetrica, firma digitale', created:'6 novembre 2026',
    zones:[],
    actors:[
      {id:'A', type:'computer', x:90, name:'Anna', sub:'manda il messaggio'},
      {id:'M', type:'computer', x:340, color:'coral', mask:true, name:'Intruso', sub:'ascolta in mezzo'},
      {id:'L', type:'computer', x:590, color:'teal', name:'Luca', sub:'lo riceve'}
    ],
    legend:['ping','enc','tls','ok','drop'],
    start:`La crittografia trasforma un messaggio leggibile in uno incomprensibile per chi non ha la chiave. Premi «Avanti» per vedere i tre attrezzi principali.`,
    steps:[
      async s => { s.cap(`Un algoritmo e una chiave trasformano il testo in chiaro in testo cifrato. Il più antico è il cifrario di Cesare: ogni lettera va avanti di 3, e CIAO diventa FLDR. Oggi l’algoritmo è pubblico e tutta la segretezza sta nella chiave.`); s.kind(`CIAO → FLDR`,'ping'); s.at('A'); s.show(true); s.say('A',`Chiave: sposta di 3`); },
      async s => { s.cap(`Crittografia simmetrica: la stessa chiave serve a chiudere e ad aprire, come la chiave di casa. È velocissima (AES). L’intruso vede passare il messaggio ma legge solo caratteri senza senso.`); s.kind(`#k9$Qz…`,'enc', true); s.at('A'); await s.move('M'); s.say('M',`Non capisco niente`); await s.move('L'); s.say('L',`Stessa chiave: lo apro`); },
      async s => { s.cap(`Il problema è come far avere la chiave a Luca senza che l’intruso la copi. La risposta è la crittografia asimmetrica: Luca ha due chiavi collegate, una pubblica da dare a tutti (un lucchetto aperto) e una privata che non esce mai dal suo computer.`); s.kind(`chiave pubblica di Luca`,'tls'); s.at('L'); s.show(true); await s.move('M'); s.say('M',`La copio, tanto…`); await s.move('A'); s.say('A',`Ricevuto il lucchetto`); },
      async s => { s.cap(`Anna chiude il messaggio con la chiave pubblica di Luca. Ora solo la chiave privata di Luca può aprirlo: avere la pubblica non serve all’intruso. Algoritmi: RSA e le curve ellittiche. Sono lenti, quindi in pratica (per esempio in HTTPS) servono solo a scambiarsi una chiave simmetrica, che poi fa il resto.`); s.kind(`chiuso col lucchetto di Luca`,'enc', true); s.at('A'); await s.move('M'); s.say('M',`Con la pubblica non si apre!`); await s.move('L'); s.say('L',`Lo apro con la mia privata`); },
      async s => { s.cap(`Firma digitale: le chiavi al contrario. Anna firma con la sua chiave privata e chiunque verifica con la pubblica di Anna. Se l’intruso cambia anche una virgola, la firma non torna più. La firma prova chi l’ha mandato (autenticità), che non è stato modificato (integrità) e che Anna non può negarlo (non ripudio).`); s.kind(`contratto + firma di Anna`,'ok'); s.at('A'); await s.move('M'); s.kind(`contratto modificato`,'drop'); s.say('M',`Cambio l’importo…`); await s.move('L'); s.say('L',`Firma non valida: falso!`); s.show(false); },
      async s => { s.cap(`Da ricordare: l’hash non è cifratura, perché è a senso unico e non si torna indietro. Un certificato è una chiave pubblica firmata da un’autorità che garantisce a chi appartiene. Cifratura simmetrica e asimmetrica proteggono la riservatezza, hash e firme l’integrità.`); s.say('A',`Chiavi lunghe, privata segreta`); }
    ]
  },
  {
    id:'hash', cat:'Sicurezza', title:'Password e hash', summary:'Perché il sito salva solo l’impronta', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'U', type:'computer', x:90, name:'Tu', sub:'ti registri'},
      {id:'S', type:'server', x:340, name:'Sito', sub:'calcola l’hash'},
      {id:'D', type:'server', x:590, color:'purple', name:'Database', sub:'archivio utenti'}
    ],
    legend:['ping','ok','att'],
    start:`Un sito fatto bene non conosce la tua password. Premi «Avanti» per scoprire come fa allora a controllarla.`,
    steps:[
      async s => { s.cap(`Ti registri e scegli una password.`); s.kind(`password: gatto123`,'ping'); s.at('U'); s.show(true); await s.move('S'); s.say('S',`Non la salvo così com’è`); },
      async s => { s.cap(`Il sito la passa in una funzione di hash: un calcolo a senso unico che produce un’impronta. Dall’impronta non si torna alla password. Nel database finisce solo l’impronta.`); s.kind(`hash: 9f2c…e81`,'ok'); s.say('S',`Ne calcolo l’impronta`); await s.move('D'); s.say('D',`Salvo solo l’impronta`); },
      async s => { s.cap(`Al login il sito ricalcola l’impronta della password che scrivi e la confronta con quella salvata. Se coincidono, entri.`); s.kind(`password: gatto123`,'ping'); s.at('U'); await s.move('S'); s.say('S',`Impronta uguale: entra!`); },
      async s => { s.cap(`Se il database viene rubato, i ladri trovano solo impronte. Possono però provare milioni di password comuni e confrontarne gli hash: «gatto123» cade in pochi secondi, una frase lunga e unica no. Per rallentarli i siti aggiungono un «sale» casuale e usano hash lenti come bcrypt o Argon2.`); s.kind(`database rubato!`,'att'); s.at('D'); s.show(true); s.say('D',`Rubato, ma sono impronte`); },
      async s => { s.cap(`Se usi la stessa password ovunque, basta un sito che la protegga male per esporre tutti i tuoi account. Un gestore di password ti permette di averne una diversa per ogni sito senza ricordarle.`); s.show(false); s.say('U',`Una password per ogni sito`); }
    ]
  },
  {
    id:'brute-force', cat:'Sicurezza', title:'Brute force: riconoscerlo nei log', summary:'La raffica di login falliti e come fermarla', created:'6 novembre 2026',
    zones:[{x:20, w:230, color:'#BA7517', label:'Chi prova'}, {x:270, w:390, color:'#1D9E75', label:'Il servizio e chi lo difende'}],
    actors:[
      {id:'T', type:'computer', x:120, color:'coral', name:'Strumento', sub:'prova le password'},
      {id:'F', type:'wall', x:350, name:'Protezione', sub:'conta i tentativi'},
      {id:'S', type:'server', x:500, name:'Login', sub:'onlineshop.thm'},
      {id:'L', type:'computer', x:620, color:'teal', name:'Analista', sub:'guarda i log'}
    ],
    legend:['att','ok','drop','turn'],
    start:`Il brute force prova tante password su un login finché una funziona. Va fatto solo su sistemi propri o palestra. Premi «Avanti» per vederlo dai due lati: chi prova e chi lo riconosce.`,
    steps:[
      async s => { s.cap(`Uno strumento come hydra non inventa le password: le pesca da una lista, per esempio rockyou.txt, fatta di password reali trapelate. Qui ha già il nome utente admin e prova a indovinare la password.`); s.say('T',`Utente: admin. Provo la lista`); },
      async s => { s.cap(`Primo tentativo: password 123456. Il server controlla e risponde «accesso negato».`); s.kind(`admin : 123456`,'att'); s.at('T'); s.show(true); await s.move('S'); s.say('S',`Password sbagliata`); s.kind(`login fallito`,'drop'); await s.move('T'); },
      async s => { s.cap(`Lo strumento tira dritto a grande velocità: password, qwerty, admin, uno dopo l’altro. Dal lato del server non è una persona distratta: è una raffica di login falliti, tutti sullo stesso account, dallo stesso IP, in pochi secondi.`); for (let k = 0; k < 3; k++){ s.kind(`admin : prova${k+1}`,'att'); s.at('T'); s.show(true); await s.move('S', 420); s.kind(`fallito`,'drop'); } s.show(false); s.say('S',`Decine di tentativi da un IP`); },
      async s => { s.cap(`Senza difese, prima o poi una password della lista è quella giusta e lo strumento entra. È la prova concreta che una password debole o comune non protegge niente.`); s.kind(`admin : password giusta`,'att'); s.at('T'); s.show(true); await s.move('S'); s.say('S',`Accesso riuscito…`); s.kind(`dentro!`,'ok'); s.say('T',`Trovata!`); await s.wait(600); s.show(false); },
      async s => { s.cap(`L’analista guarda i log e riconosce subito lo schema: tanti login falliti di fila, stesso account, stesso IP. È uno degli eventi tipici che si studiano nel percorso da analista (SAL1).`); s.kind(`log: raffica di login falliti`,'turn'); s.at('S'); s.show(true); await s.move('L'); s.say('L',`Questo è un brute force!`); },
      async s => { s.cap(`Le difese che lo fermano: blocco dell’account dopo N tentativi, rate limiting e CAPTCHA, strumenti come fail2ban che bloccano in automatico l’IP, e soprattutto la verifica in due passaggi, che rende inutile la password anche se indovinata. Alla radice: password lunghe e uniche, che le liste non contengono.`); s.kind(`IP bloccato + 2FA`,'ok'); s.at('L'); await s.move('F'); s.say('F',`Troppi errori: bloccato`); s.kind(`accesso negato`,'drop'); s.show(false); s.say('L',`E col 2FA non basta la password`); }
    ]
  },
  {
    id:'2fa', cat:'Sicurezza', title:'Verifica in due passaggi', summary:'Perché la password rubata non basta', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'H', type:'computer', x:90, color:'coral', mask:true, name:'Ladro', sub:'ha la tua password'},
      {id:'S', type:'server', x:340, name:'Sito', sub:'es. un exchange'},
      {id:'T', type:'phone', x:590, name:'Il tuo telefono', sub:'app di autenticazione'}
    ],
    legend:['att','ok','drop'],
    start:`Qualcuno ha rubato la tua password, con il phishing o da un sito violato. Premi «Avanti» per vedere cosa lo ferma.`,
    steps:[
      async s => { s.cap(`Il ladro ha la password giusta e prova a entrare.`); s.say('H',`Ho la password!`); s.kind(`login: password giusta`,'att'); s.at('H'); s.show(true); await s.move('S'); },
      async s => { s.cap(`La password è corretta, ma il sito chiede un secondo fattore: un codice che cambia ogni 30 secondi e che compare solo sul tuo telefono.`); s.say('S',`Password ok. Ora il codice`); },
      async s => { s.cap(`Il codice arriva al telefono, che ha solo il proprietario. Il ladro non lo vede.`); s.kind(`codice: 482 917`,'ok'); await s.move('T'); s.say('T',`Non sono io ad accedere!`); },
      async s => { s.cap(`Senza il codice il login fallisce. La sicurezza ora si basa su due cose: qualcosa che sai (la password) e qualcosa che hai (il telefono).`); s.show(false); s.say('H',`Non ho il codice…`); s.kind(`accesso negato`,'drop'); s.at('S'); s.show(true); await s.move('H'); await s.wait(600); s.show(false); },
      async s => { s.cap(`Un’app di autenticazione o una chiavetta fisica sono più sicure degli SMS, che si possono intercettare con il furto del numero. Non dare mai il codice a nessuno, nemmeno a chi dice di essere dell’assistenza. Se ricevi un codice che non hai chiesto, cambia subito la password.`); s.say('T',`Cambio subito la password`); }
    ]
  }
);

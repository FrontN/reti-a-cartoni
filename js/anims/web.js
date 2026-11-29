/* Reti a cartoni — animazioni · Web */
ANIMS.push(
  {
    id:'burp', cat:'Web', title:'Burp Suite: intercetta e modifica', summary:'Il proxy che ferma, cambia e rispedisce le richieste web', created:'21 novembre 2026',
    zones:[],
    actors:[
      {id:'B', type:'computer', x:120, name:'Browser', sub:'proxy → 127.0.0.1:8080'},
      {id:'P', type:'wall', x:340, name:'Burp', sub:'intercetta'},
      {id:'S', type:'server', x:560, name:'Server web', sub:'il sito'}
    ],
    legend:['ping','att','ok'],
    start:`Burp si mette in mezzo tra il tuo browser e il sito: ogni richiesta web passa di lì e tu puoi leggerla e modificarla. Premi «Avanti».`,
    steps:[
      async s => { s.cap(`Hai impostato il browser perché passi dal proxy di Burp (127.0.0.1:8080). Da ora ogni richiesta web, prima di arrivare al sito, passa dalle mani di Burp.`); s.at('B'); s.show(false); s.sub('P','in ascolto'); },
      async s => { s.cap(`Fai un'azione sul sito, per esempio apri il tuo profilo: il browser manda la richiesta POST con id=1 (il tuo utente).`); s.kind(`POST id=1`,'ping'); s.at('B'); s.show(true); await s.move('P'); },
      async s => { s.cap(`Proxy › Intercept è ATTIVO: la richiesta si ferma dentro Burp e non va avanti. Qui la vedi tutta, parametri compresi, prima che il server la riceva.`); s.say('P',`ferma! la leggo`); s.sub('P','intercept ON'); },
      async s => { s.cap(`La modifichi a mano: cambi id=1 in id=2, cioè chiedi il profilo di un altro utente. Il server non saprà mai che l'hai toccata.`); s.kind(`POST id=2`,'att'); s.say('P',`id=1 → id=2`); },
      async s => { s.cap(`Premi Forward: la richiesta MODIFICATA esce da Burp e arriva al server, che la tratta come una richiesta normale.`); s.sub('P','forward'); await s.move('S'); s.say('S',`ok, ecco utente 2`); },
      async s => { s.cap(`Il server risponde con i dati dell'utente 2 — quelli che non dovresti vedere. Hai appena sfruttato un controllo d'accesso rotto (IDOR), solo cambiando un numero.`); s.kind(`200 OK: dati utente 2`,'ok'); await s.move('B'); s.say('B',`dati non miei!`); },
      async s => { s.cap(`Gli strumenti chiave: Repeater rispedisce la stessa richiesta modificata quante volte vuoi; Intruder prova tanti valori in automatico (mille id, mille password). Sempre e solo su siti tuoi o bersagli autorizzati.`); s.quiet(); s.at('B'); }
    ]
  },
  {
    id:'https', cat:'Web', title:'Aprire un sito in HTTPS', summary:'TCP, certificato e dati cifrati', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'B', type:'computer', x:90, name:'Browser', sub:'il tuo PC'},
      {id:'M', type:'router', x:340, name:'Rete in mezzo', sub:'Wi-Fi, provider…'},
      {id:'S', type:'server', x:590, name:'esempio.it', sub:'203.0.113.10'}
    ],
    legend:['tcp','tls','enc'],
    start:'Il DNS ha già trovato l’IP di esempio.it. Premi «Avanti» per vedere come il browser apre la pagina in modo sicuro.',
    steps:[
      async s => { s.cap('Prima si apre una connessione TCP con una stretta di mano in tre passi: SYN («ci sei?»), SYN-ACK («sì, e tu?»), ACK («ci sono»).'); s.at('B'); s.show(true); s.kind('SYN','tcp'); await s.move('S', 1000); s.kind('SYN-ACK','tcp'); await s.move('B', 1000); s.kind('ACK','tcp'); await s.move('S', 1000); s.say('S','Connessione aperta'); },
      async s => { s.cap('Inizia TLS, la parte che rende sicuro HTTPS. Il browser saluta il sito e dice quali metodi di cifratura conosce.'); s.kind('Client Hello','tls'); s.at('B'); await s.move('S'); },
      async s => { s.cap('Il sito risponde con il suo certificato: un documento firmato da un’autorità di certificazione, che dimostra che è davvero esempio.it.'); s.kind('certificato','tls'); await s.move('B'); s.say('B','Controllo il certificato…'); },
      async s => { s.cap('Il browser verifica la firma e il nome sul certificato. Se è tutto in regola, i due si accordano su una chiave segreta che conoscono solo loro. Se qualcosa non torna, compare l’avviso «La connessione non è privata».'); s.say('B','Valido!'); s.say('S','Chiave concordata'); },
      async s => { s.cap('Ora la richiesta della pagina viaggia cifrata. Chi sta in mezzo, come il Wi-Fi pubblico o il provider, vede passare i pacchetti ma non capisce cosa contengono.'); s.kind('GET /','enc', true); s.at('B'); await s.move('M'); s.say('M','Vedo solo #k9$Q…'); await s.wait(800); await s.move('S'); },
      async s => { s.cap('Il sito risponde con la pagina, sempre cifrata. Il browser la decifra e mostra il lucchetto. Chi sta in mezzo può vedere a quale sito ti colleghi, ma non cosa leggi o scrivi.'); s.kind('pagina','enc', true); await s.move('B'); s.say('B','Lucchetto chiuso: tutto ok'); }
    ]
  },
  {
    id:'sito-web', cat:'Web', title:'Com’è fatto un sito web', summary:'Dominio, hosting, frontend, backend, database', created:'6 novembre 2026',
    zones:[{x:20, w:200, color:'#378ADD', label:'Il tuo PC · frontend'}, {x:240, w:420, color:'#1D9E75', label:'Hosting · backend'}],
    actors:[
      {id:'B', type:'computer', x:120, name:'Browser', sub:'costruisce la pagina'},
      {id:'S', type:'server', x:360, name:'Server web', sub:'esempio.it'},
      {id:'D', type:'server', x:570, color:'purple', name:'Database', sub:'utenti e prodotti'}
    ],
    legend:['ping','ok','att'],
    start:`Un sito web è un insieme di file e programmi su un computer sempre acceso, raggiungibile con un nome. Premi «Avanti» per vedere i pezzi e chi fa cosa.`,
    steps:[
      async s => { s.cap(`Tre ingredienti. Il dominio (esempio.it) è il nome, comprato da un registrar per qualche euro l’anno. L’hosting è il server affittato dove stanno i file. Il DNS collega il nome all’IP del server.`); s.say('S',`Nome + server + DNS = sito`); },
      async s => { s.cap(`Il browser chiede la pagina e il server risponde con un file HTML: la struttura, cioè titoli, testi, immagini e pulsanti.`); s.kind(`GET /`,'ping'); s.at('B'); s.show(true); await s.move('S'); s.kind(`index.html`,'ok'); s.say('S',`Ecco l’HTML: la struttura`); await s.move('B'); },
      async s => { s.cap(`Nell’HTML ci sono i riferimenti ad altri file, che il browser chiede subito dopo: il CSS (colori, caratteri, impaginazione) e il JavaScript (cosa succede quando clicchi). Con questi tre il browser costruisce la pagina. Questa parte si chiama frontend e gira sul tuo computer.`); s.kind(`style.css + app.js`,'ok'); s.at('S'); await s.move('B'); s.say('B',`HTML + CSS + JS = pagina`); },
      async s => { s.cap(`Un sito con solo questi file è statico: uguale per tutti, come un volantino. Se invece fai login o cerchi un prodotto, sul server lavora un programma, il backend (scritto per esempio in Python, PHP o JavaScript con Node).`); s.kind(`POST /login`,'ping'); s.at('B'); await s.move('S'); s.say('S',`Backend: controllo i dati`); },
      async s => { s.cap(`Il backend chiede le informazioni al database con il linguaggio SQL, per esempio «dammi l’utente con questa email». Il database risponde e il backend prepara una pagina fatta su misura per te: è un sito dinamico.`); s.kind(`SELECT utente…`,'ping'); await s.move('D'); s.kind(`dati di Anna`,'ok'); s.say('D',`Ecco i dati`); await s.move('S'); s.kind(`pagina personale`,'ok'); await s.move('B'); s.say('B',`Ciao Anna!`); },
      async s => { s.cap(`Per la sicurezza: il frontend lo vede chiunque (tasto destro › Visualizza sorgente, oppure F12 per gli strumenti per sviluppatori), quindi non deve mai contenere password o chiavi. Il backend resta nascosto, ma va protetto: se non controlla quello che scrivi, un attaccante può infilare comandi SQL nei moduli (SQL injection). È nella OWASP Top 10, l’elenco degli errori più comuni nei siti.`); s.kind(`' OR 1=1 --`,'att'); s.at('B'); await s.move('S'); s.say('S',`Controllo l’input: rifiutato`); s.show(false); }
    ]
  },
  {
    id:'http', cat:'Web', title:'HTTP: richieste e codici', summary:'GET, POST, 200, 404, 500', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'B', type:'computer', x:120, name:'Browser', sub:'il tuo PC'},
      {id:'S', type:'server', x:560, name:'Server web', sub:'esempio.it'}
    ],
    legend:['ping','ok','drop'],
    start:`Il web funziona a domande e risposte: il browser chiede, il server risponde con un codice di tre cifre. Premi «Avanti» per vederne alcuni.`,
    steps:[
      async s => { s.cap(`GET serve a chiedere qualcosa. La pagina esiste: il server risponde 200 OK e la manda.`); s.kind(`GET /`,'ping'); s.at('B'); s.show(true); await s.move('S'); s.say('S',`200 OK: eccola`); s.kind(`200 + pagina`,'ok'); await s.move('B'); },
      async s => { s.cap(`Chiedi una pagina che non esiste più: il server risponde 404 Not Found.`); s.kind(`GET /vecchia`,'ping'); s.at('B'); await s.move('S'); s.say('S',`404: non esiste`); s.kind(`404 Not Found`,'drop'); await s.move('B'); s.say('B',`Pagina non trovata`); },
      async s => { s.cap(`POST serve a inviare dati, come un modulo di login. Il server li accetta e risponde 302: un reindirizzamento verso un’altra pagina.`); s.kind(`POST /login + dati`,'ping'); s.at('B'); await s.move('S'); s.say('S',`Ricevuto il modulo`); s.kind(`302 → /home`,'ok'); await s.move('B'); },
      async s => { s.cap(`Se il problema è del server, per esempio un bug, la risposta è 500 Internal Server Error. Non è colpa tua.`); s.kind(`GET /carrello`,'ping'); s.at('B'); await s.move('S'); s.say('S',`Ops, mi sono rotto`); s.kind(`500 Server Error`,'drop'); await s.move('B'); },
      async s => { s.cap(`Le famiglie di codici: 2xx tutto ok, 3xx vai altrove, 4xx errore della richiesta (404 non trovato, 403 vietato, 401 serve il login), 5xx errore del server.`); s.show(false); s.say('B',`2 ok, 3 altrove, 4 io, 5 lui`); }
    ]
  },
  {
    id:'cookie', cat:'Web', title:'Cookie e sessioni', summary:'Come un sito si ricorda di te', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'B', type:'computer', x:120, name:'Browser', sub:'il tuo PC'},
      {id:'S', type:'server', x:560, name:'Sito', sub:'con area riservata'}
    ],
    legend:['ping','ok'],
    start:`HTTP non ha memoria: ogni richiesta arriva come se fosse la prima. Premi «Avanti» per vedere come fa un sito a ricordarsi che hai fatto login.`,
    steps:[
      async s => { s.cap(`Senza un aiuto il server non può sapere che due richieste vengono dalla stessa persona.`); s.say('S',`Chi sei? Non ricordo nulla`); },
      async s => { s.cap(`Fai login: il browser invia nome utente e password.`); s.kind(`POST /login`,'ping'); s.at('B'); s.show(true); await s.move('S'); s.say('S',`Password giusta!`); },
      async s => { s.cap(`Il server crea una sessione con un codice casuale e lo manda al browser dentro un cookie. Il browser lo conserva.`); s.kind(`cookie: sessione=a7f3…`,'ok'); await s.move('B'); s.say('B',`Lo conservo`); },
      async s => { s.cap(`Da ora in poi il browser allega il cookie a ogni richiesta verso quel sito. Il server lo riconosce e sa chi sei.`); s.kind(`GET /profilo + cookie`,'ping'); await s.move('S'); s.say('S',`a7f3? Bentornato!`); s.kind(`il tuo profilo`,'ok'); await s.move('B'); },
      async s => { s.cap(`Il cookie di sessione vale quanto la password: chi lo ruba entra nel tuo account. Per questo i siti seri usano HTTPS e cookie protetti, e il logout lo annulla. Esistono anche cookie per preferenze e pubblicità, che sono quelli dei banner del consenso.`); s.show(false); s.say('S',`Logout: cookie annullato`); }
    ]
  },
  {
    id:'email', cat:'Web', title:'Come viaggia un’email', summary:'SMTP, IMAP e l’autenticazione SPF/DKIM', created:'15 novembre 2026',
    zones:[],
    actors:[
      {id:'A', type:'computer', x:75, name:'Tu', sub:'scrivi l’email'},
      {id:'S1', type:'server', x:255, name:'Server SMTP', sub:'tuo provider'},
      {id:'S2', type:'server', x:450, color:'purple', name:'Server dest.', sub:'posta di @esempio.it'},
      {id:'D', type:'computer', x:610, color:'teal', name:'Destinatario', sub:'legge l’email'}
    ],
    legend:['ping','ok','tls','att','drop'],
    start:`Mandare un’email non è un unico salto: ci sono due protocolli, uno per inviare e uno per leggere. Premi «Avanti» per seguire il percorso.`,
    steps:[
      async s => { s.cap(`Scrivi il messaggio e premi invia. Il tuo programma lo consegna al server SMTP del tuo provider, di solito sulla porta 587 con TLS. SMTP è il protocollo che manda la posta.`); s.kind(`email → SMTP :587`,'tls'); s.at('A'); s.show(true); await s.move('S1'); s.say('S1',`Ricevuta, la inoltro`); },
      async s => { s.cap(`Il server deve capire dove consegnarla. Guarda il dominio del destinatario (@esempio.it) e chiede al DNS il record MX, che dice quale server riceve la posta di quel dominio.`); s.kind(`MX di esempio.it?`,'ping'); s.at('S1'); s.say('S1',`A chi consegno esempio.it?`); await s.wait(700); s.say('S1',`MX: server dest.`); },
      async s => { s.cap(`Consegna l’email al server del destinatario, parlando SMTP da server a server (storicamente porta 25).`); s.kind(`email → SMTP`,'ping'); await s.move('S2'); s.say('S2',`Messaggio in casella`); },
      async s => { s.cap(`Ma il destinatario non la «riceve» da solo. Quando apre la posta, il suo programma scarica il messaggio dal server con IMAP (o POP3). Regola d’oro: SMTP manda, IMAP/POP leggono.`); s.kind(`scarico via IMAP`,'ok'); s.at('D'); await s.move('S2'); s.say('S2',`Ecco la tua posta`); await s.move('D'); s.say('D',`Email arrivata!`); },
      async s => { s.cap(`POP3 o IMAP, due modi di leggere la stessa posta. POP3 (porta 110, o 995 cifrato) scarica le email sul dispositivo e di solito le toglie dal server: comodo se usi un solo dispositivo. IMAP (143, o 993) le lascia sul server sincronizzate, così le vedi uguali su telefono, PC e web: è lo standard di oggi. Promemoria porte: SMTP 25/587, POP3 110/995, IMAP 143/993.`); s.at('D'); s.say('D',`POP3 scarica, IMAP sincronizza`); },
      async s => { s.cap(`Come fa il server destinatario a sapere che non è un falso? Controlla SPF, DKIM e DMARC: record DNS del dominio mittente (quelli dell’animazione sui record) che dicono «questa email viene davvero dal mio dominio». È la difesa contro lo spoofing e il phishing.`); s.kind(`SPF/DKIM validi?`,'ok'); s.at('S2'); s.show(true); s.say('S2',`Firma valida: in arrivo`); },
      async s => { s.cap(`Se i controlli falliscono, l’email finisce nello spam o viene scartata. Un attaccante prova a falsificare il mittente, ma senza una firma valida non passa.`); s.kind(`mittente falso`,'att'); s.at('A'); s.sub('A','finto mittente'); await s.move('S2'); s.say('S2',`SPF non torna: spam`); s.kind(`scartata`,'drop'); await s.wait(700); s.show(false); s.sub('A','scrivi l’email'); },
      async s => { s.cap(`Nei test di sicurezza: la porta 25 aperta permette il banner grabbing con telnet (leggere programma e versione), il comando VRFY per scoprire utenti validi, e di trovare un open relay, cioè un server che inoltra posta per chiunque, sfruttato dagli spammer. SMTP nasce in chiaro: oggi si usa con TLS.`); s.say('S1',`Porta 25: banner, VRFY, relay`); }
    ]
  },
  {
    id:'load-balancer', cat:'Web', title:'Il load balancer', summary:'Dividere il traffico tra più server', created:'6 novembre 2026',
    zones:[{x:20, w:120, color:'#BA7517', label:'Internet'}, {x:160, w:500, color:'#1D9E75', label:'Data center di esempio.it'}],
    actors:[
      {id:'U', type:'computer', x:80, name:'Utenti', sub:'migliaia di visite'},
      {id:'L', type:'router', x:250, name:'Load balancer', sub:'203.0.113.10'},
      {id:'S1', type:'server', x:430, name:'Server 1', sub:'in salute'},
      {id:'S2', type:'server', x:600, color:'purple', name:'Server 2', sub:'in salute'}
    ],
    legend:['ping','ok','turn','drop'],
    start:`Un sito molto visitato non può reggersi su un solo server: rallenta, e se si guasta il sito sparisce. Premi «Avanti» per vedere come lo risolve un load balancer.`,
    steps:[
      async s => { s.cap(`Si mettono più server identici e davanti a loro un load balancer, il «bilanciatore di carico». Il DNS punta all’indirizzo del load balancer: gli utenti vedono un solo sito e non sanno quanti server ci sono dietro.`); s.say('L',`Un indirizzo, tanti server`); },
      async s => { s.cap(`Arriva la prima richiesta. Con il metodo più semplice, il round robin, il load balancer manda le richieste ai server a turno: questa va al Server 1.`); s.kind(`richiesta 1`,'ping'); s.at('U'); s.show(true); await s.move('L'); s.say('L',`Tocca al Server 1`); await s.move('S1'); s.kind(`pagina`,'ok'); await s.move('L', 900); await s.move('U', 900); },
      async s => { s.cap(`La seconda richiesta va al Server 2. Così il lavoro si divide e nessun server si sovraccarica.`); s.kind(`richiesta 2`,'ping'); s.at('U'); await s.move('L'); s.say('L',`Ora il Server 2`); await s.move('S2', 1500); s.kind(`pagina`,'ok'); await s.move('L', 1300); await s.move('U', 900); },
      async s => { s.cap(`Ogni pochi secondi il load balancer fa un controllo di salute (health check) a ogni server. Il Server 1 non risponde più: viene tolto dal giro.`); s.kind(`sei vivo?`,'turn'); s.at('L'); await s.move('S1'); s.sub('S1','guasto!'); s.kind(`nessuna risposta`,'drop'); s.say('S1',`…`); await s.wait(700); s.say('L',`Server 1 fuori dal giro`); s.show(false); },
      async s => { s.cap(`Le nuove richieste vanno tutte al Server 2 e gli utenti non si accorgono di niente. Quando il Server 1 torna sano, rientra in automatico.`); s.kind(`richiesta 3`,'ping'); s.at('U'); s.show(true); await s.move('L'); s.say('L',`Vai al Server 2`); await s.move('S2', 1500); s.say('S2',`Ci penso io`); s.kind(`pagina`,'ok'); await s.move('U', 1700); },
      async s => { s.cap(`Altri metodi: «meno connessioni» manda al server meno occupato; le sessioni persistenti tengono lo stesso utente sullo stesso server, per esempio con un cookie, così il carrello non si perde. Un load balancer di strato 4 guarda solo IP e porte; uno di strato 7 legge anche le richieste HTTP e può mandare /video a certi server e /shop ad altri.`); s.show(false); s.sub('S1','in salute'); s.say('L',`Turno, meno occupato, stesso utente`); },
      async s => { s.cap(`Nella sicurezza protegge la disponibilità del triangolo CIA: assorbe i picchi e, insieme a una CDN, aiuta contro i DDoS. Spesso gestisce anche HTTPS e un WAF, un firewall per applicazioni web. Ma diventa lui il punto debole, quindi se ne mettono almeno due in coppia.`); s.say('L',`Io e il mio gemello di riserva`); }
    ]
  }
);

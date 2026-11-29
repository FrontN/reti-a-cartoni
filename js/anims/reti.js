/* Reti a cartoni — animazioni · Reti */
ANIMS.push(
  {
    id:'porte-comuni', cat:'Porte', title:'Porte comuni', summary:'Scheda cercabile: servizio, trasporto, numero', created:'17 novembre 2026',
    mount: mountPorts
  },
  {
    id:'comandi-cisco', cat:'Comandi Cisco', title:'Comandi Cisco (Packet Tracer)', summary:'La CLI di router e switch: VLAN, trunk, router on a stick, DHCP', created:'26 novembre 2026',
    mount: mountCommands, data: CISCOCOMMANDS, prompt: '#'
  },
  {
    id:'dhcp-dora', cat:'Reti', title:'DHCP: il DORA', summary:'Come un dispositivo ottiene il suo IP', created:'16 ottobre 2026',
    zones:[{x:20, w:640, color:'#378ADD', label:'Rete di casa · 192.168.1.0/24'}],
    actors:[
      {id:'P', type:'computer', x:90, name:'PC nuovo', sub:'IP: nessuno'},
      {id:'V', type:'computer', x:340, color:'teal', name:'PC vicino', sub:'192.168.1.20'},
      {id:'S', type:'router', x:590, name:'Router (DHCP)', sub:'192.168.1.1'}
    ],
    legend:['dhcp','ok'],
    start:'Un PC si collega al Wi-Fi di casa ma non ha ancora un indirizzo IP. Premi «Avanti» per vedere i quattro passi del DORA: Discover, Offer, Request, Acknowledge.',
    steps:[
      async s => { s.cap('Appena collegato, il PC non ha un indirizzo IP e non sa chi sia il server DHCP. Può solo gridare a tutta la rete.'); s.say('P','Non ho un indirizzo!'); },
      async s => { s.cap('D come Discover. Il PC manda un messaggio broadcast a tutti (destinazione 255.255.255.255, mittente 0.0.0.0). Lo ricevono tutti, ma solo un server DHCP risponde.'); s.kind('Discover','dhcp'); s.at('P'); s.show(true); s.say('P','C’è un server DHCP?'); await s.move('V'); s.say('V','Non sono io, ignoro'); await s.wait(700); await s.move('S'); s.say('S','Ci penso io!'); },
      async s => { s.cap('O come Offer. Il router propone un indirizzo libero, con subnet mask, gateway, server DNS e la durata del prestito (lease), per esempio 24 ore.'); s.kind('Offer: 192.168.1.50','ok'); await s.move('P', 1700); s.say('P','Mi offrono il .50'); },
      async s => { s.cap('R come Request. Il PC accetta l’offerta, sempre in broadcast: così, se in rete ci fossero altri server DHCP, saprebbero che ha scelto questo.'); s.kind('Request: 192.168.1.50','dhcp'); await s.move('S', 1700); s.say('S','Prenotato per te!'); },
      async s => { s.cap('A come Acknowledge. Il router conferma e registra il prestito. Il PC si configura: IP 192.168.1.50, gateway 192.168.1.1 e i DNS ricevuti. Da qui può fare ping, usare il DNS e navigare.'); s.kind('ACK','ok'); await s.move('P', 1700); s.sub('P','192.168.1.50'); s.say('P','Ora ho un IP!'); },
      async s => { s.cap('L’indirizzo è in prestito: a metà della durata il PC chiede direttamente al router di rinnovarlo. Se nessun server DHCP risponde, Windows si assegna da solo un indirizzo 169.254.x.x, che però non permette di uscire su internet.'); s.show(false); s.say('P','A metà prestito rinnovo'); }
    ]
  },
  {
    id:'ping-due-lan', cat:'Reti', title:'Il ping tra due LAN', summary:'ARP, gateway e tabella di routing', created:'16 ottobre 2026',
    zones: LAN_ZONES,
    actors:[
      {id:'A', type:'computer', x:90, name:'PC A', sub:'192.168.1.10'},
      {id:'R', type:'router', x:340, name:'Router', sub:'.1.1 · .2.1'},
      {id:'B', type:'computer', x:590, color:'teal', name:'PC B', sub:'192.168.2.20'}
    ],
    legend:['ARP','ping','ok'],
    start:'Premi «Avanti» per iniziare: il PC A vuole fare ping al PC B, che sta in un’altra rete.',
    steps:[
      async s => { s.cap('Il PC A confronta l’IP di B con la sua subnet mask: B sta in un’altra rete, quindi dovrà passare dal gateway, cioè il router.'); s.say('A','B è lontano: vado dal gateway!'); },
      async s => { s.cap('A non conosce il MAC del router, quindi lo chiede con ARP sulla rete 1. Il router risponde con il suo indirizzo fisico.'); s.kind('ARP','ARP'); s.at('A'); s.show(true); s.say('A','Chi ha 192.168.1.1?'); await s.move('R'); s.say('R','Sono io! Ecco il mio MAC'); await s.wait(500); await s.move('A'); s.show(false); },
      async s => { s.cap('A spedisce il ping: IP di destinazione = PC B, MAC di destinazione = router.'); s.kind('ping','ping'); s.at('A'); s.show(true); s.say('A','Ping per 192.168.2.20!'); await s.move('R'); s.say('A'); },
      async s => { s.cap('Il router guarda solo la rete di destinazione nella tabella di routing: 192.168.2.0 è collegata alla sua porta 2. Non sa ancora se B esiste.'); s.say('R','Rete 192.168.2.0? Porta 2!'); },
      async s => { s.cap('Solo adesso il router cerca il computer preciso: chiede con ARP sulla rete 2 chi ha 192.168.2.20. B risponde.'); s.kind('ARP','ARP'); s.say('R','Chi ha 192.168.2.20?'); await s.move('B'); s.say('B','Sono io!'); await s.wait(500); await s.move('R'); },
      async s => { s.cap('Il router inoltra il ping a B usando il MAC appena scoperto.'); s.kind('ping','ping'); await s.move('B'); s.say('B','Ping ricevuto!'); },
      async s => { s.cap('B risponde con un pong: lo manda al suo gateway, e il router lo riporta ad A. Viaggio completato.'); s.kind('pong','ok'); s.say('B','Ecco il pong!'); await s.move('R'); s.say('B'); s.say('R','Torna alla rete 1'); await s.move('A'); s.say('R'); s.say('A','Risposta arrivata!'); }
    ]
  },
  {
    id:'ping-timeout', cat:'Reti', title:'PC spento: «Request timed out»', summary:'Quando l’ARP non riceve risposta', created:'16 ottobre 2026',
    zones: LAN_ZONES,
    actors:[
      {id:'A', type:'computer', x:90, name:'PC A', sub:'192.168.1.10'},
      {id:'R', type:'router', x:340, name:'Router', sub:'.1.1 · .2.1'},
      {id:'B', type:'computer', x:590, sleep:true, name:'PC B (spento)', sub:'192.168.2.20'}
    ],
    legend:['ARP','ping','drop'],
    start:'Stesso viaggio di prima, ma stavolta il PC B è spento. Premi «Avanti» per vedere dove si ferma il ping.',
    steps:[
      async s => { s.cap('A capisce che B è in un’altra rete e prepara il ping per il gateway.'); s.say('A','Ping per 192.168.2.20!'); },
      async s => { s.cap('Il MAC del router A lo conosce già: l’ha salvato nella cache ARP la volta precedente. Quindi spedisce subito il ping.'); s.kind('ping','ping'); s.at('A'); s.show(true); await s.move('R'); },
      async s => { s.cap('Il router consulta la tabella di routing: la rete 192.168.2.0 esiste ed è sulla porta 2. Il percorso c’è, quindi non risponde «network unreachable».'); s.say('R','Rete 192.168.2.0? Porta 2!'); },
      async s => { s.cap('Il router chiede con ARP chi ha 192.168.2.20. La richiesta arriva, ma nessuno risponde: B è spento. Il router di solito riprova un paio di volte.'); s.kind('ARP','ARP'); s.say('R','Chi ha 192.168.2.20?'); await s.move('B'); s.say('B','zzz…'); await s.wait(700); await s.move('R'); s.say('B'); s.say('R','Silenzio…'); },
      async s => { s.cap('Senza il MAC di B il router non può consegnare il ping e lo scarta. Alcuni router avvisano A con un messaggio ICMP «Destination host unreachable», altri restano zitti.'); s.kind('scartato','drop'); s.say('R','Non lo trovo: lo scarto'); await s.wait(1200); s.show(false); },
      async s => { s.cap('A aspetta la risposta per qualche secondo, poi si arrende. Sul terminale compare «Request timed out». La rete funziona: è il computer di destinazione che non risponde.'); s.say('A','Request timed out…'); }
    ]
  },
  {
    id:'ip-pubblico-privato', cat:'Reti', title:'IP pubblico e IP privato', summary:'Unico al mondo o valido solo in casa', created:'18 ottobre 2026',
    zones:[
      {x:20, w:265, color:'#378ADD', label:'Casa Rossi · privata'},
      {x:295, w:90, color:'#BA7517', label:'Internet'},
      {x:395, w:265, color:'#1D9E75', label:'Casa Bianchi · privata'}
    ],
    actors:[
      {id:'P1', type:'computer', x:75, name:'PC Rossi', sub:'192.168.1.10'},
      {id:'R1', type:'router', x:225, name:'Router Rossi', sub:'IP pubbl. 151.20.30.40'},
      {id:'S', type:'server', x:340, name:'Sito', sub:'203.0.113.10'},
      {id:'R2', type:'router', x:455, name:'Router Bianchi', sub:'IP pubbl. 93.45.12.7'},
      {id:'P2', type:'computer', x:605, color:'teal', name:'PC Bianchi', sub:'192.168.1.10'}
    ],
    legend:['ping','ok','att','drop'],
    start:'Due case diverse, due PC con lo stesso indirizzo: 192.168.1.10. Premi «Avanti» per capire perché non c’è nessun conflitto.',
    steps:[
      async s => { s.cap('Il PC dei Rossi e quello dei Bianchi hanno lo stesso IP, 192.168.1.10. Non è un errore: è un indirizzo privato, che vale solo dentro la rete di casa. Lo assegna il router con il DHCP.'); s.say('P1','Sono 192.168.1.10'); s.say('P2','Anch’io!'); },
      async s => { s.cap('Gli indirizzi privati sono tre gruppi riservati: 10.x.x.x, da 172.16 a 172.31, e 192.168.x.x (quello di quasi tutte le case). Su internet nessuno li instrada, quindi si possono ripetere in milioni di reti diverse.'); s.say('R1','192.168? Resta in casa'); },
      async s => { s.cap('Il PC dei Rossi apre un sito. La richiesta parte con il suo indirizzo privato e arriva al router di casa.'); s.kind('da 192.168.1.10','ping'); s.at('P1'); s.show(true); await s.move('R1'); },
      async s => { s.cap('Il router sostituisce l’indirizzo privato con il suo IP pubblico (è il NAT). L’IP pubblico lo assegna il provider ed è unico al mondo: nessun altro ce l’ha in quel momento.'); s.kind('da 151.20.30.40','ping'); s.say('R1','Esco con il mio IP pubblico'); await s.move('S'); s.say('S','Mi scrive 151.20.30.40'); },
      async s => { s.cap('Il sito vede solo l’IP pubblico dei Rossi: è quello che trovi cercando «qual è il mio IP». Risponde lì, e il router riconsegna la risposta al PC giusto.'); s.kind('per 151.20.30.40','ok'); await s.move('R1'); s.kind('per 192.168.1.10','ok'); await s.move('P1'); s.say('P1','Sito caricato!'); },
      async s => { s.cap('Ora qualcuno su internet prova a contattare direttamente 192.168.1.10. Ma quale? Quello dei Rossi, dei Bianchi o di altri milioni di case? I router di internet scartano i pacchetti diretti a indirizzi privati.'); s.kind('per 192.168.1.10','att'); s.at('S'); s.show(true); s.say('S','Cerco 192.168.1.10…'); await s.wait(1200); s.kind('scartato','drop'); s.say('S'); s.say('R2','Privato: da fuori non passa'); await s.wait(900); s.show(false); },
      async s => { s.cap('Riassunto. IP pubblico: dato dal provider, unico al mondo, visibile ai siti. IP privato: dato dal router, valido solo in casa, si ripete ovunque. Nei log di sicurezza, un IP privato indica traffico dall’interno della rete. Con IPv6 gli indirizzi sono così tanti che quasi tutto è pubblico (il «privato» inizia con fc00::/7).'); s.say('R1','Pubblico: unico'); s.say('P2','Privato: solo in casa'); }
    ]
  },
  {
    id:'subnetting', cat:'Reti', title:'Subnetting: la maschera', summary:'Sposta lo slider e vedi come divide la rete', created:'13 novembre 2026',
    mount: mountSubnet
  },
  {
    id:'ipv4-ipv6', cat:'Reti', title:'IPv4 contro IPv6', summary:'Indirizzi finiti, indirizzi quasi infiniti', created:'18 ottobre 2026',
    zones:[
      {x:20, w:375, color:'#378ADD', label:'Casa · dual stack (IPv4 + IPv6)'},
      {x:405, w:255, color:'#BA7517', label:'Internet'}
    ],
    actors:[
      {id:'P4', type:'computer', x:70, name:'PC IPv4', sub:'192.168.1.10'},
      {id:'P6', type:'computer', x:195, color:'teal', name:'PC IPv6', sub:'2001:db8::10'},
      {id:'R', type:'router', x:330, name:'Router', sub:'firewall attivo'},
      {id:'S', type:'server', x:480, name:'Sito', sub:'IPv4 e IPv6'},
      {id:'H', type:'computer', x:615, color:'coral', mask:true, name:'Attaccante', sub:'internet'}
    ],
    legend:['ping','ok','att','drop'],
    start:'Lo stesso viaggio fatto con i due protocolli: IPv4, quello storico, e IPv6, il suo successore. Premi «Avanti» per confrontarli.',
    steps:[
      async s => { s.cap('IPv4 usa indirizzi di 32 bit, scritti come 4 numeri da 0 a 255: circa 4,3 miliardi in tutto. Sembravano tantissimi negli anni ’80, ma oggi ogni persona ha più dispositivi. Gli indirizzi pubblici IPv4 sono finiti.'); s.say('R','Indirizzi IPv4: esauriti!'); },
      async s => { s.cap('La soluzione tampone è il NAT: il PC usa un indirizzo privato e il router lo sostituisce con il suo unico IP pubblico. Funziona, ma il router deve riscrivere ogni pacchetto e tenere una tabella.'); s.kind('da 192.168.1.10','ping'); s.at('P4'); s.show(true); await s.move('R'); s.kind('da 151.20.30.40','ping'); s.say('R','NAT: cambio indirizzo'); await s.wait(700); s.say('R'); await s.move('S'); s.say('S','Ciao 151.20.30.40'); },
      async s => { s.cap('IPv6 usa indirizzi di 128 bit, scritti come 8 gruppi esadecimali separati da due punti: 2¹²⁸ indirizzi, abbastanza per darne miliardi a ogni persona sulla Terra.'); s.show(false); s.say('P6','Sono 2001:db8::10'); },
      async s => { s.cap('Con IPv6 ogni dispositivo può avere un indirizzo pubblico tutto suo, quindi di solito il NAT non serve: il router inoltra il pacchetto così com’è e il sito vede l’indirizzo vero del PC.'); s.kind('da 2001:db8::10','ping'); s.at('P6'); s.show(true); await s.move('R'); s.say('R','IPv6: passo senza NAT'); await s.wait(700); s.say('R'); await s.move('S'); s.say('S','Ciao 2001:db8::10'); },
      async s => { s.cap('Come si accorcia un IPv6: gli zeri iniziali di ogni gruppo si tolgono, e una sola serie di gruppi tutti a zero diventa «::». Così 2001:0db8:0000:0000:0000:0000:0000:0001 diventa 2001:db8::1.'); s.kind('2001:db8::1','ok'); s.at('S'); s.show(true); s.say('S','Zeri tolti, «::» al posto del resto'); },
      async s => { s.cap('Senza NAT manca la «barriera gratuita»: in teoria un attaccante può puntare direttamente l’indirizzo pubblico del PC. A proteggere è il firewall del router, che blocca le connessioni in entrata non richieste. Errore classico: firewall curato per IPv4 e dimenticato per IPv6.'); s.kind('per 2001:db8::10','att'); s.at('H'); s.show(true); s.say('H','Entro dritto nel PC!'); await s.move('R'); s.say('H'); s.kind('bloccato','drop'); s.say('R','Firewall: in entrata no'); await s.wait(900); s.show(false); },
      async s => { s.cap('Da ricordare: ::1 è il localhost (come 127.0.0.1); fe80:: è link-local, valido solo sul tratto locale; fc00::/7 è l’equivalente degli IP privati; 2000::/3 sono gli indirizzi pubblici. In IPv6 l’ARP è sostituito da NDP e non esiste il broadcast. Oggi i due protocolli convivono (dual stack).'); s.say('R','IPv4: 32 bit. IPv6: 128 bit'); }
    ]
  },
  {
    id:'dns-record', cat:'Reti', title:'DNS: record e attacchi', summary:'A, AAAA, MX e il DNS spoofing', created:'5 novembre 2026',
    zones:[],
    actors:[
      {id:'P', type:'computer', x:75, name:'Il tuo PC', sub:'chiede un nome'},
      {id:'D', type:'server', x:250, color:'purple', name:'Resolver DNS', sub:'con la sua cache'},
      {id:'H', type:'computer', x:425, color:'coral', mask:true, name:'Attaccante', sub:'risposte false'},
      {id:'S', type:'server', x:600, name:'esempio.it vero', sub:'203.0.113.10'}
    ],
    legend:['dns','ok','att','drop'],
    start:`Il DNS non conserva solo l’IP di un sito: ha diversi tipi di record. Ed essendo la rubrica di internet, è anche un bersaglio. Premi «Avanti».`,
    steps:[
      async s => { s.cap(`Ogni nome ha dei record. A: l’indirizzo IPv4. AAAA: l’indirizzo IPv6. CNAME: un altro nome (alias). MX: il server che riceve le email. NS: i server DNS responsabili del dominio. TXT: testi usati per verifiche e antispam.`); s.say('D',`A, AAAA, CNAME, MX, NS, TXT`); },
      async s => { s.cap(`Il PC chiede il record A di esempio.it. Il resolver risponde con l’IP e lo tiene in cache per il tempo indicato dal TTL, così non deve richiederlo ogni volta.`); s.kind(`A esempio.it?`,'dns'); s.at('P'); s.show(true); await s.move('D'); s.kind(`A = 203.0.113.10`,'ok'); s.say('D',`Lo tengo in cache`); await s.move('P'); },
      async s => { s.cap(`Il DNS classico viaggia in chiaro su UDP, porta 53, senza nessuna prova di chi risponde. Un attaccante può mandare al resolver una risposta falsa prima di quella vera: è il DNS spoofing, o avvelenamento della cache.`); s.kind(`esempio.it = 198.51.100.66`,'att'); s.at('H'); s.show(true); s.say('H',`Arrivo prima io!`); await s.move('D'); s.say('D',`Ok, lo salvo…`); },
      async s => { s.cap(`Ora chiunque usi quel resolver viene mandato all’IP sbagliato, magari una copia del sito per rubare password. La barra degli indirizzi mostra ancora il nome giusto, ed è questo che rende l’attacco pericoloso.`); s.kind(`A = 198.51.100.66`,'att'); await s.move('P'); s.say('P',`Vado al sito… quello falso`); },
      async s => { s.cap(`Qui ti salva HTTPS: il sito falso non ha un certificato valido per esempio.it e il browser mostra «La connessione non è privata». Quell’avviso non va mai ignorato, soprattutto su banche ed exchange.`); s.kind(`certificato falso`,'drop'); s.say('P',`Avviso! Non proseguo`); await s.wait(900); s.show(false); },
      async s => { s.cap(`Difese: DNSSEC aggiunge firme digitali alle risposte, così quelle false si riconoscono. DNS over HTTPS o TLS cifra le domande, e il Wi-Fi non vede più quali siti cerchi. Controlla anche che un malware non abbia cambiato i DNS del router o il file hosts. Per fare prove: nslookup esempio.it.`); s.kind(`risposta firmata`,'ok'); s.at('S'); s.show(true); await s.move('D', 1500); s.say('D',`Firma valida: la accetto`); await s.move('P'); s.show(false); }
    ]
  },
  {
    id:'nat', cat:'Reti', title:'NAT: tanti PC, un solo IP', summary:'Come il router di casa condivide l’IP pubblico', created:'16 ottobre 2026',
    zones:[
      {x:20, w:305, color:'#378ADD', label:'Casa · rete privata 192.168.1.0/24'},
      {x:355, w:305, color:'#BA7517', label:'Internet'}
    ],
    actors:[
      {id:'P1', type:'computer', x:80, name:'PC 1', sub:'192.168.1.10'},
      {id:'P2', type:'computer', x:210, name:'PC 2', sub:'192.168.1.11'},
      {id:'R', type:'router', x:340, name:'Router', sub:'151.20.30.40'},
      {id:'S', type:'server', x:590, name:'Sito web', sub:'203.0.113.10'}
    ],
    legend:['ping','ok','att','drop'],
    start:'In casa ci sono due PC, ma il provider ti dà un solo indirizzo IP pubblico. Premi «Avanti» per vedere come fa il router a farli uscire entrambi su internet.',
    steps:[
      async s => { s.cap('I PC di casa hanno indirizzi privati (192.168.x.x), che su internet non sono validi. Il router ha un solo indirizzo pubblico, 151.20.30.40, e lo condivide con tutti.'); s.say('R','Ho un solo IP pubblico!'); },
      async s => { s.cap('PC 1 apre il sito. La richiesta parte con mittente il suo IP privato e una porta scelta a caso, la 51000.'); s.kind('da 192.168.1.10:51000','ping'); s.at('P1'); s.show(true); await s.move('R'); },
      async s => { s.cap('Il router sostituisce il mittente con il proprio IP pubblico e una porta libera, la 40001, e si annota la corrispondenza nella tabella NAT.'); s.kind('da 151.20.30.40:40001','ping'); s.say('R','Annoto: 40001 = PC 1'); },
      async s => { s.cap('La richiesta viaggia su internet. Il sito vede solo l’IP pubblico del router: non sa nulla di PC 1.'); await s.move('S'); s.say('S','Mi scrive 151.20.30.40'); },
      async s => { s.cap('Il sito risponde all’IP pubblico, porta 40001.'); s.kind('a 151.20.30.40:40001','ok'); await s.move('R'); s.say('R','40001? È di PC 1!'); },
      async s => { s.cap('Il router guarda la tabella NAT, rimette l’indirizzo privato di PC 1 e gli consegna la risposta.'); s.kind('a 192.168.1.10:51000','ok'); await s.move('P1'); s.say('P1','Sito caricato!'); },
      async s => { s.cap('Se anche PC 2 apre un sito, il router gli assegna un’altra porta, così distingue le risposte. Per lo stesso motivo da internet non si raggiunge direttamente un PC di casa: senza una voce nella tabella NAT, il router non sa a chi consegnare.'); s.show(false); s.say('P2','Io avrò la porta 40002'); },
      async s => { s.cap('E se vuoi un server in casa raggiungibile da fuori? Qualcuno da internet prova a entrare sulla porta 80. Il router, di default, non ha una voce per quella richiesta e la scarta: è la «barriera gratuita» del NAT.'); s.sub('S','visitatore da internet'); s.kind('→ 151.20.30.40:80','att'); s.at('S'); s.show(true); await s.move('R'); s.say('R','Per chi è? Nessuna regola'); s.kind('scartato','drop'); await s.wait(700); s.show(false); },
      async s => { s.cap('Con il port forwarding (DNAT) crei una regola fissa: «porta 80 dall’esterno → PC 1». Da quel momento quel traffico entra e arriva al tuo server. È comodo, ma apre un varco: va fatto solo per i servizi che vuoi davvero esporre.'); s.say('R','Regola: 80 → PC 1'); s.kind('→ porta 80','ping'); s.at('S'); s.show(true); await s.move('R'); await s.move('P1'); s.say('P1','Richiesta ricevuta!'); },
      async s => { s.cap('Un caso in più: il CGNAT. A volte è il provider stesso a mettere un secondo NAT sopra il tuo, così nemmeno il tuo router ha un IP pubblico vero: lo condividi con altri clienti. Allora il port forwarding da casa non basta, perché la prima traduzione la gestisce il provider. È sempre più comune per la scarsità di indirizzi IPv4.'); s.show(false); s.sub('S','Sito web'); s.say('R','Dietro il CGNAT del provider'); }
    ]
  },
  {
    id:'dns', cat:'Reti', title:'DNS: dal nome all’IP', summary:'La rubrica telefonica di internet', created:'16 ottobre 2026',
    zones:[
      {x:20, w:215, color:'#378ADD', label:'Casa'},
      {x:255, w:405, color:'#BA7517', label:'Internet'}
    ],
    actors:[
      {id:'P', type:'computer', x:120, name:'Il tuo PC', sub:'192.168.1.10'},
      {id:'D', type:'server', x:340, color:'purple', name:'Server DNS', sub:'traduce i nomi'},
      {id:'W', type:'server', x:570, name:'esempio.it', sub:'203.0.113.10'}
    ],
    legend:['dns','ok','ping'],
    start:'Scrivi «esempio.it» nel browser. Premi «Avanti» per vedere come il computer scopre a quale indirizzo andare.',
    steps:[
      async s => { s.cap('I computer si parlano con numeri (indirizzi IP), non con nomi. Prima di tutto bisogna tradurre esempio.it in un IP.'); s.say('P','esempio.it… che IP ha?'); },
      async s => { s.cap('Il PC guarda prima nella sua cache DNS, dove tiene le risposte recenti. Stavolta il nome non c’è.'); s.say('P','Nella mia cache non c’è'); },
      async s => { s.cap('Allora chiede al server DNS configurato: di solito quello del provider, oppure uno pubblico come 1.1.1.1 o 8.8.8.8.'); s.kind('esempio.it?','dns'); s.at('P'); s.show(true); await s.move('D'); s.say('D','Fammi controllare…'); },
      async s => { s.cap('Se non conosce già la risposta, il server DNS la cerca per gradi: chiede ai server radice, che lo mandano ai server di .it, che lo mandano al server responsabile di esempio.it.'); s.say('D','Radice → .it → esempio.it'); },
      async s => { s.cap('Trovato l’IP, lo rimanda al PC. Il PC lo salva in cache per un tempo stabilito (il TTL), così la prossima volta non deve richiederlo.'); s.kind('203.0.113.10','ok'); await s.move('P'); s.say('P','Grazie! Me lo segno'); },
      async s => { s.cap('Ora il PC conosce l’IP e può contattare direttamente il sito. Il server DNS non partecipa più: ha fatto solo da rubrica.'); s.kind('richiesta pagina','ping'); await s.move('W', 1700); s.say('W','Eccomi!'); }
    ]
  },
  {
    id:'strati', cat:'Reti', title:'Il viaggio a strati', summary:'Incapsulamento: dati, segmento, pacchetto, frame', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'P', type:'computer', x:90, name:'Il tuo PC', sub:'192.168.1.10'},
      {id:'R', type:'router', x:340, name:'Router', sub:'cambia i MAC'},
      {id:'S', type:'server', x:590, name:'Sito web', sub:'203.0.113.10'}
    ],
    legend:['ping'],
    start:`Ogni messaggio in rete viaggia dentro più buste, una per ogni strato. Premi «Avanti» per vedere come vengono aggiunte e tolte.`,
    steps:[
      async s => { s.cap(`Strato applicazione: il browser prepara i dati da spedire, cioè la richiesta della pagina.`); s.kind(`dati: GET /`,'ping'); s.at('P'); s.show(true); s.say('P',`Applicazione: ecco i dati`); },
      async s => { s.cap(`Strato di trasporto: TCP aggiunge un’intestazione con le porte (da 51000 a 443) e un numero d’ordine. Ora si chiama segmento.`); s.kind(`[TCP][dati]`,'ping'); s.say('P',`Trasporto: aggiungo le porte`); },
      async s => { s.cap(`Strato di rete: si aggiunge l’intestazione IP con mittente e destinatario. Ora è un pacchetto.`); s.kind(`[IP][TCP][dati]`,'ping'); s.say('P',`Rete: aggiungo gli IP`); },
      async s => { s.cap(`Strato di collegamento: si aggiunge la busta con i MAC, valida solo fino al prossimo dispositivo (il router). Ora è un frame, e lo strato fisico lo trasforma in segnali: elettricità, luce o onde radio.`); s.kind(`[MAC][IP][TCP][dati]`,'ping'); s.say('P',`Collegamento: aggiungo i MAC`); await s.move('R'); },
      async s => { s.cap(`Il router apre solo la busta esterna: legge l’IP di destinazione, butta i vecchi MAC e ne mette di nuovi per il tratto successivo. Le buste interne non le tocca.`); s.say('R',`Leggo l’IP, cambio i MAC`); s.kind(`[MAC nuovi][IP][TCP][dati]`,'ping'); await s.move('S'); },
      async s => { s.cap(`Il server toglie le buste in ordine inverso: MAC, poi IP, poi TCP, finché arriva ai dati e risponde alla richiesta.`); s.kind(`dati: GET /`,'ping'); s.say('S',`Tolgo le buste: ecco la richiesta`); },
      async s => { s.cap(`Il modello OSI divide questo viaggio in 7 strati (fisico, collegamento, rete, trasporto, sessione, presentazione, applicazione). Il modello TCP/IP, quello usato davvero, ne usa 4 accorpando gli ultimi tre.`); s.show(false); s.say('S',`OSI: 7 strati, TCP/IP: 4`); }
    ]
  },
  {
    id:'tcp-udp', cat:'Reti', title:'TCP contro UDP', summary:'Affidabile o veloce?', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'A', type:'computer', x:90, name:'Mittente', sub:'invia i dati'},
      {id:'R', type:'router', x:340, name:'Internet', sub:'a volte perde pezzi'},
      {id:'B', type:'computer', x:590, color:'teal', name:'Destinatario', sub:'riceve i dati'}
    ],
    legend:['tcp','udp','ok','drop'],
    start:`Due modi di spedire dati: TCP controlla che arrivi tutto, UDP no. Premi «Avanti» per vederli all’opera.`,
    steps:[
      async s => { s.cap(`TCP numera ogni pezzo e aspetta una conferma (ACK) per ciascuno.`); s.kind(`TCP #1`,'tcp'); s.at('A'); s.show(true); await s.move('B', 1100); s.kind(`ACK 1`,'ok'); await s.move('A', 1100); s.say('A',`Il 1 è arrivato`); },
      async s => { s.cap(`Il pezzo numero 2 si perde lungo la strada. Il mittente non riceve la conferma.`); s.kind(`TCP #2`,'tcp'); s.at('A'); await s.move('R'); s.kind(`perso!`,'drop'); await s.wait(900); s.show(false); s.say('A',`Nessun ACK per il 2…`); },
      async s => { s.cap(`Passato un po’ di tempo, TCP lo rispedisce. Il destinatario rimette i pezzi in ordine: arriva tutto, anche se con un piccolo ritardo.`); s.kind(`TCP #2 (di nuovo)`,'tcp'); s.at('A'); s.show(true); await s.move('B', 1100); s.kind(`ACK 2`,'ok'); await s.move('A', 1100); s.say('B',`Ora ho tutto, in ordine`); },
      async s => { s.cap(`UDP invece spara i pacchetti uno dopo l’altro senza conferme. Se uno si perde, nessuno lo rispedisce.`); s.kind(`UDP #1`,'udp'); s.at('A'); s.show(true); await s.move('B', 1000); s.kind(`UDP #2`,'udp'); s.at('A'); await s.move('R', 800); s.kind(`perso!`,'drop'); await s.wait(600); s.kind(`UDP #3`,'udp'); s.at('A'); await s.move('B', 1000); s.say('B',`Il 2 è perso? Pazienza`); },
      async s => { s.cap(`TCP serve quando non deve mancare nulla: siti web, email, download, ordini su un exchange. UDP serve quando conta la velocità: videochiamate, giochi online, dirette e DNS. Meglio un’immagine che salta per un attimo che una chiamata che si blocca.`); s.show(false); s.say('A',`TCP preciso, UDP veloce`); }
    ]
  },
  {
    id:'switch-router', cat:'Reti', title:'Switch contro router', summary:'Dentro la rete o tra reti diverse', created:'16 ottobre 2026',
    zones:[{x:20, w:470, color:'#378ADD', label:'Rete di casa · 192.168.1.0/24'}],
    actors:[
      {id:'A', type:'computer', x:80, name:'PC A', sub:'MAC aa:11'},
      {id:'W', type:'switch', x:250, name:'Switch', sub:'tabella MAC'},
      {id:'B', type:'computer', x:420, color:'teal', name:'PC B', sub:'MAC bb:22'},
      {id:'R', type:'router', x:590, name:'Router', sub:'verso internet'}
    ],
    legend:['ping','ok'],
    start:`Lo switch collega i dispositivi della stessa rete, il router collega reti diverse. Premi «Avanti» per vedere la differenza.`,
    steps:[
      async s => { s.cap(`Lo switch lavora con gli indirizzi MAC. Appena acceso non sa chi è collegato alle sue porte: la sua tabella è vuota.`); s.say('W',`Tabella MAC: vuota`); },
      async s => { s.cap(`PC A manda un frame per PC B. Lo switch guarda il mittente e impara che aa:11 sta sulla porta 1.`); s.kind(`per bb:22`,'ping'); s.at('A'); s.show(true); await s.move('W'); s.say('W',`Imparo: porta 1 = A`); },
      async s => { s.cap(`Non sa ancora dove si trovi bb:22, quindi lo invia a tutte le porte tranne quella da cui è arrivato. Chi non è il destinatario lo ignora.`); s.say('W',`B? Non so: lo mando a tutti`); await s.move('B'); s.say('B',`È per me!`); },
      async s => { s.cap(`B risponde. Lo switch impara anche la sua porta e da qui in poi manda i frame solo dove serve, senza disturbare gli altri.`); s.kind(`per aa:11`,'ok'); await s.move('W'); s.say('W',`Porta 2 = B. A? Porta 1`); await s.move('A'); },
      async s => { s.cap(`Ora A vuole un sito su internet, cioè un’altra rete. Lo switch inoltra il frame al router, che legge l’IP e lo instrada fuori.`); s.kind(`pacchetto per 203.0.113.10`,'ping'); await s.move('W'); await s.move('R'); s.say('R',`Altra rete: ci penso io`); },
      async s => { s.cap(`Riassunto: lo switch lavora sullo strato 2 (MAC, stessa rete), il router sullo strato 3 (IP, reti diverse). Il «router» di casa in realtà contiene entrambi, più il Wi-Fi e il server DHCP.`); s.show(false); s.say('W',`Io: MAC, stessa rete`); s.say('R',`Io: IP, tra reti`); }
    ]
  },
  {
    id:'porte', cat:'Reti', title:'Porte e servizi', summary:'Un solo indirizzo, tanti servizi', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'C', type:'computer', x:120, name:'Client', sub:'il tuo PC'},
      {id:'S', type:'server', x:560, name:'Server', sub:'203.0.113.10'}
    ],
    legend:['ping','ok','drop'],
    start:`L’indirizzo IP è come l’indirizzo di un palazzo, la porta è il numero dell’appartamento. Premi «Avanti» per bussare a porte diverse.`,
    steps:[
      async s => { s.cap(`Un server ha un solo IP, ma può offrire tanti servizi. Ogni servizio «ascolta» su una porta diversa, da 0 a 65.535.`); s.say('S',`Un IP, tante porte`); },
      async s => { s.cap(`Il browser bussa alla porta 443: risponde il server web in HTTPS e manda la pagina.`); s.kind(`→ porta 443`,'ping'); s.at('C'); s.show(true); await s.move('S'); s.say('S',`443: risponde il sito web`); s.kind(`pagina web`,'ok'); await s.move('C'); },
      async s => { s.cap(`Alla porta 22 risponde SSH, il servizio per controllare il server da remoto con la riga di comando.`); s.kind(`→ porta 22`,'ping'); s.at('C'); await s.move('S'); s.say('S',`22: qui c’è SSH`); s.kind(`login SSH?`,'ok'); await s.move('C'); },
      async s => { s.cap(`Alla porta 8080 non c’è nessun programma in ascolto: la porta è chiusa e il server rifiuta la connessione.`); s.kind(`→ porta 8080`,'ping'); s.at('C'); await s.move('S'); s.say('S',`8080: nessuno in ascolto`); s.kind(`rifiutato`,'drop'); await s.move('C'); await s.wait(600); s.show(false); },
      async s => { s.cap(`Porte da ricordare: 53 DNS, 80 HTTP, 443 HTTPS, 22 SSH, 25 email, 3389 desktop remoto di Windows. Ogni porta aperta è un possibile ingresso, perciò si lasciano aperte solo quelle che servono. Chi attacca le cerca con una scansione delle porte.`); s.say('C',`Meno porte aperte, meno rischi`); },
      async s => { s.cap(`Caso speciale: la porta 0. È riservata e non ospita mai un servizio. In programmazione significa «dammi una porta libera qualsiasi», e il sistema ne sceglie una. Nel traffico vero invece è anomala: segno di scansione o di pacchetti malformati, perciò i firewall la bloccano. Vederla nei log è un campanello d’allarme.`); s.kind(`→ porta 0`,'drop'); s.at('C'); s.show(true); await s.move('S'); s.say('S',`Porta 0? Scartata`); await s.wait(600); s.show(false); }
    ]
  },
  {
    id:'traceroute', cat:'Reti', title:'Traceroute: le tappe del viaggio', summary:'Il TTL che scade a ogni router', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'P', type:'computer', x:75, name:'Il tuo PC', sub:'192.168.1.10'},
      {id:'R1', type:'router', x:240, name:'Router di casa', sub:'tappa 1'},
      {id:'R2', type:'router', x:425, name:'Router provider', sub:'tappa 2'},
      {id:'S', type:'server', x:600, name:'esempio.it', sub:'tappa 3'}
    ],
    legend:['ping','ok'],
    start:`Ogni pacchetto ha un contatore, il TTL: ogni router lo abbassa di 1 e, quando arriva a 0, scarta il pacchetto e avvisa il mittente. Traceroute usa questo trucco per scoprire le tappe.`,
    steps:[
      async s => { s.cap(`Primo invio con TTL 1. Il router di casa lo abbassa a 0, scarta il pacchetto e risponde «Time exceeded». Così il PC scopre la prima tappa.`); s.kind(`TTL=1`,'ping'); s.at('P'); s.show(true); await s.move('R1'); s.say('R1',`TTL a 0! Ti avviso`); s.kind(`Time exceeded`,'ok'); await s.move('P'); s.say('P',`Tappa 1: router di casa`); },
      async s => { s.cap(`Secondo invio con TTL 2. Il primo router lo abbassa a 1 e lo passa avanti, il secondo lo porta a 0 e si fa riconoscere.`); s.kind(`TTL=2`,'ping'); s.at('P'); await s.move('R1', 1000); s.kind(`TTL=1`,'ping'); await s.move('R2', 1000); s.say('R2',`TTL a 0! Ti avviso`); s.kind(`Time exceeded`,'ok'); await s.move('P', 1600); s.say('P',`Tappa 2: il provider`); },
      async s => { s.cap(`Terzo invio con TTL 3: stavolta arriva fino alla destinazione, che risponde. Il percorso è completo.`); s.kind(`TTL=3`,'ping'); s.at('P'); await s.move('R1', 900); s.kind(`TTL=2`,'ping'); await s.move('R2', 900); s.kind(`TTL=1`,'ping'); await s.move('S', 900); s.say('S',`Sono arrivato!`); s.kind(`risposta`,'ok'); await s.move('P', 1700); s.say('P',`Tappa 3: destinazione`); },
      async s => { s.cap(`Il comando si chiama tracert su Windows e traceroute su Linux e Mac. Per ogni tappa mostra il tempo in millisecondi; un asterisco (*) vuol dire che quel router non ha risposto. Serve a capire dove si rallenta o si blocca una connessione.`); s.show(false); s.say('P',`tracert esempio.it`); }
    ]
  },
  {
    id:'router', cat:'Reti', title:'Il router: come sceglie la strada', summary:'Tabella di routing, default route, TTL', created:'5 novembre 2026',
    zones:[{x:20, w:290, color:'#378ADD', label:'Casa · 192.168.1.0/24'}, {x:320, w:340, color:'#BA7517', label:'Internet'}],
    actors:[
      {id:'P', type:'computer', x:80, name:'Il tuo PC', sub:'192.168.1.10'},
      {id:'R1', type:'router', x:235, name:'Router di casa', sub:'.1.1 · 151.20.30.40'},
      {id:'R2', type:'router', x:425, name:'Router provider', sub:'migliaia di rotte'},
      {id:'S', type:'server', x:600, name:'Sito', sub:'203.0.113.10'}
    ],
    legend:['ping','ok'],
    start:`Il router è il postino tra reti diverse: legge l’indirizzo IP di destinazione e decide a chi passare il pacchetto. Premi «Avanti» per seguirlo.`,
    steps:[
      async s => { s.cap(`Il router ha almeno due porte, ognuna in una rete diversa: qui una verso la casa (192.168.1.1) e una verso il provider. Lavora sullo strato 3 e guarda solo gli indirizzi IP.`); s.say('R1',`Una porta in casa, una fuori`); },
      async s => { s.cap(`Il PC vuole raggiungere 203.0.113.10. Non è nella sua rete, quindi consegna il pacchetto al suo gateway predefinito: il router di casa.`); s.kind(`per 203.0.113.10`,'ping'); s.at('P'); s.show(true); await s.move('R1'); },
      async s => { s.cap(`Il router consulta la tabella di routing. Ha due righe: «192.168.1.0/24 → porta di casa» e «0.0.0.0/0 → provider». La seconda è la default route, la strada di riserva per tutto ciò che non conosce.`); s.say('R1',`Non è casa: default route`); },
      async s => { s.cap(`Prima di inoltrarlo abbassa il TTL di 1, così un pacchetto perso in un giro a vuoto prima o poi muore. Poi mette nuovi MAC per il tratto successivo e fa il NAT con il suo IP pubblico.`); s.kind(`TTL 64 → 63`,'ping'); s.say('R1',`TTL meno 1, MAC nuovi`); await s.move('R2'); },
      async s => { s.cap(`Il router del provider ha migliaia di rotte. Se più righe vanno bene, sceglie la più precisa: 203.0.113.0/24 batte 203.0.0.0/16, come un indirizzo con via e civico batte quello con la sola città. Si chiama longest prefix match.`); s.say('R2',`Vince la rotta più precisa: /24`); },
      async s => { s.cap(`Le rotte i router le imparano parlando tra loro con protocolli di routing: OSPF dentro un’azienda, BGP tra i provider di internet. Se un collegamento si guasta, si avvisano e ricalcolano un’altra strada.`); s.kind(`TTL 62`,'ping'); await s.move('S'); s.say('S',`Arrivato!`); s.kind(`risposta`,'ok'); await s.move('R2', 900); await s.move('R1', 900); await s.move('P', 900); },
      async s => { s.cap(`Il «router» di casa in realtà è una scatola con tanti dispositivi: router, switch, access point Wi-Fi, server DHCP, NAT, firewall e inoltro DNS. Per proteggerlo cambia la password di amministrazione, aggiorna il firmware e disattiva WPS e la gestione da remoto.`); s.show(false); s.say('R1',`Io faccio tutto questo!`); }
    ]
  },
  {
    id:'vlan', cat:'Reti', title:'VLAN: reti separate sullo stesso switch', summary:'Uffici e ospiti divisi senza nuovi cavi', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'A1', type:'computer', x:70, name:'Ufficio 1', sub:'VLAN 10'},
      {id:'G', type:'computer', x:200, color:'amber', name:'Ospite', sub:'VLAN 20'},
      {id:'W', type:'switch', x:340, name:'Switch', sub:'porte divise in VLAN'},
      {id:'A2', type:'computer', x:480, name:'Ufficio 2', sub:'VLAN 10'},
      {id:'R', type:'router', x:610, name:'Router', sub:'collega le VLAN'}
    ],
    legend:['ARP','ping','att','drop'],
    start:`In un ufficio c’è un solo switch, ma i PC degli impiegati e quelli degli ospiti non devono vedersi. Premi «Avanti» per vedere come le VLAN li separano.`,
    steps:[
      async s => { s.cap(`Una VLAN (LAN virtuale) divide uno switch fisico in più reti logiche. Qui le porte degli uffici sono nella VLAN 10, quella dell’ospite nella VLAN 20. Per lo switch è come averne due separati.`); s.say('W',`Uffici: VLAN 10. Ospite: VLAN 20`); },
      async s => { s.cap(`Ufficio 1 manda un messaggio a tutti (un broadcast, per esempio una richiesta ARP). Lo switch lo inoltra solo alle porte della VLAN 10: l’ospite non lo riceve nemmeno.`); s.kind(`broadcast VLAN 10`,'ARP'); s.at('A1'); s.show(true); await s.move('W'); s.say('W',`Solo alla VLAN 10`); await s.move('A2'); s.say('A2',`Ricevuto`); s.say('G',`Io non vedo niente`); },
      async s => { s.cap(`L’ospite prova a raggiungere direttamente un PC dell’ufficio. Lo switch non mescola le VLAN, quindi il frame non passa.`); s.kind(`per Ufficio 1`,'att'); s.at('G'); s.show(true); await s.move('W'); s.say('W',`VLAN diversa: non passa`); s.kind(`bloccato`,'drop'); await s.wait(800); s.show(false); },
      async s => { s.cap(`Per far parlare due VLAN serve un dispositivo di strato 3, cioè un router o un firewall, che può applicare regole. Qui la regola dice che gli ospiti possono andare solo su internet.`); s.kind(`per il server dell’ufficio`,'ping'); s.at('G'); s.show(true); await s.move('W'); await s.move('R'); s.say('R',`Regola: ospiti solo internet`); s.kind(`bloccato`,'drop'); await s.wait(800); s.show(false); },
      async s => { s.cap(`Quando più VLAN viaggiano sullo stesso cavo, tra switch o verso il router, ogni frame riceve un’etichetta con il numero della sua VLAN (standard 802.1Q). Questo collegamento si chiama trunk.`); s.kind(`[tag 10][frame]`,'ping'); s.at('W'); s.show(true); await s.move('R'); s.say('R',`Tag 10: è degli uffici`); },
      async s => { s.cap(`Le VLAN servono a separare ospiti, telecamere, telefoni e server, a ridurre il traffico broadcast e soprattutto a contenere i danni: un dispositivo infetto nella rete ospiti non raggiunge i PC aziendali.`); s.show(false); s.say('W',`Un switch, tante reti`); }
    ]
  },
  {
    id:'due-reti-dhcp-dns', cat:'Reti', title:'Due reti unite da un router: DHCP e DNS', summary:'Un solo server serve due reti con ip helper-address, poi il DNS risolve i nomi', created:'26 novembre 2026',
    zones: LAN_ZONES,
    actors:[
      {id:'P1', type:'computer', x:70, name:'PC rete 1', sub:'chiede un IP'},
      {id:'S', type:'server', x:210, color:'teal', name:'Server', sub:'DHCP + DNS'},
      {id:'R', type:'router', x:400, name:'Router', sub:'.1.1 · .2.1'},
      {id:'P2', type:'computer', x:600, color:'amber', name:'PC rete 2', sub:'chiede un IP'}
    ],
    legend:['dhcp','ok','dns','ping'],
    start:'Due reti, la 192.168.1.0 e la 192.168.2.0, unite dal router. Un solo Server fa da DHCP e da DNS per tutte e due. Il trucco per servire anche la rete lontana è l’helper-address. Premi «Avanti» per rifare il laboratorio.',
    steps:[
      async s => { s.cap('Nella rete 1 è facile: il PC chiede un indirizzo con un messaggio a tutti (broadcast DHCP), il Server è lì nella stessa rete, lo sente e gli assegna un IP della 192.168.1.x. Fin qui niente di nuovo.'); s.kind('Discover','dhcp'); s.at('P1'); s.show(true); await s.move('S'); s.say('S','ecco 192.168.1.50'); s.kind('ACK','ok'); await s.move('P1'); s.sub('P1','192.168.1.50'); s.say('P1','ho un IP!'); },
      async s => { s.cap('Ora il problema: il PC della rete 2 fa lo stesso broadcast per chiedere un IP. Ma un broadcast NON attraversa il router — si ferma dentro la sua rete. Il Server, che sta nella rete 1, non lo sente nemmeno. Senza aiuto, questo PC resta senza indirizzo.'); s.kind('Discover','dhcp'); s.at('P2'); s.show(true); await s.move('R'); s.say('R','broadcast: si ferma qui'); s.kind('fermo','drop'); await s.wait(600); s.show(false); },
      async s => { s.cap('Qui entra l’helper-address. Sul router, sulla porta della rete 2, metti ip helper-address con l’IP del Server. Vuol dire: «le richieste DHCP che arrivano qui, invece di buttarle, inoltrale al Server». Il router trasforma il broadcast in un messaggio diretto al Server.'); s.at('R'); s.sub('R','ip helper-address → Server'); s.say('R','inoltro io al Server'); },
      async s => { s.cap('Così la richiesta del PC della rete 2 arriva davvero al Server, passando dal router. E il router ci aggiunge una nota: «viene dalla rete 2». Il Server legge quella nota e capisce da quale pool pescare.'); s.kind('Discover (dalla rete 2)','dhcp'); s.at('R'); s.show(true); await s.move('S'); s.say('S','arriva dalla rete 2'); },
      async s => { s.cap('Il Server ha due pool, uno per rete. Siccome la richiesta «viene dalla rete 2», assegna un indirizzo della 192.168.2.x — non della 1. La risposta torna indietro per la stessa strada, dal router fino al PC.'); s.kind('Offer: 192.168.2.50','ok'); s.at('S'); s.show(true); await s.move('R'); await s.move('P2'); s.sub('P2','192.168.2.50'); s.say('P2','ho un IP della rete 2!'); },
      async s => { s.cap('Un solo Server ha dato gli indirizzi giusti a tutte e due le reti: il segreto è l’helper-address sul router, che fa da ponte per i broadcast DHCP che da soli non passerebbero.'); s.show(false); s.say('S','due reti, un solo DHCP'); },
      async s => { s.cap('Lo stesso Server fa anche da DNS. Il PC della rete 1 vuole aprire «server.locale» ma non sa il suo IP: lo chiede al DNS.'); s.kind('server.locale?','dns'); s.at('P1'); s.show(true); await s.move('S'); s.say('P1','che IP ha server.locale?'); },
      async s => { s.cap('Il Server ha un record A, cioè la riga che lega un nome a un indirizzo: server.locale → 192.168.1.100. Risponde col numero, e da lì il PC può finalmente raggiungerlo col ping. Nome tradotto in indirizzo: è tutto quello che fa il DNS.'); s.kind('192.168.1.100','ok'); s.say('S','record A: è il .100'); await s.move('P1'); s.say('P1','trovato, adesso lo pingo'); s.kind('ping 192.168.1.100','ping'); await s.move('S'); s.say('S','pong!'); }
    ]
  },
  {
    id:'router-on-a-stick', cat:'Reti', title:'Router on a stick: far parlare due VLAN', summary:'Un cavo solo, trunk e sottointerfacce: il laboratorio Packet Tracer', created:'26 novembre 2026',
    zones:[],
    actors:[
      {id:'P1', type:'computer', x:70, name:'PC VLAN 10', sub:'192.168.10.10'},
      {id:'W', type:'switch', x:270, name:'Switch', sub:'VLAN 10 e 20'},
      {id:'R', type:'router', x:480, name:'Router 1941', sub:'Gig0/0'},
      {id:'P2', type:'computer', x:610, color:'amber', name:'PC VLAN 20', sub:'192.168.20.10'}
    ],
    legend:['ping','ok','drop'],
    start:'Hai due VLAN sullo switch (la 10 e la 20), ma sono mondi isolati: un PC della 10 non raggiunge uno della 20. Il router on a stick le fa parlare passando da UN solo cavo. Premi «Avanti» per rifare il laboratorio che hai montato in Packet Tracer.',
    steps:[
      async s => { s.cap('Punto di partenza: PC1 è nella VLAN 10, PC2 nella VLAN 20. Provi il ping da PC1 a PC2 e va in timeout — giusto così: lo switch non mescola le VLAN, sono due reti separate.'); s.kind('ping 192.168.20.10','ping'); s.at('P1'); s.show(true); await s.move('W'); s.say('W','VLAN diverse: non passa'); s.kind('timeout','drop'); await s.wait(600); s.show(false); },
      async s => { s.cap('Primo pezzo, sullo switch: la porta che va al router (Gig0/2) la metti in TRUNK, così lascia passare tutte e due le VLAN verso il router, ognuna etichettata. interface gig0/2, poi switchport mode trunk.'); s.at('W'); s.sub('W','Gig0/2 -> trunk'); s.say('W','porta verso il router: trunk'); },
      async s => { s.cap('Secondo pezzo, sul router: la porta fisica Gig0/0 la accendi e basta (no shutdown), SENZA darle un IP. I pallini del cavo diventano verdi appena la accendi.'); s.kind('no shutdown','ok'); s.at('R'); s.sub('R','Gig0/0 accesa'); s.say('R','porta su: pallini verdi'); },
      async s => { s.cap('Il cuore: spezzi Gig0/0 in due sottointerfacce, una per VLAN. Su ciascuna metti encapsulation dot1Q col numero della VLAN (è la riga che la lega alla VLAN) e l’IP del gateway: .10.1 per la VLAN 10, .20.1 per la VLAN 20.'); s.at('R'); s.sub('R','.10 e .20: i due gateway'); s.say('R','una gamba in ogni VLAN'); },
      async s => { s.cap('Terzo pezzo, sui PC: ognuno deve avere come default gateway il .1 della sua rete — 192.168.10.1 per la VLAN 10, 192.168.20.1 per la VLAN 20. È la porta d’uscita verso il router. (Col DHCP sul router, questo gliela consegna in automatico.)'); s.at('P1'); s.sub('P1','gateway 192.168.10.1'); s.sub('P2','gateway 192.168.20.1'); s.say('P1','so da dove uscire'); },
      async s => { s.cap('La prova del nove: rifai il ping da PC1 (VLAN 10) a PC2 (VLAN 20). Stavolta risponde! Il traffico sale allo switch, passa dal trunk al router, il router lo gira dall’altra sottointerfaccia e lo riporta giù nella VLAN 20.'); s.kind('ping 192.168.20.10','ping'); s.at('P1'); s.show(true); await s.move('W'); await s.move('R'); s.say('R','faccio da vigile tra le VLAN'); await s.move('P2'); s.say('P2','Reply!'); s.kind('reply','ok'); await s.move('P1'); },
      async s => { s.cap('Fatto: inter-VLAN routing. Due reti che prima erano isolate ora si parlano, e tutto passa da un solo cavo tra switch e router, dove il traffico viaggia etichettato. Nota: il primo ping a volte dà timeout per l’ARP che si sistema — rilancia e guarda dal secondo in poi.'); s.show(false); s.say('R','un cavo, due reti servite'); }
    ]
  },
  {
    id:'wlan', cat:'Reti', title:'WLAN: la rete senza fili', summary:'SSID, WPA e onde radio condivise', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'L', type:'computer', x:80, name:'Portatile', sub:'si collega'},
      {id:'P', type:'phone', x:215, color:'teal', name:'Telefono', sub:'già connesso'},
      {id:'AP', type:'router', x:375, name:'Access point', sub:'SSID: Casa-WiFi'},
      {id:'I', type:'server', x:590, name:'Internet', sub:'tramite il router'}
    ],
    legend:['dhcp','tls','enc','ok'],
    start:`Una WLAN è una LAN senza fili: invece dei cavi usa le onde radio. È quella che chiamiamo Wi-Fi. Premi «Avanti» per vedere come ci si collega.`,
    steps:[
      async s => { s.cap(`L’access point annuncia continuamente il nome della rete (SSID) con dei messaggi chiamati beacon. Tutti i dispositivi nei paraggi li sentono e mostrano la rete nell’elenco del Wi-Fi.`); s.kind(`beacon: Casa-WiFi`,'dhcp'); s.at('AP'); s.show(true); s.say('AP',`Sono Casa-WiFi!`); await s.move('L', 1500); s.say('L',`Vedo Casa-WiFi`); },
      async s => { s.cap(`Il portatile si collega con la password. Con la protezione WPA2 o WPA3 l’access point la verifica e i due generano chiavi segrete per cifrare tutto il traffico via radio.`); s.kind(`accesso con WPA3`,'tls'); await s.move('AP', 1500); s.say('AP',`Password giusta: entra!`); },
      async s => { s.cap(`Le onde radio arrivano a tutti quelli nei paraggi: l’aria è un mezzo condiviso, a differenza di un cavo. Per questo la cifratura è fondamentale: il telefono sente passare i dati del portatile, ma non li può leggere.`); s.kind(`dati cifrati`,'enc', true); s.at('L'); await s.move('AP', 1500); s.say('P',`Lo sento, ma è cifrato`); },
      async s => { s.cap(`Da qui in poi è una LAN normale: il portatile chiede un IP con il DHCP (il DORA) e l’access point passa il traffico alla rete via cavo e al router, che lo porta su internet.`); s.kind(`richiesta pagina`,'ok'); await s.move('I'); s.say('I',`Pagina in arrivo`); },
      async s => { s.cap(`Le bande: 2,4 GHz arriva più lontano e passa meglio i muri, ma è più lenta e affollata; 5 GHz è più veloce ma con meno portata; 6 GHz, con Wi-Fi 6E e Wi-Fi 7, è la più veloce e la meno affollata.`); s.show(false); s.say('L',`Vicino al router: 5 GHz`); },
      async s => { s.cap(`Sicurezza: nelle reti pubbliche senza password il traffico Wi-Fi non è cifrato (HTTPS protegge comunque il contenuto dei siti). Attenzione anche all’«evil twin», un finto access point con lo stesso nome di una rete vera. A casa usa WPA2 o meglio WPA3 e una password lunga.`); s.say('AP',`WPA3 e password lunga`); }
    ]
  },
  {
    id:'nic', cat:'Reti', title:'NIC: la scheda di rete', summary:'MAC, filtro dei frame e modalità promiscua', created:'19 ottobre 2026',
    zones:[{x:20, w:640, color:'#378ADD', label:'Rete locale condivisa (hub)'}],
    actors:[
      {id:'A', type:'computer', x:80, name:'PC A', sub:'MAC aa:11'},
      {id:'H', type:'switch', x:250, name:'Hub', sub:'ripete a tutte le porte'},
      {id:'B', type:'computer', x:430, color:'teal', name:'PC B', sub:'MAC bb:22'},
      {id:'C', type:'computer', x:600, color:'pink', name:'PC C', sub:'MAC cc:33'}
    ],
    legend:['ping','att','drop'],
    start:'Ogni PC si collega alla rete tramite la sua NIC, la scheda di rete, che ha un indirizzo MAC unico. Premi «Avanti» per vedere come decide quali frame tenere.',
    steps:[
      async s => { s.cap('La NIC fa due lavori: trasforma i dati in segnali (strato 1, fisico) e usa il suo MAC per riconoscere i frame destinati a lei (strato 2, collegamento). PC A vuole mandare un frame a PC B, il cui MAC è bb:22.'); s.say('A','Frame per bb:22'); },
      async s => { s.cap('Qui i PC sono collegati a un hub, un vecchio dispositivo che non legge i MAC: ripete ogni frame su tutte le porte. Lo stesso succede in una rete Wi-Fi, dove le onde radio arrivano a tutti.'); s.kind('per bb:22','ping'); s.at('A'); s.show(true); await s.move('H'); s.say('H','Ripeto a tutti!'); },
      async s => { s.cap('La NIC di B confronta il MAC di destinazione con il proprio: coincide, quindi tiene il frame e lo passa al sistema operativo.'); await s.move('B'); s.say('B','bb:22 sono io: lo tengo'); },
      async s => { s.cap('Lo stesso frame arriva anche alla NIC di C. Il MAC non è il suo, quindi lo scarta subito, nell’hardware: il sistema operativo di C non lo vede nemmeno. Fanno eccezione i broadcast (ff:ff:ff:ff:ff:ff), che tutte le NIC accettano.'); s.at('H'); s.show(true); await s.move('C'); s.kind('scartato','drop'); s.say('C','Non è per me: scarto'); await s.wait(900); s.show(false); },
      async s => { s.cap('Ora C attiva la modalità promiscua: la NIC smette di filtrare e passa al sistema tutti i frame che vede, anche quelli per altri. È quello che fanno Wireshark e tcpdump. Lo usano gli analisti per studiare il traffico, ma anche chi vuole intercettarlo.'); s.sub('C','modalità promiscua'); s.kind('per bb:22','att'); s.at('H'); s.show(true); await s.move('C'); s.say('C','Promiscua: tengo tutto!'); },
      async s => { s.cap('Difese: uno switch manda il frame solo sulla porta di B, quindi C in modalità promiscua vede solo il proprio traffico e i broadcast. La cifratura (HTTPS, WPA2/WPA3) rende illeggibile ciò che viene copiato. E per l’analisi legittima gli switch hanno il port mirroring.'); s.show(false); s.say('H','Con uno switch: solo a B'); },
      async s => { s.cap('Ultimo trucco: il MAC si può cambiare via software (MAC spoofing). C si presenta come bb:22 e riceve i frame di B. Per questo filtrare gli accessi solo per MAC è una protezione debole: servono autenticazione (802.1X) e port security sugli switch.'); s.sub('C','MAC bb:22 (falso!)'); s.say('C','Ora sono «bb:22»'); s.kind('per bb:22','att'); s.at('H'); s.show(true); await s.move('C'); await s.wait(500); s.show(false); }
    ]
  },
  {
    id:'topologie', cat:'Reti', title:'Topologie: stella, bus, anello', summary:'Cosa succede quando si rompe un cavo', created:'18 ottobre 2026',
    mount: mountTopo
  },
  {
    id:'osi', cat:'Reti', title:'Modello OSI e TCP/IP', summary:'I 7 strati e i 4 strati a confronto', created:'16 ottobre 2026',
    mount: mountLayers
  },
  {
    id:'ack', cat:'Reti', title:'ACK e numeri di sequenza', summary:'Come TCP conferma ogni pezzo', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'A', type:'computer', x:90, name:'Client', sub:'il tuo PC'},
      {id:'R', type:'router', x:340, name:'Internet', sub:'a volte perde pezzi'},
      {id:'S', type:'server', x:590, name:'Server', sub:'esempio.it'}
    ],
    legend:['tcp','ok','drop'],
    start:`ACK vuol dire «ricevuto». Premi «Avanti» per vedere come TCP numera i dati e usa le conferme per non perdere niente.`,
    steps:[
      async s => { s.cap(`Prima la stretta di mano. Ognuno sceglie un numero di partenza: il client 100, il server 500. SYN dice «ecco il mio numero», ACK dice «ho ricevuto il tuo, aspetto il successivo».`); s.at('A'); s.show(true); s.kind(`SYN seq=100`,'tcp'); await s.move('S', 1100); s.kind(`SYN-ACK seq=500 ack=101`,'tcp'); await s.move('A', 1100); s.kind(`ACK ack=501`,'ok'); await s.move('S', 1100); s.say('S',`Connessione aperta`); },
      async s => { s.cap(`Il client manda 100 byte di dati, numerati da 101 a 200. Il server risponde ACK 201: non vuol dire «ho ricevuto il 201», ma «ho tutto fino al 200, mandami dal 201».`); s.kind(`seq 101 · 100 byte`,'tcp'); s.at('A'); await s.move('S'); s.say('S',`Ho tutto fino al 200`); s.kind(`ACK 201`,'ok'); await s.move('A'); },
      async s => { s.cap(`Il client manda due pezzi di fila. Quello che parte da 201 si perde, quello da 301 arriva. Il server se ne accorge perché manca un buco nella numerazione.`); s.kind(`seq 201`,'tcp'); s.at('A'); await s.move('R', 900); s.kind(`perso!`,'drop'); await s.wait(600); s.kind(`seq 301`,'tcp'); s.at('A'); await s.move('S'); s.say('S',`Manca il pezzo da 201!`); },
      async s => { s.cap(`Il server ripete ACK 201: «sono ancora fermo al 201». Quando il client riceve più ACK uguali, o non riceve conferma entro un certo tempo, capisce che il pezzo è perso.`); s.kind(`ACK 201 (di nuovo)`,'ok'); await s.move('A'); s.say('A',`Il 201 è perso: lo rimando`); },
      async s => { s.cap(`Il client rispedisce il pezzo da 201. Ora il server ha tutto fino al 400, e con un solo ACK conferma entrambi i pezzi: è un ACK cumulativo.`); s.kind(`seq 201 (di nuovo)`,'tcp'); s.at('A'); await s.move('S'); s.say('S',`Ora ho tutto fino al 400`); s.kind(`ACK 401`,'ok'); await s.move('A'); },
      async s => { s.cap(`Per chiudere ognuno manda FIN («ho finito») e riceve un ACK in risposta. Questi stessi nomi (SYN, ACK, FIN, seq, ack) li vedrai catturando il traffico con Wireshark.`); s.kind(`FIN`,'tcp'); s.at('A'); await s.move('S', 1000); s.kind(`ACK + FIN`,'ok'); await s.move('A', 1000); s.kind(`ACK`,'ok'); await s.move('S', 1000); s.show(false); s.say('S',`Connessione chiusa`); }
    ]
  }
);

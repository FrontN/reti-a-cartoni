/* Reti a cartoni — animazioni · Reti */
ANIMS.push(
  {
    id:'porte-comuni', cat:'Porte', title:'Porte comuni', summary:'Scheda cercabile: servizio, trasporto, numero', created:'17 novembre 2026',
    mount: mountPorts
  },
  {
    id:'comandi-cisco', cat:'Comandi Cisco', title:'Comandi Cisco (Packet Tracer)', summary:'La CLI di router e switch: VLAN, trunk, router on a stick, DHCP, port security, ACL, rotte statiche', created:'26 novembre 2026',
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
    id:'port-security', cat:'Reti', title:'Port security: la porta che riconosce il PC', summary:'Sticky MAC, l’intruso bloccato e la porta da riaprire: il laboratorio Packet Tracer', created:'30 novembre 2026',
    zones:[],
    actors:[
      {id:'P', type:'computer', x:70, name:'PC giusto', sub:'Fa0/1 · VLAN 10'},
      {id:'H', type:'computer', x:230, color:'coral', mask:true, name:'Intruso', sub:'MAC sconosciuto'},
      {id:'W', type:'switch', x:420, name:'Switch 2960', sub:'port security su Fa0/1'},
      {id:'R', type:'router', x:610, name:'Router', sub:'192.168.10.1'}
    ],
    legend:['ping','ok','drop'],
    start:'Con le VLAN statiche la rete dipende dalla porta, non dal computer: chi attacca un cavo entra nella VLAN di quella presa. La port security fa sì che la porta accetti solo il PC che conosce. Premi «Avanti» per rifare il laboratorio.',
    steps:[
      async s => { s.cap('Sullo switch entri nella porta del PC (interface fa0/1) e accendi la protezione: switchport port-security. Poi maximum 1: su questa porta è ammesso un solo dispositivo.'); s.at('W'); s.sub('W','Fa0/1: max 1 MAC'); s.say('W','qui entra uno solo'); },
      async s => { s.cap('mac-address sticky: lo switch impara DA SOLO il MAC del primo PC che parla e se lo «incolla» alla porta. violation shutdown: se arriva un MAC diverso, la porta si spegne.'); s.at('W'); s.sub('W','sticky + shutdown'); s.say('W','imparo il primo che parla'); },
      async s => { s.cap('Il PC giusto fa un ping verso il gateway: è il suo primo traffico, e lo switch ne memorizza il MAC. Con show port-security interface fa0/1 vedi «Secure-up» e «Sticky MAC address 1».'); s.kind('ping 192.168.10.1','ping'); s.at('P'); s.show(true); await s.move('W'); s.say('W','MAC imparato: è lui'); await s.move('R'); s.kind('risposta','ok'); await s.move('W', 900); await s.move('P', 900); s.sub('P','MAC memorizzato'); },
      async s => { s.cap('Arriva l’intruso: stacca il cavo del PC giusto e attacca il suo sulla Fa0/1. Al primo pacchetto (anche solo la richiesta DHCP) lo switch vede un MAC diverso da quello memorizzato.'); s.kind('DHCP request','ping'); s.at('H'); s.show(true); await s.move('W'); s.say('H','dammi un IP…'); },
      async s => { s.cap('Violazione: la porta si spegne subito (pallino rosso). Il pacchetto non arriva al router, e sul PC compare «DHCP request failed». Lo show ora dice «Secure-shutdown» e il contatore delle violazioni sale a 1.'); s.kind('porta spenta','drop'); s.sub('W','Fa0/1: Secure-shutdown'); s.say('W','MAC sconosciuto: chiudo!'); await s.wait(900); s.show(false); },
      async s => { s.cap('La porta NON si riapre da sola, nemmeno ricollegando il PC giusto. L’amministratore controlla chi ci ha provato e poi la riapre a mano: interface fa0/1, shutdown, no shutdown.'); s.quiet(); s.at('W'); s.sub('W','shutdown → no shutdown'); s.sub('H','scollegato'); s.say('W','riaperta dall’admin'); },
      async s => { s.cap('Il PC giusto torna sulla Fa0/1 e il ping funziona di nuovo. Per proteggere tutte le porte dei PC usi interface range (es. fa0/1 - 4), mai sulle porte trunk. Le porte che non usi si spengono con shutdown. E alla fine: copy running-config startup-config.'); s.kind('ping 192.168.10.1','ping'); s.at('P'); s.show(true); await s.move('W'); s.sub('W','Fa0/1: Secure-up'); await s.move('R'); s.kind('risposta','ok'); await s.move('P', 1100); s.say('P','di nuovo in rete'); }
    ]
  },
  {
    id:'routing-statico', cat:'Reti', title:'Due router: rotte statiche e rotta di default', summary:'Ogni router conosce solo le sue reti: la strada va insegnata, all’andata e al ritorno', created:'30 novembre 2026',
    zones:[],
    actors:[
      {id:'P1', type:'computer', x:70, name:'PC rete 1', sub:'192.168.1.x'},
      {id:'R1', type:'router', x:250, name:'Router vecchio', sub:'reti 1 e 2 · S0/1/0 10.0.0.1'},
      {id:'R2', type:'router', x:440, color:'teal', name:'Router nuovo', sub:'S0/1/0 10.0.0.2 · .3.1'},
      {id:'P3', type:'computer', x:610, color:'amber', name:'PC rete 3', sub:'192.168.3.10'}
    ],
    legend:['ping','ok','drop','dhcp'],
    start:'Una nuova rete, la 192.168.3.0, dietro un secondo router. I due router sono collegati da un cavo seriale con una piccola rete tutta loro, la 10.0.0.0/30. Premi «Avanti» per rifare il laboratorio.',
    steps:[
      async s => { s.cap('Il router 1941 ha solo due porte Gigabit, già usate. Si spegne, si inserisce il modulo HWIC-2T (due porte seriali, niente inserimento a caldo), si riaccende. Attenzione: spegnendo si perde la configurazione non salvata!'); s.at('R1'); s.sub('R1','+ HWIC-2T: Serial0/1/0'); s.say('R1','spento, scheda, riacceso'); },
      async s => { s.cap('Cavo Serial DCE tra le due Serial0/1/0 (il nome dipende dallo slot: slot 1 → 0/1/x). Gli IP: 10.0.0.1 sul vecchio e 10.0.0.2 sul nuovo, mask 255.255.255.252. Dal lato DCE serve clock rate 64000. Dal router vecchio ping 10.0.0.2: funziona.'); s.kind('ping 10.0.0.2','ping'); s.at('R1'); s.show(true); await s.move('R2'); s.kind('risposta','ok'); await s.move('R1', 900); s.say('R2','collegamento ok'); },
      async s => { s.cap('Ora il ping dal PC della rete 1 verso 192.168.3.10. Il router vecchio guarda la tabella (show ip route): conosce solo le reti attaccate alle sue porte, con la «C». La 192.168.3.0 non c’è, e il pacchetto viene buttato: «unreachable».'); s.kind('ping 192.168.3.10','ping'); s.at('P1'); s.show(true); await s.move('R1'); s.say('R1','rete 3? mai sentita'); s.kind('unreachable','drop'); await s.wait(800); s.show(false); },
      async s => { s.cap('Glielo insegni con una rotta statica sul router vecchio: ip route 192.168.3.0 255.255.255.0 10.0.0.2. Si scrive la RETE (.0), non il gateway (.1). Nello show ip route compare «S 192.168.3.0/24 via 10.0.0.2».'); s.quiet(); s.at('R1'); s.sub('R1','S 192.168.3.0 via 10.0.0.2'); s.say('R1','rete 3? passo al 10.0.0.2'); },
      async s => { s.cap('Il pacchetto ora arriva al PC della rete 3… ma la risposta deve tornare indietro, e il router nuovo non sa dove sia la rete 1. La strada va insegnata in tutte e due le direzioni.'); s.kind('ping','ping'); s.at('P1'); s.show(true); await s.move('R1'); await s.move('R2'); await s.move('P3'); s.kind('risposta','ok'); await s.move('R2', 900); s.say('R2','rete 1? non so dov’è'); s.kind('persa','drop'); await s.wait(800); s.show(false); },
      async s => { s.cap('Sul router nuovo basta la rotta di default: ip route 0.0.0.0 0.0.0.0 10.0.0.1, cioè «tutto quello che non conosci, mandalo al router vecchio». È il gateway del router: show ip route mostra «Gateway of last resort is 10.0.0.1».'); s.quiet(); s.at('R2'); s.sub('R2','default → 10.0.0.1'); s.say('R2','il resto va al vecchio'); },
      async s => { s.cap('Rifai il ping: andata con la rotta statica, ritorno con la rotta di default. Funziona! Il primo può andare in timeout per l’ARP: guarda dal secondo in poi.'); s.quiet(); s.kind('ping 192.168.3.10','ping'); s.at('P1'); s.show(true); await s.move('R1'); await s.move('R2'); await s.move('P3'); s.kind('risposta','ok'); await s.move('R2', 900); await s.move('R1', 900); await s.move('P1', 900); s.say('P1','rete 3 raggiunta!'); },
      async s => { s.cap('DHCP per la rete 3: sul Server aggiungi un pool «Rete3» (gateway 192.168.3.1, inizio .10) con Add, non Save. Sul router nuovo, sulla Gig0/0, ip helper-address con l’IP del Server. Le rotte servono anche qui: la richiesta va al Server e l’offerta deve tornare.'); s.quiet(); s.kind('DHCP → Server','dhcp'); s.at('P3'); s.show(true); await s.move('R2'); s.say('R2','helper: giro al Server'); await s.move('R1'); s.kind('Offer 192.168.3.x','ok'); await s.move('R2', 900); await s.move('P3', 900); s.sub('P3','IP via DHCP'); },
      async s => { s.cap('Riassunto: ogni router conosce solo le reti attaccate alle sue porte. Per le altre: ip route rete maschera prossimo-router. La strada serve all’andata e al ritorno, e il router in fondo alla catena può usare la rotta di default. Salva con copy running-config startup-config.'); s.show(false); s.quiet(); s.say('R1','andata e ritorno'); }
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
  },
  {
    id:"n-gan", cat:"Reti", title:"GAN: Global Area Network", summary:"Rete su scala mondiale: satelliti e cavi sottomarini", created:"30 novembre 2026",
    mount: mountNota, body: "<h6>Cos\u2019\u00e8 una Global Area Network (GAN)?</h6><p>Una <b>Global Area Network (GAN)</b> \u00e8 una rete di comunicazione progettata per coprire una vasta area geografica, molto pi\u00f9 estesa rispetto a reti locali (LAN) o reti geografiche pi\u00f9 limitate (WAN).</p><p><b>Caratteristiche principali:</b></p><ul><li><b>Estensione geografica globale:</b> la GAN collega reti e dispositivi in tutto il mondo, senza limitazioni territoriali.</li><li><b>Infrastrutture di comunicazione avanzate:</b> utilizza infrastrutture come satelliti, cavi sottomarini in fibra ottica, reti cellulari internazionali (ad esempio 4G, 5G globali), e sistemi di comunicazione a lunga distanza.</li><li><b>Interconnessione di reti diverse:</b> pu\u00f2 mettere in comunicazione reti LAN, WAN, reti mobili e altri tipi di reti, permettendo una comunicazione senza soluzione di continuit\u00e0 a livello globale.</li><li><b>Applicazioni:</b> usata per telecomunicazioni globali, reti aziendali multinazionali, comunicazioni militari, trasmissione dati tra continenti, servizi cloud globali, ecc.</li></ul><hr><h6>Differenze tra LAN, WAN e GAN</h6><table><tr><th>Tipo di rete</th><th>Estensione geografica</th><th>Velocit\u00e0</th><th>Esempio</th></tr><tr><td><b>LAN</b> (Local Area Network)</td><td>Area locale, es. casa, ufficio</td><td>Molto alta</td><td>Rete Wi-Fi domestica</td></tr><tr><td><b>WAN</b> (Wide Area Network)</td><td>Area ampia, es. citt\u00e0, paese</td><td>Media</td><td>Rete aziendale nazionale</td></tr><tr><td><b>GAN</b> (Global Area Network)</td><td>Area globale, internazionale</td><td>Variabile</td><td>Internet, reti satellitari globali</td></tr></table><hr><h6>Esempi pratici di GAN</h6><ul><li><b>Internet:</b> il pi\u00f9 famoso esempio di GAN, perch\u00e9 collega milioni di reti e dispositivi in tutto il mondo.</li><li><b>Reti satellitari globali:</b> come quelle usate per comunicazioni militari, trasmissioni TV o servizi di connettivit\u00e0 globale (ad esempio Starlink).</li><li><b>Reti globali di telecomunicazioni:</b> gestite da grandi operatori come AT&amp;T, Vodafone, che offrono connessioni internazionali.</li></ul>"
  },
  {
    id:"n-gateway", cat:"Reti", title:"Gateway e default gateway", summary:"La porta d'uscita dalla tua LAN verso il resto", created:"30 novembre 2026",
    mount: mountNota, body: "<h6>\ud83c\udf10 <b>Cos\u2019\u00e8 un gateway?</b></h6><p>Un <b>gateway</b> \u00e8 un <i>punto di accesso</i> che collega <b>due reti diverse</b>, soprattutto quando usano protocolli o architetture diverse. Nel contesto delle reti IP moderne, il <b>gateway</b> \u00e8 quasi sempre il <b>router</b> che collega la tua rete locale (LAN) a Internet.</p><hr><h6>\ud83e\udded <b>Perch\u00e9 si chiama \u201cdefault gateway\u201d?</b></h6><p>Perch\u00e9:</p><ul><li>Ogni dispositivo in LAN ha una configurazione che dice:</li><li>\u201cSe vuoi parlare con qualcuno fuori dalla tua rete, manda tutto a questo indirizzo IP\u201d</li><li>Questo indirizzo \u00e8 detto <b>default gateway</b></li><li>\u00c8 l\u2019indirizzo interno del router (ad esempio: <code>192.168.1.1</code>)</li></ul><blockquote>In pratica: <i>\u201cNon so dove mandare questi dati, quindi li passo al gateway e lui ci pensa.\u201d</i></blockquote><hr><h6>\ud83d\udce6 <b>Come funziona?</b></h6><ul><li>Se il tuo computer deve contattare un dispositivo nella stessa LAN:</li><li>Fa tutto da solo, grazie allo switch (nessun bisogno del gateway)</li><li>Se deve contattare un dispositivo <b>fuori dalla LAN</b>:</li><li>Invia il pacchetto al gateway</li><li>Il gateway (router) decide la strada giusta per portarlo fuori</li></ul><hr><h6>\ud83d\udd04 <b>Gateway \u2260 router?</b></h6><ul><li>In reti moderne, quasi sempre il gateway \u00e8 il router</li><li>Ma in senso pi\u00f9 ampio, un gateway pu\u00f2 anche essere:</li><li>Un dispositivo o software che traduce tra protocolli diversi (es: IP \u2194 Bluetooth)</li><li>Un server che collega due reti che parlano \u201clingue diverse\u201d</li></ul><hr><p>\u2705 <b>Riassumendo</b>:</p><ul><li><b>Gateway</b> = porta di uscita dalla tua rete verso il mondo esterno</li><li><b>Default gateway</b> = l\u2019IP del router che usi per raggiungere tutto ci\u00f2 che non \u00e8 nella tua LAN</li><li><b>Switch</b> = collega dispositivi <i>dentro</i> la stessa LAN, non ha bisogno del gateway</li></ul>"
  },
  {
    id:"n-icmp", cat:"Reti", title:"ICMP", summary:"Il protocollo dietro ping e traceroute", created:"30 novembre 2026",
    mount: mountNota, body: "<p>ICMP sta per <b>Internet Control Message Protocol</b> ed \u00e8 un protocollo fondamentale nella suite di protocolli di rete IP.</p><p><b>A cosa serve ICMP?</b> ICMP viene usato per inviare messaggi di controllo e diagnostica tra dispositivi di rete. Per esempio, quando qualcosa va storto in una rete (come un host non raggiungibile o un router che non risponde), ICMP comunica questo problema.</p><p><b>Esempi pratici:</b></p><ul><li>Il comando <b>ping</b> usa ICMP per verificare se un host \u00e8 raggiungibile.</li><li>Il comando <b>traceroute</b> utilizza ICMP per tracciare il percorso dei pacchetti tra due computer.</li></ul><p><b>Non trasporta dati utente:</b> ICMP non \u00e8 usato per trasferire dati tra applicazioni, ma solo per segnalare errori e informazioni di gestione della rete.</p><p>In breve, ICMP \u00e8 il \"servizio postale\" della rete che consegna messaggi di errore e diagnostica tra i nodi.</p>"
  },
  {
    id:"n-isp", cat:"Reti", title:"ISP: Internet Service Provider", summary:"Chi ti d\u00e0 l'accesso a Internet e un IP", created:"30 novembre 2026",
    mount: mountNota, body: "<h5>\ud83c\udf10 <b>ISP (Internet Service Provider)</b></h5><p><b>ISP</b> sta per <b>Internet Service Provider</b>, ovvero <b>Fornitore di Servizi Internet</b>. \u00c8 un\u2019azienda che ti permette di <b>collegarti a Internet</b> e, in molti casi, ti offre anche altri servizi legati alla connettivit\u00e0.</p><hr><h6>\ud83d\udee0 <b>Cosa fa un ISP</b></h6><p>Un ISP:</p><ul><li>Ti fornisce <b>accesso a Internet</b> (fibra, ADSL, 4G/5G, satellite, ecc.)</li><li>Ti assegna uno o pi\u00f9 <b>indirizzi IP</b> (pubblici o privati)</li><li>Pu\u00f2 fornire <b>servizi aggiuntivi</b> come:</li><li>posta elettronica</li><li>registrazione domini</li><li>hosting di siti web</li><li>server DNS</li><li>VPN o connettivit\u00e0 dedicata per aziende</li></ul><hr><h6>\ud83d\udce6 <b>Esempi di ISP</b></h6><ul><li>In Italia: TIM, Vodafone, WindTre, Fastweb, Iliad, Eolo, Tiscali, ecc.</li><li>Internazionali: Comcast, AT&amp;T, Orange, BT, ecc.</li></ul><hr><h6>\ud83d\udcca <b>Tipi di ISP</b></h6><ul><li><b>Retail / Consumer ISP</b>: offrono connettivit\u00e0 a privati e famiglie</li><li><b>Business ISP</b>: offrono soluzioni dedicate ad aziende (linee simmetriche, MPLS, VPN, ecc.)</li><li><b>Carrier / Tier 1 ISP</b>: grandi provider che costruiscono e gestiscono le dorsali (backbone) di Internet</li></ul><hr><h6>\ud83d\udd11 <b>Perch\u00e9 sono importanti</b></h6><p>Gli ISP sono gli <b>intermediari</b> tra la tua rete locale (LAN) e la grande rete Internet. Grazie a loro, puoi: \u2705 navigare sul web \u2705 inviare email \u2705 usare app e servizi cloud \u2705 collegarti da qualsiasi parte del mondo</p><hr><h6>\ud83d\udccd <b>Curiosit\u00e0</b></h6><ul><li>Gli ISP possono anche filtrare o limitare certi tipi di traffico (ad esempio per motivi di sicurezza o legali)</li><li>Alcuni ISP offrono <b>IP statici</b>, utili per server o VPN</li></ul>"
  },
  {
    id:"n-mac", cat:"Reti", title:"Indirizzo MAC", summary:"L'indirizzo fisico della scheda di rete (livello 2)", created:"30 novembre 2026",
    mount: mountNota, body: "<p><b>MAC</b> sta per <b>Media Access Control address</b>. Ecco spiegato in modo semplice:</p><p>\ud83d\udce6 <b>Cos\u2019\u00e8:</b></p><ul><li>\u00c8 un <b>codice univoco</b> (normalmente scritto in esadecimale, tipo <code>00:1A:2B:3C:4D:5E</code>)</li><li>\u00c8 <b>assegnato alla scheda di rete</b> (Ethernet o Wi-Fi) di ogni dispositivo</li><li>Serve per <b>identificare fisicamente</b> quel dispositivo all\u2019interno di una rete locale (LAN)</li></ul><hr><p>\u2699\ufe0f <b>A cosa serve concretamente:</b></p><ul><li>Quando il tuo computer, stampante, smartphone, ecc. comunica sulla rete locale, usa il MAC address per \u201cparlare\u201d direttamente agli altri dispositivi vicini.</li><li>\u00c8 il livello <b>Data Link (livello 2)</b> del modello OSI.</li><li>Viene usato dagli switch per decidere a quale porta inviare i pacchetti.</li></ul><hr><p>\ud83d\udd11 <b>Caratteristiche:</b></p><ul><li>\u00c8 assegnato dal produttore dell\u2019hardware (di solito \u201cbruciato\u201d nella scheda di rete)</li><li>\u00c8 <i>quasi</i> unico nel mondo, grazie a uno spazio di indirizzamento molto ampio</li><li>Si pu\u00f2 anche \u201cspoofare\u201d (modificare temporaneamente via software, per test o per motivi particolari)</li></ul><hr><p>\u2705 <b>Esempio pratico:</b> Immagina che il tuo PC voglia mandare un file alla stampante.</p><ul><li>Sa gi\u00e0 l\u2019IP della stampante (livello 3)</li><li>Ma per inviare il pacchetto nella LAN ha bisogno del MAC (livello 2)</li><li>Fa una richiesta ARP per scoprire \u201cChi ha questo IP? Dammi il tuo MAC\u201d</li><li>Riceve il MAC, e poi invia il frame direttamente a quell\u2019indirizzo MAC.</li></ul><hr><p>\ud83d\udccc <b>Attenzione:</b> Da non confondere con:</p><ul><li><b>Macintosh / MacOS</b> (i computer Apple)</li><li><b>MAC (Message Authentication Code)</b> usato in crittografia (un\u2019altra cosa ancora)</li></ul>"
  },
  {
    id:"n-pan", cat:"Reti", title:"PAN e WPAN", summary:"Reti personali a corto raggio: Bluetooth, ZigBee", created:"30 novembre 2026",
    mount: mountNota, body: "<h6>\ud83d\udd39 <b>PAN \u2013 Personal Area Network</b></h6><ul><li>\u00c8 una <b>rete personale</b>, molto piccola, di solito nell\u2019ordine di pochi metri (circa 1\u201310 metri).</li><li>Serve per collegare tra loro dispositivi personali: smartphone, laptop, tablet, cuffie, stampante, ecc.</li><li>Tipici esempi: collegamento via cavo USB o tramite <b>Bluetooth</b> o <b>IrDA (infrarossi)</b>.</li></ul><blockquote><b>Esempio:</b> Quando colleghi il telefono al computer via Bluetooth o condividi la connessione hotspot dal telefono al tablet.</blockquote><hr><h6>\ud83d\udd39 <b>WPAN \u2013 Wireless Personal Area Network</b></h6><ul><li>\u00c8 una sottocategoria di PAN, in cui la connessione <b>avviene senza fili</b>.</li><li>Si basa su tecnologie wireless come:</li><li><b>Bluetooth</b></li><li><b>ZigBee</b></li><li><b>Infrared (IrDA)</b></li><li>Raggio d\u2019azione simile, ma ovviamente pi\u00f9 comodo perch\u00e9 non servono cavi.</li></ul><blockquote><b>Esempio:</b> Le cuffie Bluetooth connesse al telefono fanno parte di una WPAN.</blockquote><hr><p>In sintesi:</p><table><tr><th>Tipo</th><th>Significato</th><th>Copertura</th><th>Esempio</th></tr><tr><td>PAN</td><td>Personal Area Network</td><td>Pochi metri</td><td>Cavo USB telefono\u2013PC</td></tr><tr><td>WPAN</td><td>Wireless Personal Area Network</td><td>Pochi metri</td><td>Bluetooth, ZigBee, IrDA</td></tr></table>"
  },
  {
    id:"n-osi-pratico", cat:"Reti", title:"OSI nella pratica", summary:"Usare i 7 livelli per diagnosticare e attaccare", created:"30 novembre 2026",
    mount: mountNota, body: "<h5>\ud83d\udd27 <b>Esempio 1: \u201cNon funziona la stampante di rete\u201d</b></h5><p>Sei in ufficio o a casa. La stampante Wi-Fi non stampa pi\u00f9. Ecco come ragiona chi conosce OSI:</p><p>\u2705 <b>Livello 1 (Fisico):</b></p><ul><li>\u00c8 accesa? \u00c8 collegata al Wi-Fi / cavo?</li><li>Spie lampeggianti \u2192 c\u2019\u00e8 alimentazione e link fisico.</li></ul><p>\u2705 <b>Livello 2 (Data link):</b></p><ul><li>Dal PC faccio <code>arp -a</code> \u2192 vedo il MAC address della stampante?</li><li>Se no \u2192 problema di collegamento locale / switch / Wi-Fi.</li></ul><p>\u2705 <b>Livello 3 (Rete):</b></p><ul><li>Faccio <code>ping</code> all\u2019IP della stampante.</li><li>Se non risponde \u2192 forse IP sbagliato o cambiato (stampante ha preso un nuovo IP dal DHCP).</li></ul><p>\u2705 <b>Livello 4 (Trasporto):</b></p><ul><li>La stampante ascolta su una certa porta (es: 9100 per il protocollo JetDirect).</li><li>Con <code>telnet 192.168.1.50 9100</code> vedo se la porta \u00e8 aperta.</li></ul><p>\u2705 <b>Livello 5\u20136 (Sessione / Presentazione):</b></p><ul><li>Driver installato sul PC? Certificato scaduto (se \u00e8 una stampante con HTTPS)?</li><li>File inviato compatibile (PDF troppo grande o corrotto)?</li></ul><p>\u2705 <b>Livello 7 (Applicazione):</b></p><ul><li>Spooler di stampa del PC fermo?</li><li>Configurazione del software che manda la stampa (es: Word, PDF viewer)?</li></ul><p><b>Risultato:</b> non vai pi\u00f9 \u201ca caso\u201d, ma segui una <i>checklist logica</i> \u2192 trovi esattamente dove si rompe.</p><hr><h5>\ud83d\udee1 <b>Esempio 2: hacker etico / pentester</b></h5><p>Vuoi testare la sicurezza di una rete aziendale.</p><p>\u2705 <b>Livello 2:</b></p><ul><li>Fai ARP spoofing \u2192 intercetti il traffico tra due macchine.</li><li>\u00c8 possibile perch\u00e9 le LAN sono basate su Ethernet.</li></ul><p>\u2705 <b>Livello 3:</b></p><ul><li>Scansione IP con Nmap \u2192 trovi dispositivi attivi.</li><li>Puoi fare IP spoofing per far sembrare che i pacchetti arrivino da un altro host.</li></ul><p>\u2705 <b>Livello 4:</b></p><ul><li>Fai port scanning \u2192 scopri che il server ha la porta 3306 (MySQL) aperta.</li><li>Testi se risponde e come.</li></ul><p>\u2705 <b>Livello 5:</b></p><ul><li>Analizzi se tiene sessioni aperte troppo a lungo \u2192 potresti fare session hijacking.</li></ul><p>\u2705 <b>Livello 6\u20137:</b></p><ul><li>Se il server ha un\u2019app web, cerchi vulnerabilit\u00e0 tipo XSS, SQLi.</li><li>Se cifrato con TLS, controlli se usa vecchi algoritmi (es: SSLv2).</li></ul><p><b>Perch\u00e9 serve sapere i livelli?</b> Perch\u00e9 ogni tipo di attacco o test <i>agisce su uno strato preciso</i>. Sapere dove colpire = essere pi\u00f9 efficace.</p><hr><h5>\ud83e\udde0 <b>Conclusione pratica</b></h5><p>Quando conosci OSI: \u2705 Sai dove guardare quando qualcosa non va \u2705 Sai <i>perch\u00e9</i> certe cose succedono \u2705 Sai come difendere o attaccare (in modo etico)</p><p>Non sei pi\u00f9 un \u201cutente che aspetta che funzioni\u201d \u2192 diventi uno che <i>capisce e risolve</i>.</p>"
  },
  {
    id:"n-proxy", cat:"Reti", title:"Proxy", summary:"L'intermediario tra te e Internet", created:"30 novembre 2026",
    mount: mountNota, body: "<h6>\ud83d\udd27 <b>Cos\u2019\u00e8 un proxy?</b></h6><p>Un <b>proxy</b> \u00e8 un <b>server (o software)</b> che <b>fa da intermediario</b> tra il tuo dispositivo e Internet.</p><p>In pratica:</p><ul><li>Tu invii una richiesta (ad esempio: \u201cvoglio vedere www.sito.com\u201d</li></ul><p>)</p><ul><li>La richiesta <i>non</i> va direttamente al sito</li><li>Va <b>prima</b> al proxy</li><li>Il proxy poi inoltra la richiesta al sito, riceve la risposta e te la rimanda</li></ul><hr><h6>\ud83d\udee1 <b>A cosa serve?</b></h6><p>\u2705 <b>Nascondere l\u2019IP reale</b> \u2192 il sito vede l\u2019IP del proxy, non il tuo \u2705 <b>Controllo e filtraggio</b> \u2192 in aziende e scuole, per bloccare certi siti \u2705 <b>Caching</b> \u2192 il proxy pu\u00f2 memorizzare pagine web per caricarle pi\u00f9 velocemente \u2705 <b>Accesso a contenuti geograficamente bloccati</b> \u2192 usando un proxy in un altro paese</p><hr><h6>\ud83c\udf0d <b>Tipi principali di proxy:</b></h6><ul><li><b>Forward proxy</b> \u2192 usato dai client per accedere a Internet</li><li><b>Reverse proxy</b> \u2192 usato dai server per filtrare e distribuire traffico verso pi\u00f9 server interni</li><li><b>Transparent proxy</b> \u2192 l\u2019utente non sa nemmeno che c\u2019\u00e8</li></ul><hr><p>\u2705 <b>Esempio pratico:</b> Quando in azienda o a scuola alcuni siti risultano bloccati, \u00e8 perch\u00e9 il traffico passa <i>obbligatoriamente</i> per un proxy che decide cosa \u00e8 permesso vedere.</p>"
  },
  {
    id:"n-tcpip", cat:"Reti", title:"Modello TCP/IP", summary:"I 4 livelli su cui gira davvero Internet", created:"30 novembre 2026",
    mount: mountNota, body: "<h5>\ud83c\udf10 <b>Cos\u2019\u00e8 il modello TCP/IP?</b></h5><p>Il <b>modello TCP/IP</b> (chiamato anche <b>DoD model</b> o <b>Internet Protocol Suite</b>) \u00e8 l\u2019<b>architettura di riferimento pratica</b> usata per Internet. Fu sviluppato negli anni \u201970 dal <b>Dipartimento della Difesa USA (DoD)</b> per creare reti robuste, scalabili e interconnesse.</p><p>\u00c8 meno teorico rispetto al modello OSI: descrive <i>come</i> i protocolli reali (come TCP, IP, HTTP, DNS, ecc.) lavorano insieme per permettere la comunicazione su Internet.</p><hr><h5>\ud83d\udce6 <b>I livelli del modello TCP/IP</b></h5><p>A differenza dei 7 livelli OSI, TCP/IP ha <b>4 livelli</b>:</p><table><tr><th>Livello TCP/IP</th><th>Cosa fa</th><th>Esempi</th></tr><tr><td><b>Application</b></td><td>Interazione con software e utenti, servizi di rete</td><td>HTTP, HTTPS, FTP, SMTP, DNS</td></tr><tr><td><b>Transport</b></td><td>Trasporto dati da un'applicazione all'altra, gestione connessioni e affidabilit\u00e0</td><td>TCP, UDP</td></tr><tr><td><b>Internet</b></td><td>Instradamento dei pacchetti tra reti</td><td>IP, ICMP</td></tr><tr><td><b>Link (o Network Access)</b></td><td>Trasmissione fisica dei dati sulla rete locale</td><td>Ethernet, Wi-Fi, ARP</td></tr></table><hr><h5>\u2705 <b>Esempio pratico:</b></h5><p>Quando navighi su un sito:</p><ul><li><b>Application</b>: il browser usa HTTP per richiedere la pagina.</li><li><b>Transport</b>: TCP crea una connessione affidabile verso il server.</li><li><b>Internet</b>: IP trova il percorso tra il tuo PC e il server.</li><li><b>Link</b>: la scheda di rete invia i pacchetti tramite Ethernet o Wi-Fi.</li></ul><hr><h5>\ud83e\udde9 <b>TCP/IP vs OSI</b></h5><ul><li>OSI ha 7 livelli, TCP/IP ne ha 4.</li><li>OSI \u00e8 pi\u00f9 teorico e usato per studiare; TCP/IP \u00e8 usato per costruire realmente Internet.</li><li>I livelli OSI <b>Presentation</b> e <b>Session</b> non hanno un corrispondente diretto in TCP/IP: le loro funzioni sono gestite direttamente dalle applicazioni.</li></ul><hr><h5>\ud83d\udcda <b>Curiosit\u00e0</b></h5><ul><li>TCP/IP prende il nome dai due protocolli principali:</li><li><b>TCP</b> (Transmission Control Protocol): trasporto affidabile, connessioni.</li><li><b>IP</b> (Internet Protocol): instradamento dei pacchetti.</li><li>\u00c8 la base di Internet da oltre 40 anni.</li></ul>"
  },
  {
    id:"n-topology", cat:"Reti", title:"Topologie di rete", summary:"Bus, stella, anello, mesh, albero", created:"30 novembre 2026",
    mount: mountNota, body: "<p><b>Topology</b> (o <b>topologia di rete</b>) indica <b>il modo in cui i dispositivi di una rete sono fisicamente o logicamente collegati tra loro</b>.</p><h5>\ud83d\udce1 <b>Tipi principali di topologia:</b></h5><h6>\u2b50 1. <b>Topologia a bus</b></h6><ul><li>Tutti i dispositivi sono collegati a un <b>unico cavo principale</b> (bus).</li><li>Facile da realizzare, ma se il cavo si rompe \u2192 tutta la rete si ferma.</li><li>Oggi \u00e8 quasi in disuso.</li></ul><blockquote><b>Esempio:</b> vecchie reti Ethernet.</blockquote><hr><h6>\ud83c\udf1f 2. <b>Topologia a stella (star)</b></h6><ul><li>Tutti i dispositivi sono collegati a un <b>dispositivo centrale</b> (come uno switch o un hub).</li><li>Se un cavo si rompe, si ferma solo il dispositivo collegato; se si rompe il centro \u2192 tutta la rete si blocca.</li><li>Molto usata nelle LAN moderne.</li></ul><blockquote><b>Esempio:</b> la rete in ufficio o a casa, dove tutti i PC si collegano al router/switch.</blockquote><hr><h6>\ud83d\udd17 3. <b>Topologia ad anello (ring)</b></h6><ul><li>Ogni dispositivo \u00e8 collegato esattamente a due altri dispositivi, formando un <b>anello</b>.</li><li>I dati viaggiano in una sola direzione (o in entrambe nelle versioni evolute).</li><li>Se un nodo si rompe \u2192 pu\u00f2 bloccare la rete.</li></ul><blockquote><b>Esempio:</b> vecchie reti token ring.</blockquote><hr><h6>\ud83d\udd78 4. <b>Topologia a maglia (mesh)</b></h6><ul><li>Ogni dispositivo \u00e8 collegato a molti (o tutti) gli altri.</li><li>Altissima affidabilit\u00e0: se un collegamento si rompe, i dati trovano altre strade.</li><li>Pi\u00f9 costosa da realizzare.</li></ul><blockquote><b>Esempio:</b> reti backbone tra provider o reti wireless mesh.</blockquote><hr><h6>\ud83c\udf3f 5. <b>Topologia ad albero (tree)</b></h6><ul><li>\u00c8 una combinazione di topologie a stella collegate tra loro in modo gerarchico.</li><li>Molto usata nelle grandi reti aziendali.</li></ul><blockquote><b>Esempio:</b> rete universitaria con diversi edifici.</blockquote><hr><h5>\ud83d\udce6 <b>Fisica vs logica</b></h5><ul><li><b>Fisica</b> \u2192 come sono <i>realmente</i> collegati i cavi e dispositivi.</li><li><b>Logica</b> \u2192 come <i>appaiono</i> collegati per il funzionamento e la gestione dei dati.</li></ul>"
  },
  {
    id:"n-wan", cat:"Reti", title:"WAN: Wide Area Network", summary:"Collegare LAN lontane: citt\u00e0, paesi, continenti", created:"30 novembre 2026",
    mount: mountNota, body: "<h5>\ud83c\udf0d <b>WAN (Wide Area Network)</b></h5><p><b>WAN</b> significa <b>Wide Area Network</b>, cio\u00e8 <b>rete geografica estesa</b>. \u00c8 una rete che collega dispositivi e reti locali (<b>LAN</b>) distribuiti su aree molto ampie, come:</p><ul><li>citt\u00e0 diverse</li><li>regioni</li><li>paesi</li><li>addirittura continenti</li></ul><hr><h6>\ud83d\udce6 <b>A cosa serve?</b></h6><ul><li>Collegare tra loro sedi distanti di una stessa azienda</li><li>Permettere la comunicazione tra diversi data center</li><li>Connettere la rete interna di un\u2019azienda a Internet</li></ul><hr><h6>\ud83c\udfe2 <b>Esempio pratico</b></h6><p>Immagina una banca con filiali in tutta Italia:</p><ul><li>Ogni filiale ha una sua rete LAN locale</li><li>Tutte le filiali sono collegate tramite una WAN alla sede centrale, cos\u00ec possono scambiare dati in tempo reale</li></ul><hr><h6>\ud83d\udee0 <b>Come viene realizzata?</b></h6><p>Le WAN possono essere costruite usando:</p><ul><li>Linee dedicate (fibra, circuiti leased line)</li><li>Reti MPLS</li><li>VPN su Internet</li><li>Collegamenti satellitari o radio</li><li>Collegamenti 4G/5G per sedi remote</li></ul><hr><h6>\ud83d\udd11 <b>Caratteristiche</b></h6><p>\u2705 Copre distanze molto grandi (da km a migliaia di km) \u2705 \u00c8 spesso fornita da <b>ISP o operatori di telecomunicazioni</b> \u2705 Ha velocit\u00e0 variabili (alcune molto veloci come la fibra, altre pi\u00f9 lente come i satelliti) \u2705 \u00c8 pi\u00f9 complessa e costosa da gestire rispetto a una LAN</p><hr><h6>\ud83d\udcca <b>Differenza tra WAN e LAN</b></h6><table><tr><th>LAN</th><th>WAN</th></tr><tr><td>Area coperta</td><td>Piccola (ufficio, edificio)</td><td>Molto grande (citt\u00e0, paesi, continenti)</td></tr><tr><td>Propriet\u00e0</td><td>Privata</td><td>Spesso usata tramite provider</td></tr><tr><td>Velocit\u00e0</td><td>Pi\u00f9 alta</td><td>Variabile, spesso pi\u00f9 bassa</td></tr><tr><td>Costi</td><td>Pi\u00f9 bassi</td><td>Pi\u00f9 alti</td></tr></table>"
  },
  {
    id:"n-arp", cat:"Reti", title:"ARP: dall'IP al MAC", summary:"Che cos\u2019\u00e8 ARP?", created:"30 novembre 2026",
    mount: mountNota, body: "<h6>Che cos\u2019\u00e8 ARP?</h6><p><b>ARP</b> sta per <b>Address Resolution Protocol</b> ed \u00e8 un protocollo di rete usato per <b>scoprire l'indirizzo MAC associato a un indirizzo IP</b> nella rete locale.</p><hr><h6>Perch\u00e9 serve ARP?</h6><ul><li>A livello 3 (IP) conosci l'indirizzo IP del dispositivo a cui vuoi inviare dati.</li><li>Ma i dati, per viaggiare su una rete Ethernet, devono essere incapsulati in frame a livello 2, che usano <b>indirizzi MAC</b> per l\u2019instradamento fisico.</li><li>Quindi, per inviare dati a un IP in LAN, devi sapere qual \u00e8 il MAC corrispondente a quell\u2019IP.</li><li>Qui entra in gioco ARP.</li></ul><hr><h6>Come funziona ARP?</h6><ol><li><b>Dispositivo A</b> vuole inviare dati al dispositivo con IP <b>X</b>.</li><li>Controlla nella sua cache ARP se ha gi\u00e0 una corrispondenza IP \u2192 MAC.</li><li>Se non ce l\u2019ha, invia un <b>ARP request</b> (broadcast nella rete):</li></ol><p><i>\"Chi ha IP X? Mandami il tuo MAC.\"</i></p><ol><li>Il dispositivo con IP X risponde con un <b>ARP reply</b>:</li></ol><p><i>\"Io sono X, il mio MAC \u00e8 Y.\"</i></p><ol><li>Dispositivo A salva questa associazione nella cache ARP e pu\u00f2 inviare i dati indirizzati a MAC Y.</li></ol><hr><h6>Perch\u00e9 ARP \u00e8 importante?</h6><ul><li>Senza ARP non potresti sapere a quale indirizzo MAC inviare i dati nella LAN.</li><li>\u00c8 fondamentale per far funzionare la comunicazione Ethernet basata su IP.</li></ul><hr><h6>Esempio pratico</h6><p>Se il tuo PC ha IP 192.168.1.10 e vuole parlare con la stampante IP 192.168.1.20, ma non sa il MAC della stampante, invia un ARP request a tutta la rete:</p><p><b>\"Chi ha 192.168.1.20? Dammi il tuo MAC!\"</b> La stampante risponde con il suo MAC, cos\u00ec il PC sa dove mandare i frame.</p>"
  },
  {
    id:"n-tcp", cat:"Reti", title:"TCP in dettaglio", summary:"TCP sta per Transmission Control Protocol ed \u00e8 uno dei protocolli fond\u2026", created:"30 novembre 2026",
    mount: mountNota, body: "<p><b>TCP</b> sta per <b>Transmission Control Protocol</b> ed \u00e8 uno dei protocolli fondamentali di Internet.</p><h6>\ud83d\udce6 <b>Cos'\u00e8 TCP?</b></h6><ul><li>\u00c8 un <b>protocollo di trasporto</b> che si occupa di trasferire dati tra computer in modo:</li></ul><p>\u2705 affidabile \u2705 ordinato \u2705 senza perdite (o ritrasmettendo i pacchetti se si perdono)</p><hr><h6>\u2699\ufe0f <b>Come funziona in breve</b></h6><ul><li>Quando invii dati (ad esempio aprendo una pagina web, inviando un\u2019email, accedendo a un server SSH):</li></ul><p>1\ufe0f\u20e3 TCP divide i dati in <b>pacchetti</b>. 2\ufe0f\u20e3 Numeri di sequenza assicurano che i pacchetti arrivino nell\u2019ordine giusto. 3\ufe0f\u20e3 Se un pacchetto si perde, TCP lo <b>ritrasmette</b>. 4\ufe0f\u20e3 L\u2019altra parte conferma la ricezione dei pacchetti (<b>acknowledgement</b>).</p><hr><h6>\ud83d\udcda <b>Perch\u00e9 \u00e8 importante?</b></h6><ul><li>Garantisce una comunicazione <b>stabile e affidabile</b> su Internet.</li><li>\u00c8 usato da protocolli come:</li><li>HTTP/HTTPS (web)</li><li>SMTP (posta)</li><li>FTP (file transfer)</li><li>SSH (accesso remoto)</li><li>SMB (condivisione file)</li></ul><table><tr><th>Protocollo</th><th>Acronimo</th><th>Porta</th><th>Descrizione</th></tr><tr><td>Telnet</td><td>Telnet</td><td>23</td><td>Servizio di login remoto</td></tr><tr><td>Secure Shell</td><td>SSH</td><td>22</td><td>Servizio sicuro di login remoto</td></tr><tr><td>Simple Network Management Protocol</td><td>SNMP</td><td>161-162</td><td>Gestione dei dispositivi di rete</td></tr><tr><td>Hyper Text Transfer Protocol</td><td>HTTP</td><td>80</td><td>Trasferimento di pagine web</td></tr><tr><td>Hyper Text Transfer Protocol Secure</td><td>HTTPS</td><td>443</td><td>Trasferimento sicuro di pagine web</td></tr><tr><td>Domain Name System</td><td>DNS</td><td>53</td><td>Risoluzione di nomi di dominio</td></tr><tr><td>File Transfer Protocol</td><td>FTP</td><td>20-21</td><td>Trasferimento di file</td></tr><tr><td>Trivial File Transfer Protocol</td><td>TFTP</td><td>69</td><td>Trasferimento di file</td></tr><tr><td>Network Time Protocol</td><td>NTP</td><td>123</td><td>Sincronizzazione degli orologi dei computer</td></tr><tr><td>Simple Mail Transfer Protocol</td><td>SMTP</td><td>25</td><td>Invio di email</td></tr><tr><td>Post Office Protocol</td><td>POP3</td><td>110</td><td>Recupero di email</td></tr><tr><td>Internet Message Access Protocol</td><td>IMAP</td><td>143</td><td>Accesso alle email</td></tr><tr><td>Server Message Block</td><td>SMB</td><td>445</td><td>Trasferimento di file</td></tr><tr><td>Network File System</td><td>NFS</td><td>111, 2049</td><td>Montaggio di sistemi remoti</td></tr><tr><td>Bootstrap Protocol</td><td>BOOTP</td><td>67, 68</td><td>Avvio (bootstrap) dei computer</td></tr><tr><td>Kerberos</td><td>Kerberos</td><td>88</td><td>Autenticazione e autorizzazione</td></tr><tr><td>Lightweight Directory Access Protocol</td><td>LDAP</td><td>389</td><td>Servizi di directory</td></tr><tr><td>Remote Authentication Dial-In User Service</td><td>RADIUS</td><td>1812, 1813</td><td>Autenticazione e autorizzazione</td></tr><tr><td>Dynamic Host Configuration Protocol</td><td>DHCP</td><td>67, 68</td><td>Configurazione automatica indirizzi IP</td></tr><tr><td>Remote Desktop Protocol</td><td>RDP</td><td>3389</td><td>Accesso remoto al desktop</td></tr><tr><td>Network News Transfer Protocol</td><td>NNTP</td><td>119</td><td>Accesso a newsgroup</td></tr><tr><td>Remote Procedure Call</td><td>RPC</td><td>135, 137-139</td><td>Esecuzione di procedure remote</td></tr><tr><td>Identification Protocol</td><td>Ident</td><td>113</td><td>Identificazione dei processi utente</td></tr><tr><td>Internet Control Message Protocol</td><td>ICMP</td><td>0-255</td><td>Risoluzione e diagnosi di problemi di rete</td></tr><tr><td>Internet Group Management Protocol</td><td>IGMP</td><td>0-255</td><td>Comunicazione multicast</td></tr><tr><td>Oracle DB Listener (Default/Alternative)</td><td>oracle-tns</td><td>1521/1526</td><td>Listener predefinito/alternativo di database Oracle</td></tr><tr><td>Ingres Lock</td><td>ingreslock</td><td>1524</td><td>Database Ingres o backdoor per comandi remoti</td></tr><tr><td>Squid Web Proxy</td><td>http-proxy</td><td>3128</td><td>Proxy web caching per velocizzare i server</td></tr><tr><td>Secure Copy Protocol</td><td>SCP</td><td>22</td><td>Copia sicura di file tra sistemi</td></tr><tr><td>Session Initiation Protocol</td><td>SIP</td><td>5060</td><td>Sessioni VoIP</td></tr><tr><td>Simple Object Access Protocol</td><td>SOAP</td><td>80, 443</td><td>Servizi web</td></tr><tr><td>Secure Socket Layer</td><td>SSL</td><td>443</td><td>Trasferimento sicuro di dati</td></tr><tr><td>TCP Wrappers</td><td>TCPW</td><td>113</td><td>Controllo di accesso</td></tr><tr><td>Internet Security Association and Key Management Protocol</td><td>ISAKMP</td><td>500</td><td>Connessioni VPN</td></tr><tr><td>Microsoft SQL Server</td><td>ms-sql-s</td><td>1433</td><td>Connessioni client a SQL Server</td></tr><tr><td>Kerberized Internet Negotiation of Keys</td><td>KINK</td><td>892</td><td>Autenticazione e autorizzazione</td></tr><tr><td>Open Shortest Path First</td><td>OSPF</td><td>89</td><td>Routing dinamico</td></tr><tr><td>Point-to-Point Tunneling Protocol</td><td>PPTP</td><td>1723</td><td>Creazione di VPN</td></tr><tr><td>Remote Execution</td><td>REXEC</td><td>512</td><td>Esecuzione di comandi remoti</td></tr><tr><td>Remote Login</td><td>RLOGIN</td><td>513</td><td>Sessione shell remota</td></tr><tr><td>X Window System</td><td>X11</td><td>6000</td><td>Interfaccia grafica su rete</td></tr></table><h6>\ud83c\udf10 <b>TCP vs UDP</b></h6><table><tr><th>TCP</th><th>UDP</th></tr><tr><td>Connessione</td><td>S\u00ec (connessione stabile)</td><td>No (connessione \"leggera\")</td></tr><tr><td>Affidabile</td><td>S\u00ec</td><td>No</td></tr><tr><td>Ordinamento</td><td>S\u00ec</td><td>No</td></tr><tr><td>Velocit\u00e0</td><td>Pi\u00f9 lento (perch\u00e9 controlla)</td><td>Pi\u00f9 veloce</td></tr></table><p>UDP \u00e8 usato quando serve velocit\u00e0 e non importa se si perde qualche pacchetto (es. video streaming, VoIP, giochi online).</p>"
  },
  {
    id:"n-udp", cat:"Reti", title:"UDP in dettaglio", summary:"UDP sta per User Datagram Protocol ed \u00e8 un altro dei protocolli princi\u2026", created:"30 novembre 2026",
    mount: mountNota, body: "<p><b>UDP</b> sta per <b>User Datagram Protocol</b> ed \u00e8 un altro dei protocolli principali usati su Internet, insieme a TCP.</p><hr><h6>\ud83d\udce6 <b>Cos\u2019\u00e8 UDP?</b></h6><ul><li>\u00c8 un <b>protocollo di trasporto</b>, come TCP, ma:</li></ul><p>\u2705 <b>pi\u00f9 leggero</b> \u2705 <b>pi\u00f9 veloce</b> \u274c <b>non affidabile</b>: non garantisce che i dati arrivino n\u00e9 che arrivino nell\u2019ordine giusto</p><hr><h6>\u2699\ufe0f <b>Come funziona?</b></h6><ul><li>UDP invia i dati (detti <b>datagrammi</b>) <i>senza</i> stabilire prima una connessione e senza aspettare conferma.</li><li>Non ritrasmette i pacchetti persi.</li><li>Non controlla l\u2019ordine dei pacchetti.</li></ul><hr><h6>\ud83c\udf10 <b>Quando si usa UDP?</b></h6><p>Si usa quando: \u2705 la <b>velocit\u00e0</b> \u00e8 pi\u00f9 importante della <b>precisione</b> \u2705 qualche perdita di dati \u00e8 accettabile</p><p>Esempi:</p><ul><li>Streaming audio/video (YouTube, Netflix, dirette)</li><li>Giochi online</li><li>VoIP (chiamate su Internet)</li><li>DNS (Domain Name System)</li></ul><hr><h6>\ud83e\uddea <b>UDP vs TCP</b> (tabella veloce)</h6><table><tr><th>TCP</th><th>UDP</th></tr><tr><td>Connessione</td><td>S\u00ec (handshake a tre vie)</td><td>No</td></tr><tr><td>Ordinamento</td><td>S\u00ec</td><td>No</td></tr><tr><td>Ritrasmissione</td><td>S\u00ec</td><td>No</td></tr><tr><td>Velocit\u00e0</td><td>Pi\u00f9 lento</td><td>Pi\u00f9 veloce</td></tr><tr><td>Sicurezza</td><td>Pi\u00f9 robusto</td><td>Pi\u00f9 \u201cessenziale\u201d</td></tr></table><hr><table><tr><th>Protocollo</th><th>Acronimo</th><th>Porta</th><th>Descrizione</th></tr><tr><td>Domain Name System</td><td>DNS</td><td>53</td><td>Risolve i nomi di dominio in indirizzi IP.</td></tr><tr><td>Trivial File Transfer Protocol</td><td>TFTP</td><td>69</td><td>Trasferisce file tra sistemi.</td></tr><tr><td>Network Time Protocol</td><td>NTP</td><td>123</td><td>Sincronizza gli orologi dei computer in una rete.</td></tr><tr><td>Simple Network Management Protocol</td><td>SNMP</td><td>161</td><td>Monitora e gestisce dispositivi di rete da remoto.</td></tr><tr><td>Routing Information Protocol</td><td>RIP</td><td>520</td><td>Scambia informazioni di routing tra router.</td></tr><tr><td>Internet Key Exchange</td><td>IKE</td><td>500</td><td>Protocollo per lo scambio di chiavi di sicurezza in rete.</td></tr><tr><td>Bootstrap Protocol</td><td>BOOTP</td><td>68</td><td>Avvia (bootstrap) gli host in una rete.</td></tr><tr><td>Dynamic Host Configuration Protocol</td><td>DHCP</td><td>67</td><td>Assegna dinamicamente indirizzi IP ai dispositivi in rete.</td></tr><tr><td>Telnet</td><td>TELNET</td><td>23</td><td>Protocollo di comunicazione testuale per accesso remoto.</td></tr><tr><td>MySQL</td><td>MySQL</td><td>3306</td><td>Sistema di gestione di database open-source.</td></tr><tr><td>Terminal Server</td><td>TS</td><td>3389</td><td>Protocollo di accesso remoto usato da Microsoft Windows Terminal Services.</td></tr><tr><td>NetBIOS Name</td><td>netbios-ns</td><td>137</td><td>Risolve nomi NetBIOS in indirizzi IP su una LAN in ambiente Windows.</td></tr><tr><td>Microsoft SQL Server</td><td>ms-sql-m</td><td>1434</td><td>Servizio Microsoft SQL Server Browser.</td></tr><tr><td>Universal Plug and Play</td><td>UPnP</td><td>1900</td><td>Consente ai dispositivi di individuarsi e comunicare automaticamente in rete.</td></tr><tr><td>PostgreSQL</td><td>PGSQL</td><td>5432</td><td>Sistema di gestione di database relazionale a oggetti.</td></tr><tr><td>Virtual Network Computing</td><td>VNC</td><td>5900</td><td>Sistema di condivisione desktop grafico.</td></tr><tr><td>X Window System</td><td>X11</td><td>6000-6063</td><td>Sistema software e protocollo di rete per GUI su sistemi Unix-like.</td></tr><tr><td>Syslog</td><td>SYSLOG</td><td>514</td><td>Protocollo standard per raccogliere e archiviare messaggi di log.</td></tr><tr><td>Internet Relay Chat</td><td>IRC</td><td>194</td><td>Protocollo di comunicazione testuale in tempo reale.</td></tr><tr><td>OpenPGP</td><td>OpenPGP</td><td>11371</td><td>Protocollo per la cifratura e la firma di dati e comunicazioni.</td></tr><tr><td>Internet Protocol Security</td><td>IPsec</td><td>500</td><td>Protocollo per comunicazioni sicure e cifrate, usato nelle VPN.</td></tr><tr><td>Internet Key Exchange</td><td>IKE</td><td>11371</td><td>Protocollo per la cifratura e la firma di dati e comunicazioni.</td></tr><tr><td>X Display Manager Control Protocol</td><td>XDMCP</td><td>177</td><td>Consente di accedere in remoto a un computer con X11.</td></tr><tr><td>Internet Control Message Protocol</td><td>ICMP</td><td>-</td><td>Protocollo per diagnosticare problemi di rete e inviare messaggi di controllo.</td></tr></table>"
  }
);

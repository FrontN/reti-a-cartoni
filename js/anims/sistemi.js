/* Reti a cartoni — animazioni · Sistemi operativi */
ANIMS.push(
  {
    id:'comandi-linux', cat:'Comandi Linux', title:'Comandi Linux', summary:'Scheda cercabile, cresce col corso', created:'6 novembre 2026',
    mount: mountCommands
  },
  {
    id:'comandi-windows', cat:'Comandi Windows', title:'Comandi Windows', summary:'Prompt dei comandi e PowerShell, cercabili', created:'7 novembre 2026',
    mount: mountCommands, data: WINCOMMANDS, prompt: '>'
  },
  {
    id:'avvio', cat:'Sistemi operativi', title:'Cosa succede quando accendi il PC', summary:'Firmware, bootloader, kernel, login', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'F', type:'server', x:80, color:'purple', name:'Firmware', sub:'UEFI o BIOS'},
      {id:'L', type:'computer', x:250, color:'amber', name:'Bootloader', sub:'es. GRUB'},
      {id:'K', type:'server', x:420, name:'Kernel', sub:'cuore del sistema'},
      {id:'U', type:'computer', x:590, name:'Login', sub:'il tuo desktop'}
    ],
    legend:['turn'],
    start:`Premi il pulsante di accensione. Premi «Avanti» per seguire il testimone che passa da un programma all’altro.`,
    steps:[
      async s => { s.cap(`Il primo a partire è il firmware, salvato in un chip sulla scheda madre. Esiste anche se il disco è vuoto.`); s.say('F',`Mi sveglio per primo!`); },
      async s => { s.cap(`Il firmware controlla l’hardware: RAM, disco, tastiera. È il POST (power-on self test). Se qualcosa non va, il PC emette dei bip.`); s.say('F',`RAM, disco, tastiera… ok`); },
      async s => { s.cap(`Il firmware cerca un disco avviabile e passa il controllo al bootloader, il programma che sa dove si trova il sistema operativo. Se ce ne sono più di uno, mostra il menu per scegliere.`); s.kind(`avvio dal disco`,'turn'); s.at('F'); s.show(true); await s.move('L'); s.say('L',`Quale sistema avvio?`); },
      async s => { s.cap(`Il bootloader carica in memoria il kernel, il cuore del sistema operativo. Il kernel prende il controllo dell’hardware e carica i driver.`); s.kind(`carica il kernel`,'turn'); await s.move('K'); s.say('K',`Ora comando io l’hardware`); },
      async s => { s.cap(`Il kernel avvia i servizi di sistema (rete, audio, aggiornamenti) e infine la schermata di accesso. Dopo il login arrivi al desktop.`); s.kind(`avvia i servizi`,'turn'); await s.move('U'); s.say('U',`Password, prego`); },
      async s => { s.cap(`Senza sistema operativo il firmware non trova nulla da avviare e mostra «No bootable device». Sui telefoni il bootloader è bloccato dal produttore: ecco perché per cambiare sistema bisogna prima sbloccarlo.`); s.show(false); s.say('F',`Nessun disco avviabile?`); }
    ]
  },
  {
    id:'filesystem', cat:'Sistemi operativi', title:'Il filesystem di Linux', summary:'Le cartelle principali e dove guardare', created:'7 novembre 2026',
    mount: mountTree,
    treeLabel:'Albero delle cartelle principali di Linux', rootLabel:'/', rootSub:'la radice',
    treeStart:'L’albero delle cartelle di Linux. Premi «Avanti» per accenderle una alla volta e vedere cosa contiene ciascuna.',
    kids:[['/home','utenti'],['/root','admin'],['/etc','config'],['/var','log, web'],['/tmp','temporanei'],['/bin','programmi'],['/proc','sistema'],['/usr','app e bin']],
    steps:[
      {hi:['root'], say:'radice', cap:'Tutto parte dalla radice, la cartella «/». Ogni altra cartella sta dentro di lei: non esiste un «disco C:» come su Windows, c’è un solo albero.'},
      {hi:[0,1], say:'home e root', cap:'In /home ci sono le cartelle personali degli utenti, una ciascuno (/home/anna). Dentro: file, cronologia dei comandi e le chiavi SSH. /root è la home dell’amministratore, ed è dove nelle sfide si nasconde spesso il bottino.'},
      {hi:[2], say:'etc', cap:'/etc è la miniera d’oro: i file di configurazione. /etc/passwd elenca gli utenti (leggibile da tutti, senza password). /etc/shadow ha le password come hash, solo per root. /etc/hosts è la rubrica nome-IP, quella che un malware modifica.'},
      {hi:[3], say:'var', cap:'/var contiene i dati che cambiano: posta, siti web e soprattutto i log in /var/log. È lì che un analista va a leggere la raffica di 404 o i login falliti delle altre animazioni.'},
      {hi:[4], say:'tmp', cap:'/tmp sono i file temporanei, cancellati al riavvio. È scrivibile da tutti, quindi viene spesso usato per appoggiarci al volo uno strumento o un file.'},
      {hi:[5,7], say:'bin', cap:'In /bin e /usr/bin vivono i programmi e i comandi che usi: ls, cat, grep, ssh. Quando scrivi un comando, il sistema lo cerca qui.'},
      {hi:[6], say:'proc', cap:'/proc non contiene file veri: è una finestra sul sistema in tempo reale, con i processi in corso e i dettagli del kernel. Leggerlo è un modo per capire cosa sta girando su una macchina.'},
      {hi:[3,0,1,2,4], wait:200, cap:'In sintesi, ognuno sa dove guardare: chi difende vive in /var/log; chi fa un test autorizzato cerca i flag in /home e /root, le configurazioni in /etc e usa /tmp per appoggiare gli strumenti. Comando utile: ls / per vedere la radice.'}
    ]
  },
  {
    id:'filesystem-win', cat:'Sistemi operativi', title:'Il filesystem di Windows', summary:'C:, System32 e dove guardare', created:'7 novembre 2026',
    mount: mountTree,
    treeLabel:'Albero delle cartelle principali di Windows', rootLabel:'C:\\', rootSub:'il disco',
    treeStart:'Le cartelle di Windows partono da un disco, di solito C:. Premi «Avanti» per accenderle una alla volta.',
    kids:[['\\Windows','il sistema'],['System32','il cuore'],['config','SAM, registro'],['Program Files','programmi'],['\\Users','utenti'],['AppData','dati app'],['\\Temp','temporanei'],['ProgramData','dati condivisi']],
    steps:[
      {hi:['root'], say:'disco C', cap:'Su Windows tutto parte da un disco, di solito C:. A differenza di Linux possono esserci più radici (C:, D:, E:…), una per disco o partizione. I percorsi usano la barra rovesciata: C:\\Users\\Anna.'},
      {hi:[0,1], say:'Windows e System32', cap:'C:\\Windows è il sistema operativo, e dentro c’è System32: il suo cuore, con le librerie (.dll) e i programmi essenziali (cmd, taskmgr). Cancellarlo rompe Windows. È protetto da TrustedInstaller, per questo di norma non si può toccare.'},
      {hi:[2], say:'config', cap:'C:\\Windows\\System32\\config contiene il registro di sistema e il file SAM, dove stanno gli hash delle password degli utenti: è l’equivalente di /etc/shadow di Linux, un obiettivo classico in un test.'},
      {hi:[3], say:'Program Files', cap:'C:\\Program Files (e Program Files (x86) per i programmi a 32 bit) contiene i software installati. A volte hanno cartelle con permessi deboli, un punto da cui alzare i privilegi.'},
      {hi:[4,5], say:'Users e AppData', cap:'C:\\Users ha le cartelle personali (come /home). Dentro ognuna, AppData è nascosta e piena di dati dei programmi: è il posto preferito dove un malware si installa e si nasconde.'},
      {hi:[6,7], say:'Temp e ProgramData', cap:'\\Temp (e la variabile %TEMP%) raccoglie i file temporanei, ProgramData i dati condivisi tra utenti. Essendo scrivibili, sono usati per appoggiare file al volo, leciti o meno.'},
      {hi:[1,2,4,5], wait:200, cap:'Da ricordare: Windows non è fatto solo di cartelle. Il registro di sistema è un grande archivio di impostazioni, e un posto dove i programmi (e i malware) si registrano per partire da soli. Chi difende guarda i log con il Visualizzatore eventi; chi fa un test guarda Users, AppData e System32\\config.'}
    ]
  },
  {
    id:'processi', cat:'Sistemi operativi', title:'Processi e CPU', summary:'Il sistema operativo fa i turni', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'P1', type:'computer', x:75, color:'pink', name:'Browser', sub:'processo 1'},
      {id:'P2', type:'computer', x:205, color:'teal', name:'Musica', sub:'processo 2'},
      {id:'O', type:'router', x:375, name:'Sistema operativo', sub:'lo scheduler'},
      {id:'C', type:'server', x:590, color:'amber', name:'CPU', sub:'un compito alla volta'}
    ],
    legend:['turn'],
    start:`Hai aperto il browser e la musica insieme, ma un nucleo della CPU fa una cosa alla volta. Premi «Avanti» per vedere il trucco.`,
    steps:[
      async s => { s.cap(`Ogni programma in esecuzione è un processo. Il sistema operativo dà la CPU a turno a ciascuno, per pochi millisecondi: è così veloce che sembra tutto contemporaneo.`); s.say('O',`Un turno a testa!`); },
      async s => { s.cap(`Tocca al browser: il sistema operativo gli assegna la CPU.`); s.kind(`turno: browser`,'turn'); s.at('O'); s.show(true); await s.move('C'); s.say('C',`Eseguo il browser…`); },
      async s => { s.cap(`Tempo scaduto. Il sistema operativo salva il punto in cui era arrivato il browser e passa la CPU alla musica. Questo cambio si chiama context switch.`); s.say('O',`Tempo! Tocca alla musica`); s.kind(`turno: musica`,'turn'); s.at('O'); await s.move('C'); s.say('C',`Eseguo la musica…`); },
      async s => { s.cap(`Ogni processo ha la sua area di memoria e non può leggere quella degli altri. È una protezione importante: un programma non può spiare le password di un altro.`); s.show(false); s.say('O',`Ognuno nella sua memoria`); },
      async s => { s.cap(`Se un processo smette di rispondere, il sistema operativo lo può chiudere senza fermare gli altri. È quello che fai con Gestione attività su Windows o con il comando kill su Linux.`); s.say('P1',`Mi sono bloccato!`); await s.wait(900); s.say('O',`Ti chiudo io`); }
    ]
  },
  {
    id:'permessi', cat:'Sistemi operativi', title:'Permessi in Linux', summary:'Leggere, scrivere, eseguire', created:'16 ottobre 2026',
    zones:[],
    actors:[
      {id:'A', type:'computer', x:70, name:'anna', sub:'proprietaria'},
      {id:'L', type:'computer', x:190, color:'teal', name:'luca', sub:'stesso gruppo'},
      {id:'G', type:'computer', x:310, color:'pink', name:'ospite', sub:'altri'},
      {id:'K', type:'router', x:455, name:'Kernel', sub:'controlla i permessi'},
      {id:'F', type:'server', x:605, color:'purple', name:'relazione.txt', sub:'-rw-r-----'}
    ],
    legend:['ping','ok','drop'],
    start:`Ogni file in Linux ha tre gruppi di permessi: per il proprietario, per il gruppo e per tutti gli altri. Premi «Avanti» per vedere chi può fare cosa.`,
    steps:[
      async s => { s.cap(`I permessi di questo file sono rw-r-----. Proprietario: lettura e scrittura (rw-). Gruppo: solo lettura (r--). Altri: niente (---).`); s.say('F',`rw-  r--  ---`); },
      async s => { s.cap(`anna è la proprietaria e vuole modificare il file. Il kernel controlla: ha il permesso di scrittura.`); s.kind(`anna: scrivo`,'ping'); s.at('A'); s.show(true); await s.move('K'); s.say('K',`Proprietaria: rw. Ok!`); await s.move('F'); s.say('F',`Salvato`); },
      async s => { s.cap(`luca è nello stesso gruppo e vuole leggerlo: il gruppo ha la r, quindi può.`); s.kind(`luca: leggo`,'ping'); s.at('L'); await s.move('K'); s.say('K',`Gruppo: r. Leggi pure`); await s.move('F'); s.kind(`contenuto`,'ok'); await s.move('L'); },
      async s => { s.cap(`luca prova anche a scriverci: il gruppo non ha la w, quindi il kernel rifiuta con «Permission denied».`); s.kind(`luca: scrivo`,'ping'); s.at('L'); await s.move('K'); s.say('K',`Il gruppo non ha la w`); s.kind(`Permission denied`,'drop'); await s.move('L'); await s.wait(500); s.show(false); },
      async s => { s.cap(`L’ospite non ha nessun permesso: non può nemmeno leggerlo.`); s.kind(`ospite: leggo`,'ping'); s.at('G'); s.show(true); await s.move('K'); s.say('K',`Altri: nessun permesso`); s.kind(`Permission denied`,'drop'); await s.move('G'); await s.wait(500); s.show(false); },
      async s => { s.cap(`I permessi si cambiano con chmod. In numeri: r=4, w=2, x=1, quindi rw-r----- è 640. L’utente root può tutto, ed è per questo che non si usa root per il lavoro di tutti i giorni.`); s.say('A',`chmod 640 relazione.txt`); }
    ]
  },
  {
    id:'cmd-powershell', cat:'Sistemi operativi', title:'CMD contro PowerShell', summary:'Testo o oggetti: le due shell di Windows', created:'11 novembre 2026',
    zones:[],
    actors:[
      {id:'A', type:'computer', x:90, name:'Il comando', sub:'quello che scrivi'},
      {id:'M', type:'router', x:340, color:'purple', name:'La pipe |', sub:'passa i dati'},
      {id:'F', type:'server', x:590, name:'Filtro / schermo', sub:'il risultato'}
    ],
    legend:['ping','ok','turn','drop'],
    start:`Windows ha due «finestre nere» per i comandi scritti: CMD, vecchio e semplice, e PowerShell, moderno e potente. Premi «Avanti» per vedere la differenza che conta.`,
    steps:[
      async s => { s.cap(`CMD è il vecchio Prompt dei comandi, erede del DOS. Lavora con testo semplice: ogni comando stampa delle righe di caratteri, e basta. Scrivi tasklist per vedere i processi.`); s.kind(`tasklist`,'ping'); s.at('A'); s.show(true); await s.move('F'); s.say('F',`explorer.exe  120 MB…`); },
      async s => { s.cap(`Il risultato è solo testo: righe da leggere a occhio. Se vuoi «i 5 che consumano di più», con la pipe di CMD puoi solo filtrare per parola (find), non ordinare davvero.`); s.kind(`tasklist | find "chrome"`,'ping'); s.at('A'); await s.move('M'); s.say('M',`Passo solo testo`); await s.move('F'); s.say('F',`Trovo la parola, non ordino`); },
      async s => { s.cap(`PowerShell è il terminale moderno. Non stampa testo: produce oggetti, cioè dati strutturati. Get-Process dà un oggetto per ogni processo, con proprietà come Nome, CPU e Memoria.`); s.kind(`Get-Process`,'ok'); s.at('A'); s.show(true); await s.move('F'); s.say('F',`oggetto {Nome, CPU, RAM}`); },
      async s => { s.cap(`Qui sta la potenza: la pipe di PowerShell passa oggetti, non testo. Così puoi ordinarli per una proprietà e prenderne i primi 5 sul serio.`); s.kind(`Get-Process | Sort CPU`,'turn'); s.at('A'); await s.move('M'); s.say('M',`Ordino per CPU`); s.kind(`Select -First 5`,'ok'); await s.move('F'); s.say('F',`I 5 che consumano di più`); },
      async s => { s.cap(`PowerShell è anche un linguaggio di scripting completo (variabili, cicli, condizioni), mentre CMD si ferma ai semplici file .bat. E capisce molti alias: ls, cat, cls richiamano i comandi PowerShell corrispondenti, per questo all’inizio sembrano simili.`); s.say('A',`ls = Get-ChildItem`); },
      async s => { s.cap(`In breve: CMD per un comando veloce, PowerShell per combinare, filtrare e automatizzare. Lato sicurezza PowerShell è un’arma a doppio taglio: comodissimo per gli admin, ma usato tantissimo anche dagli attaccanti perché già presente e potente. Per questo i difensori attivano il logging di PowerShell, per registrare cosa viene eseguito.`); s.show(false); s.say('F',`CMD: testo · PowerShell: oggetti`); }
    ]
  }
);

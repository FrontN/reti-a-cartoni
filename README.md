# Front’N Studio

> bringing the web to the forefront

Un sito di studio interattivo per imparare la **cybersecurity** (reti, web, sistemi operativi e sicurezza offensiva/difensiva), spiegato con animazioni a cartoni, voci e narratore. Prima si chiamava «Reti a cartoni». Sta su [frontn.net/studio](https://frontn.net/studio/); la pagina d'ingresso, [frontn.net](https://frontn.net/), è in `home/`. Nato come artefatto unico e qui diviso in più file, uno per area.

## Come si usa

Apri **`index.html`** in un browser. Niente build, niente dipendenze: è tutto HTML, CSS e JavaScript puro (solo i font arrivano da Google Fonts).

- **Come un vault di note**: a sinistra l'elenco delle note diviso per aree (come cartelle), al centro la nota aperta, a destra il grafo locale e i collegamenti in entrata e in uscita.
- **Vista grafo** (Ctrl+G o l'icona a sinistra): tutte le note come pallini colorati per area, collegate tra loro. Trascina, ingrandisci, passa sopra per evidenziare, tocca per aprire.
- **Cerca** (Ctrl+K): note, comandi e porte.
- **Copertina**: una scena animata scelta a caso, che cambia ogni 30 secondi e apre la sua nota con un clic, e le aree.
- **Animazioni**: ogni concetto è un'animazione passo-passo, con "Guarda tutto", voci dei personaggi e narratore.
- **Schede cercabili**: comandi Linux/Windows/Cisco e porte comuni, con ricerca interna.

## Struttura dei file

```
home/                   La pagina d'ingresso di frontn.net: una fascia per ogni sito pubblico, più i certificati
index.html              La pagina: copertina + lettore, carica CSS e JS in ordine
img/
  logo.svg              Logo Front’N, senza sfondo (elenco delle note e copertina)
  icona.svg             Icona della scheda del browser
css/
  styles.css            Stile delle animazioni e dei componenti
  vault.css             Impaginazione «vault» e colori (viola e azzurro del logo)
js/
  engine.js             Motore condiviso: grafica SVG, audio, voci, mountScene
                        e le animazioni generiche (strati, topologie, quiz)
  tools.js              Schede comandi/porte + animazioni di sicurezza
                        (dati come COMMANDS/PORTS e relative funzioni mount)
  anims/
    reti.js             Animazioni · Reti (+ Porte, Comandi Cisco)
    web.js              Animazioni · Web
    sistemi.js          Animazioni · Sistemi operativi (+ Comandi Linux/Windows)
    sicurezza.js        Animazioni · Sicurezza
  app.js                Ordine delle note (ORDER), aree (CATS, CAT_INFO) e ricerca
  vault.js              Interfaccia: esplora note, nota aperta, collegamenti, grafo locale,
                        vista grafo, copertina e avvio
```

I file JS sono `<script>` classici caricati in sequenza: condividono lo stesso
scope globale. L'ordine di caricamento conta:

```
engine.js → tools.js → anims/*.js → app.js → vault.js
```

`engine.js` dichiara l'array globale `ANIMS`; ogni file in `anims/` ci aggiunge
le sue animazioni con `ANIMS.push(...)`; `app.js` le ordina con `ORDER` e avvia
la pagina.

## Aggiungere un'animazione

1. Scegli l'area e apri il file corrispondente in `js/anims/`.
2. Aggiungi un oggetto dentro `ANIMS.push( ... )`, con `id`, `cat`, `title`,
   `summary`, `created` e:
   - o i campi dati `actors` / `steps` (usa il motore `mountScene`),
   - o `mount:` con una funzione dedicata (vedi gli esempi in `tools.js`).
3. Inserisci l'`id` nell'array `ORDER` dentro `js/app.js`, nella posizione
   in cui vuoi che compaia. Se lo dimentichi, la nota finisce in cima alla sua area.
4. I collegamenti si creano da soli: se nel testo di una nota compare il titolo
   di un'altra (o la parte prima di «:»), le due note si collegano. Per aggiungerne
   a mano: `links: ['dns', 'nat']` nella nota.

## Nota

Materiale di studio personale. Gli strumenti e le tecniche offensive (nmap,
Burp, searchsploit, john/hashcat, privilege escalation, ecc.) vanno usati
**solo su macchine di palestra o bersagli per cui si ha autorizzazione**.

## Pubblicare una modifica

I browser tengono in memoria CSS e JS per qualche minuto. Quando cambi un file, cambia anche il numero `?v=…` in `index.html` (cerca e sostituisci tutto): chi ricarica la pagina vede subito la versione nuova.

## Copyright

Copyright © 2026 Front’N. Tutti i diritti riservati: vedi [`LICENSE`](LICENSE).

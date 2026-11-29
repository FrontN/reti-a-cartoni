# Reti a cartoni

Un sito di studio interattivo per imparare la **cybersecurity** (reti, web, sistemi operativi e sicurezza offensiva/difensiva), spiegato con animazioni a cartoni, voci e narratore. Nato come artefatto unico e qui diviso in più file, uno per area.

## Come si usa

Apri **`index.html`** in un browser. Niente build, niente dipendenze: è tutto HTML, CSS e JavaScript puro (solo i font arrivano da Google Fonts).

- **Copertina**: barra di ricerca globale (cerca argomenti, comandi o porte), le quattro aree e le ultime aggiunte.
- **Animazioni**: ogni concetto è un'animazione passo-passo, con "Guarda tutto", voci dei personaggi e narratore.
- **Schede cercabili**: comandi Linux/Windows/Cisco e porte comuni, con ricerca interna.

## Struttura dei file

```
index.html              La pagina: copertina + lettore, carica CSS e JS in ordine
css/
  styles.css            Tutto lo stile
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
  app.js                Ordine, indice, ricerca, copertina e avvio
```

I file JS sono `<script>` classici caricati in sequenza: condividono lo stesso
scope globale. L'ordine di caricamento conta:

```
engine.js → tools.js → anims/*.js → app.js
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
   in cui vuoi che compaia.

## Nota

Materiale di studio personale. Gli strumenti e le tecniche offensive (nmap,
Burp, searchsploit, john/hashcat, privilege escalation, ecc.) vanno usati
**solo su macchine di palestra o bersagli per cui si ha autorizzazione**.

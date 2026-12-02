# Resoconto del lavoro con l'AI

## Sessione 1 · 24–25 novembre

- Struttura di `info.html`: ho chiesto di controllare il file. Il chatbot ha trovato una `</section>` chiusa troppo presto in «Come arrivare». Ho usato il file corretto e verificato in Live Preview che la pagina fosse identica a prima.
- Completare i JSON: ho chiesto `eventi.json` e `sedi.json` completi, presi dal mio Programma e da Info e luoghi. Ho usato i file proposti, con i nomi delle sedi 2 e 3 costruiti dal chatbot. Ho verificato che si aprissero nel browser da Live Preview.
- Scheda dati: ho chiesto `dati/SCHEMA.md` con i sette punti richiesti e lo schema Evento–Sede in Mermaid, usando solo i campi dei JSON. Ho usato il file senza modifiche. Su GitHub ho controllato tabelle e diagramma.
- Programma dai dati: ho chiesto di togliere le sei schede dall'HTML e di crearle con `fetch` da `eventi.json` e `sedi.json`. Ho chiesto anche i messaggi per caricamento, nessun evento, errore e «Sede da definire». Ho usato `programma.html`, `programma.js` e un blocco in `style.css`. Ho controllato le sei schede e le sedi in Live Preview.
- Meteo a Torino adesso: ho chiesto un riquadro in Info e luoghi con temperatura, vento e ora, letti da Open-Meteo. Ho chiesto anche la fonte con link, la nota «meteo di oggi» e l'errore limitato al riquadro. Ho usato il codice proposto e controllato che galleria e mappa funzionassero come prima.
- Prove di verifica: ho eseguito le cinque prove, una alla volta, con Ctrl+F5 e ripristino dei file.
  - Nome sede cambiato: il nuovo nome compare nelle schede dei suoi eventi.
  - `[]` in `eventi.json`: compare «Nessun evento in programma.»
  - `sedi.json` rinominato: compare «Il programma non è disponibile.»
  - `sede_id` 99: l'evento compare con «Sede da definire».
  - Indirizzo meteo sbagliato: errore solo nel riquadro, galleria e mappa funzionano.

## Sessione 2 · 1–2 dicembre

- Da JSON a CSV: ho chiesto di convertire `eventi.json` e `sedi.json` in `dati/eventi.csv` e `dati/sedi.csv`, con i nomi dei campi nella prima riga. Ho usato i file proposti, senza modifiche. Ho controllato che ci fossero sei eventi e tre sedi, cioè 7 e 4 righe con l'intestazione.
- Foglio Google: ho chiesto come creare il foglio «Segnale — dati» e importare i CSV. Ho seguito i passaggi: nuovi fogli, senza convertire testo in numeri, date e formule. Ho rinominato le schede `eventi` e `sedi` e controllato che date e orari restassero testo.
- Pubblicazione: ho pubblicato le due schede sul web in formato CSV, una alla volta. Ho ottenuto due indirizzi, con `gid` diversi. Li ho aperti nel browser per vedere i dati che riceve il sito.
- Programma dal foglio: ho chiesto di far leggere a `programma.html` i due indirizzi CSV invece dei JSON, con Papa Parse da CDN. Ho chiesto di lasciare invariati schede, stile e messaggi. Ho usato `programma.html` e `programma.js` come proposti e ho inserito io i miei due indirizzi. Il chatbot ha confrontato `id` e `sede_id` come testo, perché nel CSV sono testo. Ha aggiunto anche un controllo sui nomi dei campi, per riconoscere una scheda non pubblicata. Ho verificato in Live Preview le sei schede con le sedi scritte per esteso.
- Prove di verifica: ho eseguito le prove una alla volta e poi ripristinato foglio e file. Sono andate tutte come previsto.
  - Nome di una sede cambiato nel foglio: il nuovo nome è comparso nelle schede dei suoi eventi, senza commit.
  - `sede_id` 99 nel foglio: l'evento è comparso con «Sede da definire».
  - Righe degli eventi tagliate, con la sola riga dei nomi: è comparso «Nessun evento in programma.»
  - Indirizzo CSV degli eventi con una lettera sbagliata: è comparso «Il programma non è disponibile. Riprova più tardi.»
- Scheda dati: ho chiesto di aggiornare `dati/SCHEMA.md`. Ora spiega che i dati stanno nel foglio pubblicato e che chi li aggiorna lo fa dal foglio, senza commit. Dice anche che il CSV porta tutto come testo e che pubblicare non è condividere. Ho usato il file senza modifiche.
- Non fatto: non ho svolto la parte facoltativa «Notizie da Torino» nella Home.

## Sessione 3 — Migrazione dei dati su Supabase

* Che cosa ho chiesto: Ho chiesto all'AI di guidarmi passo dopo passo nella creazione del progetto su Supabase, nell'importazione dei CSV (`sedi` ed `eventi`) con chiave esterna e regole RLS, e nell'aggiornamento di `programma.html`, `programma.js` e `info.html` per leggere i dati dal database.
* Che cosa ho tenuto: Ho creato `database.js` con l'URL del progetto e la Publishable Key, ho sostituito Papa Parse con `@supabase/supabase-js` in `programma.html` e `programma.js`, e ho aggiornato `info.html` affinché la galleria Swiper e l'elenco delle sedi con gli eventi ospitati vengano generati dinamicamente dai dati di Supabase.
* Come ho verificato: Ho aperto `programma.html` e `info.html` in locale, controllando che in Console non ci fossero errori rossi, che nel tab Network le chiamate verso `supabase.co/rest/v1/` restituissero stato `200`, e che la galleria, le sedi e il meteo si caricassero correttamente.
// Programma generato dai dati di un foglio Google pubblicato in CSV.
// Per leggere il CSV usiamo la libreria Papa Parse (caricata da CDN in programma.html).

// 1. Indirizzi CSV pubblicati dal foglio Google (una scheda per indirizzo).
const INDIRIZZO_EVENTI = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQL41Wc7uA5g94PCKaD2q0XunkUEzPgWUn8dne4EPTUB3LLK6SupJLuKfGTVy88k7DrOuw46_THG572/pub?gid=1940625097&single=true&output=csv';
const INDIRIZZO_SEDI = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQL41Wc7uA5g94PCKaD2q0XunkUEzPgWUn8dne4EPTUB3LLK6SupJLuKfGTVy88k7DrOuw46_THG572/pub?gid=543459877&single=true&output=csv';

const griglia = document.querySelector('#griglia-eventi');
const messaggio = document.querySelector('#stato-programma');

function mostraMessaggio(testo, èErrore = false) {
  messaggio.textContent = testo;
  messaggio.hidden = false;
  messaggio.classList.toggle('errore', èErrore);
}

function nascondiMessaggio() {
  messaggio.hidden = true;
}

// 2. Chiede il CSV, lo legge con Papa Parse e restituisce un elenco di oggetti,
//    uno per riga, con i nomi dei campi presi dalla prima riga.
//    Nel CSV ogni valore è testo, anche id e sede_id.
async function leggiCsv(indirizzo, campiAttesi) {
  if (indirizzo.startsWith('INCOLLA-QUI')) {
    throw new Error('Indirizzo CSV non ancora inserito in programma.js');
  }

  const risposta = await fetch(indirizzo);
  if (!risposta.ok) {
    throw new Error('Foglio non raggiungibile (stato ' + risposta.status + ')');
  }

  const testo = await risposta.text();
  const risultato = Papa.parse(testo, {
    header: true,
    skipEmptyLines: 'greedy',
    transformHeader: function (nome) {
      return nome.trim();
    }
  });

  // Una scheda non pubblicata risponde con la pagina di accesso di Google, non con un CSV:
  // la riconosciamo perché mancano i nomi dei campi che ci aspettiamo.
  const campi = risultato.meta.fields || [];
  for (const campo of campiAttesi) {
    if (!campi.includes(campo)) {
      throw new Error('Il foglio non contiene il campo «' + campo + '»');
    }
  }

  return risultato.data;
}

// "2026-06-12" -> "Venerdì 12 giugno"
function formattaData(data) {
  const giorno = new Date(data + 'T00:00:00Z');
  if (Number.isNaN(giorno.getTime())) {
    return data;
  }
  const testo = new Intl.DateTimeFormat('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC'
  }).format(giorno);
  return testo.charAt(0).toUpperCase() + testo.slice(1);
}

function creaElemento(tag, classe, testo) {
  const elemento = document.createElement(tag);
  if (classe) {
    elemento.className = classe;
  }
  if (testo !== undefined) {
    elemento.textContent = testo;
  }
  return elemento;
}

function creaScheda(evento, sede) {
  const scheda = creaElemento('article', 'event-card');

  if (evento.immagine) {
    const immagine = document.createElement('img');
    immagine.src = evento.immagine;
    immagine.alt = evento.immagine_alt || '';
    immagine.width = 900;
    immagine.height = 600;
    immagine.loading = 'lazy';
    scheda.append(immagine);
  }

  const corpo = creaElemento('div', 'event-body');

  const meta = creaElemento(
    'p',
    'event-meta',
    formattaData(evento.data) + ' · ' + evento.orario + ' · ' + evento.categoria
  );
  const titolo = creaElemento('h3', '', evento.titolo);
  const descrizione = creaElemento('p', '', evento.descrizione);

  const luogo = creaElemento('p', 'event-place');
  const etichetta = creaElemento('strong', '', 'Sede:');
  luogo.append(etichetta, ' ' + (sede ? sede.nome : 'Sede da definire'));

  corpo.append(meta, titolo, descrizione, luogo);
  scheda.append(corpo);
  return scheda;
}

async function caricaProgramma() {
  mostraMessaggio('Caricamento del programma…');

  try {
    const [eventi, sedi] = await Promise.all([
      leggiCsv(INDIRIZZO_EVENTI, ['id', 'titolo', 'data', 'orario', 'categoria', 'sede_id']),
      leggiCsv(INDIRIZZO_SEDI, ['id', 'nome'])
    ]);

    if (eventi.length === 0) {
      griglia.replaceChildren();
      mostraMessaggio('Nessun evento in programma.');
      return;
    }

    // sede_id -> sede. Nel CSV sono testo: li confrontiamo sempre come testo,
    // senza spazi intorno, altrimenti "1" e 1 sembrerebbero diversi.
    const sediPerId = new Map(sedi.map(function (sede) {
      return [String(sede.id).trim(), sede];
    }));

    const schede = eventi.map(function (evento) {
      const sede = sediPerId.get(String(evento.sede_id).trim());
      if (!sede) {
        console.warn('Sede inesistente per l\'evento', evento.id, evento.sede_id);
      }
      return creaScheda(evento, sede);
    });

    griglia.replaceChildren(...schede);
    nascondiMessaggio();
  } catch (errore) {
    console.error(errore);
    griglia.replaceChildren();
    mostraMessaggio('Il programma non è disponibile. Riprova più tardi.', true);
  }
}

caricaProgramma();
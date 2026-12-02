// Programma generato dai dati di Supabase (tabelle eventi e sedi).
// Il client "database" è definito in database.js, caricato prima di questo file.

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
    const [rispostaEventi, rispostaSedi] = await Promise.all([
      database.from('eventi').select('*').order('id'),
      database.from('sedi').select('*').order('id')
    ]);

    if (rispostaEventi.error) {
      throw rispostaEventi.error;
    }
    if (rispostaSedi.error) {
      throw rispostaSedi.error;
    }

    const eventi = rispostaEventi.data || [];
    const sedi = rispostaSedi.data || [];

    if (eventi.length === 0) {
      griglia.replaceChildren();
      mostraMessaggio('Nessun evento in programma.');
      return;
    }

    const sediPerId = new Map(sedi.map(function (sede) {
      return [sede.id, sede];
    }));

    const schede = eventi.map(function (evento) {
      const sede = sediPerId.get(evento.sede_id);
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
# Scheda dati — Segnale

## 1. Entità

- **Evento**: un appuntamento del festival (incontro, laboratorio o mostra).
- **Sede**: un luogo in cui si svolgono gli eventi.

## 2. Campi

### Sede (tabella `sedi` su Supabase)

| Campo | Tipo | Esempio |
|---|---|---|
| `id` | `int8` (numero) | `1` |
| `nome` | `text` | `Officina Nord — Sede centrale` |
| `luogo` | `text` | `Politecnico, sede centrale` |
| `indirizzo` | `text` | `Corso Duca degli Abruzzi 24, Torino` |
| `immagine` | `text` (percorso del file) | `assets/luoghi/sede-centrale.jpg` |
| `immagine_alt` | `text` | `Facciata della sede centrale del Politecnico di Torino` |
| `latitudine` | `float8` (numero decimale) | `45.0625` |
| `longitudine` | `float8` (numero decimale) | `7.6621` |

### Evento (tabella `eventi` su Supabase)

| Campo | Tipo | Esempio |
|---|---|---|
| `id` | `int8` (numero) | `1` |
| `titolo` | `text` | `Lettere in movimento` |
| `data` | `text` (data AAAA-MM-GG) | `2026-06-12` |
| `orario` | `text` (HH:MM) | `10:00` |
| `categoria` | `text` | `Incontro` |
| `descrizione` | `text` | `Come cambia un messaggio quando cambiano le lettere? ...` |
| `immagine` | `text` (percorso del file) | `assets/lettere-in-movimento.svg` |
| `immagine_alt` | `text` | `Lettere geometriche disposte su una griglia` |
| `sede_id` | `int8` (riferimento a `sedi.id`) | `1` |

**Nota sui tipi in Supabase**: a differenza del CSV, ogni colonna ha un tipo preciso (`int8` per `id` e `sede_id`, `float8` per `latitudine` e `longitudine`, `text` per tutti gli altri campi).

## 3. Chiavi

- **Chiave primaria**: `id` in entrambe le tabelle (`int8`). È univoco all'interno della tabella e stabile (non va cambiato né riutilizzato).
- **Chiave esterna**: `eventi.sede_id`, collegata a `sedi.id`. Il database rifiuta automaticamente l'inserimento o la modifica di un `sede_id` che non esiste nella tabella `sedi`.

## 4. Relazione

Una sede può ospitare zero o più eventi; ogni evento si svolge in una sola sede. `eventi.sede_id` fa riferimento a `sedi.id`. Nome, luogo, indirizzo, foto e coordinate della sede sono salvati solo nella tabella `sedi`: gli eventi li richiamano tramite `sede_id`.

## 5. Quantità

- 6 eventi
- 3 sedi

## 6. Dove stanno i dati e chi li aggiorna

- I dati sono ospitati su **Supabase** in due tabelle collegate (`sedi` ed `eventi`).
- Chi ha accesso al pannello di Supabase aggiorna i dati dal **Table Editor**: **non serve Git, non serve fare commit**. Ricaricando la pagina, il sito mostra subito i dati aggiornati.
- La lettura pubblica è regolata da **Row Level Security (RLS)** con policy `SELECT` aperta a `public` e permesso `grant select` per il ruolo `anon`. Solo chi ha accesso al progetto Supabase può modificare i dati; nel codice del sito (`database.js`) è presente solo la **Publishable Key** (mai la Secret Key).
- I file `dati/eventi.json`, `dati/sedi.json`, `dati/eventi.csv` e `dati/sedi.csv` restano nella repository come copia di riferimento: le pagine non li leggono più.

## 7. Che cosa mostrano le pagine

- **Programma** (`programma.html`, `programma.js`, `database.js`): interroga Supabase tramite la libreria `@supabase/supabase-js` (senza Papa Parse) e genera una scheda per ogni evento, con immagine, data, orario, categoria, titolo, descrizione e nome della sede. Gestisce gli stati di caricamento, elenco vuoto ed errore.
- **Info e luoghi** (`info.html`, `database.js`): legge `sedi` ed `eventi` da Supabase per generare dinamicamente la galleria fotografica Swiper (con `alt` e didascalia) e l'elenco delle sedi con luogo, indirizzo, link alle indicazioni su Google Maps ed eventi ospitati (o «Nessun evento»). Il meteo resta indipendente.

## Schema Evento–Sede

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : ospita

    SEDE {
        int8 id PK
        text nome
        text luogo
        text indirizzo
        text immagine
        text immagine_alt
        float8 latitudine
        float8 longitudine
    }

    EVENTO {
        int8 id PK
        text titolo
        text data
        text orario
        text categoria
        text descrizione
        text immagine
        text immagine_alt
        int8 sede_id FK
    }
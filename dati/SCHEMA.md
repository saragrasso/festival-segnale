# Scheda dati — Segnale

## 1. Entità

- **Evento**: un appuntamento del festival (incontro, laboratorio o mostra).
- **Sede**: un luogo in cui si svolgono gli eventi.

## 2. Campi

### Sede (scheda `sedi` del foglio)

| Campo | Tipo | Esempio |
|---|---|---|
| `id` | numero | `1` |
| `nome` | testo | `Officina Nord — Sede centrale` |
| `indirizzo` | testo | `Corso Duca degli Abruzzi 24, Torino` |

### Evento (scheda `eventi` del foglio)

| Campo | Tipo | Esempio |
|---|---|---|
| `id` | numero | `1` |
| `titolo` | testo | `Lettere in movimento` |
| `data` | testo (data AAAA-MM-GG) | `2026-06-12` |
| `orario` | testo (HH:MM) | `10:00` |
| `categoria` | testo | `Incontro` |
| `descrizione` | testo | `Come cambia un messaggio quando cambiano le lettere? ...` |
| `immagine` | testo (percorso del file) | `assets/lettere-in-movimento.svg` |
| `immagine_alt` | testo | `Lettere geometriche disposte su una griglia` |
| `sede_id` | numero (riferimento a Sede) | `1` |

**Nota sul CSV**: nel CSV pubblicato ogni valore arriva come testo, anche `id` e `sede_id`. Il codice li confronta sempre come testo, altrimenti «1» e `1` sembrerebbero diversi e tutti gli eventi finirebbero con «Sede da definire».

## 3. Chiavi

- **Chiave primaria**: `id` in entrambe le entità. È univoco all'interno dell'entità e stabile (non va cambiato né riutilizzato). Gli id non sono necessariamente consecutivi.
- **Chiave esterna**: `Evento.sede_id`, che fa riferimento a `Sede.id`.

## 4. Relazione

Una sede può ospitare più eventi; ogni evento si svolge in una sola sede. `Evento.sede_id` fa riferimento a `Sede.id`. Nome e indirizzo della sede sono scritti solo nella scheda `sedi`: gli eventi li richiamano tramite `sede_id`.

## 5. Quantità

- 6 eventi
- 3 sedi

## 6. Dove stanno i dati e chi li aggiorna

- I dati stanno in un **foglio Google** («Segnale — dati») con due schede, `eventi` e `sedi`. Ogni scheda è **pubblicata sul web** in formato CSV, con un indirizzo per scheda.
- Chi ha accesso al foglio aggiorna i dati modificando una cella: **non serve Git, non serve fare commit**. Il sito legge il foglio a ogni visita.
- L'aggiornamento non è istantaneo: il CSV pubblicato si aggiorna dopo pochi secondi e il browser può tenerne una copia fino a 5 minuti.
- Pubblicare non è condividere: chiunque abbia l'indirizzo può **leggere** i dati, senza password. Solo chi ha il foglio può **modificarli**. Per questo nel foglio ci sono solo dati che potrebbero stare su un cartellone.
- I file `dati/eventi.json`, `dati/sedi.json`, `dati/eventi.csv` e `dati/sedi.csv` restano nella repository come copia: la pagina non li legge più.

## 7. Che cosa mostra la pagina

La pagina Programma legge i due indirizzi CSV con la libreria Papa Parse e genera una scheda per ogni evento, con immagine, data, orario, categoria, titolo, descrizione e sede (nome preso dalla scheda `sedi`). Mostra un messaggio durante il caricamento, uno quando non ci sono eventi e uno quando un indirizzo non risponde («Il programma non è disponibile. Riprova più tardi.»). Se un evento ha un `sede_id` inesistente, compare comunque con «Sede da definire».

## Schema Evento–Sede

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : ospita

    SEDE {
        number id PK
        string nome
        string indirizzo
    }

    EVENTO {
        number id PK
        string titolo
        string data
        string orario
        string categoria
        string descrizione
        string immagine
        string immagine_alt
        number sede_id FK
    }
```
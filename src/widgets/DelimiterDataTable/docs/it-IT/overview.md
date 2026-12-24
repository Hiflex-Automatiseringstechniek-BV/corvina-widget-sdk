# Delimiter Data Table

Delimiter Data Table mostra lo storico di un tag di testo come una tabella. Ogni testo memorizzato contiene più valori divisi da un separatore, per esempio `Lotto 12;Rosso;250`. Il widget lo divide in colonne e mette davanti la data e l'ora.

Con il separatore `;` e tre colonne di dati, due testi memorizzati diventano:

| Data e ora | Prodotto | Colore | Quantità |
|---|---|---|---|
| 24/12/2026, 10:15:00 | Lotto 12 | Rosso | 250 |
| 24/12/2026, 10:05:00 | Lotto 11 | Blu | 180 |

## Per iniziare

1. Collega **Historical data** al tag di testo. Il suo storico deve essere memorizzato in Corvina.
2. Imposta in **List separator** il carattere che divide i valori.
3. Imposta in **Data columns** il numero di valori di ogni testo.
4. Aggiungi un nome per ogni colonna in **Column Headers**.
5. Scegli il periodo con **Start Date** ed **End Date**.

## Dati

- **Historical data**: il tag di cui si mostra lo storico. Ogni testo memorizzato è una riga.
- **Data columns**: il numero di colonne, senza contare la data e l'ora. I valori in più di un testo non vengono mostrati; quelli mancanti lasciano celle vuote.
- **List separator**: il carattere, o i caratteri, tra i valori. Scrivi `\t` per una tabulazione e `\n` per un a capo. Quando è vuoto, l'intero testo viene mostrato nella prima colonna.
- **Data Time Sort Order**: **Descending** mostra prima la riga più recente, **Ascending** la più vecchia.
- **Max. Samples**: il numero massimo di testi memorizzati da caricare. Il valore predefinito è 1000.

## Nomi delle colonne

- **Timestamp Header**: il nome della colonna con la data e l'ora. Si può tradurre.
- **Column Headers**: fai clic su **Add Header** per ogni colonna di dati e scrivi il suo nome. **✕** toglie un nome, e i nomi successivi si spostano di una colonna a sinistra. Una colonna senza nome appare come *Column 1*, *Column 2*, …

Non si possono aggiungere più nomi delle colonne di dati, quindi imposta prima **Data columns**.

## Periodo

**Start Date** ed **End Date** stabiliscono il periodo mostrato. Quando la dashboard contiene già un widget Data Window, una nuova tabella viene collegata automaticamente a esso, così gli utenti possono scegliere lì il periodo. Puoi anche collegarli ad altri widget o tag.

Quando **End Date** non è successiva a **Start Date**, la tabella mostra i dati fino a ora.

## Aggiornare la tabella

La tabella carica i dati quando si apre la dashboard e quando cambiano il periodo, il tag o **Max. Samples**. I nuovi dati non appaiono da soli.

Per aggiornarla automaticamente, collega **Refresh Trigger** a un tag che cambia quando ci sono nuovi dati, per esempio un contatore. Ogni cambiamento ricarica i dati, da **Start Date** fino a ora, anche quando **End Date** è precedente.

## Messaggi

- **Empty Text**: mostrato quando non ci sono dati nel periodo, quando nessun tag è collegato e durante il primo caricamento dei dati.
- **Error Text**: mostrato in rosso quando non è possibile caricare i dati.

Entrambi si possono tradurre.

## Aspetto

- **Table Style**: lo spessore e il colore dei bordi delle celle. Uno spessore di `0` li toglie.
- **Header Style**: colore di sfondo, colore, dimensione e spessore dei caratteri e allineamento del testo dei nomi delle colonne.
- **Row Style**: le stesse impostazioni per le righe.

Per lo spessore dei caratteri, `400` è normale e `700` è grassetto.

Tutte le colonne hanno la stessa larghezza. Un testo troppo lungo viene tagliato con "…": ferma il mouse sul testo per leggerlo per intero. Quando le righe sono molte la tabella scorre, e i nomi delle colonne restano visibili.

La data e l'ora seguono le impostazioni di lingua del browser dell'utente.

## Risoluzione dei problemi

- **Tutto è nella prima colonna**: **List separator** non è il carattere usato nei testi.
- **Mancano gli ultimi valori**: aumenta **Data columns**.
- **La tabella è vuota**: controlla che il tag abbia dati memorizzati nel periodo scelto.

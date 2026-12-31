# Alarm Count Table

Alarm Count Table mostra quali allarmi si verificano più spesso. Conta gli allarmi che Corvina ha memorizzato in un periodo e li elenca con l'allarme più frequente in alto. Serve per trovare i problemi da affrontare per primi.

| Prima occorrenza | Ultima occorrenza | Conteggio | Gravità | Dispositivo | Allarme | Testo dell'allarme |
|---|---|---|---|---|---|---|
| 24/12/2026, 10:15:00 | 25/12/2026, 11:15:00 | 148 | 6 | Pressa 1 | AL_100 | Arresto di emergenza premuto |
| 24/12/2026, 11:21:40 | 25/12/2026, 12:21:40 | 61 | 4 | Pressa 2 | AL_101 | Temperatura del motore troppo alta |

Nel widget la gravità è un'icona colorata invece di un numero.

## Per iniziare

1. Aggiungi il widget alla dashboard. Trova da solo gli allarmi della tua organizzazione: non serve collegare un tag.
2. Scegli il periodo con **Start Date** ed **End Date**.
3. Se serve, mostra solo una parte degli allarmi con le proprietà della sezione **Filter**.
4. Scegli in **Columns** quali colonne vuoi vedere.

## Leggere la tabella

- Ogni riga è un allarme di un dispositivo. Lo stesso allarme su due dispositivi dà due righe, anche quando la colonna Dispositivo è nascosta.
- Quando due allarmi hanno lo stesso conteggio, viene prima quello che si è verificato per ultimo.
- La prima e l'ultima occorrenza sono quelle all'interno del periodo scelto.
- La gravità è quella dell'ultima occorrenza. Ferma il mouse sull'icona per vedere il numero.
- Quando le righe sono molte la tabella scorre, e i nomi delle colonne restano visibili.

La data e l'ora seguono le impostazioni della lingua del browser dell'utente.

## Colonne

**Columns** elenca tutte le colonne. Togli la spunta da una casella per nascondere una colonna, e usa ▲ e ▼ per cambiare l'ordine. La colonna in cima all'elenco è la prima a sinistra. Almeno una colonna resta sempre visibile.

## Periodo

**Start Date** ed **End Date** stabiliscono il periodo in cui vengono contati gli allarmi. Quando la dashboard contiene già un widget Data Window, una nuova tabella viene collegata automaticamente a esso, così gli utenti possono scegliere lì il periodo. Puoi anche collegarli ad altri widget o tag.

Senza un collegamento le date sono fisse: una nuova tabella parte con le 24 ore precedenti al momento in cui è stata aggiunta. Quando **End Date** non è successiva a **Start Date**, la tabella conta gli allarmi fino a ora.

## Filtri

- **Alarm Name**, **Device Name** e **Description**: mostrano solo gli allarmi che contengono questo testo. **Description** cerca nel testo dell'allarme.
- **Severity**: mostra tutti gli allarmi, o solo quelli con gravità bassa (0–2), media (3–4) o alta (5–6).

Maiuscole e minuscole non fanno differenza. Un `*` sta per qualsiasi carattere: `motore*alta` trova "Temperatura del motore troppo alta". Un filtro vuoto mostra tutti gli allarmi. Quando usi più filtri, un allarme deve soddisfarli tutti.

Puoi collegare i filtri a dei tag, così gli utenti possono cambiarli nella dashboard. Per **Severity** il tag deve contenere `all`, `low`, `medium` o `high`.

## Numero massimo di allarmi

**Maximum Alarms** è il numero massimo di allarmi da caricare e contare, da 1 a 10000. Il valore predefinito è 5000. Non stabilisce il numero di righe: 5000 allarmi possono dare una tabella di 40 righe.

Quando gli allarmi sono di più, vengono contati solo i più recenti e un messaggio appare sopra l'elenco. I conteggi sono allora troppo bassi, e la prima occorrenza può essere successiva a quella reale. Per contare tutti gli allarmi:

- scegli un periodo più breve;
- aumenta **Maximum Alarms**, anche se il caricamento richiede allora più tempo;
- filtra con **Alarm Name** o **Severity**. Filtrare con **Device Name** o **Description** non aiuta, perché la tabella lo fa dopo il caricamento.

## Aggiornare la tabella

La tabella carica gli allarmi quando si apre la dashboard e quando cambiano il periodo, un filtro o **Maximum Alarms**. I nuovi allarmi non appaiono da soli.

Per aggiornarla automaticamente, collega **Refresh Trigger** a un tag che cambia regolarmente o quando c'è un nuovo allarme, per esempio un contatore. Ogni cambiamento conta di nuovo gli allarmi, da **Start Date** fino a ora, anche quando **End Date** è precedente.

## Icona della gravità

**Icon** è l'icona nella colonna Gravità. Il suo colore mostra quanto è grave l'allarme:

| Gravità | Proprietà | Colore predefinito |
|---|---|---|
| 0 | **Severity 0 Color** | Verde |
| 1–2 | **Low Color** | Giallo |
| 3–4 | **Medium Color** | Arancione |
| 5–6 | **High Color** | Rosso |

L'icona cresce con il **Font Size** delle righe. Un allarme senza gravità non ha un'icona.

## Aspetto

- **Table Style**: lo spessore e il colore delle linee orizzontali. Un **Border Size** di `0` le toglie.
- **Header Style**: colore di sfondo, colore, dimensione e spessore dei caratteri e allineamento del testo dei nomi delle colonne.
- **Row Style**: le stesse impostazioni per le righe. Le usano anche i messaggi della tabella, che però sono sempre centrati.

Le dimensioni sono in pixel. Per lo spessore, `400` è normale e `700` è grassetto.

## Risoluzione dei problemi

- **"Nessun allarme in questo periodo"**: controlla il periodo e i filtri.
- **"Impossibile caricare gli allarmi"**: Corvina non ha restituito gli allarmi. Riprova più tardi, e controlla che la tua organizzazione abbia ancora crediti IoT.
- **"Non tutti gli allarmi sono conteggiati: scegliere un periodo più breve"**: ci sono più allarmi di **Maximum Alarms**. Vedi *Numero massimo di allarmi*.
- **Lo stesso allarme appare due volte**: proviene da due dispositivi, o il suo testo è diverso. Mostra le colonne Dispositivo e Testo dell'allarme per vedere la differenza.

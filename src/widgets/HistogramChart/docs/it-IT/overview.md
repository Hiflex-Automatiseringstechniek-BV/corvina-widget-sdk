# Histogram Chart

Histogram Chart mostra come sono distribuiti i valori memorizzati di un tag numerico. Divide i valori in intervalli e disegna una barra per ogni intervallo: più la barra è alta, più campioni contiene. Serve per vedere quali valori sono normali per una macchina, quanto variano e se ce ne sono di insoliti.

Per esempio, una barra sopra 20 – 25 con un'altezza di 320 significa che 320 campioni memorizzati hanno un valore in quell'intervallo.

## Per iniziare

1. Collega **Tag** a un tag numerico. Il suo storico deve essere memorizzato in Corvina.
2. Scegli il periodo con **Start Date** ed **End Date**.
3. Scrivi in **Horizontal Axis Title** che cosa viene misurato, per esempio *Temperatura (°C)*.
4. Se serve, cambia **Bins** per avere più o meno barre.

## Leggere il grafico

- L'asse orizzontale mostra i valori del tag, l'asse verticale il numero di campioni.
- Ferma il mouse su una barra per vedere il suo intervallo e il numero di campioni.
- Trascina il mouse su una parte del grafico per ingrandirla. Fai doppio clic sul grafico per vederlo di nuovo per intero.

Il grafico conta i campioni, non il tempo. Quando un tag viene memorizzato solo se cambia, un valore rimasto uguale per un'ora può contare come un solo campione.

## Periodo

**Start Date** ed **End Date** stabiliscono il periodo mostrato. Quando la dashboard contiene già un widget Data Window, un nuovo grafico viene collegato automaticamente a esso, così gli utenti possono scegliere lì il periodo. Puoi anche collegarli ad altri widget o tag.

Senza un collegamento le date sono fisse: un nuovo grafico parte con l'ora precedente al momento in cui è stato aggiunto.

## Impostazioni dei dati

- **Bins**: il numero massimo di barre, da 1 a 100. Il grafico sceglie intervalli con numeri tondi, come 20 – 25, quindi spesso mostra meno barre di questo numero.
- **Maximum Samples**: il numero massimo di campioni memorizzati da caricare. Il valore predefinito è 1000. Quando il periodo contiene più campioni, non vengono contati tutti: aumenta questo numero o scegli un periodo più breve.

## Aggiornare il grafico

Il grafico carica i dati quando si apre la dashboard e quando cambiano il periodo, il tag o **Maximum Samples**. I nuovi dati non appaiono da soli.

Per aggiornarlo automaticamente, collega **Refresh Trigger** a un tag che cambia quando ci sono nuovi dati, per esempio un contatore. Ogni cambiamento ricarica i dati, da **Start Date** fino a ora, anche quando **End Date** è precedente.

## Titoli degli assi

**Horizontal Axis Title** e **Vertical Axis Title** sono i testi accanto agli assi. Si possono tradurre. Lasciane uno vuoto per non mostrare il titolo.

## Aspetto

- **Bar Color**: il colore delle barre.
- **Chart Background Color**: il colore dietro le barre. L'area intorno, con i testi degli assi, mostra lo sfondo del widget.

## Caratteri

Le impostazioni valgono per entrambi gli assi. I titoli e i numeri lungo gli assi si impostano separatamente:

- **Axis Title Font Size**, **Axis Title Font Weight** e **Axis Title Font Color**: i titoli.
- **Axis Label Font Size**, **Axis Label Font Weight** e **Axis Label Font Color**: i numeri lungo gli assi.

Le dimensioni sono in pixel. Per lo spessore, `400` è normale e `700` è grassetto. Testi più grandi lasciano meno spazio alle barre. Con uno sfondo scuro del widget, scegli colori chiari.

## Risoluzione dei problemi

- **"Link a numeric tag to display its history"**: collega **Tag** a un tag.
- **"No numeric historical data in the selected time window"**: controlla che il tag abbia numeri memorizzati nel periodo scelto. Il messaggio appare brevemente anche durante il primo caricamento dei dati.
- **"The end date must be after the start date."**: correggi **Start Date** o **End Date**.
- **Tutti i campioni sono in una o due barre**: aumenta **Bins**. Anche pochi valori lontani dagli altri rendono più larghi gli intervalli.

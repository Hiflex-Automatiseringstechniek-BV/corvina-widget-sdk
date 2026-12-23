# Progress Bar

Progress Bar mostra un valore come una barra che si riempie tra un minimo e un massimo. Usala per il livello di un serbatoio, l'avanzamento di un lotto, il carico di un motore o qualsiasi valore con un intervallo noto.

## Valore e intervallo

- **Value**: il valore mostrato dalla barra. Collegalo a un tag o a una formula, oppure scrivi un numero fisso.
- **Min** e **Max**: l'intervallo della barra. A **Min** la barra è vuota, a **Max** è piena. Entrambi possono essere collegati a un tag, per esempio un setpoint.

Un valore sotto **Min** mostra la barra vuota, un valore sopra **Max** la barra piena. La barra è vuota anche quando il valore manca o non è un numero (per esempio un tag che non ha ancora ricevuto dati), oppure quando **Max** non è maggiore di **Min**.

## Direzione

- **Bar Orientation**: **Horizontal** riempie da sinistra a destra, **Vertical** dal basso verso l'alto.
- **Reverse**: riempie dall'estremità opposta: da destra a sinistra in orizzontale, dall'alto verso il basso in verticale.

## Aspetto

- **Bar Fill Color**: il colore della parte piena.
- **Bar Background Color**: il colore della parte vuota.
- **Bar End Type**: **Round** dà alla barra estremità arrotondate, **Square** estremità dritte.
- **Bar Animation Speed**: la velocità con cui la barra raggiunge un nuovo valore: **Off**, **Fast** (0,25 s), **Medium** (0,5 s) o **Slow** (1 s).

Entrambi i colori possono essere collegati a un tag o a una formula, per esempio per far diventare rossa la barra quando il valore è troppo alto.

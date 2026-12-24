# Gauge Card

Gauge Card mostra un valore come un arco che si riempie tra un minimo e un massimo, su una scheda con gli angoli arrotondati. Il valore è scritto al centro, con un'etichetta sotto e, se vuoi, un'icona sopra. Usalo per una potenza, una velocità, una temperatura o qualsiasi valore con un intervallo noto.

## Valore e intervallo

- **Value**: il valore mostrato dall'indicatore. Collegalo a un tag o a una formula, oppure scrivi un numero fisso.
- **Label**: il testo sotto il valore, per esempio l'unità di misura (*kW*, *°C*) o un nome (*Pompa 1*). Si può tradurre o collegare a un tag.
- **Min** e **Max**: l'intervallo dell'indicatore. A **Min** l'arco è vuoto, a **Max** è pieno. Entrambi possono essere collegati a un tag.

Un valore sotto **Min** mostra l'arco vuoto, un valore sopra **Max** l'arco pieno: il numero al centro resta quello reale. L'arco è vuoto anche quando **Max** non è maggiore di **Min**.

Quando il valore manca o non è un numero, per esempio un tag che non ha ancora ricevuto dati, l'indicatore mostra `---` e l'arco vuoto.

## Formato numerico

**Numeric Format** definisce i decimali e i simboli del numero. `0` è una cifra sempre mostrata, `#` una cifra mostrata solo quando serve.

| Formato | 1234.5 diventa | 7 diventa |
|---|---|---|
| `0` | 1235 | 7 |
| `#.##` | 1234.5 | 7 |
| `0.00` | 1234.50 | 7.00 |
| `0,0` | 1234,5 | 7,0 |
| `#,##0.00` | 1,234.50 | 7.00 |
| `#.##0,00` | 1.234,50 | 7,00 |

## Forma dell'arco

**Start Angle** e **Stop Angle** stabiliscono dove l'arco inizia e finisce, in gradi: `0` è in alto, `90` a destra, `-90` a sinistra, `180` in basso.

| Forma | Start Angle | Stop Angle |
|---|---|---|
| Aperto in basso (predefinito) | `-135` | `135` |
| Semicerchio | `-90` | `90` |
| Cerchio completo | `0` | `360` |

L'arco si riempie dall'angolo iniziale a quello finale: in senso orario, oppure antiorario quando **Stop Angle** è minore di **Start Angle**. **Reverse** lo riempie invece a partire dall'angolo finale.

## Aspetto dell'arco

- **Arc Fill Color** e **Arc Fill Width**: il colore e lo spessore della parte piena.
- **Arc Background Color** e **Arc Background Width**: il colore e lo spessore dell'arco di sfondo. Rendilo più sottile della parte piena per mettere in risalto il valore.
- **Arc Animation Speed**: la velocità con cui l'arco raggiunge un nuovo valore: **Off**, **Fast** (0,25 s), **Medium** (0,5 s) o **Slow** (1 s).
- **Arc End Type**: **Round** dà all'arco estremità arrotondate, **Square** estremità dritte.

I colori possono essere collegati a un tag o a una formula, per esempio per far diventare rosso l'arco quando il valore è troppo alto.

## Icona

- **Show Icon**: mostra l'icona sopra il valore. Il valore e l'etichetta si spostano un po' più in basso per farle posto.
- **Icon**: l'icona da mostrare.
- **Icon Size** e **Icon Color**: la sua dimensione e il suo colore.

## Caratteri

Dimensione, spessore e colore si possono impostare separatamente per il valore (**Value Font Size**, **Value Font Weight**, **Value Font Color**) e per l'etichetta (**Label Font Size**, **Label Font Weight**, **Label Font Color**). Per lo spessore, `400` è normale e `700` è grassetto.

Testi, icona e arco si ingrandiscono e si riducono con il widget. Un numero o un'etichetta lunghi non vengono rimpiccioliti: se toccano l'arco, riduci la dimensione dei caratteri o usa meno decimali.

## Scheda

- **Card Color**: il colore della scheda dietro l'indicatore.
- **Card Corner Radius**: quanto sono arrotondati gli angoli della scheda. `0` dà angoli retti.

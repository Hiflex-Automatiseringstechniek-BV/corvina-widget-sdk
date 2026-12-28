# Bar Card

Bar Card mostra un valore come una barra orizzontale che si riempie tra un minimo e un massimo, su una scheda con gli angoli arrotondati. Sopra la barra sono scritti una descrizione e il valore con la sua unità di misura. Usalo per un livello, una temperatura, un carico o qualsiasi valore con un intervallo noto.

## Valore e intervallo

- **Value**: il valore mostrato dalla scheda. Collegalo a un tag o a una formula, oppure scrivi un numero fisso.
- **Unit**: il testo dopo il valore, per esempio *°C* o *pz*. Si può tradurre o collegare a un tag.
- **Min** e **Max**: l'intervallo della barra. A **Min** la barra è vuota, a **Max** è piena. Entrambi possono essere collegati a un tag.
- **Description**: il testo che dice che cos'è il valore, per esempio *Temperatura dell'acqua*. Si può tradurre o collegare a un tag.

Un valore sotto **Min** mostra la barra vuota, un valore sopra **Max** la barra piena: il numero resta quello reale. La barra è vuota anche quando **Max** non è maggiore di **Min**.

Quando il valore manca o non è un numero, per esempio un tag che non ha ancora ricevuto dati, la scheda mostra `---` e la barra vuota.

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

## Aspetto della barra

- **Reverse**: riempie la barra da destra a sinistra. Si può collegare a un tag.
- **Bar Fill Color**: il colore della parte piena.
- **Bar Background Color**: il colore della barra di sfondo.
- **Bar Height**: lo spessore della barra, in pixel.
- **Bar Animation Speed**: la velocità con cui la barra raggiunge un nuovo valore: **Off**, **Fast** (0,25 s), **Medium** (0,5 s) o **Slow** (1 s).
- **Bar End Type**: **Round** dà alla barra estremità arrotondate, **Square** estremità dritte.

I colori possono essere collegati a un tag o a una formula, per esempio per far diventare rossa la barra quando il valore è troppo alto.

## Caratteri

Dimensione e spessore si possono impostare separatamente per il valore con la sua unità (**Value Font Size**, **Value Font Weight**) e per la descrizione (**Description Font Size**, **Description Font Weight**). Le dimensioni sono in pixel. Per lo spessore, `400` è normale e `700` è grassetto. **Font Color** è il colore di tutti i testi.

## Scheda

- **Card Color**: il colore della scheda dietro i testi e la barra.
- **Card Corner Radius**: quanto sono arrotondati gli angoli della scheda, in pixel. `0` dà angoli retti.

## Spazio per i testi

Su una scheda larga almeno 250 pixel, la descrizione è a sinistra e il valore a destra. Su una scheda più stretta, la descrizione è sopra il valore.

I testi non si ingrandiscono e non si riducono con la scheda. Una descrizione troppo lunga viene tagliata con "…": ferma il mouse sul testo per leggerla per intero. Un numero lungo non viene tagliato e può uscire dalla scheda: usa un **Value Font Size** più piccolo, meno decimali o una scheda più larga. Quando la scheda è troppo bassa per il suo contenuto, rendila più alta o riduci la dimensione dei caratteri.

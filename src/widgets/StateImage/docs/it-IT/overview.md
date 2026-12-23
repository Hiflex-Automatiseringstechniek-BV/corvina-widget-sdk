# State Image

State Image mostra un'immagine scelta da un elenco di immagini tue. **Value** decide quale. Collegalo a un tag o a una formula per mostrare lo stato di una macchina con delle immagini: un motore fermo, in marcia o in allarme, una valvola aperta o chiusa, il livello di un serbatoio a gradini.

## Immagini

In **Images** fai clic su **Aggiungi immagini** per caricare uno o più file (PNG, JPEG, GIF, WebP o SVG, fino a 2 MB ciascuno). Le immagini sono salvate con la dashboard. Le immagini si possono caricare solo quando lo storage degli asset è abilitato per l'organizzazione.

Ogni immagine dell'elenco ha:

- il suo **numero**, contato da 0 e mostrato nell'etichetta del campo (*Immagine 0*, *Immagine 1*, …), con cui **Value** la sceglie;
- un **nome**, preso dal nome del file. Modificalo nel campo di testo: **Value** può scegliere l'immagine con questo nome;
- **☆** per impostarla come [immagine di riserva](#immagine-di-riserva), mostrata quando **Value** non corrisponde a nessuna immagine. L'immagine impostata mostra **★**;
- **↑** per spostarla su di un posto, il che cambia il suo numero e quello dell'immagine sopra;
- **✕** per toglierla dall'elenco.

Ogni modifica si può annullare nell'editor.

## Valore

**Value** sceglie l'immagine in uno di questi modi:

| Valore | Immagine mostrata | Esempio |
|---|---|---|
| Un numero | L'immagine con quel numero, contato da 0 | `0` la prima immagine, `2` la terza |
| `true` o `false` (maiuscole o minuscole), o un tag booleano | `false` la prima immagine, `true` la seconda | Un ingresso digitale: spento e acceso |
| Qualsiasi altro testo | La prima immagine con quel nome (maiuscole o minuscole) | `Marcia` |
| Vuoto | La prima immagine | |

Di un numero con decimali si usa la parte intera: `1.8` mostra l'immagine `1`. Poiché i numeri scelgono sempre per posizione, un'immagine chiamata solo con un numero, per esempio `2`, non si può scegliere per nome: dalle un nome con delle lettere.

Quando nessuna immagine corrisponde, per esempio `5` in un elenco di tre immagini o un nome che non è nell'elenco, State Image mostra l'immagine di riserva. Senza un'immagine di riserva, mostra il testo *Nessuna immagine per "…"*.

### Immagine di riserva

Segna un'immagine con **☆** nell'elenco per farne l'immagine di riserva: per esempio un'immagine *Stato sconosciuto* o *Nessuna comunicazione*. Viene mostrata ogni volta che **Value** non corrisponde a nessuna immagine, e si può comunque scegliere con il suo numero o il suo nome.

Solo un'immagine può essere quella di riserva: segnarne un'altra sposta il segno su quella. Fai clic su **★** sull'immagine segnata per togliere il segno.

### Esempi

- **Stato del motore** (tag intero: 0 fermo, 1 in marcia, 2 allarme): aggiungi tre immagini in quest'ordine.
- **Valvola** (tag booleano): aggiungi prima l'immagine *chiusa* e poi quella *aperta*.
- **Stato come testo** (tag stringa con valori come `Fermo`, `Riempimento`, `Svuotamento`): dai alle immagini esattamente gli stessi nomi dei valori.

## Fill Color

**Fill Color** ricolora parti delle immagini SVG, così un unico disegno può mostrare stati diversi con il colore, per esempio verde in marcia e rosso in allarme. Collegalo a una formula o a un tag che fornisce un colore.

Cambia gli elementi dell'SVG il cui `id` è `bgColor` seguito da cifre: `bgColor00`, `bgColor01`, `bgColor1`, … (maiuscole o minuscole). Gli elementi con un altro id mantengono i loro colori. Su un gruppo (`<g>`) cambia solo il riempimento del gruppo stesso: le forme al suo interno con un riempimento proprio lo mantengono, quindi metti l'id direttamente sulle forme.

Gli altri formati di immagine (PNG, JPEG, GIF, WebP) non vengono ricolorati.

## Lampeggio

**Blink** fa lampeggiare l'immagine: visibile, poi nascosta, come una spia di allarme. Usalo per attirare l'attenzione, per esempio su un allarme o un guasto.

Collegalo a un tag booleano o a una formula, così lampeggia solo quando serve:

- **Lampeggia**: true, un numero diverso da 0, o il testo `true` oppure `on`.
- **Non lampeggia**: false, 0 o vuoto.

**Blink Speed** stabilisce la velocità del lampeggio:

- **Slow**: un lampeggio ogni 2 secondi.
- **Medium**: un lampeggio al secondo.
- **Fast**: due lampeggi al secondo.

Blink funziona insieme a **Value**: per esempio, Value mostra l'immagine *allarme* e Blink, collegato allo stesso tag di allarme, la fa lampeggiare. Il lampeggio si vede anche nell'editor.

## Aspetto

**Image fit** stabilisce come l'immagine riempie il widget:

- **Contain**: l'immagine è mostrata per intero, con spazio vuoto quando le proporzioni sono diverse.
- **Cover**: l'immagine riempie il widget e viene ritagliata.
- **Fill**: l'immagine viene deformata fino alle dimensioni del widget.

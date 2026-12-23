# Image Button

Image Button è un pulsante acceso/spento disegnato con due immagini a tua scelta: una per lo stato **spento** e una per lo stato **acceso**. Usalo per avviare e fermare una pompa, aprire e chiudere una valvola, o mostrare lo stato di un dispositivo con le tue immagini.

## Immagini

In **Images** scegli un'**Immagine spenta** e un'**Immagine accesa** (PNG, JPEG, GIF, WebP o SVG, fino a 2 MB). Le immagini sono salvate con la dashboard. **Sostituisci** inserisce un'altra immagine, il pulsante **✕** la rimuove.

Senza un'immagine tua, il pulsante mostra un'immagine predefinita per quello stato. L'immagine predefinita viene mostrata anche quando un'immagine non può essere caricata.

Le immagini si possono caricare solo quando lo storage degli asset è abilitato per l'organizzazione.

## Valore

**Value** decide quale immagine viene mostrata:

- **Immagine spenta**: 0, false o vuoto.
- **Immagine accesa**: qualsiasi altro numero, true o il testo `on`.

Collega **Value** a un tag booleano o numerico:

- **Tag in lettura/scrittura**: un clic commuta il tag tra 0 e 1. Funziona anche la tastiera: seleziona il pulsante con Tab e premi Invio o la barra spaziatrice.
- **Tag in sola lettura**: il pulsante mostra solo lo stato del tag e non si può cliccare.

Senza un tag, un clic commuta il valore del widget stesso, che altri widget possono leggere.

Nell'editor il pulsante non fa nulla: provalo nella visualizzazione della dashboard.

## Tooltip

**Tooltip** è il testo mostrato quando il mouse si ferma sul pulsante, per esempio *Pompa 1*. Lascialo vuoto per non avere un tooltip. Si può tradurre in ogni lingua della dashboard con l'icona di traduzione della proprietà.

## Aspetto

**Image fit** stabilisce come l'immagine riempie il pulsante:

- **Contain**: l'immagine è mostrata per intero, con spazio vuoto quando le proporzioni sono diverse.
- **Cover**: l'immagine riempie il pulsante e viene ritagliata.
- **Fill**: l'immagine viene deformata fino alle dimensioni del pulsante.

## Permessi

Con **Enable user permissions** scegli i gruppi di utenti che vedono il pulsante (**Visible for groups**) e quelli che possono usarlo (**Enabled for groups**). Un pulsante disabilitato appare attenuato e non si può cliccare.

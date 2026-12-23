<template>
  <div class="si-images">
    <div v-if="storageEnabled === false" class="si-message">{{ i18n.t( "storageDisabled" ) }}</div>
    <!-- Same markup and classes as the text fields of the properties panel (Vuetify), so they look the same.
         The label of each field is the number of the image, the one Value chooses it by -->
    <div v-for="( image, i ) in images" :key="image.asset" class="prop-control si-field" :data-qa="'prop-control-images-' + i">
      <div style="display: flex; width: 100%; align-content: stretch;">
        <div class="v-input prop-input-text v-input--hide-details v-input--is-label-active v-input--is-dirty v-input--dense theme--light v-text-field v-text-field--is-booted">
          <div class="v-input__control">
            <div class="v-input__slot">
              <div class="v-text-field__slot">
                <label class="v-label v-label--active theme--light" style="left: 0px; right: auto; position: absolute;">{{ i18n.t( "image", { index: i } ) }}</label>
                <img v-if="sources[ image.asset ]" class="si-thumb" :src="imageSource( image )" :alt="image.title">
                <span v-else class="si-thumb"></span>
                <input type="text" spellcheck="false" autocomplete="off" :value="image.title" :placeholder="i18n.t( 'titlePlaceholder' )" :disabled="busy" @change="rename( i, $event.target.value )">
              </div>
              <div class="v-input__append-inner si-actions">
                <button
                  type="button"
                  class="si-fallback"
                  :class="{ active: image.fallback }"
                  :title="i18n.t( image.fallback ? 'fallbackOn' : 'fallbackOff' )"
                  :aria-pressed="image.fallback ? 'true' : 'false'"
                  :disabled="busy"
                  @click="toggleFallback( i )"
                >{{ image.fallback ? "\u2605" : "\u2606" }}</button>
                <button type="button" class="si-action" :title="i18n.t( 'moveUp' )" :disabled="busy || i == 0" @click="move( i, -1 )">&#8593;</button>
                <button type="button" class="si-clear" :title="i18n.t( 'remove' )" :disabled="busy" @click="remove( i )">&#10005;</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- Empty list: says what to do. Not with the storage message, which already says why nothing can be added -->
    <!-- prop-control: the indent of the properties panel, like the image fields above -->
    <div v-if="!images.length && storageEnabled !== false" class="prop-control si-empty">{{ i18n.t( "empty" ) }}</div>
    <input ref="files" class="si-file" type="file" multiple :accept="accept" @change="onFilesSelected">
    <!-- prop-control: the indent of the properties panel, like the fields and the hint above -->
    <div class="prop-control">
      <button type="button" class="si-action add" :disabled="busy || storageEnabled === false" @click="$refs.files.click()">
        {{ busy ? i18n.t( "uploading", { done: uploaded, total: toUpload } ) : i18n.t( "add" ) }}
      </button>
    </div>
    <div v-if="message" class="si-message">{{ message }}</div>
  </div>
</template>

<script>
import { projectStore, useCorvinaI18n } from "corvina";
import { applySvgFillColor, isSvgImage, normalizeImages } from "./defs";
import { IMAGE_ACCEPT, MAX_IMAGE_SIZE, isAssetStorageEnabled } from "../../utils/imageAssets";

const i18n = useCorvinaI18n({
  "en-US": {
    "add": "Add images", "uploading": "Uploading {done}/{total}...", "remove": "Remove", "moveUp": "Move up",
    "image": "Image {index}",
    "empty": "No images selected",
    "fallbackOff": "Use as fallback image, shown when the value matches no image", "fallbackOn": "Fallback image: click to unmark",
    "titlePlaceholder": "Title", "storageDisabled": "The asset storage is not enabled for this organization: images cannot be uploaded.",
    "rejected": "Not added (PNG, JPEG, GIF, WebP or SVG up to {size} MB): {names}", "failed": "Upload failed: {names}"
  },
  "it-IT": {
    "add": "Aggiungi immagini", "uploading": "Caricamento {done}/{total}...", "remove": "Rimuovi", "moveUp": "Sposta su",
    "image": "Immagine {index}",
    "empty": "Nessuna immagine selezionata",
    "fallbackOff": "Usa come immagine di riserva, mostrata quando il valore non corrisponde a nessuna immagine", "fallbackOn": "Immagine di riserva: clicca per togliere",
    "titlePlaceholder": "Titolo", "storageDisabled": "Lo storage degli asset non è abilitato per questa organizzazione: non è possibile caricare immagini.",
    "rejected": "Non aggiunte (PNG, JPEG, GIF, WebP o SVG fino a {size} MB): {names}", "failed": "Caricamento non riuscito: {names}"
  }
});

/*
 * Editor of the `images` property of StateImage: the upload is done by the widget (uploadImages),
 * the other changes write a new list with setWidgetValue (recorded for undo, saves the dashboard).
 * The widget keeps the asset references in sync with the list (StateImage.setPropertyValue).
 */
export default {
  name: "StateImageImagesPropControl",
  props: [ "wgt", "propName", "prop", "display" ],
  data: function() {
    return {
      i18n: i18n,
      accept: IMAGE_ACCEPT,
      storageEnabled: null,
      busy: false,
      uploaded: 0,
      toUpload: 0,
      message: ""
    };
  },
  computed: {
    images() {
      return normalizeImages( this.prop );
    },
    sources() {
      return this.wgt.imageSources || {};
    },
    fillColor() {
      return this.wgt.getPropertyValue( "fillColor" ) || "#000000";
    }
  },
  mounted() {
    isAssetStorageEnabled().then( enabled => { this.storageEnabled = enabled; } );
  },
  methods: {
    imageSource( image ) {
      const source = this.sources[ image.asset ] || "";
      return isSvgImage( image ) ? applySvgFillColor( source, this.fillColor ) : source;
    },
    write( images ) {
      // A new array every time: undo keeps the previous one
      projectStore.setWidgetValue( { wgtId: this.wgt.id, prop: this.propName, value: images, record: true } );
    },
    rename( index, title ) {
      this.write( this.images.map( ( image, i ) => ( i == index ? Object.assign( {}, image, { title: title.trim() } ) : image ) ) );
    },
    // One fallback image at most: marking an image unmarks the others; clicking the marked one unmarks it
    toggleFallback( index ) {
      const mark = !this.images[ index ].fallback;
      this.write( this.images.map( ( image, i ) => {
        const item = { asset: image.asset, title: image.title, type: image.type };
        if ( mark && i == index ) item.fallback = true;
        return item;
      } ) );
    },
    move( index, offset ) {
      const images = this.images.slice();
      const image = images.splice( index, 1 )[ 0 ];
      images.splice( index + offset, 0, image );
      this.write( images );
    },
    // The image leaves the gallery: its file stays in the storage (undo can bring it back)
    remove( index ) {
      this.write( this.images.filter( ( image, i ) => i != index ) );
    },
    onFilesSelected( event ) {
      const files = Array.from( event.target.files || [] );
      event.target.value = "";  // the same files can be chosen again
      if ( files.length ) this.addFiles( files );
    },
    addFiles( files ) {
      this.message = "";
      this.busy = true;
      this.uploaded = 0;
      this.toUpload = files.length;
      return isAssetStorageEnabled()
        .then( enabled => {
          this.storageEnabled = enabled;
          if ( !enabled ) return;
          return this.wgt.uploadImages( files, ( done, total ) => { this.uploaded = done; this.toUpload = total; } )
            .then( result => {
              const messages = [];
              if ( result.rejected.length ) messages.push( i18n.t( "rejected", { size: MAX_IMAGE_SIZE / ( 1024 * 1024 ), names: result.rejected.join( ", " ) } ) );
              if ( result.failed.length ) messages.push( i18n.t( "failed", { names: result.failed.join( ", " ) } ) );
              this.message = messages.join( " " );
            } );
        } )
        .finally( () => { this.busy = false; } );
    }
  }
};
</script>

<style scoped>
/* Only what the Vuetify classes do not give: thumbnail, the buttons at the end of the field (as in ImageButtonImagesPropControl) */
.si-images { display: flex; flex-direction: column; gap: 8px; }
.si-thumb { width: 32px; height: 24px; object-fit: contain; border-radius: 2px; background: rgba(127, 127, 127, .2); flex: none; margin-right: 8px; align-self: center; }
.si-actions { display: flex; align-items: center; gap: 2px; margin-top: 0; align-self: center; }
.si-action { padding: 0 6px; height: 24px; border: none; border-radius: 4px; background: transparent; color: var(--v-primary-base, #1976d2); font: inherit; font-size: 12px; font-weight: 500; letter-spacing: .5px; text-transform: uppercase; cursor: pointer; }
.si-action:hover:not(:disabled) { background: rgba(127, 127, 127, .15); }
.si-clear { width: 22px; height: 22px; padding: 0; border: none; background: transparent; color: inherit; opacity: .6; cursor: pointer; }
.si-clear:hover:not(:disabled) { opacity: 1; }
.si-fallback { width: 22px; height: 22px; padding: 0; border: none; background: transparent; color: inherit; font-size: 16px; line-height: 1; opacity: .5; cursor: pointer; }
.si-fallback:hover:not(:disabled) { opacity: 1; }
.si-fallback.active { color: var(--v-primary-base, #1976d2); opacity: 1; }
.si-fallback:disabled { opacity: .35; cursor: default; }
.si-action:disabled, .si-clear:disabled { opacity: .35; cursor: default; }
.si-file { display: none; }
.si-message { color: #d32f2f; font-size: 12px; }
/* Like the hint text of the Vuetify fields: small and muted */
.si-empty { font-size: 12px; line-height: 1.4; opacity: .6; }
.add { align-self: flex-start; }
</style>

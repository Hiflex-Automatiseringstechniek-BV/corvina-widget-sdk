<template>
  <div :style="widgetStyle">
    <div
      class="image-button"
      :class="{ interactive: interactive, blocked: blocked }"
      role="button"
      :tabindex="interactive ? 0 : -1"
      :aria-pressed="pressed ? 'true' : 'false'"
      :aria-disabled="interactive ? 'false' : 'true'"
      :aria-label="label"
      :title="tooltip"
      @click="wgt.click()"
      @keydown.enter.prevent="wgt.click()"
      @keydown.space.prevent="wgt.click()"
    >
      <!-- The button carries the label: the image itself is decorative for screen readers -->
      <img v-if="source" class="image" :src="source" alt="" draggable="false" :style="{ objectFit: fit }">
      <span v-else class="placeholder">{{ placeholder }}</span>
    </div>
  </div>
</template>

<script>
import { useCorvinaI18n } from "corvina";
import { toBoolean } from "./defs";
import { defaultImage } from "./defaultImages";

const i18n = useCorvinaI18n({
  "en-US": { "loading": "Loading...", "on": "On", "off": "Off" },
  "it-IT": { "loading": "Caricamento...", "on": "Acceso", "off": "Spento" }
});

export default {
  name: "ImageButton",
  props: ["wgt"],
  computed: {
    // Position, size, borders and background of the widget box
    widgetStyle() {
      return this.wgt.getStyles();
    },
    pressed() {
      return toBoolean( this.wgt.getPropertyValue( "value" ) );
    },
    images() {
      return this.wgt.getPropertyValue( "images" ) || {};
    },
    // Each state has its own image: the one chosen by the user, or the default one
    custom() {
      return this.pressed ? this.images.on : this.images.off;
    },
    source() {
      if ( this.custom ) {
        const loaded = this.wgt.imageSources[ this.custom.asset ];
        if ( loaded ) return loaded;
        // The chosen image could not be downloaded: the default one keeps the button usable
        if ( !this.wgt.failedImages[ this.custom.asset ] ) return "";
      }
      return defaultImage( this.pressed ? "on" : "off" );
    },
    // Read by screen readers: the title of the image shown, or the state
    label() {
      return ( this.custom && this.custom.title ) || i18n.t( this.pressed ? "on" : "off" );
    },
    // Shown by the browser on hover; null removes the attribute when the text is empty
    tooltip() {
      const text = this.wgt.getPropertyValue( "tooltip" );
      return text ? String( text ) : null;
    },
    placeholder() {
      return i18n.t( "loading" );
    },
    fit() {
      return this.wgt.getPropertyValue( "fit" ) || "contain";
    },
    interactive() {
      return this.wgt.isInteractive() && this.wgt.canWrite();
    },
    // At runtime, a button that cannot be used looks dimmed (not in the editor)
    blocked() {
      return this.wgt.isBlocked();
    }
  }
};
</script>

<style scoped>
.image-button { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; overflow: hidden; user-select: none; -webkit-user-select: none; }
.image-button.interactive { cursor: pointer; }
.image-button.interactive:focus-visible { outline: 2px solid var(--v-primary-base, #1976d2); outline-offset: 2px; }
.image-button.blocked { cursor: not-allowed; opacity: .5; }
.image { width: 100%; height: 100%; display: block; pointer-events: none; }
.placeholder { padding: 8px; text-align: center; font-size: 13px; opacity: .6; }
</style>

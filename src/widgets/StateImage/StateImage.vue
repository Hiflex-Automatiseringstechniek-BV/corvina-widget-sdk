<template>
  <div :style="widgetStyle">
    <div class="state-image" :class="{ blink: blink }">
      <img v-if="source" class="image" :src="source" :alt="title" :style="{ objectFit: fit, animationDuration: blinkSpeed + 's' }">
      <span v-else class="placeholder">{{ placeholder }}</span>
    </div>
  </div>
</template>

<script>
import { useCorvinaI18n } from "corvina";
import { applySvgFillColor, isSvgImage, resolveImageIndex } from "./defs";
import { toBoolean } from "../../utils/toBoolean";

const i18n = useCorvinaI18n({
  "en-US": { "noImages": "No images: add them in the properties panel", "notFound": "No image for \"{value}\"", "loading": "Loading..." },
  "it-IT": { "noImages": "Nessuna immagine: aggiungile nel pannello delle proprietà", "notFound": "Nessuna immagine per \"{value}\"", "loading": "Caricamento..." }
});

export default {
  name: "StateImage",
  props: ["wgt"],
  data: function() {
    return {
      i18n: i18n
    }
  },
  computed: {
    // Position, size, borders and background of the widget box
    widgetStyle() {
      return this.wgt.getStyles();
    },
    images() {
      return this.wgt.getPropertyValue( "images" ) || [];
    },
    selected() {
      return this.wgt.getPropertyValue( "selected" );
    },
    // The matching image, or the fallback image when the value matches none
    index() {
      return resolveImageIndex( this.selected, this.images );
    },
    current() {
      return this.index >= 0 ? this.images[ this.index ] : null;
    },
    source() {
      if ( !this.current ) return "";
      const source = this.wgt.imageSources[ this.current.asset ] || "";
      return isSvgImage( this.current ) ? applySvgFillColor( source, this.fillColor ) : source;
    },
    fillColor() {
      return this.wgt.getPropertyValue( "fillColor" ) || "#000000";
    },
    title() {
      return this.current ? this.current.title : "";
    },
    placeholder() {
      if ( !this.images.length ) return i18n.t( "noImages" );
      if ( !this.current ) return i18n.t( "notFound", { value: String( this.selected ) } );
      return i18n.t( "loading" );
    },
    fit() {
      return this.wgt.getPropertyValue( "fit" ) || "contain";
    },
    // Only an image blinks: not the "No images" or "Loading..." texts
    blink() {
      return !!this.source && toBoolean( this.wgt.getPropertyValue( "blink" ) );
    },
    // Seconds of one blink. Kept between 0.5 and 2: never faster than 2 blinks per second
    blinkSpeed() {
      const seconds = Number( this.wgt.getPropertyValue( "blinkSpeed" ) );
      return Number.isFinite( seconds ) && seconds > 0 ? Math.min( 2, Math.max( 0.5, seconds ) ) : 1;
    }
  }
};
</script>

<style scoped>
.state-image { position: relative; width: 100%; height: 100%; overflow: hidden; display: flex; align-items: center; justify-content: center; }
.image { width: 100%; height: 100%; display: block; }
.placeholder { padding: 8px; text-align: center; font-size: 13px; opacity: .6; }
/* On and off like an alarm lamp: hard switch, no fade. The duration (Blink Speed) is set on the
   image; at most 2 flashes per second, below the 3 per second that can trigger photosensitive seizures */
.blink .image { animation: state-image-blink 1s step-end infinite; }
@keyframes state-image-blink { 50% { opacity: 0; } }
</style>

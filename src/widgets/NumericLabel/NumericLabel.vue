<template>
  <div :style="widgetStyle" @click="startEdit">
    <div ref="wrapper" class="numericlabel-wrapper" :style="alignStyle">
      <div v-if="editing" class="numericlabel-edit" @click.stop @mousedown.stop>
        <div
          v-if="error"
          class="numericlabel-error"
          :class="errorBelow ? 'below' : 'above'"
          :style="errorAlignStyle"
          role="alert"
        >{{ error }}</div>
        <input
          ref="input"
          class="numericlabel-input"
          :style="[valueStyle, inputStyle]"
          type="number"
          step="any"
          v-model="draft"
          :disabled="!canWrite()"
          @input="error = ''"
          @keydown.enter.prevent="commit"
          @keydown.esc.prevent="cancel"
          @blur="blurCommit"
        />
      </div>
      <span v-else ref="content" class="numericlabel-value numericlabel-editable" :style="fitStyle">
        <span :style="valueStyle">{{ valueString }}</span>
        <span :style="unitStyle">{{ unit }}</span>
      </span>
    </div>
  </div>
</template>

<script>
import { useCorvinaI18n } from "corvina";
import { formatNumber } from "../../utils/formatNumber";
import { NO_VALUE, numberOr, toNumber } from "../../utils/toNumber";

const i18n = useCorvinaI18n({
  "en-US": { "invalidInput": "Invalid input", "minimum": "Minimum", "maximum": "Maximum" },
  "it-IT": { "invalidInput": "Input non valido", "minimum": "Minimo", "maximum": "Massimo" },
  "de-DE": { "invalidInput": "Ungültige Eingabe", "minimum": "Minimum", "maximum": "Maximum" }
});

export default {
  name: "NumericLabel",
  props: ["wgt"],
  data: function() {
    return { editing: false, draft: "", error: "", i18n: i18n, fitScale: 1 };
  },

  computed: {
    // Position, size, borders and background of the widget box
    widgetStyle() {
      return this.wgt.getStyles();
    },
    // null when the value is missing or not a number (e.g. no data from the tag)
    value() {
      return toNumber(this.wgt.getPropertyValue("value"));
    },
    format() {
      return this.wgt.getPropertyValue( "format" ) || "#.##";
    },
    valueString() {
      return this.value === null ? NO_VALUE : formatNumber(this.value, this.format);
    },
    unit() {
      return this.wgt.getPropertyValue( "unit" ) || "";
    },
    min() {
      return toNumber(this.wgt.getPropertyValue("min"));
    },
    max() {
      return toNumber(this.wgt.getPropertyValue("max"));
    },
    valueFontSize() {
      return numberOr(this.wgt.getPropertyValue("valueFontSize"), 35);
    },
    valueFontWeight() {
      return numberOr(this.wgt.getPropertyValue("valueFontWeight"), 500);
    },
    valueFontColor() {
      return this.wgt.getPropertyValue( "valueFontColor" ) || "#969696";
    },
    unitFontSize() {
      return numberOr(this.wgt.getPropertyValue("unitFontSize"), 25);
    },
    unitFontWeight() {
      return numberOr(this.wgt.getPropertyValue("unitFontWeight"), 400);
    },
    unitFontColor() {
      return this.wgt.getPropertyValue( "unitFontColor" ) || "#969696";
    },
    valueStyle() {
      return { fontSize: this.valueFontSize + "px", fontWeight: this.valueFontWeight, color: this.valueFontColor };
    },
    unitStyle() {
      return { fontSize: this.unitFontSize + "px", fontWeight: this.unitFontWeight, color: this.unitFontColor };
    },
    alignStyle() {
      const h = { left: "flex-start", center: "center", right: "flex-end" };
      const v = { top: "flex-start", center: "center", bottom: "flex-end" };
      return {
        justifyContent: h[this.wgt.getPropertyValue("hAlign")] || "center",
        alignItems: v[this.wgt.getPropertyValue("vAlign")] || "center"
      };
    },
    // The error floats on the side with room: below the input when the value sits at the top
    // of the widget, above it otherwise
    errorBelow() {
      return this.wgt.getPropertyValue("vAlign") === "top";
    },
    errorAlignStyle() {
      const a = this.wgt.getPropertyValue("hAlign");
      return a === "left" ? { left: 0 } : a === "right" ? { right: 0 } : { left: "50%", transform: "translateX(-50%)" };
    },
    // Shrinks the value and the unit together when they do not fit the widget box; never enlarges
    // them past their font sizes. Scaled from the side they are aligned to, so they stay in place.
    fitStyle() {
      if (this.fitScale >= 1) return {};
      const h = { left: "left", right: "right" }[this.wgt.getPropertyValue("hAlign")] || "center";
      const v = { top: "top", bottom: "bottom" }[this.wgt.getPropertyValue("vAlign")] || "center";
      return { transform: "scale(" + this.fitScale + ")", transformOrigin: h + " " + v };
    },
    // Everything that changes the size of the text: measured again when it changes
    fitKey() {
      return [this.valueString, this.unit, JSON.stringify(this.valueStyle), JSON.stringify(this.unitStyle), this.editing].join("|");
    },
    inputStyle() {
      const a = this.wgt.getPropertyValue("hAlign");
      return { textAlign: a === "left" ? "left" : a === "right" ? "right" : "center" };
    }
  },
  watch: {
    fitKey() {
      this.$nextTick(this.fit);
    }
  },
  mounted() {
    this.fit();
    // The box is resized in the editor and the dashboard can be scaled to the screen
    if (typeof ResizeObserver === "function") {
      this.resizeObserver = new ResizeObserver(() => this.fit());
      this.resizeObserver.observe(this.$refs.wrapper);
    }
    // The first measure can come before the web fonts are loaded, with other text widths
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this.fit());
  },
  beforeDestroy() {
    if (this.resizeObserver) this.resizeObserver.disconnect();
    this.resizeObserver = null;
  },
  methods: {
    fit() {
      const wrapper = this.$refs.wrapper;
      const content = this.$refs.content;
      if (!wrapper || !content) return; // being edited, or destroyed
      // offsetWidth / offsetHeight are the size without the transform: the natural size of the text
      const cw = content.offsetWidth;
      const ch = content.offsetHeight;
      if (!cw || !ch || !wrapper.clientWidth || !wrapper.clientHeight) return; // not laid out yet
      const scale = Math.min(1, wrapper.clientWidth / cw, wrapper.clientHeight / ch);
      // Ignore sub-pixel changes, so a resize does not keep re-rendering
      if (Math.abs(scale - this.fitScale) > 0.005 || (scale === 1 && this.fitScale !== 1)) this.fitScale = scale;
    },
    canWrite() {
      return typeof this.wgt.canWrite === "function" ? this.wgt.canWrite() : false;
    },
    startEdit() {
      if (this.editing) return;
      // canWrite() also refuses in the dashboard editor and when the widget is disabled
      if (!this.canWrite()) return;
      this.draft = this.value === null ? "" : String(this.value);
      this.editing = true;
      this.$nextTick(() => {
        const el = this.$refs.input;
        if (el) { el.focus(); el.select(); }
      });
    },
    commit() {
      if (!this.editing) return;
      const n = Number(this.draft);
      if (this.draft === "" || !Number.isFinite(n)) {
        this.error = this.i18n.t("invalidInput");
        return;
      }
      if (this.min !== null && n < this.min) {
        this.error = this.i18n.t("minimum") + ": " + this.min;
        return;
      }
      if (this.max !== null && n > this.max) {
        this.error = this.i18n.t("maximum") + ": " + this.max;
        return;
      }
      this.error = "";
      this.editing = false;
      this.writeValue(n);
    },
    cancel() {
      this.error = "";
      this.editing = false;
    },
    writeValue(n) {
      this.wgt.setPropertyValue({ prop: "value", value: n });
    },
    blurCommit() {
      this.commit();
      if (this.error) this.cancel();
    }
  }
};
</script>

<style scoped>
.numericlabel-wrapper { display: flex; flex-direction: row; width: 100%; height: 100%; box-sizing: border-box; }
.numericlabel-value { display: flex; flex: none; align-items: baseline; gap: 4px; white-space: nowrap; }
.numericlabel-input { width: 100%; box-sizing: border-box; background: transparent; border: none; border-bottom: 1px solid currentColor; outline: none; font-family: inherit; }
.numericlabel-edit { position: relative; display: flex; flex-direction: column; width: 100%; }
/* Floats over the widget instead of taking space, so the input does not move when it appears */
.numericlabel-error {
  position: absolute;
  z-index: 2;
  white-space: nowrap;
  pointer-events: none; /* clicks still reach the input */
  background: #d32f2f;
  color: #ffffff;
  font-size: 12px;
  line-height: 1.2;
  padding: 2px 6px;
  border-radius: 4px;
  box-sizing: border-box;
}
.numericlabel-error.above { bottom: calc(100% + 4px); }
.numericlabel-error.below { top: calc(100% + 4px); }
</style>

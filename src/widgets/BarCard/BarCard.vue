<template>
  <div :style="widgetStyle">
    <div class="container" :style="{ color: fontColor, padding: padding + 'px' }">
      <svg class="card" viewBox="0 0 200 200" preserveAspectRatio="none">
        <rect x="0" y="0" width="200" height="200" :rx="cardRx" :ry="cardRy" :fill="cardColor" />
      </svg>
      <div class="text" :class="{ compact: compact }">
        <span class="descr" :style="descriptionStyle" :title="description">{{ description }}</span>
        <span class="value" :style="valueStyle">
          <span class="v">{{ valueString }}</span>
          <span class="u">{{ unit }}</span>
        </span>
      </div>
      <div class="bar" :style="barStyle">
        <div class="bar-fill" :style="fillStyle"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { formatNumber } from "../../utils/formatNumber";
import { toBoolean } from "../../utils/toBoolean";
import { NO_VALUE, numberOr, toNumber } from "../../utils/toNumber";

export default {
  name: "BarCard",
  props: ["wgt"],
  computed: {
    // Position, size, borders and background of the widget box
    widgetStyle() {
      return { ...this.wgt.getStyles(), backgroundColor: "transparent" };
    },
    description() {
      return this.wgt.getPropertyValue( "description" );
    },
    // null when the value is missing or not a number (e.g. no data from the tag)
    value() {
      return toNumber( this.wgt.getPropertyValue( "value" ) );
    },
    format(){
      return this.wgt.getPropertyValue( "format" ) || "#.##";
    },
    valueString(){
      return this.value === null ? NO_VALUE : formatNumber(this.value, this.format);
    },
    unit() {
      return this.wgt.getPropertyValue( "unit" );
    },
    min(){
      return numberOr(this.wgt.getPropertyValue("min"), 0);
    },
    max(){
      return numberOr(this.wgt.getPropertyValue("max"), 100);
    },
    percent() {
      const range = this.max - this.min;
      if (this.value === null || !(range > 0) || this.value <= this.min) return 0;
      if (this.value >= this.max) return 100;
      return ((this.value - this.min) / range) * 100;
    },
    barBackColor(){
      return this.wgt.getPropertyValue( "barBackColor" ) || "#e0e0e0";
    },
    barEndType() {
      return this.wgt.getPropertyValue( "barEndType" ) ?? "round";
    },
    barFillColor() {
      return this.wgt.getPropertyValue( "barFillColor" ) || "#1976d2";
    },
    barHeight(){
      return Math.max(0, numberOr(this.wgt.getPropertyValue("barHeight"), 20));
    },
    barTransition() {
      // Negative durations are invalid CSS: fall back to the default
      const seconds = numberOr(this.wgt.getPropertyValue("barTransition"), 0.5);
      return seconds < 0 ? 0.5 : seconds;
    },
    fontSize(){
      return Math.max(0, numberOr(this.wgt.getPropertyValue("fontSize"), 35));
    },
    fontWeight(){
      return clampWeight(numberOr(this.wgt.getPropertyValue("fontWeight"), 500));
    },
    // Older widgets have no description font: they keep using the value font
    descriptionFontSize() {
      return Math.max(0, numberOr(this.wgt.getPropertyValue("descriptionFontSize"), this.fontSize));
    },
    descriptionFontWeight() {
      return clampWeight(numberOr(this.wgt.getPropertyValue("descriptionFontWeight"), this.fontWeight));
    },
    descriptionStyle() {
      return { fontSize: this.descriptionFontSize + "px", fontWeight: this.descriptionFontWeight };
    },
    valueStyle() {
      return { fontSize: this.fontSize + "px", fontWeight: this.fontWeight };
    },
    fontColor() {
      return this.wgt.getPropertyValue( "fontColor" ) || "#969696";
    },
    padding() {
      return Math.max( 5, Math.min( 40, (this.wgt.width || 0) * 0.05 ) );
    },
    compact() {
      return (this.wgt.width || 0)  < 250;
    },
    cardColor() {
      return this.wgt.getPropertyValue("cardColor") || "#ffffff";
    },
    cardRadius() {
      return Math.max(0, numberOr(this.wgt.getPropertyValue("cardRadius"), 15));
    },
    cardRx() {
      const width = this.wgt.width || 1;
      return this.cardRadius * 200 / width;
    },
    cardRy() {
      const height = this.wgt.height || 1;
      return this.cardRadius * 200 / height;
    },
    barTransitionStyle() {
      return this.barTransition === 0 ? "none" : `width ${this.barTransition}s cubic-bezier(0.2,0,0,1)`;
    },
    barStyle() {
      return {
        backgroundColor: this.barBackColor,
        height: this.barHeight + "px",
        borderRadius: this.barEndType === "round" ? (this.barHeight / 2) + "px" : "0",
        justifyContent: this.reverse ? "flex-end" : "flex-start"
      };
    },
    fillStyle() {
      // No radius of its own: the bar clips the fill to its round ends, the leading edge stays straight
      return {
        width: this.percent + "%",
        background: this.barFillColor,
        transition: this.barTransitionStyle
      };
    },
    reverse() {
      return toBoolean( this.wgt.getPropertyValue( "reverse" ) );
    }
  }
};

// CSS accepts font weights from 1 to 1000
function clampWeight(weight) {
  return Math.min(1000, Math.max(1, weight));
}
</script>

<style scoped>
.container { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 100%; box-sizing: border-box; position: relative;}
.card { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; }
.text {display: flex; justify-content: space-between; align-items: baseline; width: 100%;  position: relative; z-index: 1; }
.text.compact { flex-direction: column; align-items: center; gap: 4px; }
.descr { min-width: 0; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.value { flex: none; white-space: nowrap; }
.text:not(.compact) .value { margin-left: 8px; }
.value .u { margin-left: 4px; }
.bar { display: flex; width: 100%; overflow: hidden; position: relative; z-index: 1; flex-shrink: 0;}
.bar-fill { height: 100%; }
</style>

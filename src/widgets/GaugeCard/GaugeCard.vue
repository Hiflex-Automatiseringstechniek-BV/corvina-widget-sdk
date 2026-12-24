<template>
  <div class="container" :style="widgetStyle">
    <svg class="card" viewBox="0 0 200 200" preserveAspectRatio="none">
      <rect x="0" y="0" width="200" height="200" :rx="cardRx" :ry="cardRy" :fill="cardColor" />
    </svg>
    <svg class="gauge" :viewBox="viewBox" preserveAspectRatio="xMidYMid meet" :style="{ padding: padding + 'px' }">
      <path
        :d="gaugePath"
        fill="none"
        :stroke="arcBackColor"
        :stroke-width="arcBackWidth"
        :stroke-linecap="arcEndType"
      />
      <path
        :d="gaugePath"
        fill="none"
        :stroke="arcFillColor"
        :stroke-width="arcFillWidth"
        :stroke-linecap="arcEndType"
        :stroke-dasharray="strokeDashArray"
        :stroke-dashoffset="strokeDashOffset"
        :style="arcTransitionStyle"
      />
      <text
        x="100"
        :y="valueY"
        text-anchor="middle"
        dominant-baseline="middle"
        :style="{ fontSize: valueFontSize + 'px', fontWeight: valueFontWeight, fill: valueFontColor }"
      >{{ valueString }}</text>
      <text
        x="100"
        :y="labelY"
        text-anchor="middle"
        dominant-baseline="middle"
        :style="{ fontSize: labelFontSize + 'px', fontWeight: labelFontWeight, fill: labelFontColor }"
      >{{ label }}</text>
      <foreignObject
        v-if="iconShow"
        x="0"
        :y="65 - iconSize / 2"
        width="200"
        :height="iconSize"
        style="pointer-events: none;"
      >
        <div class="icon-box">
          <i v-if="!isEccIcon" class="material-icons" :style="iconStyle">{{ icon }}</i>
          <i v-else class="ecc" :class="icon" :style="iconStyle"></i>
        </div>
      </foreignObject>
    </svg>
  </div>
</template>

<script>
import { formatNumber } from "../../utils/formatNumber";
import { toBoolean } from "../../utils/toBoolean";
import { NO_VALUE, numberOr, toNumber } from "../../utils/toNumber";

export default {
  name: "GaugeCard",
  props: ["wgt"],
  computed: {
    // Position, size, borders and background of the widget box
    widgetStyle() {
      return { ...this.wgt.getStyles(), backgroundColor: "transparent" };
    },
    // null when the value is missing or not a number (e.g. no data from the tag)
    value() {
      return toNumber( this.wgt.getPropertyValue( "value" ) );
    },
    format(){
      return this.wgt.getPropertyValue( "format" ) || "#.##";
    },
    label(){
      return this.wgt.getPropertyValue( "label" ) || "";
    },
    min(){
      return numberOr(this.wgt.getPropertyValue("min"), 0);
    },
    max(){
      return numberOr(this.wgt.getPropertyValue("max"), 100);
    },
    startAngle(){
      return numberOr(this.wgt.getPropertyValue("startAngle"), -135);
    },
    stopAngle(){
      return numberOr(this.wgt.getPropertyValue("stopAngle"), 135);
    },
    sweepAngle() {
      // Signed span of the arc: positive runs clockwise from the start angle, negative
      // (stop angle below start angle) runs counter-clockwise. A full 360° arc has identical
      // start and end points and would not render, so the span stays just below a full turn.
      const sweep = this.stopAngle - this.startAngle;
      return Math.max(-359.99, Math.min(359.99, sweep));
    },
    reverse(){
      return toBoolean( this.wgt.getPropertyValue( "reverse" ) ) ? 1 : -1;
    },
    arcFillColor() {
      return this.wgt.getPropertyValue( "arcFillColor" ) || "#1976d2";
    },
    arcFillWidth(){
      return Math.min(100, Math.max(0, numberOr(this.wgt.getPropertyValue("arcFillWidth"), 20)));
    },
    arcBackColor(){
      return this.wgt.getPropertyValue( "arcBackColor" ) || "#e0e0e0";
    },
    arcBackWidth(){
      return Math.min(100, Math.max(0, numberOr(this.wgt.getPropertyValue("arcBackWidth"), 20)));
    },
    arcTransition(){
      const seconds = numberOr(this.wgt.getPropertyValue("arcTransition"), 0.5);
      return seconds < 0 ? 0.5 : seconds;
    },
    arcEndType(){
      return this.wgt.getPropertyValue("arcEndType") ?? "round";
    },
    icon() {
      return this.wgt.getPropertyValue( "icon" ) || "";
    },
    isEccIcon() {
      return this.icon.startsWith("ecc-");
    },
    iconShow() {
      return  this.wgt.getPropertyValue( "iconShow" ) ;
    },
    iconSize(){
      return numberOr(this.wgt.getPropertyValue("iconSize"), 35);
    },
    iconColor() {
      return this.wgt.getPropertyValue( "iconColor" ) || "#969696";
    },
    iconStyle() {
      return { color: this.iconColor, fontSize: this.iconSize + "px", lineHeight: 1 };
    },
    valueFontSize(){
      return numberOr(this.wgt.getPropertyValue("valueFontSize"), 35);
    },
    valueFontWeight(){
      return numberOr(this.wgt.getPropertyValue("valueFontWeight"), 500);
    },
    valueFontColor() {
      return this.wgt.getPropertyValue( "valueFontColor" ) || "#969696";
    },
    labelFontSize(){
      return numberOr(this.wgt.getPropertyValue("labelFontSize"), 25);
    },
    labelFontWeight(){
      return numberOr(this.wgt.getPropertyValue("labelFontWeight"), 400);
    },
    labelFontColor() {
      return this.wgt.getPropertyValue( "labelFontColor" ) || "#969696";
    },
    cardColor() {
      return this.wgt.getPropertyValue( "cardColor" ) || "#ffffff";
    },
    cardRadius(){
      return Math.max(0, numberOr(this.wgt.getPropertyValue("cardRadius"), 15));
    },
    percent() {
      const range = this.max - this.min;
      if (this.value === null || !(range > 0) || this.value <= this.min) return 0;
      if (this.value >= this.max) return 100;
      return ((this.value - this.min) / range) * 100;
    },
    valueString() {
      return this.value === null ? NO_VALUE : formatNumber(this.value, this.format);
    },
    gaugePath() {
      return describeArc( 100, 100, this.radius, this.startAngle, this.sweepAngle );
    },
    // Up to a half circle the drawing is cut to the height of the arc and the texts, so it is
    // centered in the card and uses the room of a wide one. Larger arcs use the whole square
    viewBox() {
      if (Math.abs(this.sweepAngle) > 180) return "0 0 200 200";
      const edge = Math.max(this.arcFillWidth, this.arcBackWidth) / 2 + 2;
      const ys = [this.textBlockTop, this.labelY + this.labelFontSize / 2];
      if (this.iconShow) ys.push(65 - this.iconSize / 2);
      for (let i = 0; i <= 20; i++) {
        const { y } = polarToCartesian(100, 100, this.radius, this.startAngle + this.sweepAngle * i / 20);
        ys.push(y - edge, y + edge);
      }
      const top = Math.min(...ys);
      return `0 ${top} 200 ${Math.max(...ys) - top}`;
    },
    arcLength() {
      const angle = Math.abs( this.sweepAngle );
      return (angle / 360) * (2 * Math.PI * this.radius)
    },
    strokeDashArray() {
      return this.arcLength;
    },
    strokeDashOffset() {
      return this.arcLength * ( this.percent / 100 - 1 ) * this.reverse;
    },
    padding() {
      const m = Math.min(this.wgt.width || 0, this.wgt.height || 0);
      return Math.max(4, Math.min(40, m * 0.03));
    },
    radius() {
      const stroke = Math.max(this.arcFillWidth, this.arcBackWidth);
      return (100 - stroke / 2) - 2;
    },
    cardRx() {
      const width = this.wgt.width || 1;
      return this.cardRadius * 200 / width;
    },
    cardRy() {
      const height = this.wgt.height || 1;
      return this.cardRadius * 200 / height;
    },
    arcTransitionStyle() {
      return { transition: this.arcTransition === 0 ? "none" : `stroke-dashoffset ${this.arcTransition}s cubic-bezier(0.2,0,0,1)` };
    },
    valueY() {
      return this.textBlockTop + this.valueFontSize / 2;
    },
    labelY() {
      const gap = 4; // space between value and label
      return this.textBlockTop + this.valueFontSize + gap + this.labelFontSize / 2;
    },
    textBlockTop() {
      // Center the whole value+label block vertically in the gauge,
      // shifted down a bit when the icon is shown above it.
      const gap = 4;
      const blockHeight = this.valueFontSize + gap + this.labelFontSize;
      const centerY = this.iconShow ? 120 : 100;
      return centerY - blockHeight / 2;
    }
  }
};


function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians)
  }
}

// Arc from startAngle over sweepAngle degrees: clockwise when positive, counter-clockwise when negative.
// The path always starts at startAngle, so the fill (stroke-dashoffset) grows from there in both directions.
function describeArc(centerX, centerY, radius, startAngle, sweepAngle) {
  const start = polarToCartesian(centerX, centerY, radius, startAngle)
  const end = polarToCartesian(centerX, centerY, radius, startAngle + sweepAngle)
  const largeArcFlag = Math.abs(sweepAngle) > 180 ? 1 : 0
  const sweepFlag = sweepAngle >= 0 ? 1 : 0
  return [ 'M', start.x, start.y, 'A', radius, radius, 0, largeArcFlag, sweepFlag, end.x, end.y ].join(' ')
}
</script>

<style scoped>
.container {  width: 100%;  height: 100%;  position: relative;  box-sizing: border-box;}
.card { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0;}
.gauge {  position: absolute; inset: 0; width: 100%;  height: 100%;  display: block;  overflow: visible;  z-index: 1; box-sizing: border-box; }
.icon-box { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }
</style>

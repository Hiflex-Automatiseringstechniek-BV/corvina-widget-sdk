<template>
  <div :style="widgetStyle">
    <div class="wrapper">
      <div class="bar" :style="barStyle">
        <div class="bar-fill" :style="fillStyle"></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ProgressBar",
  props: ["wgt"],
  computed: {
    widgetStyle() {
      return { ...this.wgt.getStyles(), backgroundColor: "transparent" };
    },
    // null while the value is missing or not numeric (e.g. a tag that has not received data yet)
    value() {
      return this.toNumber(this.wgt.getPropertyValue("value"));
    },
    min() {
      const min = this.toNumber(this.wgt.getPropertyValue("min"));
      return min === null ? 0 : min;
    },
    max() {
      const max = this.toNumber(this.wgt.getPropertyValue("max"));
      return max === null ? 100 : max;
    },
    percent() {
      if (this.value === null) return 0;
      if (this.value <= this.min || this.max <= this.min) return 0;
      if (this.value >= this.max) return 100;
      return ((this.value - this.min) / (this.max - this.min)) * 100;
    },
    barBackColor() {
      return this.wgt.getPropertyValue("barBackColor") || "#e0e0e0";
    },
    barFillColor() {
      return this.wgt.getPropertyValue("barFillColor") || "#1976d2";
    },
    barTransition() {
      const seconds = this.toNumber(this.wgt.getPropertyValue("barTransition"));
      return seconds === null || seconds < 0 ? 0.5 : seconds;
    },
    reverse() {
      return !!this.wgt.getPropertyValue("reverse");
    },
    vertical() {
      return this.wgt.getPropertyValue("orientation") === "vertical";
    },
    barEndType() {
      return this.wgt.getPropertyValue("barEndType") ?? "round";
    },
    radius() {
      const w = this.wgt.width || 0;
      const h = this.wgt.height || 0;
      // half the thickness (the shorter side) gives a fully round end
      return Math.min(w, h) / 2;
    },
    barStyle() {
      const endRadius = this.barEndType === "round" ? this.radius + "px" : "0";
      return {
        backgroundColor: this.barBackColor,
        borderRadius: endRadius,
        width: "100%",
        height: "100%",
        flexDirection: this.vertical ? "column" : "row",
        justifyContent: this.vertical
          ? (this.reverse ? "flex-start" : "flex-end")   // bottom-to-top by default
          : (this.reverse ? "flex-end" : "flex-start")   // left-to-right by default
      };
    },
    fillStyle() {
      const prop = this.vertical ? "height" : "width";
      // No radius of its own: the bar (overflow: hidden) clips the fill to its rounded start,
      // and the leading edge of the fill stays straight.
      return {
        background: this.barFillColor,
        [prop]: this.percent + "%",
        [this.vertical ? "width" : "height"]: "100%",
        transition: this.barTransition === 0
          ? "none"
          : `${prop} ${this.barTransition}s cubic-bezier(0.2,0,0,1)`
      }
    }
  },
  methods: {
    // Returns a finite number, or null for null, empty or non-numeric values.
    toNumber(raw) {
      if (raw === null || raw === undefined || raw === "") return null;
      const n = Number(raw);
      return Number.isFinite(n) ? n : null;
    }
  }
};
</script>

<style scoped>
.wrapper { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; box-sizing: border-box; position: relative; }
.bar { display: flex; overflow: hidden; position: relative; z-index: 1; }
</style>

<template>
  <div :style="widgetStyle">
    <div class="hiflex-histogram-chart" :style="fontWeights">
      <div ref="chart" class="chart"></div>
      <div v-if="emptyMessage" class="empty-state">{{ emptyMessage }}</div>
    </div>
  </div>
</template>

<script>
import Plotly from "plotly.js/lib/core";
import histogram from "plotly.js/lib/histogram";
import { numberOr } from "../../utils/toNumber";
Plotly.register([histogram]);

export default {
  name: "HistogramChart",
  props: ["wgt"],
  data: function() {
    return {
      samples: [],
      tagLinked: this.wgt.hasLinkedTag(), // updated with the data: linking a tag loads it
      fetchError: ""
    }
  },
  computed: {
    widgetStyle() {
      return this.wgt.getStyles();
    },
    datalinks() {
      return this.wgt.datalinks;
    },
    bins() {
      const configured = Number(this.wgt.getPropertyValue("bins"));
      return Number.isFinite(configured) ? Math.min(100, Math.max(1, Math.floor(configured))) : 10;
    },
    barColor() {
      return this.wgt.getPropertyValue("barColor") || "#1976d2";
    },
    chartBackColor() {
      return this.wgt.getPropertyValue("chartBackColor") || "#ffffff";
    },
    xAxisTitle() {
      return this.wgt.getPropertyValue("xAxisTitle") ?? "Value";
    },
    yAxisTitle() {
      return this.wgt.getPropertyValue("yAxisTitle") ?? "Count";
    },
    fonts() {
      return {
        title: { size: this.fontSize("titleFontSize", 14), color: this.wgt.getPropertyValue("titleFontColor") || "#444444" },
        label: { size: this.fontSize("labelFontSize", 12), color: this.wgt.getPropertyValue("labelFontColor") || "#444444" }
      };
    },
    // Plotly has no font weight: the style rules below read it from these variables
    fontWeights() {
      return { "--title-weight": this.fontWeight("titleFontWeight"), "--label-weight": this.fontWeight("labelFontWeight") };
    },
    emptyMessage() {
      if (this.fetchError) return this.fetchError;
      if (!this.tagLinked) return "Link a numeric tag to display its history";
      if (!this.samples.length) return "No numeric historical data in the selected time window";
      return "";
    }
  },
  watch: {
    datalinks() {
      this.wgt.scheduleFetch();
    },
    bins() {
      this.renderChart();
    },
    barColor() {
      this.renderChart();
    },
    chartBackColor() {
      this.renderChart();
    },
    xAxisTitle() {
      this.renderChart();
    },
    yAxisTitle() {
      this.renderChart();
    },
    fonts() {
      this.renderChart();
    }
  },
  mounted() {
    this.wgt.onDataUpdate((data, error) => {
      this.samples = (data || [])
        .map(sample => sample && sample.v !== null && sample.v !== undefined && sample.v !== ""
          ? Number(sample.v)
          : NaN)
        .filter(Number.isFinite);
      this.tagLinked = this.wgt.hasLinkedTag();
      this.fetchError = error ? error.message : "";
      this.$nextTick(() => this.renderChart());
    });
    this.wgt.scheduleFetch();
    // Plotly only follows the browser window: follow the size of the widget too
    if (typeof ResizeObserver === "function") {
      this.resizeObserver = new ResizeObserver(() => this.resizeChart());
      this.resizeObserver.observe(this.$refs.chart);
    }
  },
  beforeDestroy() {
    if (this.resizeObserver) this.resizeObserver.disconnect();
    this.wgt.cancelScheduledFetch();
    this.wgt.onDataUpdate(undefined);
    if (this.$refs.chart) Plotly.purge(this.$refs.chart);
  },
  methods: {
    fontSize(prop, fallback) {
      return Math.max(1, numberOr(this.wgt.getPropertyValue(prop), fallback));
    },
    // CSS accepts font weights from 1 to 1000
    fontWeight(prop) {
      return Math.min(1000, Math.max(1, numberOr(this.wgt.getPropertyValue(prop), 400)));
    },
    resizeChart() {
      // Rejected while the chart is hidden (e.g. on another page): it is resized when shown again
      Plotly.Plots.resize(this.$refs.chart).catch(() => {});
    },
    renderChart() {
      const element = this.$refs.chart;
      if (!element) return;
      Plotly.react(
        element,
        [{
          type: "histogram",
          x: this.samples,
          nbinsx: this.bins,
          marker: { color: this.barColor }
        }],
        {
          autosize: true,
          // Around the chart area the background of the widget stays visible
          paper_bgcolor: "rgba(0,0,0,0)",
          plot_bgcolor: this.chartBackColor,
          margin: { l: 46, r: 12, t: 12, b: 42 },
          xaxis: { title: { text: this.xAxisTitle, font: this.fonts.title }, tickfont: this.fonts.label, automargin: true },
          yaxis: { title: { text: this.yAxisTitle, font: this.fonts.title }, tickfont: this.fonts.label, rangemode: "tozero", automargin: true },
          showlegend: false
        },
        { responsive: true, displayModeBar: false }
      ).catch(error => {
        console.error("HistogramChart: chart rendering failed", error);
        this.fetchError = "Unable to render the histogram";
      });
    }
  }
};
</script>

<style scoped>
.hiflex-histogram-chart {
  position: relative;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
}
.chart {
  width: 100%;
  height: 100%;
}
/* !important: Plotly writes its own weight on the titles */
.chart >>> .xtitle, .chart >>> .ytitle { font-weight: var(--title-weight) !important; }
.chart >>> .xtick text, .chart >>> .ytick text { font-weight: var(--label-weight); }
.empty-state {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  box-sizing: border-box;
  color: #777777;
  text-align: center;
  pointer-events: none;
}
</style>

<template>
  <div :style="widgetStyle" class="alarm-count-table">
    <div class="table-scroll">
      <table>
        <thead>
          <tr>
            <th v-for="column in columns" :key="column" :style="[headerStyle, borderStyle]">{{ i18n.t(column) }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="message">
            <td :colspan="columns.length" class="message" :class="{ error: result.error }" :style="[rowStyle, borderStyle]">{{ message }}</td>
          </tr>
          <tr v-for="(row, index) in rows" :key="index">
            <td v-for="column in columns" :key="column" :class="column" :style="[rowStyle, borderStyle]">
              <template v-if="column !== 'severity'">{{ cell(row, column) }}</template>
              <!-- Corvina has two icon fonts: ecc and Material -->
              <i
                v-else-if="severityLevel(row.severity)"
                :class="isEccIcon ? ['ecc', icon] : 'material-icons'"
                :style="iconStyle(row.severity)"
                :title="i18n.t('severity') + ': ' + row.severity"
              >{{ isEccIcon ? "" : icon }}</i>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { numberOr } from "../../utils/toNumber";
import { tableTexts, savedColumns } from "./columns";
import { severityLevel } from "./alarmCounts";

export default {
  name: "AlarmCountTable",
  props: ["wgt"],
  data() {
    return {
      i18n: tableTexts,
      result: { rows: [], loading: true, error: false, limited: false }
    };
  },
  computed: {
    widgetStyle() {
      return this.wgt.getStyles();
    },
    datalinks() {
      return this.wgt.datalinks;
    },
    rows() {
      return this.result.error ? [] : this.result.rows;
    },
    columns() {
      return savedColumns(this.wgt.getPropertyValue("columns")).filter(column => column.visible).map(column => column.name);
    },
    // The row above the alarms: a message in place of the list, or a warning that not everything is counted
    message() {
      if (this.result.error) return this.i18n.t("failed");
      if (this.result.limited) return this.i18n.t("limited");
      if (this.rows.length) return "";
      return this.result.loading ? "…" : this.i18n.t("empty");
    },
    headerStyle() {
      return this.cellStyle("header", 12, 700);
    },
    rowStyle() {
      return this.cellStyle("row", 12, 400);
    },
    icon() {
      return this.wgt.getPropertyValue("severityIcon") || "warning";
    },
    isEccIcon() {
      return this.icon.startsWith("ecc-");
    },
    borderStyle() {
      return {
        borderWidth: Math.max(0, numberOr(this.wgt.getPropertyValue("tableBorderSize"), 1)) + "px 0", // only horizontal lines
        borderColor: this.wgt.getPropertyValue("tableBorderColor")
      };
    }
  },
  watch: {
    datalinks() {
      this.wgt.scheduleFetch();
    }
  },
  mounted() {
    this.wgt.onDataUpdate(result => { this.result = result; });
    this.wgt.scheduleFetch();
  },
  beforeDestroy() {
    this.wgt.cancelFetch();
    this.wgt.onDataUpdate(undefined);
  },
  methods: {
    severityLevel,
    // The icon grows with the text of the rows
    iconStyle(severity) {
      const color = Number(severity) === 0
        ? "severityZeroColor"
        : { low: "severityLowColor", medium: "severityMediumColor", high: "severityHighColor" }[severityLevel(severity)];
      return {
        color: this.wgt.getPropertyValue(color),
        fontSize: numberOr(this.wgt.getPropertyValue("rowFontSize"), 12) * 2 + "px"
      };
    },
    // The style properties of the header and of the rows have the same names, after "header" or "row"
    cellStyle(part, fontSize, fontWeight) {
      return {
        backgroundColor: this.wgt.getPropertyValue(part + "BackgroundColor"),
        color: this.wgt.getPropertyValue(part + "FontColor"),
        fontSize: numberOr(this.wgt.getPropertyValue(part + "FontSize"), fontSize) + "px",
        fontWeight: numberOr(this.wgt.getPropertyValue(part + "FontWeight"), fontWeight),
        textAlign: this.wgt.getPropertyValue(part + "TextAlignment")
      };
    },
    cell(row, column) {
      const value = row[column];
      if (column !== "first" && column !== "last") return value;
      return Number.isFinite(value) ? new Date(value).toLocaleString() : "---";
    }
  }
};
</script>

<style scoped>
.alarm-count-table { overflow: hidden; box-sizing: border-box; }
.table-scroll { width: 100%; height: 100%; overflow: auto; }
table { width: 100%; border-collapse: collapse; }
th, td { border-style: solid; padding: 6px 8px; white-space: nowrap; }
th { position: sticky; top: 0; z-index: 1; }
/* The alarm text gets the room left by the other columns and wraps */
td.text { width: 100%; min-width: 150px; white-space: normal; overflow-wrap: anywhere; }
td.severity i { line-height: 1; vertical-align: middle; cursor: default; }
/* The message looks like the rows, but always centered and an error always red */
td.message { padding: 12px 8px; text-align: center !important; white-space: normal; }
td.message.error { color: #c62828 !important; }
</style>

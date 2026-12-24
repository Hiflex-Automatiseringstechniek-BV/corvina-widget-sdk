<template>
  <div :style="widgetStyle" class="historical-data-table">
    <div class="table-scroll">
      <table>
        <thead>
          <tr>
            <th :style="[headerStyle, cellBorderStyle]" :title="timestampHeader">{{ timestampHeader }}</th>
            <th
              v-for="column in columns"
              :key="column"
              :style="[headerStyle, cellBorderStyle]"
              :title="headerLabel(column)"
            >
              {{ headerLabel(column) }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="rows.length === 0">
            <td
              :colspan="columnCount + 1"
              class="empty-state"
              :class="{ 'error-state': fetchError }"
              :style="cellBorderStyle"
            >
              {{ fetchError ? errorText : emptyText }}
            </td>
          </tr>
          <tr v-for="(row, rowIndex) in rows" :key="rowIndex">
            <td :style="[rowStyle, cellBorderStyle]" :title="row.timestamp">{{ row.timestamp }}</td>
            <td
              v-for="column in columns"
              :key="column"
              :style="[rowStyle, cellBorderStyle]"
              :title="row.values[column - 1]"
            >
              {{ row.values[column - 1] }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  name: "DelimiterDataTable",
  props: ["wgt"],
  data: function() {
    return {
      rows: [],
      fetchError: false
    };
  },
  computed: {
    widgetStyle() {
      return this.wgt.getStyles();
    },
    datalinks() {
      return this.wgt.datalinks;
    },
    columnCount() {
      const count = Number(this.wgt.getPropertyValue("columnCount"));
      return Number.isFinite(count) ? Math.max(1, Math.floor(count)) : 1;
    },
    columns() {
      return Array.from({ length: this.columnCount }, (_, index) => index + 1);
    },
    columnHeaders() {
      const headers = this.wgt.getPropertyValue("columnHeaders");
      return Array.isArray(headers) ? headers : [];
    },
    timestampHeader() {
      return this.wgt.getPropertyValue("timestampHeader") ?? "Date and time";
    },
    emptyText() {
      return this.wgt.getPropertyValue("emptyText") ?? "No historical data";
    },
    errorText() {
      return this.wgt.getPropertyValue("errorText") ?? "Failed to load historical data";
    },
    separator() {
      // Allow escape sequences for characters that can't be typed in the property editor.
      const escapes = { t: "\t", n: "\n", r: "\r", "\\": "\\" };
      return String(this.wgt.getPropertyValue("separator") ?? ";")
        .replace(/\\([tnr\\])/g, (_, char) => escapes[char]);
    },
    dataTimeSortOrder() {
      return this.wgt.getPropertyValue("dataTimeSortOrder") === "ascending" ? "ascending" : "descending";
    },
    headerStyle() {
      return {
        backgroundColor: this.wgt.getPropertyValue("headerBackgroundColor") || "#000000",
        color: this.wgt.getPropertyValue("headerFontColor") || "#ffffff",
        fontSize: (Number(this.wgt.getPropertyValue("headerFontSize")) || 15) + "px",
        fontWeight: Number(this.wgt.getPropertyValue("headerFontWeight")) || 700,
        textAlign: this.wgt.getPropertyValue("headerTextAlignment") || "left"
      };
    },
    rowStyle() {
      return {
        backgroundColor: this.wgt.getPropertyValue("rowBackgroundColor") || "#ffffff",
        color: this.wgt.getPropertyValue("rowFontColor") || "#969696",
        fontSize: (Number(this.wgt.getPropertyValue("rowFontSize")) || 15) + "px",
        fontWeight: Number(this.wgt.getPropertyValue("rowFontWeight")) || 600,
        textAlign: this.wgt.getPropertyValue("rowTextAlignment") || "center"
      };
    },
    cellBorderStyle() {
      const configuredSize = Number(this.wgt.getPropertyValue("tableBorderSize"));
      return {
        borderWidth: (Number.isFinite(configuredSize) && configuredSize >= 0 ? configuredSize : 1) + "px",
        borderColor: this.wgt.getPropertyValue("tableBorderColor") || "#F0F0F0"
      };
    }
  },
  watch: {
    datalinks() {
      this.wgt.scheduleFetch("datalinks changed");
    },
    separator: {
      immediate: true,
      handler() {
        this.refreshRows(this.lastData || []);
      }
    },
    columnCount: {
      handler() {
        this.refreshRows(this.lastData || []);
      }
    },
    dataTimeSortOrder: {
      handler() {
        this.refreshRows(this.lastData || []);
      }
    }
  },
  methods: {
    headerLabel(column) {
      return this.columnHeaders[column - 1] || "Column " + column;
    },
    refreshRows(data) {
      this.lastData = data || [];
      const direction = this.dataTimeSortOrder === "descending" ? -1 : 1;
      const sortedData = this.lastData
        .map((sample, index) => ({ sample, index, timestamp: new Date(sample.ts).getTime() }))
        .sort((a, b) => {
          if (!Number.isFinite(a.timestamp)) return Number.isFinite(b.timestamp) ? 1 : a.index - b.index;
          if (!Number.isFinite(b.timestamp)) return -1;
          return (a.timestamp - b.timestamp) * direction || a.index - b.index;
        })
        .map(item => item.sample);
      this.rows = sortedData.map(sample => {
        const text = sample && sample.v != null ? String(sample.v) : "";
        const values = this.separator ? text.split(this.separator) : [text];
        for (let index = values.length; index < this.columnCount; index++) values.push("");
        return {
          timestamp: new Date(sample.ts).toLocaleString(),
          values: values.slice(0, this.columnCount)
        };
      });
    }
  },
  mounted: function() {
    this.lastData = [];
    this.wgt.onDataUpdate((data, error) => {
      this.fetchError = !!error;
      this.refreshRows(data);
    });
    this.wgt.scheduleFetch("widget mounted");
  },
  beforeDestroy: function() {
    this.wgt.cancelScheduledFetch();
    this.wgt.onDataUpdate(undefined);
  }
};
</script>

<style scoped>
.historical-data-table {
  overflow: hidden;
  box-sizing: border-box;
  background: #ffffff;
  color: #333333;
}
.table-scroll {
  width: 100%;
  height: 100%;
  overflow: auto;
  box-sizing: border-box;
}
table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}
th, td {
  border: 1px solid #F0F0F0;
  padding: 6px 8px;
  text-align: left;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
th {
  position: sticky;
  top: 0;
  background: #000000;
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  z-index: 1;
}
td.empty-state {
  padding: 16px 8px;
  text-align: center;
  color: #777777;
  background: #ffffff;
}
td.empty-state.error-state {
  color: #c62828;
}
</style>

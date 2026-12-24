<template>
  <div class="column-headers-control">
    <div v-if="headers.length === 0" class="prop-control empty">
      No custom headers.<br>Generated column labels will be used.
    </div>
    <div v-for="(header, index) in headers" :key="index" class="prop-control header-row">
      <div style="display: flex; width: 100%; align-content: stretch;">
        <div class="v-input prop-input-text v-input--hide-details v-input--is-label-active v-input--is-dirty v-input--dense theme--light v-text-field v-text-field--is-booted">
          <div class="v-input__control">
            <div class="v-input__slot">
              <div class="v-text-field__slot">
                <label class="v-label v-label--active theme--light" style="left: 0px; right: auto; position: absolute;">Column {{ index + 1 }}</label>
                <input type="text" :value="header" @change="update(index, $event.target.value)">
              </div>
              <div class="v-input__append-inner header-actions">
                <button type="button" class="header-clear" title="Remove header" @click="remove(index)">&#10005;</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- prop-control: the indent of the properties panel, like the header fields above -->
    <div class="prop-control">
      <button type="button" class="add" :disabled="headers.length >= columnCount" @click="add">
        Add Header
      </button>
    </div>
  </div>
</template>

<script>
import { projectStore } from "corvina";

export default {
  name: "DelimiterDataTableColumnHeadersPropControl",
  props: ["wgt", "propName", "prop", "display"],
  computed: {
    headers() {
      const value = this.prop && typeof this.prop.unwrap === "function"
        ? this.prop.unwrap()
        : this.prop;
      return Array.isArray(value) ? value.map(header => header == null ? "" : String(header)) : [];
    },
    columnCount() {
      const count = Number(this.wgt.getPropertyValue("columnCount"));
      return Number.isFinite(count) ? Math.max(1, Math.floor(count)) : 1;
    }
  },
  methods: {
    write(headers) {
      projectStore.setWidgetValue({
        wgtId: this.wgt.id,
        prop: this.propName,
        value: headers,
        record: true
      });
    },
    add() {
      const headers = this.headers.slice();
      headers.push("");
      this.write(headers);
    },
    update(index, value) {
      const headers = this.headers.slice();
      headers[index] = value;
      this.write(headers);
    },
    remove(index) {
      this.write(this.headers.filter((header, i) => i !== index));
    }
  }
};
</script>

<style scoped>
.column-headers-control { display: flex; flex-direction: column; padding-bottom: 8px; }
.empty { padding-top: 4px; padding-bottom: 4px; color: rgba(0, 0, 0, .6); font-size: 12px; }
.header-row { width: 100%; margin-top: 6px; }
.header-actions { display: flex; align-items: center; margin-top: 0; align-self: center; }
.header-clear { width: 22px; height: 22px; padding: 0; border: none; background: transparent; color: inherit; opacity: .6; cursor: pointer; font: inherit; }
.header-clear:hover { opacity: 1; }
.add { align-self: flex-start; padding: 0 6px; height: 24px; border: none; border-radius: 4px; background: transparent; color: var(--v-primary-base, #1976d2); cursor: pointer; font: inherit; font-size: 12px; font-weight: 500; letter-spacing: .5px; text-transform: uppercase; }
.add:hover:not(:disabled) { background: rgba(127, 127, 127, .15); }
.add:disabled { opacity: .4; cursor: default; }
</style>

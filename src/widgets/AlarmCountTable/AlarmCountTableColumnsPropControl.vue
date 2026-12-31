<template>
  <div class="columns-control">
    <div class="prop-control acttitle">{{ display }}</div>
    <div v-for="(column, index) in columns" :key="column.name" class="prop-control column-row">
      <label class="name" title="Show or hide the column">
        <input type="checkbox" :checked="column.visible" :disabled="column.visible && visibleCount === 1" @change="toggle(index)">
        {{ i18n.t(column.name) }}
      </label>
      <button type="button" title="Move up" :disabled="index === 0" @click="move(index, -1)">&#9650;</button>
      <button type="button" title="Move down" :disabled="index === columns.length - 1" @click="move(index, 1)">&#9660;</button>
    </div>
  </div>
</template>

<script>
import { projectStore } from "corvina";
import { tableTexts, savedColumns } from "./columns";

export default {
  name: "AlarmCountTableColumnsPropControl",
  props: ["wgt", "propName", "prop", "display"],
  data() {
    return { i18n: tableTexts };
  },
  computed: {
    columns() {
      return savedColumns(this.prop && typeof this.prop.unwrap === "function" ? this.prop.unwrap() : this.prop);
    },
    // The last visible column can't be hidden
    visibleCount() {
      return this.columns.filter(column => column.visible).length;
    }
  },
  methods: {
    write(columns) {
      projectStore.setWidgetValue({ wgtId: this.wgt.id, prop: this.propName, value: columns, record: true });
    },
    toggle(index) {
      this.write(this.columns.map((column, i) => i === index ? { ...column, visible: !column.visible } : column));
    },
    move(index, step) {
      const columns = this.columns.slice();
      columns.splice(index + step, 0, columns.splice(index, 1)[0]);
      this.write(columns);
    }
  }
};
</script>

<style scoped>
.columns-control { padding-bottom: 8px; }
.acttitle { padding-top: 4px; padding-bottom: 4px; color: rgba(0, 0, 0, .6); font-size: 12px; }
.column-row { display: flex; align-items: center; font-size: 12px; }
.name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; cursor: pointer; }
.name input { margin: 0 6px 0 0; vertical-align: middle; }
button { width: 24px; height: 24px; padding: 0; border: none; border-radius: 4px; background: transparent; color: inherit; font-size: 10px; cursor: pointer; opacity: .7; }
button:hover:not(:disabled) { background: rgba(127, 127, 127, .15); opacity: 1; }
button:disabled { opacity: .25; cursor: default; }
</style>

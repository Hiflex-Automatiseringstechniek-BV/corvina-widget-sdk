import { BaseGallery } from "corvina";
import AlarmCountTablePropsHandler from "./AlarmCountTablePropsHandler";
import { widgetType } from "./defs";
import { savedColumns } from "./columns";

class AlarmCountTableGallery extends BaseGallery {
  constructor() {
    super();
    this.propsHandler = new AlarmCountTablePropsHandler();
  }

  // State of a widget added to the dashboard from the gallery
  getDefaultConfiguration() {
    const now = Date.now();
    return {
      type: widgetType,
      id: "AlarmCountTable",
      class: "AlarmCountTable",
      from: now - 24 * 3600 * 1000,
      to: now,
      columns: savedColumns([]),
      filterName: "",
      filterDevice: "",
      filterDescription: "",
      filterSeverity: "all",
      maxAlarms: 5000,
      refreshTrigger: "",
      severityIcon: "warning",
      severityZeroColor: "#8bc23f",
      severityLowColor: "#efc411",
      severityMediumColor: "#f7931e",
      severityHighColor: "#ce154e",
      tableBorderSize: 1,
      tableBorderColor: "#F0F0F0",
      headerBackgroundColor: "#000000",
      headerFontColor: "#ffffff",
      headerFontSize: 12,
      headerFontWeight: 700,
      headerTextAlignment: "left",
      rowBackgroundColor: "#ffffff",
      rowFontColor: "#969696",
      rowFontSize: 12,
      rowFontWeight: 400,
      rowTextAlignment: "left",
      width: 960,
      height: 300,
      x: 0,
      y: 0,
      cx: 480,
      cy: 150
    };
  }
}

export const alarmCountTableGallery = new AlarmCountTableGallery();

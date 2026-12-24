import { BaseGallery } from "corvina";
import DelimiterDataTablePropsHandler from "./DelimiterDataTablePropsHandler";
import { widgetType } from "./defs";

class DelimiterDataTableGallery extends BaseGallery {
  constructor() {
    super();
    this.propsHandler = new DelimiterDataTablePropsHandler();
  }

  getDefaultConfiguration() {
    return {
      type: widgetType,
      id: "DelimiterDataTable",
      class: "DelimiterDataTable",
      columnCount: 3,
      maxSamples: 1000,
      refreshTrigger: "",
      dataTimeSortOrder: "descending",
      separator: ";",
      columnHeaders: [],
      timestampHeader: "Date and time",
      emptyText: "No historical data",
      errorText: "Failed to load historical data",
      headerBackgroundColor: "#000000",
      headerFontColor: "#ffffff",
      headerFontSize: 15,
      headerFontWeight: 700,
      headerTextAlignment: "left",
      tableBorderSize: 1,
      tableBorderColor: "#F0F0F0",
      rowBackgroundColor: "#ffffff",
      rowFontColor: "#969696",
      rowFontSize: 15,
      rowFontWeight: 600,
      rowTextAlignment: "center",
      width: 420,
      height: 260,
      x: 0,
      y: 0,
      cx: 210,
      cy: 130
    };
  }
}

export const delimiterDataTableGallery = new DelimiterDataTableGallery();

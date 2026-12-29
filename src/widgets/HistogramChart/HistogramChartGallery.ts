import { BaseGallery } from "corvina";
import HistogramChartPropsHandler from "./HistogramChartPropsHandler";
import { widgetType } from "./defs";

class HistogramChartGallery extends BaseGallery {

  constructor() {
    super();
    this.propsHandler = new HistogramChartPropsHandler();
  }

  // State of a widget added to the dashboard from the gallery
  getDefaultConfiguration() {
    const now = Date.now();
    return {
      "type": widgetType,
      "id": "HistogramChart",
      "class": "HistogramChart",
      "tagReference": "",
      "from": now - 3600 * 1000,
      "to": now,
      "bins": 10,
      "maxSamples": 1000,
      "refreshTrigger": "",
      "xAxisTitle": "Value",
      "yAxisTitle": "Count",
      "titleFontSize": 14,
      "titleFontWeight": 400,
      "titleFontColor": "#444444",
      "labelFontSize": 12,
      "labelFontWeight": 400,
      "labelFontColor": "#444444",
      "barColor": "#1976d2",
      "chartBackColor": "#ffffff",
      "width": 420,
      "height": 280,
      "x": 0,
      "y": 0,
      "cx": 210,
      "cy": 140
    };
  }
}

export const histogramChartGallery = new HistogramChartGallery();

import { IPropertyHandler, BaseGraphicPropsHandler } from "corvina";

/*
 * Properties shown in the properties panel of the editor. BaseGraphicPropsHandler adds the standard
 * ones of the widget box: position and size, visibility, background, borders, permissions.
 */
export default class HistogramChartPropsHandler extends BaseGraphicPropsHandler {
  tagReference: IPropertyHandler;
  barColor: IPropertyHandler;
  chartBackColor: IPropertyHandler;
  maxSamples: IPropertyHandler;
  refreshTrigger: IPropertyHandler;
  xAxisTitle: IPropertyHandler;
  yAxisTitle: IPropertyHandler;
  titleFontSize: IPropertyHandler;
  titleFontWeight: IPropertyHandler;
  titleFontColor: IPropertyHandler;
  labelFontSize: IPropertyHandler;
  labelFontWeight: IPropertyHandler;
  labelFontColor: IPropertyHandler;
  bins: IPropertyHandler;
  from: IPropertyHandler;
  to: IPropertyHandler;

  createCustomPropsHandler() {
    super.createCustomPropsHandler();

    this.tagReference = {
      layer: "attributes",
      type: "datasource",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      display: "Tag",
      description: "Numeric tag whose historical samples are counted in the histogram"
    };

    this.xAxisTitle = {
      layer: "Configure",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: true,
      display: "Horizontal Axis Title",
      description: "Text below the horizontal axis, which shows the values of the tag, e.g. Temperature (°C). Translatable; leave it empty for no title"
    };

    this.yAxisTitle = {
      layer: "Configure",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: true,
      display: "Vertical Axis Title",
      description: "Text beside the vertical axis, which shows how many samples each bar counts, e.g. Number of samples. Translatable; leave it empty for no title"
    };

    this.barColor = {
      layer: "attributes",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: false,
      display: "Bar Color",
      description: "Fill color of the histogram bars"
    };

    this.chartBackColor = {
      layer: "attributes",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: false,
      display: "Chart Background Color",
      description: "Background color of the chart area, behind the bars. The area around it, with the axis texts, shows the background of the widget"
    };

    this.maxSamples = {
      layer: "Configure",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      display: "Maximum Samples",
      description: "Maximum number of historical samples to request",
      propControlOptions: { min: 1, max: 100000 }
    };

    this.refreshTrigger = {
      layer: "Configure",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Refresh Trigger",
      description: "Boolean, numeric, or string tag whose value changes trigger a refresh of the historical data, from Start Date up to now"
    };
    
    this.bins = {
      layer: "Configure",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      display: "Bins",
      description: "Target number of value intervals in the histogram",
      propControlOptions: { min: 1, max: 100 }
    };

    this.from = {
      layer: "Clock",
      type: "datetime",
      propControl: "CombinedDateTimePropControl",
      readOnly: false,
      attachTag: true,
      display: "Start Date",
      description: "Start of the historical data window; linked to the dashboard DataWindow when available"
    };

    this.to = {
      layer: "Clock",
      type: "datetime",
      propControl: "CombinedDateTimePropControl",
      readOnly: false,
      attachTag: true,
      display: "End Date",
      description: "End of the historical data window; linked to the dashboard DataWindow when available"
    };

    this.titleFontSize = {
      layer: "Font",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Axis Title Font Size",
      description: "The font size of the titles of the axes, in pixels"
    };

    this.titleFontWeight = {
      layer: "Font",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Axis Title Font Weight",
      description: "The font weight of the titles of the axes: 400 is normal, 700 bold"
    };

    this.titleFontColor = {
      layer: "Font",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Axis Title Font Color",
      description: "The color of the titles of the axes"
    };

    this.labelFontSize = {
      layer: "Font",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Axis Label Font Size",
      description: "The font size of the values along the axes, in pixels"
    };

    this.labelFontWeight = {
      layer: "Font",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Axis Label Font Weight",
      description: "The font weight of the values along the axes: 400 is normal, 700 bold"
    };

    this.labelFontColor = {
      layer: "Font",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Axis Label Font Color",
      description: "The color of the values along the axes"
    };
  }
}

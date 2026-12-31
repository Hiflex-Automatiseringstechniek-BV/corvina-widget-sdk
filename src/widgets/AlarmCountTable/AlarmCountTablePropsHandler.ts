import { IPropertyHandler, BaseGraphicPropsHandler } from "corvina";

export default class AlarmCountTablePropsHandler extends BaseGraphicPropsHandler {
  columns: IPropertyHandler;
  maxAlarms: IPropertyHandler;
  refreshTrigger: IPropertyHandler;
  tableBorderSize: IPropertyHandler;
  tableBorderColor: IPropertyHandler;
  headerBackgroundColor: IPropertyHandler;
  headerFontColor: IPropertyHandler;
  headerFontSize: IPropertyHandler;
  headerFontWeight: IPropertyHandler;
  headerTextAlignment: IPropertyHandler;
  rowBackgroundColor: IPropertyHandler;
  rowFontColor: IPropertyHandler;
  rowFontSize: IPropertyHandler;
  rowFontWeight: IPropertyHandler;
  rowTextAlignment: IPropertyHandler;  
  severityIcon: IPropertyHandler;
  severityZeroColor: IPropertyHandler;
  severityLowColor: IPropertyHandler;
  severityMediumColor: IPropertyHandler;
  severityHighColor: IPropertyHandler;
  filterName: IPropertyHandler;
  filterDevice: IPropertyHandler;
  filterDescription: IPropertyHandler;
  filterSeverity: IPropertyHandler;
  from: IPropertyHandler;
  to: IPropertyHandler;

  createCustomPropsHandler() {
    super.createCustomPropsHandler();

    this.columns = {
      layer: "attributes",
      type: "object",
      propControl: "AlarmCountTableColumnsPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Columns",
      description: "The columns from left to right, each with its name (first, last, count, severity, device, name or text) and visible: true or false"
    };

    this.maxAlarms = {
      layer: "Configure",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Maximum Alarms",
      description: "Maximum number of alarms to load and count, from 1 to 10000. The filters on severity and alarm name are applied before loading, those on device name and description to the loaded alarms. With more alarms only the newest are counted, and a message above the list says so",
      propControlOptions: { min: 1, max: 10000 }
    };

    this.refreshTrigger = {
      layer: "Configure",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Refresh Trigger",
      description: "Boolean, numeric, or string tag whose value changes count the alarms again, from Start Date up to now"
    };

    this.tableBorderSize = {
      layer: "Table Style",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Border Size",
      description: "Thickness of the horizontal lines between the rows, in pixels: 0 removes them"
    };

    this.tableBorderColor = {
      layer: "Table Style",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Border Color",
      description: "Color of the horizontal lines between the rows"
    };

    this.headerBackgroundColor = {
      layer: "Header Style",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Background Color",
      description: "Background color of the column headers"
    };

    this.headerFontColor = {
      layer: "Header Style",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Font Color",
      description: "Text color of the column headers"
    };

    this.headerFontSize = {
      layer: "Header Style",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Font Size",
      description: "Text size of the column headers, in pixels"
    };

    this.headerFontWeight = {
      layer: "Header Style",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Font Weight",
      description: "Text weight of the column headers: 400 is normal, 700 bold"
    };

    this.headerTextAlignment = {
      layer: "Header Style",
      type: "select",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Text Alignment",
      description: "Horizontal alignment of the text of the column headers",
      options: [
        { value: "left", display: "Left" },
        { value: "center", display: "Center" },
        { value: "right", display: "Right" }
      ]
    };

    this.rowBackgroundColor = {
      layer: "Row Style",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Background Color",
      description: "Background color of the rows"
    };

    this.rowFontColor = {
      layer: "Row Style",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Font Color",
      description: "Text color of the rows"
    };

    this.rowFontSize = {
      layer: "Row Style",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Font Size",
      description: "Text size of the rows, in pixels"
    };

    this.rowFontWeight = {
      layer: "Row Style",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Font Weight",
      description: "Text weight of the rows: 400 is normal, 700 bold"
    };

    this.rowTextAlignment = {
      layer: "Row Style",
      type: "select",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Text Alignment",
      description: "Horizontal alignment of the text of the rows",
      options: [
        { value: "left", display: "Left" },
        { value: "center", display: "Center" },
        { value: "right", display: "Right" }
      ]
    };
    this.severityIcon = {
      layer: "Severity Icon",
      type: "select-icon",
      propControl: "IconPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Icon",
      description: "Icon shown in the severity column; Material icon name or a Corvina icon (ecc-...)"
    };

    this.severityZeroColor = {
      layer: "Severity Icon",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Severity 0 Color",
      description: "Color of the icon of alarms with severity 0"
    };

    this.severityLowColor = {
      layer: "Severity Icon",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Low Color",
      description: "Color of the icon of alarms with a low severity (1-2)"
    };

    this.severityMediumColor = {
      layer: "Severity Icon",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Medium Color",
      description: "Color of the icon of alarms with a medium severity (3-4)"
    };

    this.severityHighColor = {
      layer: "Severity Icon",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "High Color",
      description: "Color of the icon of alarms with a high severity (5-6)"
    };

    this.filterName = {
      layer: "Filter",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Alarm Name",
      description: "Count only alarms with this text in the name of the alarm, in upper or lower case; * stands for any characters. Leave it empty for all alarms"
    };

    this.filterDevice = {
      layer: "Filter",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Device Name",
      description: "Count only alarms with this text in the name of the device, in upper or lower case; * stands for any characters. Leave it empty for all alarms"
    };

    this.filterDescription = {
      layer: "Filter",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Description",
      description: "Count only alarms with this text in the alarm text, in upper or lower case; * stands for any characters. Leave it empty for all alarms"
    };

    this.filterSeverity = {
      layer: "Filter",
      type: "select",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Severity",
      description: "Count only alarms with this severity: all, low (0-2), medium (3-4) or high (5-6)",
      options: [
        { value: "all", display: "All" },
        { value: "low", display: "Low (0-2)" },
        { value: "medium", display: "Medium (3-4)" },
        { value: "high", display: "High (5-6)" }
      ]
    };

    this.from = {
      layer: "Clock",
      type: "datetime",
      propControl: "CombinedDateTimePropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Start Date",
      description: "Start of the period in which the alarms are counted: a date, e.g. the start date of a Data Window"
    };

    this.to = {
      layer: "Clock",
      type: "datetime",
      propControl: "CombinedDateTimePropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "End Date",
      description: "End of the period in which the alarms are counted: a date, e.g. the end date of a Data Window"
    };

  }
}

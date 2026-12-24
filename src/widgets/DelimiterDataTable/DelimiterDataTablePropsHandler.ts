import { IPropertyHandler, BaseGraphicPropsHandler } from "corvina";

export default class DelimiterDataTablePropsHandler extends BaseGraphicPropsHandler {
  tagReference: IPropertyHandler;
  columnCount: IPropertyHandler;
  separator: IPropertyHandler;
  maxSamples: IPropertyHandler;
  refreshTrigger: IPropertyHandler;
  dataTimeSortOrder: IPropertyHandler;
  from: IPropertyHandler;
  to: IPropertyHandler;
  headerBackgroundColor: IPropertyHandler;
  headerFontColor: IPropertyHandler;
  headerFontSize: IPropertyHandler;
  headerFontWeight: IPropertyHandler;
  headerTextAlignment: IPropertyHandler;
  tableBorderSize: IPropertyHandler;
  tableBorderColor: IPropertyHandler;
  rowBackgroundColor: IPropertyHandler;
  rowFontColor: IPropertyHandler;
  rowFontSize: IPropertyHandler;
  rowFontWeight: IPropertyHandler;
  rowTextAlignment: IPropertyHandler;
  timestampHeader: IPropertyHandler;
  columnHeaders: IPropertyHandler;
  emptyText: IPropertyHandler;
  errorText: IPropertyHandler;

  createCustomPropsHandler() {
    super.createCustomPropsHandler();

    this.tagReference = {
      layer: "attributes",
      type: "datasource",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Historical data",
      description: "Data source whose history will be shown in the table"
    };

    this.columnCount = {
      layer: "attributes",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Data columns",
      description: "Number of columns created after splitting the value"
    };

    this.separator = {
      layer: "attributes",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "List separator",
      description: "Character(s) used to separate values within a historical sample. Use \\t for tab, \\n for newline"
    };

    this.maxSamples = {
      layer: "Configure",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Max. Samples",
      description: "Maximum number of historical samples to fetch"
    };

    this.refreshTrigger = {
      layer: "Configure",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Refresh Trigger",
      description: "Boolean, numeric, or string tag whose value changes trigger a refresh of the historical data"
    };

    this.dataTimeSortOrder = {
      layer: "attributes",
      type: "select",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Data Time Sort Order",
      description: "Order historical samples by data time",
      options: [
        { value: "ascending", display: "Ascending" },
        { value: "descending", display: "Descending" }
      ]
    };

    this.timestampHeader = {
      layer: "attributes",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: true, // translatable property
      display: "Timestamp Header",
      description: "Header text of the date and time column"
    };

    this.columnHeaders = {
      layer: "attributes",
      type: "object",
      propControl: "DelimiterDataTableColumnHeadersPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Column Headers",
      description: "Optional header text for each data column"
    };

    this.emptyText = {
      layer: "Configure",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: true, // translatable property
      display: "Empty Text",
      description: "Text shown when the selected time window contains no data"
    };

    this.errorText = {
      layer: "Configure",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: true, // translatable property
      display: "Error Text",
      description: "Text shown when loading the historical data fails"
    };

    this.from = {
      layer: "Clock",
      type: "datetime",
      propControl: "CombinedDateTimePropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Start Date",
      description: "Start of the historical time window"
    };

    this.to = {
      layer: "Clock",
      type: "datetime",
      propControl: "CombinedDateTimePropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "End Date",
      description: "End of the historical time window"
    };

    this.tableBorderSize = {
      layer: "Table Style",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Border Size",
      description: "Width of the table cell borders"
    };

    this.tableBorderColor = {
      layer: "Table Style",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Border Color",
      description: "Color of the table cell borders"
    };

    this.headerBackgroundColor = {
      layer: "Header Style",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Background Color",
      description: "Background color of the table header"
    };

    this.headerFontColor = {
      layer: "Header Style",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Font Color",
      description: "Text color of the table header"
    };

    this.headerFontSize = {
      layer: "Header Style",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Font Size",
      description: "Text size of the table header"
    };

    this.headerFontWeight = {
      layer: "Header Style",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Font Weight",
      description: "Text weight of the table header"
    };

    this.headerTextAlignment = {
      layer: "Header Style",
      type: "select",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Header Text Alignment",
      description: "Horizontal alignment of the table header text",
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
      description: "Background color of the data rows"
    };

    this.rowFontColor = {
      layer: "Row Style",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Font Color",
      description: "Text color of the data rows"
    };

    this.rowFontSize = {
      layer: "Row Style",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Font Size",
      description: "Text size of the data rows"
    };

    this.rowFontWeight = {
      layer: "Row Style",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Font Weight",
      description: "Text weight of the data rows"
    };

    this.rowTextAlignment = {
      layer: "Row Style",
      type: "select",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Text Alignment",
      description: "Horizontal alignment of the data row text",
      options: [
        { value: "left", display: "Left" },
        { value: "center", display: "Center" },
        { value: "right", display: "Right" }
      ]
    };
  }
}

import { IPropertyHandler, BaseGraphicPropsHandler } from "corvina";

/*
 * Properties shown in the properties panel of the editor. BaseGraphicPropsHandler adds the standard
 * ones of the widget box: position and size, visibility, background, borders, permissions.
 */
export default class NumericLabelPropsHandler extends BaseGraphicPropsHandler {
  value: IPropertyHandler;
  format: IPropertyHandler;
  unit: IPropertyHandler;
  min: IPropertyHandler;
  max: IPropertyHandler;
  valueFontSize: IPropertyHandler;
  valueFontWeight: IPropertyHandler;
  valueFontColor: IPropertyHandler;
  unitFontSize: IPropertyHandler;
  unitFontWeight: IPropertyHandler;
  unitFontColor: IPropertyHandler;
  hAlign: IPropertyHandler;
  vAlign: IPropertyHandler;

  createCustomPropsHandler() {
    super.createCustomPropsHandler();

    this.value = {
      layer: "attributes",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      attachTagPermission: "readwrite",
      supportI18n: false,
      display: "Value",
      description: "The number shown, e.g. a temperature, pressure or power reading. Connect it to a numeric tag or a formula. Only with a tag the user can click the value to type a new one, written to the tag when its permission allows writing (read/write or write)"
    };

    this.format = {
      layer: "attributes",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Numeric Format",
      description: "Pattern of the number: '0' a required digit, '#' an optional digit, '.' or ',' the decimal symbol; with both symbols, the last one is the decimal symbol and the other the thousands separator. Examples: '#.##' -> 3.14, '0.0' -> 3.1, '#,##0.00' -> 1,234.57, '#.##0,00' -> 1.234,57, '#' -> 3. Missing or no-data values show '---'"
    };

    this.unit = {
      layer: "attributes",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: true, // translatable property: units such as "pcs" differ per language
      display: "Unit",
      description: "Text shown to the right of the number, e.g. °C, %, kW, bar. Translatable; can also come from a string tag holding the unit of the measurement"
    };

    this.min = {
      layer: "attributes",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Min",
      description: "Lowest value the user may type when editing Value; a lower one is refused with a message. Connect it to a numeric tag holding the lower limit of the setpoint, or leave it empty for no limit"
    };

    this.max = {
      layer: "attributes",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Max",
      description: "Highest value the user may type when editing Value; a higher one is refused with a message. Connect it to a numeric tag holding the upper limit of the setpoint, or leave it empty for no limit. Keep it above Min, or every entry is refused"
    };

    this.valueFontSize = {
      layer: "Font",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Value Font Size",
      description: "Font size of the number, in pixels. The number and the unit shrink together when they do not fit the widget"
    };

    this.valueFontWeight = {
      layer: "Font",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Value Font Weight",
      description: "Thickness of the number font, from 100 (thin) to 900 (black): 400 regular, 500 medium, 700 bold"
    };

    this.valueFontColor= {
      layer: "Font",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Value Font Color",
      description: "Color of the number. Can be connected to a string tag or formula giving a color"
    };

    this.unitFontSize = {
      layer: "Font",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Unit Font Size",
      description: "Font size of the unit, in pixels"
    };

    this.unitFontWeight = {
      layer: "Font",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Unit Font Weight",
      description: "Thickness of the unit font, from 100 (thin) to 900 (black): 400 regular, 500 medium, 700 bold"
    };

    this.unitFontColor= {
      layer: "Font",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Unit Font Color",
      description: "Color of the unit. Can be connected to a string tag or formula giving a color"
    };

    this.hAlign = {
      layer: "Font",
      type: "select",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Horizontal Alignment",
      description: "Horizontal position of the number and the unit in the widget: left, center or right",
      options: [
        { value: "left", display: "Left" },
        { value: "center", display: "Center" },
        { value: "right", display: "Right" }
      ]
    };

    this.vAlign = {
      layer: "Font",
      type: "select",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Vertical Alignment",
      description: "Vertical position of the number and the unit in the widget: top, middle or bottom",
      options: [
        { value: "top", display: "Top" },
        { value: "center", display: "Middle" },
        { value: "bottom", display: "Bottom" }
      ]
    };
    
    this.usePermissions = {
      layer: "Permissions",
      type: "boolean",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      display: "Enable user / group permissions",
      description: "Limit the widget to the user(s) and / or group(s) below"
    };

    this.visibleForGroups = {
      layer: "Permissions",
      type: "object",
      propControl: "GroupsListPropControl",
      attachTag: false,
      display: "Visible for user(s) and / or group(s)",
      description: "The user(s) and / or group(s) that see the widget"
    };

    this.enabledForGroups = {
      layer: "Permissions",
      type: "object",
      propControl: "GroupsListPropControl",
      attachTag: false,
      display: "Enabled for user(s) and / or group(s)",
      description: "The user(s) and / or group(s) that can use the widget"
    };
  }
}

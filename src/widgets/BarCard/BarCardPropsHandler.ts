import { IPropertyHandler, BaseGraphicPropsHandler } from "corvina";

/*
 * Properties shown in the properties panel of the editor. BaseGraphicPropsHandler adds the standard
 * ones of the widget box: position and size, visibility, background, borders, permissions.
 */
export default class BarCardPropsHandler extends BaseGraphicPropsHandler {
  value: IPropertyHandler;
  format: IPropertyHandler;
  unit: IPropertyHandler;
  min: IPropertyHandler;
  max: IPropertyHandler;
  description: IPropertyHandler;
  reverse: IPropertyHandler;
  barFillColor: IPropertyHandler;
  barBackColor: IPropertyHandler;
  barHeight: IPropertyHandler;
  barTransition: IPropertyHandler;
  barEndType: IPropertyHandler;
  fontSize: IPropertyHandler;
  fontWeight: IPropertyHandler;
  descriptionFontSize: IPropertyHandler;
  descriptionFontWeight: IPropertyHandler;
  fontColor: IPropertyHandler;
  cardColor: IPropertyHandler;
  cardRadius: IPropertyHandler;

  createCustomPropsHandler() {
    super.createCustomPropsHandler();

    this.value = {
      layer: "attributes",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Value",
      description: "The number shown on the card and by the bar, e.g. a level, temperature or load. Connect it to a numeric tag or a formula. Missing or no-data values show '---' and an empty bar"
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
      description: "Text after the value, e.g. °C, kW or pcs. Translatable; can also come from a string tag"
    };

    this.min = {
      layer: "attributes",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Min",
      description: "The value at which the bar is empty; lower values also show it empty. A number or a numeric tag"
    };

    this.max = {
      layer: "attributes",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Max",
      description: "The value at which the bar is full; higher values also show it full. Must be greater than Min. A number or a numeric tag"
    };

    this.description = {
      layer: "attributes",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: true, // translatable property
      display: "Description",
      description: "Text that says what the value is, e.g. Water temperature. Translatable; can also come from a string tag"
    };

    this.reverse = {
      layer: "Configure",
      type: "boolean",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Reverse",
      description: "Fill the bar from right to left. Can be connected to a boolean tag"
    };

    this.barFillColor = {
      layer: "Configure",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Bar Fill Color",
      description: "The color of the filled part of the bar. Connect it to a formula to change it with the value, e.g. red when it is too high"
    };

    this.barBackColor = {
      layer: "Configure",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Bar Background Color",
      description: "The color of the bar behind the filled part"
    };

    this.barHeight = {
      layer: "Configure",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Bar Height",
      description: "The thickness of the bar, in pixels"
    };

    this.barTransition = {
      layer: "Configure",
      type: "select",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Bar Animation Speed",
      description: "How fast the bar moves to a new value",
      options: [
        { value: 0, display: "Off" },
        { value: 0.25, display: "Fast" },
        { value: 0.5, display: "Medium" },
        { value: 1, display: "Slow" }
      ]
    };

    this.barEndType = {
      layer: "Configure",
      type: "select",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Bar End Type",
      description: "The shape of the ends of the bar: round or square",
      options: [
        { value: "round", display: "Round" },
        { value: "butt", display: "Square" }
      ]
    };

    this.fontSize = {
      layer: "Font",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Value Font Size",
      description: "The font size of the value and the unit, in pixels"
    };

    this.fontWeight = {
      layer: "Font",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Value Font Weight",
      description: "The font weight of the value and the unit: 400 is normal, 700 bold"
    };

    this.descriptionFontSize = {
      layer: "Font",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Description Font Size",
      description: "The font size of the description, in pixels"
    };

    this.descriptionFontWeight = {
      layer: "Font",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Description Font Weight",
      description: "The font weight of the description: 400 is normal, 700 bold"
    };

    this.fontColor= {
      layer: "Font",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Font Color",
      description: "The color of the description, the value and the unit"
    };

    this.cardColor= {
      layer: "Card",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Card Color",
      description: "The background color of the card"
    };

    this.cardRadius = {
      layer: "Card",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Card Corner Radius",
      description: "How round the corners of the card are, in pixels: 0 gives square corners"
    };

    this.bgColor.showConditions = { type: "never" };
    this.bgColor.hideConditions = {};
  }

}

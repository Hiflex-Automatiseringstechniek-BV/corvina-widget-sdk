import { IPropertyHandler, BaseGraphicPropsHandler } from "corvina";

/*
 * Properties shown in the properties panel of the editor. BaseGraphicPropsHandler adds the standard
 * ones of the widget box: position and size, visibility, background, borders, permissions.
 */
export default class GaugeCardPropsHandler extends BaseGraphicPropsHandler {
  value: IPropertyHandler;
  format: IPropertyHandler;
  label: IPropertyHandler;
  min: IPropertyHandler;
  max: IPropertyHandler;
  startAngle: IPropertyHandler;
  stopAngle: IPropertyHandler;
  reverse: IPropertyHandler;
  arcFillColor: IPropertyHandler;
  arcFillWidth: IPropertyHandler;
  arcBackColor: IPropertyHandler;
  arcBackWidth: IPropertyHandler;
  arcTransition: IPropertyHandler;
  arcEndType: IPropertyHandler;
  icon: IPropertyHandler;
  iconShow: IPropertyHandler;
  iconSize: IPropertyHandler;
  iconColor: IPropertyHandler;
  valueFontSize: IPropertyHandler;
  valueFontWeight: IPropertyHandler;
  valueFontColor: IPropertyHandler;
  labelFontSize: IPropertyHandler;
  labelFontWeight: IPropertyHandler;
  labelFontColor: IPropertyHandler;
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
      description: "The number shown in the middle and by the arc, e.g. a power, speed or temperature. Connect it to a numeric tag or a formula. Missing or no-data values show '---' and an empty arc"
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

    this.label = {
      layer: "attributes",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: true,
      display: "Label",
      description: "Text below the value, e.g. the unit (kW, °C) or a name (Pump 1). Translatable; can also come from a string tag"
    };

    this.min = {
      layer: "attributes",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Min",
      description: "The value at which the arc is empty; lower values also show it empty. A number or a numeric tag"
    };

    this.max = {
      layer: "attributes",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Max",
      description: "The value at which the arc is full; higher values also show it full. Must be greater than Min. A number or a numeric tag"
    };

    this.startAngle = {
      layer: "Configure",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Start Angle",
      description: "Where the arc starts, in degrees (-360 to 360): 0 is the top, 90 the right, -90 the left. E.g. -135 with Stop Angle 135 is open at the bottom, -90 with 90 is a half circle",
      propControlOptions: { min: -360, max: 360 }
    };

    this.stopAngle = {
      layer: "Configure",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Stop Angle",
      description: "Where the arc ends, in degrees (-360 to 360): 0 is the top, 90 the right, -90 the left. Lower than Start Angle, the arc runs counterclockwise",
      propControlOptions: { min: -360, max: 360 }
    };

    this.reverse = {
      layer: "Configure",
      type: "boolean",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Reverse",
      description: "Fill the arc from the stop angle back towards the start angle. Can be connected to a boolean tag"
    };

    this.arcFillColor = {
      layer: "Configure",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Arc Fill Color",
      description: "The color of the filled part of the arc. Connect it to a formula to change it with the value, e.g. red when it is too high"
    };

    this.arcFillWidth = {
      layer: "Configure",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Arc Fill Width",
      description: "The thickness of the filled part of the arc, 5 to 50 (the whole gauge is 200 wide)",
      propControlOptions: { min: 5, max: 50 }
    };

    this.arcBackColor = {
      layer: "Configure",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Arc Background Color",
      description: "The color of the arc behind the filled part"
    };

    this.arcBackWidth = {
      layer: "Configure",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Arc Background Width",
      description: "The thickness of the arc behind the filled part, 5 to 50 (the whole gauge is 200 wide)",
      propControlOptions: { min: 5, max: 50 }
    };

    this.arcTransition = {
      layer: "Configure",
      type: "select",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Arc Animation Speed",
      description: "How fast the arc moves to a new value",
      options: [
        { value: 0, display: "Off" },
        { value: 0.25, display: "Fast" },
        { value: 0.5, display: "Medium" },
        { value: 1, display: "Slow" }
      ]
    };

    this.arcEndType = {
      layer: "Configure",
      type: "select",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Arc End Type",
      description: "The shape of the ends of the arc: round or square",
      options: [
        { value: "round", display: "Round" },
        { value: "butt", display: "Square" }
      ]
    };

    this.icon = {
      layer: "Icon",
      type: "select-icon",
      propControl: "IconPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Icon",
      description: "Icon shown above the value; Material icon name or a Corvina icon (ecc-...)"
    };

    this.iconShow = {
      layer: "Icon",
      type: "boolean",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Show Icon",
      description: "Show the icon above the value"
    };

    this.iconSize = {
      layer: "Icon",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Icon Size",
      description: "The size of the icon (the whole gauge is 200 wide)"
    };

    this.iconColor= {
      layer: "Icon",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Icon Color",
      description: "The color of the icon"
    };

    this.valueFontSize = {
      layer: "Font",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Value Font Size",
      description: "The font size of the value (the whole gauge is 200 wide)"
    };

    this.valueFontWeight = {
      layer: "Font",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Value Font Weight",
      description: "The font weight of the value: 400 is normal, 700 bold"
    };

    this.valueFontColor= {
      layer: "Font",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Value Font Color",
      description: "The color of the value"
    };

    this.labelFontSize = {
      layer: "Font",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Label Font Size",
      description: "The font size of the label (the whole gauge is 200 wide)"
    };

    this.labelFontWeight = {
      layer: "Font",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Label Font Weight",
      description: "The font weight of the label: 400 is normal, 700 bold"
    };

    this.labelFontColor= {
      layer: "Font",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Label Font Color",
      description: "The color of the label"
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

import { IPropertyHandler, BaseGraphicPropsHandler } from "corvina";

/*
 * Properties shown in the properties panel of the editor. BaseGraphicPropsHandler adds the standard
 * ones of the widget box: position and size, visibility, background, borders, permissions.
 */
export default class StateImagePropsHandler extends BaseGraphicPropsHandler {
  images: IPropertyHandler;
  selected: IPropertyHandler;
  fillColor: IPropertyHandler;
  blink: IPropertyHandler;
  blinkSpeed: IPropertyHandler;
  fit: IPropertyHandler;

  createCustomPropsHandler() {
    super.createCustomPropsHandler();

    this.selected = {
      layer: "attributes",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true, // This property accepts datalinks: a tag or a formula chooses the image.
      supportI18n: false,
      display: "Value",
      description: "Image shown: its index (from 0), its title, or a boolean or the text true/false (false the first image, true the second). A value that matches no image shows the image marked as fallback in Images"
    };

    this.images = {
      layer: "attributes",
      type: "object",
      propControl: "StateImageImagesPropControl", // custom control, registered in main.ts
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Images",
      description: "The images of the gallery, stored in the asset storage of the dashboard. One image can be marked (star) as the fallback image, shown when Value matches no image"
    };

    this.fillColor = {
      layer: "attributes",
      type: "string",
      propControl: "ColorPropControl",
      readOnly: false,
      attachTag: true,
      supportI18n: false,
      display: "Fill Color",
      description: "Color applied to SVG elements with ids like bgColor00, bgColor01, bgColor02, etc. On a group (<g>) only the group's own fill changes: child elements with their own fill keep it, so put the id on the shapes themselves"
    };

    this.blink = {
      layer: "attributes",
      type: "boolean",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true, // a tag or a formula can switch the blinking, e.g. an alarm bit
      supportI18n: false,
      display: "Blink",
      description: "Makes the image blink (on and off, at Blink Speed), e.g. to draw attention to an alarm. Connect it to a boolean tag or formula: true, a number other than 0, or the text true/on blink; false, 0 or empty do not"
    };

    this.blinkSpeed = {
      layer: "attributes",
      type: "select",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Blink Speed",
      description: "How fast the image blinks when Blink is on: the time of one blink (visible then hidden), in seconds",
      options: [
        { value: 2, display: "Slow" },
        { value: 1, display: "Medium" },
        { value: 0.5, display: "Fast" }
      ]
    };

    this.fit = {
      layer: "Style",
      type: "select",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      options: [
        { value: "contain", display: "Contain" },
        { value: "cover", display: "Cover" },
        { value: "fill", display: "Fill" }
      ],
      display: "Image fit",
      description: "How the image fills the widget: whole image (contain), cropped (cover) or stretched (fill)"
    };

  }

}

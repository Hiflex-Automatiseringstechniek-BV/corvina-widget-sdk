import { IPropertyHandler, BaseGraphicPropsHandler } from "corvina";

export default class ImageButtonPropsHandler extends BaseGraphicPropsHandler {
  images: IPropertyHandler;
  value: IPropertyHandler;
  fit: IPropertyHandler;
  tooltip: IPropertyHandler;

  createCustomPropsHandler() {
    super.createCustomPropsHandler();

    this.images = {
      layer: "attributes",
      type: "object",
      propControl: "ImageButtonImagesPropControl", // custom control, registered in main.ts
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Images",
      description: "The image of the button when the value is 0 (off) and when it is not 0 (on)"
    };

    this.value = {
      layer: "attributes",
      type: "numeric",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: true, // accepts datalinks: the click writes the linked tag
      attachTagPermission: "readwrite",
      supportI18n: false,
      display: "Value",
      description: "0, false or empty shows the off image; any other number, true or the text on shows the on image. A click switches between 0 and 1"
    };

    this.tooltip = {
      layer: "attributes",
      type: "string",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: true,
      display: "Tooltip",
      description: "Text shown when the mouse rests on the button, e.g. what the button switches (Pump 1). Empty: no tooltip"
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
      description: "How the image fills the button: whole image (contain), cropped (cover) or stretched (fill)"
    };

    this.usePermissions = {
      layer: "Permissions",
      type: "boolean",
      propControl: "InputPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Enable user permissions",
      description: "Limit the widget to the user groups below"
    };

    this.visibleForGroups = {
      layer: "Permissions",
      type: "object",
      propControl: "GroupsListPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Visible for groups",
      description: "The user groups that see the widget"
    };

    this.enabledForGroups = {
      layer: "Permissions",
      type: "object",
      propControl: "GroupsListPropControl",
      readOnly: false,
      attachTag: false,
      supportI18n: false,
      display: "Enabled for groups",
      description: "The user groups that can use the widget"
    };
  }

}

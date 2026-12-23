import { BaseGallery } from "corvina";
import StateImagePropsHandler from "./StateImagePropsHandler";
import { widgetType } from "./defs";

class StateImageGallery extends BaseGallery {

  constructor() {
    super();
    this.propsHandler = new StateImagePropsHandler();
  }

  // State of a widget added to the dashboard from the gallery
  getDefaultConfiguration() {
    return {
      "type": widgetType,
      "id": "StateImage",
      "class": "StateImage",
      "images": [],
      "selected": 0,
      "fillColor": "#000000",
      "blink": false,
      "blinkSpeed": 1,
      "fit": "contain",
      "width": 320,
      "height": 240,
      "x": 0,
      "y": 0,
      "cx": 160,
      "cy": 120,
    }
  }

}

export const stateImageGallery = new StateImageGallery();

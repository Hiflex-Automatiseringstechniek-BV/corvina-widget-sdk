declare var adjustPath;
import { registerWidget, registerPropControl } from "corvina";
import manifest from "./manifest.json";
import { widgetHelp } from "./help";

// NumericLabel: Vue 2 component (classic SDK widget) (created by corvina-sdk create widget vue)
import NumericLabel from "./widgets/NumericLabel/NumericLabel";
import NumericLabelVue from "./widgets/NumericLabel/NumericLabel.vue";
import { numericLabelGallery } from "./widgets/NumericLabel/NumericLabelGallery";
import { widgetType as NumericLabelType } from "./widgets/NumericLabel/defs";
registerWidget({
  type: NumericLabelType,  // The value is Hiflex.NumericLabel
  class: NumericLabel,
  component: NumericLabelVue,
  gfx: numericLabelGallery.getDefaultConfiguration,
  props: numericLabelGallery.getPropsHandler(),
  icon: adjustPath( require( "./resources/images/numericlabel.svg" ) ),
  category: "General",
  displayName: "Numeric Label",
  description: "Shows one number, formatted with a numeric pattern, followed by its unit (e.g. 21.5 °C). Connect Value to a numeric tag; with a writable tag the user can click the number to type a new value, limited by Min and Max",
  help: widgetHelp( require.context( "./widgets/NumericLabel/docs", true, /\.md$/ ) )
}, manifest); 

// ProgressBar: Vue 2 component (classic SDK widget) (created by corvina-sdk create widget vue)
import ProgressBar from "./widgets/ProgressBar/ProgressBar";
import ProgressBarVue from "./widgets/ProgressBar/ProgressBar.vue";
import { progressBarGallery } from "./widgets/ProgressBar/ProgressBarGallery";
import { widgetType as ProgressBarType } from "./widgets/ProgressBar/defs";
registerWidget({
  type: ProgressBarType,  // The value is Hiflex.ProgressBar
  class: ProgressBar,
  component: ProgressBarVue,
  gfx: progressBarGallery.getDefaultConfiguration,
  props: progressBarGallery.getPropsHandler(),
  icon: adjustPath( require( "./resources/images/progressbar.svg" ) ),
  category: "General",
  displayName: "Progress Bar",
  description: "A Progress Bar widget with option for a horizontal or vertical bar",
  help: widgetHelp( require.context( "./widgets/ProgressBar/docs", true, /\.md$/ ) )
}, manifest);
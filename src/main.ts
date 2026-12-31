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

import ImageButton from "./widgets/ImageButton/ImageButton";
import ImageButtonVue from "./widgets/ImageButton/ImageButton.vue";
import ImageButtonImagesPropControl from "./widgets/ImageButton/ImageButtonImagesPropControl.vue";
import { imageButtonGallery } from "./widgets/ImageButton/ImageButtonGallery";
import { widgetType as ImageButtonType } from "./widgets/ImageButton/defs";
registerPropControl( ImageButtonImagesPropControl );
registerWidget({
  type: ImageButtonType,  // The value is Hiflex.ImageButton
  class: ImageButton,
  component: ImageButtonVue,
  gfx: imageButtonGallery.getDefaultConfiguration,
  props: imageButtonGallery.getPropsHandler(),
  icon: adjustPath( require( "./resources/images/imagebutton.svg" ) ),
  category: "General",
  displayName: "Image Button",
  description: "On/off button drawn with two images: shows the off image when Value is 0 and the on image otherwise. Connect Value to a boolean or numeric tag: with a read/write tag a click switches it between 0 and 1; with a read-only tag the button only shows the state",
  help: widgetHelp( require.context( "./widgets/ImageButton/docs", true, /\.md$/ ) )
}, manifest);

// StateImage: image gallery controlled by a value, boolean or image title
import StateImage from "./widgets/StateImage/StateImage";
import StateImageVue from "./widgets/StateImage/StateImage.vue";
import StateImageImagesPropControl from "./widgets/StateImage/StateImageImagesPropControl.vue";
import { stateImageGallery } from "./widgets/StateImage/StateImageGallery";
import { widgetType as StateImageType } from "./widgets/StateImage/defs";
registerPropControl( StateImageImagesPropControl );
registerWidget({
  type: StateImageType,
  class: StateImage,
  component: StateImageVue,
  gfx: stateImageGallery.getDefaultConfiguration,
  props: stateImageGallery.getPropsHandler(),
  icon: adjustPath( require( "./resources/images/stateimage.svg" ) ),
  category: "General",
  displayName: "State Image",
  description: "Shows an image selected by a value, boolean or image name",
  help: widgetHelp( require.context( "./widgets/StateImage/docs", true, /\.md$/ ) )
}, manifest);  

// Gauge: Vue 2 component (classic SDK widget) (created by corvina-sdk create widget vue)
import GaugeCard from "./widgets/GaugeCard/GaugeCard";
import GaugeCardVue from "./widgets/GaugeCard/GaugeCard.vue";
import { gaugeCardGallery } from "./widgets/GaugeCard/GaugeCardGallery";
import { widgetType as GaugeCardType } from "./widgets/GaugeCard/defs";
registerWidget({
  type: GaugeCardType,  // The value is Hiflex.Gauge
  class: GaugeCard,
  component: GaugeCardVue,
  gfx: gaugeCardGallery.getDefaultConfiguration,
  props: gaugeCardGallery.getPropsHandler(),
  icon: adjustPath( require( "./resources/images/gaugecard.svg" ) ),
  category: "Cards",
  displayName: "Gauge Card",
  description: "Card with a round gauge: an arc that fills between Min and Max, with the value and a label (e.g. the unit) in the middle and an optional icon above. Connect Value to a numeric tag, e.g. a power, speed or temperature",
  help: widgetHelp( require.context( "./widgets/GaugeCard/docs", true, /\.md$/ ) )
}, manifest);

// DelimiterDataTable: Vue 2 component for displaying delimited historical data in columns
import DelimiterDataTable from "./widgets/DelimiterDataTable/DelimiterDataTable";
import DelimiterDataTableVue from "./widgets/DelimiterDataTable/DelimiterDataTable.vue";
import { delimiterDataTableGallery } from "./widgets/DelimiterDataTable/DelimiterDataTableGallery";
import { widgetType as DelimiterDataTableType } from "./widgets/DelimiterDataTable/defs";
import DelimiterDataTableColumnHeadersPropControl from "./widgets/DelimiterDataTable/DelimiterDataTableColumnHeadersPropControl.vue";
registerPropControl( DelimiterDataTableColumnHeadersPropControl );
registerWidget({
  type: DelimiterDataTableType,
  class: DelimiterDataTable,
  component: DelimiterDataTableVue,
  gfx: delimiterDataTableGallery.getDefaultConfiguration,
  props: delimiterDataTableGallery.getPropsHandler(),
  icon: adjustPath( require( "./resources/images/delimiterdatatable.svg" ) ),
  category: "Tables",
  displayName: "Delimiter Data Table",
  description: "Shows historical string samples with timestamp and configurable delimiter-separated columns",
  help: widgetHelp( require.context( "./widgets/DelimiterDataTable/docs", true, /\.md$/ ) )
}, manifest); 


// BarCard: Vue 2 component (classic SDK widget) (created by corvina-sdk create widget vue)
import BarCard from "./widgets/BarCard/BarCard";
import BarCardVue from "./widgets/BarCard/BarCard.vue";
import { barCardGallery } from "./widgets/BarCard/BarCardGallery";
import { widgetType as BarCardType } from "./widgets/BarCard/defs";
registerWidget({
  type: BarCardType,  // The value is Hiflex.BarCard
  class: BarCard,
  component: BarCardVue,
  gfx: barCardGallery.getDefaultConfiguration,
  props: barCardGallery.getPropsHandler(),
  icon: adjustPath( require( "./resources/images/barcard.svg" ) ),
  category: "Cards",
  displayName: "Bar Card",
  description: "A Card widget with a horizontal progressbar, a label for description and a numeric value with units",
  help: widgetHelp( require.context( "./widgets/BarCard/docs", true, /\.md$/ ) )
}, manifest);

// HistogramChart: Vue 2 component (classic SDK widget) (created by corvina-sdk create widget vue)
import HistogramChart from "./widgets/HistogramChart/HistogramChart";
import HistogramChartVue from "./widgets/HistogramChart/HistogramChart.vue";
import { histogramChartGallery } from "./widgets/HistogramChart/HistogramChartGallery";
import { widgetType as HistogramChartType } from "./widgets/HistogramChart/defs";
registerWidget({
  type: HistogramChartType,  // The value is Hiflex.HistogramChart
  class: HistogramChart,
  component: HistogramChartVue,
  gfx: histogramChartGallery.getDefaultConfiguration,
  props: histogramChartGallery.getPropsHandler(),
  icon: adjustPath( require( "./resources/images/histogramchart.svg" ) ),
  category: "Charts",
  displayName: "Histogram Chart",
  // What the widget shows and what its properties are for: the Corvina AI assistant reads it
  description: "Plots the distribution of numeric historical samples from a linked tag as a histogram. The time window can follow the dashboard DataWindow; configure the number of bins, sample limit, and bar color.",
  help: widgetHelp( require.context( "./widgets/HistogramChart/docs", true, /\.md$/ ) )
}, manifest);

// AlarmCountTable: Vue 2 component (classic SDK widget) (created by corvina-sdk create widget vue)
import AlarmCountTable from "./widgets/AlarmCountTable/AlarmCountTable";
import AlarmCountTableVue from "./widgets/AlarmCountTable/AlarmCountTable.vue";
import { alarmCountTableGallery } from "./widgets/AlarmCountTable/AlarmCountTableGallery";
import { widgetType as AlarmCountTableType } from "./widgets/AlarmCountTable/defs";
import AlarmCountTableColumnsPropControl from "./widgets/AlarmCountTable/AlarmCountTableColumnsPropControl.vue";
registerPropControl( AlarmCountTableColumnsPropControl );
registerWidget({
  type: AlarmCountTableType,  // The value is Hiflex.AlarmCountTable
  class: AlarmCountTable,
  component: AlarmCountTableVue,
  gfx: alarmCountTableGallery.getDefaultConfiguration,
  props: alarmCountTableGallery.getPropsHandler(),
  icon: adjustPath( require( "./resources/images/alarmcounttable.svg" ) ),
  category: "Tables",
  displayName: "Alarm Count Table",
  // What the widget shows and what its properties are for: the Corvina AI assistant reads it
  description: "Table that counts how often each alarm of each device occurred in a period, the most frequent first, with the date and time of its first and last occurrence, the severity, the device name, the alarm name and the alarm text. It loads the alarm history of the organization by itself: no tag is needed for the alarms. Connect Start Date and End Date to a Data Window to choose the period; filter on alarm name, device name, description and severity.",
  help: widgetHelp( require.context( "./widgets/AlarmCountTable/docs", true, /\.md$/ ) )
}, manifest);

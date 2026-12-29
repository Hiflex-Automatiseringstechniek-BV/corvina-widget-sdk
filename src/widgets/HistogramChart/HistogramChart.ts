import { BaseGraphicWgt, Value, DataValue, IDataLinkConstructorArgs, DataLink } from "corvina";
import type { TagDataType } from "@/utils/Tag";
import { widgetType } from "./defs";

export default class HistogramChart extends BaseGraphicWgt {
  private tagReference: Value<string>;
  private tagName: string;
  private sourceDatalink: DataLink;
  private dataSerie: DataValue[] = [];
  private dataUpdateCallback: (data: DataValue[], error?: Error) => void;
  private fetchRequestId: number = 0;
  private fetchTimer: ReturnType<typeof setTimeout> | null = null;
  private pendingFetchTo: number | undefined;
  private from: Value<Date>;
  private to: Value<Date>;
  private bins: Value<number>;
  private maxSamples: Value<number>;
  private refreshTrigger: Value<boolean | number | string>;
  private xAxisTitle: Value<string>;
  private yAxisTitle: Value<string>;
  private titleFontSize: Value<number>;
  private titleFontWeight: Value<number>;
  private titleFontColor: Value<string>;
  private labelFontSize: Value<number>;
  private labelFontWeight: Value<number>;
  private labelFontColor: Value<string>;
  private barColor: Value<string>;
  private chartBackColor: Value<string>;

  constructor(args) {
    super(args);
    this.type = widgetType;
    const state = args.initState;
    const now = Date.now();
    this.tagReference = new Value(state.tagReference ?? state.source ?? "");
    this.tagName = state.tagName;
    this.from = new Value(new Date(state.from ?? now - 3600 * 1000));
    this.to = new Value(new Date(state.to ?? now));
    this.bins = new Value(state.bins ?? 10);
    this.maxSamples = new Value(state.maxSamples ?? 1000);
    this.refreshTrigger = new Value(state.refreshTrigger ?? "");
    this.xAxisTitle = new Value(state.xAxisTitle ?? "Value");
    this.yAxisTitle = new Value(state.yAxisTitle ?? "Count");
    this.titleFontSize = new Value(state.titleFontSize ?? 14);
    this.titleFontWeight = new Value(state.titleFontWeight ?? 400);
    this.titleFontColor = new Value(state.titleFontColor ?? "#444444");
    this.labelFontSize = new Value(state.labelFontSize ?? 12);
    this.labelFontWeight = new Value(state.labelFontWeight ?? 400);
    this.labelFontColor = new Value(state.labelFontColor ?? "#444444");
    this.barColor = new Value(state.barColor ?? "#1976d2");
    this.chartBackColor = new Value(state.chartBackColor ?? "#ffffff");
  }

  public loadDefaultConfiguration(): void {
    const dataWindow = this.getProject().getWidget("DataWindow");
    if (!dataWindow) return;
    this.connectWidgetProperties(
      dataWindow,
      new Map([
        ["from", { name: "startDate", permission: "read/write" }],
        ["to", { name: "endDate", permission: "read/write" }]
      ])
    );
  }

  // A linked tag or widget can send a date, a number or text
  private timeOf(prop: Value<Date>): number {
    return new Date(Value.unwrap<any>(prop)).getTime();
  }

  // The link itself, not the value of the tag: that can be 0 or empty
  public hasLinkedTag(): boolean {
    return !!this.sourceDatalink && !!this.tagName;
  }

  // endTime replaces End Date for this load only
  public async fetchData(endTime?: number): Promise<void> {
    const requestId = ++this.fetchRequestId;
    const to = endTime ?? this.timeOf(this.to);
    const from = this.timeOf(this.from);

    if (!Number.isFinite(from) || !Number.isFinite(to) || to <= from) {
      const error = new Error("The end date must be after the start date.");
      this.dataSerie = [];
      if (this.dataUpdateCallback) this.dataUpdateCallback([], error);
      return;
    }

    if (!this.hasLinkedTag()) {
      this.dataSerie = [];
      if (this.dataUpdateCallback) this.dataUpdateCallback([]);
      return;
    }

    let dataSerie: DataValue[];
    try {
      const configuredLimit = Number(this.maxSamples.v);
      const maxSamples = Number.isFinite(configuredLimit) && configuredLimit > 0
        ? Math.max(1, Math.floor(configuredLimit))
        : 1000;
      dataSerie = await this.sourceDatalink.fetchHistoricalData({ from, to, maxSamples });
    } catch (error) {
      console.error("HistogramChart: history fetch failed", error);
      if (requestId !== this.fetchRequestId) return;
      this.dataSerie = [];
      const fetchError = error instanceof Error ? error : new Error(String(error));
      if (this.dataUpdateCallback) this.dataUpdateCallback([], fetchError);
      return;
    }

    if (requestId !== this.fetchRequestId) return;
    this.dataSerie = dataSerie;
    if (this.dataUpdateCallback) this.dataUpdateCallback(this.dataSerie);
  }

  // Changes shortly after each other (e.g. both dates) give one load
  public scheduleFetch(endTime?: number): void {
    if (endTime !== undefined) this.pendingFetchTo = endTime;
    if (this.fetchTimer !== null) clearTimeout(this.fetchTimer);
    this.fetchTimer = setTimeout(() => {
      const to = this.pendingFetchTo;
      this.fetchTimer = null;
      this.pendingFetchTo = undefined;
      this.fetchData(to);
    }, 250);
  }

  public cancelScheduledFetch(): void {
    if (this.fetchTimer !== null) clearTimeout(this.fetchTimer);
    this.fetchTimer = null;
    this.pendingFetchTo = undefined;
  }

  public onDataUpdate(callback?: (data: DataValue[], error?: Error) => void): void {
    this.dataUpdateCallback = callback;
    if (callback && this.dataSerie.length) callback(this.dataSerie);
  }

  public setPropertyValue({ prop, value }): void {
    super.setPropertyValue({ prop, value });
    if (prop === "from" || prop === "to" || prop === "maxSamples") {
      this.scheduleFetch();
    } else if (prop === "refreshTrigger") {
      // Up to now, even when End Date is earlier: the new samples are the reason to refresh
      this.scheduleFetch(Date.now() + 1000);
    }
  }

  // The trigger accepts tags of any type
  public getPropertyType(property: string): TagDataType {
    return property === "refreshTrigger"
      ? "unknown" as TagDataType
      : super.getPropertyType(property);
  }

  public addDatalink(dataLink: IDataLinkConstructorArgs): DataLink {
    const newDatalink = super.addDatalink(dataLink);
    if (dataLink.tgtProp === "tagReference") {
      this.sourceDatalink = newDatalink;
      this.tagName = dataLink.srcProp;
      this.scheduleFetch();
    }
    return newDatalink;
  }

  public removeDatalink(dl: DataLink): void {
    super.removeDatalink(dl);
    if (dl === this.sourceDatalink) {
      this.sourceDatalink = undefined;
      this.tagName = undefined;
      this.scheduleFetch();
    }
  }

  serialize() {
    const serializedWgt = super.serialize();
    serializedWgt.tagReference = this.tagReference.resolve();
    serializedWgt.tagName = this.tagName;
    serializedWgt.from = this.timeOf(this.from);
    serializedWgt.to = this.timeOf(this.to);
    serializedWgt.bins = this.bins.v;
    serializedWgt.maxSamples = this.maxSamples.v;
    serializedWgt.refreshTrigger = this.refreshTrigger.v;
    serializedWgt.xAxisTitle = this.xAxisTitle.v;
    serializedWgt.yAxisTitle = this.yAxisTitle.v;
    serializedWgt.titleFontSize = this.titleFontSize.v;
    serializedWgt.titleFontWeight = this.titleFontWeight.v;
    serializedWgt.titleFontColor = this.titleFontColor.v;
    serializedWgt.labelFontSize = this.labelFontSize.v;
    serializedWgt.labelFontWeight = this.labelFontWeight.v;
    serializedWgt.labelFontColor = this.labelFontColor.v;
    serializedWgt.barColor = this.barColor.v;
    serializedWgt.chartBackColor = this.chartBackColor.v;
    return serializedWgt;
  }
}

import { BaseGraphicWgt, Value, DataValue, IDataLinkConstructorArgs, DataLink } from "corvina";
import type { TagDataType } from "@/utils/Tag";
import { widgetType } from "./defs";

export default class DelimiterDataTable extends BaseGraphicWgt {
  private tagReference: Value<string>;
  private tagName?: string;
  private dataSerie: DataValue[];
  private sourceDatalink?: DataLink;
  private dataUpdateCallback?: (data: DataValue[], error: boolean) => void;
  private fetchRequestId: number = 0;
  private fetchTimer: ReturnType<typeof setTimeout> | null = null;
  private pendingFetchTrigger: string = "unspecified";
  private pendingFetchTo: number | undefined;
  private columnCount: Value<number>;
  private maxSamples: Value<number>;
  private refreshTrigger: Value<boolean | number | string>;
  private dataTimeSortOrder: Value<string>;
  private separator: Value<string>;
  private columnHeaders: Value<string[]>;
  private timestampHeader: Value<string>;
  private emptyText: Value<string>;
  private errorText: Value<string>;
  private headerBackgroundColor: Value<string>;
  private headerFontColor: Value<string>;
  private headerFontSize: Value<number>;
  private headerFontWeight: Value<number>;
  private headerTextAlignment: Value<string>;
  private tableBorderSize: Value<number>;
  private tableBorderColor: Value<string>;
  private rowBackgroundColor: Value<string>;
  private rowFontColor: Value<string>;
  private rowFontSize: Value<number>;
  private rowFontWeight: Value<number>;
  private rowTextAlignment: Value<string>;
  private from: Value<Date>;
  private to: Value<Date>;

  constructor(args) {
    super(args);
    this.type = widgetType;
    this.tagReference = new Value(args.initState.tagReference ?? args.initState.source);
    this.columnCount = new Value(Math.max(1, Number(args.initState.columnCount) || 1));
    this.maxSamples = new Value(args.initState.maxSamples ?? 1000);
    this.refreshTrigger = new Value(args.initState.refreshTrigger ?? "");
    this.dataTimeSortOrder = new Value(args.initState.dataTimeSortOrder ?? "descending");
    this.separator = new Value(args.initState.separator ?? ";");
    const columnHeaders = args.initState.columnHeaders;
    this.columnHeaders = new Value(Array.isArray(columnHeaders) ? columnHeaders.slice() : []);
    this.timestampHeader = new Value(args.initState.timestampHeader ?? "Date and time");
    this.emptyText = new Value(args.initState.emptyText ?? "No historical data");
    this.errorText = new Value(args.initState.errorText ?? "Failed to load historical data");
    this.headerBackgroundColor = new Value(args.initState.headerBackgroundColor ?? "#000000");
    this.headerFontColor = new Value(args.initState.headerFontColor ?? "#ffffff");
    this.headerFontSize = new Value(args.initState.headerFontSize ?? 15);
    this.headerFontWeight = new Value(args.initState.headerFontWeight ?? 700);
    this.headerTextAlignment = new Value(args.initState.headerTextAlignment ?? "left");
    this.tableBorderSize = new Value(args.initState.tableBorderSize ?? 1);
    this.tableBorderColor = new Value(args.initState.tableBorderColor ?? "#F0F0F0");
    this.rowBackgroundColor = new Value(args.initState.rowBackgroundColor ?? "#ffffff");
    this.rowFontColor = new Value(args.initState.rowFontColor ?? "#969696");
    this.rowFontSize = new Value(args.initState.rowFontSize ?? 15);
    this.rowFontWeight = new Value(args.initState.rowFontWeight ?? 600);
    this.rowTextAlignment = new Value(args.initState.rowTextAlignment ?? "center");
    this.from = args.initState.from
      ? new Value(new Date(args.initState.from))
      : new Value(new Date(Date.now() - 3600 * 1000));
    this.to = args.initState.to
      ? new Value(new Date(args.initState.to))
      : new Value(new Date());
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

  private timeOf(prop: Value<Date>): number {
    return new Date(Value.unwrap<any>(prop)).getTime();
  }

  public async fetchData(from?: number, to?: number, trigger = "unspecified"): Promise<void> {
    const requestId = ++this.fetchRequestId;
    from = from ?? this.timeOf(this.from);
    to = to ?? this.timeOf(this.to);
    if (!Number.isFinite(to) || to <= 0 || to <= from) to = Date.now();
    if (!Number.isFinite(from) || from <= 0) from = to - 3600 * 1000;
    // A start date in the future would otherwise leave from > to after clamping `to` to now.
    if (from >= to) from = to - 3600 * 1000;
    console.debug("DelimiterDataTable: data fetch triggered", { trigger, from, to });

    let dataSerie: DataValue[];
    let fetchError = false;
    if (!this.sourceDatalink || !this.tagName) {
      dataSerie = [];
    } else {
      try {
        const configuredLimit = Number(this.maxSamples.v);
        const maxSamples = Number.isFinite(configuredLimit) && configuredLimit > 0
          ? Math.max(1, Math.floor(configuredLimit))
          : 1000;
        dataSerie = await this.sourceDatalink.fetchHistoricalData({ from, to, maxSamples });
      } catch (error) {
        console.error("DelimiterDataTable: history fetch failed", error);
        dataSerie = [];
        fetchError = true;
      }
    }
    if (requestId !== this.fetchRequestId) return;
    this.dataSerie = dataSerie;
    if (this.dataUpdateCallback) this.dataUpdateCallback(this.dataSerie, fetchError);
  }

  public scheduleFetch(trigger: string, to?: number): void {
    this.pendingFetchTrigger = trigger;
    if (to !== undefined) this.pendingFetchTo = to;
    if (this.fetchTimer !== null) clearTimeout(this.fetchTimer);
    this.fetchTimer = setTimeout(() => {
      const fetchTrigger = this.pendingFetchTrigger;
      const fetchTo = this.pendingFetchTo;
      this.fetchTimer = null;
      this.pendingFetchTo = undefined;
      this.fetchData(undefined, fetchTo, fetchTrigger);
    }, 250);
  }

  public cancelScheduledFetch(): void {
    if (this.fetchTimer !== null) clearTimeout(this.fetchTimer);
    this.fetchTimer = null;
    this.pendingFetchTo = undefined;
  }

  public onDataUpdate(callback?: (data: DataValue[], error: boolean) => void): void {
    this.dataUpdateCallback = callback;
  }

  public setPropertyValue({ prop, value }): void {
    super.setPropertyValue({ prop, value });
    if (prop === "from" || prop === "to") {
      //console.debug(`DelimiterDataTable: ${prop} changed`, value);
      this.scheduleFetch(`${prop} property changed`);
    } else if (prop === "maxSamples") {
      this.scheduleFetch("maxSamples changed");
    } else if (prop === "refreshTrigger") {
      this.scheduleFetch("refresh trigger changed", Date.now() + 1000);
    }
  }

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
      this.scheduleFetch("tag datalink added");
    }
    return newDatalink;
  }

  public removeDatalink(dl: DataLink): void {
    super.removeDatalink(dl);
    if (dl === this.sourceDatalink) {
      this.sourceDatalink = undefined;
      this.tagName = undefined;
      this.scheduleFetch("tag datalink removed");
    }
  }

  serialize() {
    const serializedWgt = super.serialize();
    serializedWgt.tagReference = this.tagReference.resolve();
    serializedWgt.tagName = this.tagName;
    serializedWgt.columnCount = this.columnCount.v;
    serializedWgt.maxSamples = this.maxSamples.v;
    serializedWgt.refreshTrigger = this.refreshTrigger.v;
    serializedWgt.dataTimeSortOrder = this.dataTimeSortOrder.v;
    serializedWgt.separator = this.separator.v;
    serializedWgt.columnHeaders = this.columnHeaders.v;
    serializedWgt.timestampHeader = this.timestampHeader.v;
    serializedWgt.emptyText = this.emptyText.v;
    serializedWgt.errorText = this.errorText.v;
    serializedWgt.headerBackgroundColor = this.headerBackgroundColor.v;
    serializedWgt.headerFontColor = this.headerFontColor.v;
    serializedWgt.headerFontSize = this.headerFontSize.v;
    serializedWgt.headerFontWeight = this.headerFontWeight.v;
    serializedWgt.headerTextAlignment = this.headerTextAlignment.v;
    serializedWgt.tableBorderSize = this.tableBorderSize.v;
    serializedWgt.tableBorderColor = this.tableBorderColor.v;
    serializedWgt.rowBackgroundColor = this.rowBackgroundColor.v;
    serializedWgt.rowFontColor = this.rowFontColor.v;
    serializedWgt.rowFontSize = this.rowFontSize.v;
    serializedWgt.rowFontWeight = this.rowFontWeight.v;
    serializedWgt.rowTextAlignment = this.rowTextAlignment.v;
    serializedWgt.from = this.timeOf(this.from);
    serializedWgt.to = this.timeOf(this.to);
    return serializedWgt;
  }
}

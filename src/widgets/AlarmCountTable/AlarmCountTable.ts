import { BaseGraphicWgt, Value } from "corvina";
import type { TagDataType } from "@/utils/Tag";
import { widgetType } from "./defs";
import { AlarmCount, countAlarms, fetchAlarms, filterAlarms } from "./alarmCounts";
import { Column, savedColumns } from "./columns";
import { numberOr } from "../../utils/toNumber";

export interface AlarmCountResult {
  rows: AlarmCount[];
  loading: boolean;
  error: boolean;
  limited: boolean; // more alarms in the period than maxAlarms
}

export default class AlarmCountTable extends BaseGraphicWgt {
  private dataUpdateCallback?: (result: AlarmCountResult) => void;
  private fetchRequestId: number = 0;
  private fetchTimer: ReturnType<typeof setTimeout> | null = null;
  private pendingFetchTo: number | undefined;
  private from: Value<Date>;
  private to: Value<Date>;
  private columns: Value<Column[]>;
  private filterName: Value<string>;
  private filterDevice: Value<string>;
  private filterDescription: Value<string>;
  private filterSeverity: Value<string>;
  private maxAlarms: Value<number>;
  private refreshTrigger: Value<boolean | number | string>;
  private severityIcon: Value<string>;
  private severityZeroColor: Value<string>;
  private severityLowColor: Value<string>;
  private severityMediumColor: Value<string>;
  private severityHighColor: Value<string>;
  private tableBorderSize: Value<number>;
  private tableBorderColor: Value<string>;
  private headerBackgroundColor: Value<string>;
  private headerFontColor: Value<string>;
  private headerFontSize: Value<number>;
  private headerFontWeight: Value<number>;
  private headerTextAlignment: Value<string>;
  private rowBackgroundColor: Value<string>;
  private rowFontColor: Value<string>;
  private rowFontSize: Value<number>;
  private rowFontWeight: Value<number>;
  private rowTextAlignment: Value<string>;

  constructor(args) {
    super(args);
    this.type = widgetType;
    const state = args.initState;
    const now = Date.now();
    this.from = new Value(new Date(state.from ?? now - 24 * 3600 * 1000));
    this.to = new Value(new Date(state.to ?? now));
    this.columns = new Value(savedColumns(state.columns ?? state.columnOrder)); // columnOrder: its first name
    this.filterName = new Value(state.filterName ?? "");
    this.filterDevice = new Value(state.filterDevice ?? "");
    this.filterDescription = new Value(state.filterDescription ?? "");
    this.filterSeverity = new Value(state.filterSeverity ?? "all");
    this.maxAlarms = new Value(state.maxAlarms ?? 5000);
    this.refreshTrigger = new Value(state.refreshTrigger ?? "");
    this.severityIcon = new Value(state.severityIcon ?? "warning");
    this.severityZeroColor = new Value(state.severityZeroColor ?? "#8bc23f");
    this.severityLowColor = new Value(state.severityLowColor ?? "#efc411");
    this.severityMediumColor = new Value(state.severityMediumColor ?? "#f7931e");
    this.severityHighColor = new Value(state.severityHighColor ?? "#ce154e");
    this.tableBorderSize = new Value(state.tableBorderSize ?? 1);
    this.tableBorderColor = new Value(state.tableBorderColor ?? "#F0F0F0");
    this.headerBackgroundColor = new Value(state.headerBackgroundColor ?? "#000000");
    this.headerFontColor = new Value(state.headerFontColor ?? "#ffffff");
    this.headerFontSize = new Value(state.headerFontSize ?? 12);
    this.headerFontWeight = new Value(state.headerFontWeight ?? 700);
    this.headerTextAlignment = new Value(state.headerTextAlignment ?? "left");
    this.rowBackgroundColor = new Value(state.rowBackgroundColor ?? "#ffffff");
    this.rowFontColor = new Value(state.rowFontColor ?? "#969696");
    this.rowFontSize = new Value(state.rowFontSize ?? 12);
    this.rowFontWeight = new Value(state.rowFontWeight ?? 400);
    this.rowTextAlignment = new Value(state.rowTextAlignment ?? "left");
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

  // endTime replaces End Date for this load only
  private async fetchData(endTime?: number): Promise<void> {
    const requestId = ++this.fetchRequestId;
    const isCurrent = () => requestId === this.fetchRequestId;
    const from = numberOr(this.timeOf(this.from), Date.now() - 24 * 3600 * 1000);
    let to = endTime ?? this.timeOf(this.to);
    if (!(to > from)) to = Date.now();
    const maxAlarms = Math.min(10000, Math.max(1, Math.floor(numberOr(this.maxAlarms.v, 5000))));

    let result: AlarmCountResult;
    try {
      const filter = {
        name: Value.unwrap(this.filterName),
        device: Value.unwrap(this.filterDevice),
        description: Value.unwrap(this.filterDescription),
        severity: Value.unwrap(this.filterSeverity)
      };
      const { alarms, limited } = await fetchAlarms(from, to, filter, maxAlarms, isCurrent);
      result = { rows: countAlarms(filterAlarms(alarms, filter)), loading: false, error: false, limited };
    } catch (error) {
      console.error("AlarmCountTable: loading the alarms failed", error);
      result = { rows: [], loading: false, error: true, limited: false };
    }
    if (isCurrent() && this.dataUpdateCallback) this.dataUpdateCallback(result);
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

  // Also stops a load that is still going through the pages of alarms
  public cancelFetch(): void {
    if (this.fetchTimer !== null) clearTimeout(this.fetchTimer);
    this.fetchTimer = null;
    this.pendingFetchTo = undefined;
    this.fetchRequestId++;
  }

  public onDataUpdate(callback?: (result: AlarmCountResult) => void): void {
    this.dataUpdateCallback = callback;
  }

  public setPropertyValue({ prop, value }): void {
    super.setPropertyValue({ prop, value });
    if (prop === "from" || prop === "to" || prop === "maxAlarms" || prop.startsWith("filter")) {
      this.scheduleFetch();
    } else if (prop === "refreshTrigger") {
      // Up to now, even when End Date is earlier: the new alarms are the reason to refresh
      this.scheduleFetch(Date.now() + 1000);
    }
  }

  // The trigger accepts tags of any type
  public getPropertyType(property: string): TagDataType {
    return property === "refreshTrigger"
      ? "unknown" as TagDataType
      : super.getPropertyType(property);
  }

  serialize() {
    const serializedWgt = super.serialize();
    serializedWgt.from = this.timeOf(this.from);
    serializedWgt.to = this.timeOf(this.to);
    serializedWgt.columns = this.columns.v;
    serializedWgt.filterName = this.filterName.v;
    serializedWgt.filterDevice = this.filterDevice.v;
    serializedWgt.filterDescription = this.filterDescription.v;
    serializedWgt.filterSeverity = this.filterSeverity.v;
    serializedWgt.maxAlarms = this.maxAlarms.v;
    serializedWgt.refreshTrigger = this.refreshTrigger.v;
    serializedWgt.severityIcon = this.severityIcon.v;
    serializedWgt.severityZeroColor = this.severityZeroColor.v;
    serializedWgt.severityLowColor = this.severityLowColor.v;
    serializedWgt.severityMediumColor = this.severityMediumColor.v;
    serializedWgt.severityHighColor = this.severityHighColor.v;
    serializedWgt.tableBorderSize = this.tableBorderSize.v;
    serializedWgt.tableBorderColor = this.tableBorderColor.v;
    serializedWgt.headerBackgroundColor = this.headerBackgroundColor.v;
    serializedWgt.headerFontColor = this.headerFontColor.v;
    serializedWgt.headerFontSize = this.headerFontSize.v;
    serializedWgt.headerFontWeight = this.headerFontWeight.v;
    serializedWgt.headerTextAlignment = this.headerTextAlignment.v;
    serializedWgt.rowBackgroundColor = this.rowBackgroundColor.v;
    serializedWgt.rowFontColor = this.rowFontColor.v;
    serializedWgt.rowFontSize = this.rowFontSize.v;
    serializedWgt.rowFontWeight = this.rowFontWeight.v;
    serializedWgt.rowTextAlignment = this.rowTextAlignment.v;
    return serializedWgt;
  }
}

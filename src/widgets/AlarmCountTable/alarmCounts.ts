import { store } from "corvina";
import { toNumber } from "../../utils/toNumber";

const PAGE_SIZE = 100;

export interface AlarmCount {
  device: string;
  name: string;
  text: string;
  count: number;
  severity: number; // of the last occurrence
  first: number;
  last: number;
}

/**
 * The alarms of the organization with their event time in the period, at most maxAlarms, newest first.
 * Corvina already leaves out most alarms that don't match the severity and the name, so that they don't count for
 * maxAlarms. It can return too many, never too few: filterAlarms does the exact filtering.
 * It uses the action behind the alarm pages of Corvina. That action is not a documented part of the SDK:
 * keep everything that depends on it in this function.
 */
export async function fetchAlarms( from: number, to: number, filter: AlarmFilter, maxAlarms: number, isCurrent: () => boolean ) {
  // Characters with a meaning in the query of Corvina become *, which stands for any characters
  const name = `*${ String( filter.name ?? "" ).trim() }*`.replace( /[^a-z0-9 _-]+/gi, "*" );
  const alarms: any[] = [];
  for ( let page = 0; isCurrent(); page++ ) {
    const result = await store.dispatch( "alarms/fetchAlarmsList", {
      search: "", deviceGroups: [],
      deviceName: "", // filtering on it here gave wrong results: filterAlarms does it
      filterSeverity: levelFilter( filter ) ?? "",
      queryParams: name === "*" ? [] : [ { key: "name", value: name } ],
      filterDate: { start: from, end: to },
      activeAlarms: false, // the history: also the alarms that are over
      fetchDeviceLabel: true, // the name of the device, not only its id
      orderBy: "eventTimestamp", orderDir: "desc",
      page, pageSize: PAGE_SIZE,
      alarmsScopeId: "Hiflex.AlarmCountTable" // keeps the lists of the other alarm widgets as they are
    } );
    // Nothing is returned when Corvina refuses the request (e.g. no IoT credits) or has no alarms section
    if ( !result || !Array.isArray( result.data ) ) throw new Error( "Corvina returned no alarm list" );
    alarms.push( ...result.data );
    const complete = result.last ?? result.data.length < PAGE_SIZE;
    if ( complete || !result.data.length ) return { alarms, limited: false };
    if ( alarms.length >= maxAlarms ) return { alarms: alarms.slice( 0, maxAlarms ), limited: true };
  }
  return { alarms, limited: false };
}

export interface AlarmFilter {
  name: unknown;
  device: unknown;
  description: unknown;
  severity: unknown;
}

/** low (0-2), medium (3-4) or high (5-6), as on the alarm pages of Corvina; empty without a severity */
export function severityLevel( severity: unknown ): string {
  const value = toNumber( severity );
  if ( value === null ) return "";
  return value >= 5 ? "high" : value >= 3 ? "medium" : "low";
}

/** The severity level to filter on; undefined for "all" */
const levelFilter = ( filter: AlarmFilter ) => [ "low", "medium", "high" ].find( item => item === filter.severity );

const deviceOf = ( alarm: any ) => String( alarm.deviceLabel || alarm.deviceId || "" );

/** Whether a text contains the filter, in upper or lower case; * stands for any characters, empty for every text */
function textMatcher( filter: unknown ): ( text: unknown ) => boolean {
  const pattern = String( filter ?? "" ).trim().replace( /[.+?^${}()|[\]\\]/g, "\\$&" ).replace( /\*+/g, "[^]*" );
  const regExp = new RegExp( pattern, "i" );
  return text => regExp.test( String( text ?? "" ) );
}

export function filterAlarms( alarms: any[], filter: AlarmFilter ): any[] {
  const name = textMatcher( filter.name ), device = textMatcher( filter.device ), description = textMatcher( filter.description );
  const level = levelFilter( filter );
  return alarms.filter( alarm => name( alarm.name ) && device( deviceOf( alarm ) ) && description( alarm.description )
    && ( !level || severityLevel( alarm.severity ) === level ) );
}

/** One row per alarm of a device (device, alarm name and text), the most frequent first; with the same count the most recent first */
export function countAlarms( alarms: any[] ): AlarmCount[] {
  const rows = new Map<string, AlarmCount>();
  for ( const alarm of alarms ) {
    const name = String( alarm.name ?? "" );
    const text = String( alarm.description ?? "" );
    const key = JSON.stringify( [ alarm.deviceId, name, text ] );
    const time = new Date( alarm.eventTimestamp ).getTime();
    const row = rows.get( key );
    if ( !row ) {
      rows.set( key, { device: deviceOf( alarm ), name, text, count: 1, severity: alarm.severity, first: time, last: time } );
    } else {
      row.count++;
      if ( time > row.last ) row.severity = alarm.severity;
      row.first = Math.min( row.first, time );
      row.last = Math.max( row.last, time );
    }
  }
  return Array.from( rows.values() ).sort( ( a, b ) => b.count - a.count || b.last - a.last );
}

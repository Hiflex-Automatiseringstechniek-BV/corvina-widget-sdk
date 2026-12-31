import { useCorvinaI18n } from "corvina";

/** The columns in their default order: each one shows the field of AlarmCount with the same name */
export const COLUMNS = [ "first", "last", "count", "severity", "device", "name", "text" ];

/** The headers of the columns and the messages of the table */
export const tableTexts = useCorvinaI18n( {
  "en-US": {
    first: "First occurrence", last: "Last occurrence", count: "Count", severity: "Severity",
    device: "Device", name: "Alarm", text: "Alarm text",
    empty: "No alarms in this period", failed: "Failed to load the alarms",
    limited: "Not all alarms are counted: choose a shorter period"
  },
  "it-IT": {
    first: "Prima occorrenza", last: "Ultima occorrenza", count: "Conteggio", severity: "Gravità",
    device: "Dispositivo", name: "Allarme", text: "Testo dell'allarme",
    empty: "Nessun allarme in questo periodo", failed: "Impossibile caricare gli allarmi",
    limited: "Non tutti gli allarmi sono conteggiati: scegliere un periodo più breve"
  }
} );

export interface Column {
  name: string;
  visible: boolean;
}

/**
 * Every column once, in the saved order; columns missing in it (e.g. added later) come last, visible.
 * A saved column can also be just its name: the format before columns could be hidden.
 */
export function savedColumns( saved: unknown ): Column[] {
  const columns = new Map<string, Column>();
  for ( const item of [ ...( Array.isArray( saved ) ? saved : [] ), ...COLUMNS ] ) {
    const name = item && item.name || item;
    if ( COLUMNS.includes( name ) && !columns.has( name ) ) columns.set( name, { name, visible: item.visible !== false } );
  }
  return Array.from( columns.values() );
}

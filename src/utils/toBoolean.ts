/*
 * On/off properties linked to tags: datalinks do not convert types, so booleans, numbers and
 * text from string tags or formulas are accepted. true, a number other than 0, "true", "on" and
 * numeric text other than 0 are on; false, 0, null, empty and any other text are off.
 */
export function toBoolean( value: any ): boolean {
  if ( typeof value === "boolean" ) return value;
  if ( typeof value === "string" ) {
    const text = value.trim().toLowerCase();
    if ( text === "true" || text === "on" ) return true;
    if ( text === "" ) return false;
    value = Number( text );
  }
  const n = Number( value );
  return Number.isFinite( n ) && n !== 0;
}

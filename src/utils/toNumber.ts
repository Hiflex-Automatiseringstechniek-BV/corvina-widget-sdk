/*
 * Helpers to read numeric widget properties safely: a datalink can send null, an empty string,
 * text or NaN, and Number() alone would turn them into 0 or NaN.
 */

// Shown in place of a missing or non-numeric value, so it is not mistaken for a real 0
export const NO_VALUE = "---";

// A finite number, or null for null, undefined, empty or non-numeric values
export function toNumber( raw: unknown ): number | null {
  if ( raw === null || raw === undefined || raw === "" ) return null;
  const n = Number( raw );
  return Number.isFinite( n ) ? n : null;
}

// A finite number, or the fallback when the value is missing or not a number
export function numberOr( raw: unknown, fallback: number ): number {
  const n = toNumber( raw );
  return n === null ? fallback : n;
}

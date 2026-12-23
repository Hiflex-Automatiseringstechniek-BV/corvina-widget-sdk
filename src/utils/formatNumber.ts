/*
 * Formats a number with a simple pattern made of "#", "0", "." and ",":
 * - "0" is a required digit, "#" an optional digit;
 * - with both "." and "," in the pattern, the last one is the decimal symbol and the other one
 *   the thousands separator: "#,##0.00" -> 1,234.57 and "#.##0,00" -> 1.234,57;
 * - with one symbol used more than once, it is the thousands separator: "#.###.##0" -> 1.234.567;
 * - with one symbol used once, it is the decimal symbol ("#.##", "0,000"), except for the
 *   conventional thousands pattern "#,##0" / "#,###" (starting with "#", three digits after a comma).
 * The symbols always come from the pattern, never from the browser locale, so the decimal and the
 * thousands separator can never end up being the same character.
 * Any other pattern returns the number as it is.
 */

interface ParsedFormat {
  formatter: Intl.NumberFormat;
  decimalSymbol: string | null;
  groupSymbol: string | null;
}

// Parsed once per pattern: Intl.NumberFormat is expensive to build and values change often
const cache = new Map<string, ParsedFormat>();

function parse( pattern: string ): ParsedFormat {
  const cached = cache.get( pattern );
  if ( cached ) return cached;

  const dots = ( pattern.match( /\./g ) || [] ).length;
  const commas = ( pattern.match( /,/g ) || [] ).length;
  let decimalIndex = -1;
  let decimalSymbol: string | null = null;
  let groupSymbol: string | null = null;

  if ( dots && commas ) {
    decimalIndex = Math.max( pattern.lastIndexOf( "." ), pattern.lastIndexOf( "," ) );
    decimalSymbol = pattern[ decimalIndex ];
    groupSymbol = decimalSymbol === "." ? "," : ".";
  } else if ( dots + commas > 1 ) {
    groupSymbol = dots ? "." : ",";
  } else if ( dots + commas === 1 ) {
    if ( /^#[#0]{0,2},[#0]{3}$/.test( pattern ) ) {
      groupSymbol = ",";
    } else {
      decimalIndex = Math.max( pattern.lastIndexOf( "." ), pattern.lastIndexOf( "," ) );
      decimalSymbol = pattern[ decimalIndex ];
    }
  }

  const intPart = decimalIndex < 0 ? pattern : pattern.slice( 0, decimalIndex );
  const fracPart = decimalIndex < 0 ? "" : pattern.slice( decimalIndex + 1 );
  const parsed: ParsedFormat = {
    formatter: new Intl.NumberFormat( undefined, {
      minimumIntegerDigits: Math.min( Math.max( ( intPart.match( /0/g ) || [] ).length, 1 ), 21 ),
      minimumFractionDigits: Math.min( ( fracPart.match( /0/g ) || [] ).length, 20 ),
      maximumFractionDigits: Math.min( ( fracPart.match( /[#0]/g ) || [] ).length, 20 ),
      useGrouping: groupSymbol !== null
    } ),
    decimalSymbol,
    groupSymbol
  };
  cache.set( pattern, parsed );
  return parsed;
}

export function formatNumber( value: number, pattern: string ): string {
  const text = String( pattern || "" ).trim();
  if ( !/^[#0.,]+$/.test( text ) ) return String( value );
  const { formatter, decimalSymbol, groupSymbol } = parse( text );
  return formatter.formatToParts( value )
    .map( part => {
      if ( part.type === "decimal" && decimalSymbol ) return decimalSymbol;
      if ( part.type === "group" && groupSymbol ) return groupSymbol;
      return part.value;
    } )
    .join( "" );
}

export default formatNumber;

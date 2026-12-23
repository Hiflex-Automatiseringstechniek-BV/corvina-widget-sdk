/*
 * Use defs file to share among widget file common definitions.
 * An example is the widget type.
 */
export const widgetType = "Hiflex.StateImage";

// Key of the widget assets (BaseWgt.mapAssets) that holds the images of the gallery
export const ASSETS_PROPERTY = "images";

// One image of the gallery: `asset` is the name of the object in the asset storage of the dashboard
export interface ImageItem {
  asset: string;
  title: string;
  type: string;
  // The image shown when the value matches no image: at most one in the list. Saved only when true
  fallback?: boolean;
}

/*
 * Saved state or value from undo: keep only well formed items, as new objects. `fallback` is kept
 * only on the first image that has it, and only when true, so the lists saved before it existed
 * stay the same.
 */
export function normalizeImages( value: any ): ImageItem[] {
  if ( !Array.isArray( value ) ) return [];
  let fallbackSeen = false;
  return value
    .filter( item => item && typeof item.asset === "string" && item.asset )
    .map( item => {
      const image: ImageItem = { asset: item.asset, title: String( item.title ?? "" ), type: String( item.type ?? "" ) };
      if ( item.fallback === true && !fallbackSeen ) {
        image.fallback = true;
        fallbackSeen = true;
      }
      return image;
    } );
}

// Index of the fallback image, -1 when no image is marked
export function fallbackIndex( images: ImageItem[] ): number {
  for ( let i = 0; i < images.length; i++ ) {
    if ( images[ i ].fallback ) return i;
  }
  return -1;
}

// Image shown for the value: the matching one, else the fallback image, else -1 (none)
export function resolveImageIndex( selected: any, images: ImageItem[] ): number {
  const index = resolveIndex( selected, images );
  return index >= 0 ? index : fallbackIndex( images );
}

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

export function isSvgImage( image: ImageItem ): boolean {
  return image.type.toLowerCase() === "image/svg+xml" || /\.svg$/i.test( image.asset );
}

export function applySvgFillColor( source: string, fillColor: string ): string {
  const comma = source.indexOf( "," );
  if ( comma < 0 || !source.slice( 0, comma ).toLowerCase().startsWith( "data:image/svg+xml" ) ) return source;

  try {
    const metadata = source.slice( 0, comma );
    const content = source.slice( comma + 1 );
    const svg = /;base64/i.test( metadata )
      ? new TextDecoder().decode( Uint8Array.from( atob( content ), character => character.charCodeAt( 0 ) ) )
      : decodeURIComponent( content );
    const document = new DOMParser().parseFromString( svg, "image/svg+xml" );
    if ( document.documentElement.nodeName === "parsererror" ) throw new Error( "Invalid SVG data" );

    const elements = document.getElementsByTagName( "*" );
    let updated = false;
    for ( let index = 0; index < elements.length; index++ ) {
      const element = elements[ index ];
      const id = element.getAttribute( "id" );
      if ( id && /^bgcolor\d+$/i.test( id ) ) {
        element.setAttribute( "fill", fillColor );
        ( element as SVGElement ).style.setProperty( "fill", fillColor, "important" );
        updated = true;
      }
    }

    if ( !updated ) return source;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent( new XMLSerializer().serializeToString( document ) )}`;
  } catch ( error ) {
    console.error( "StateImage: failed to apply the fill color to SVG", error );
    return source;
  }
}

/*
 * Image shown for the value of `selected`, -1 when none matches. Datalinks do not convert types:
 * a number (or numeric text) is the 0-based index, a boolean chooses the first or the second image,
 * any other text is compared with the image titles.
 */
export function resolveIndex( selected: any, images: ImageItem[] ): number {
  if ( !images.length ) return -1;
  if ( selected === null || selected === undefined || selected === "" ) return 0;
  const text = String( selected ).trim();
  // Booleans, also as text from string tags or formulas: false the first image, true the second
  const flag = typeof selected === "boolean" ? selected
    : /^true$/i.test( text ) ? true
    : /^false$/i.test( text ) ? false
    : null;
  if ( flag !== null ) return flag ? Math.min( 1, images.length - 1 ) : 0;
  if ( text !== "" && !isNaN( Number( text ) ) ) {    const index = Math.trunc( Number( text ) );
    return index >= 0 && index < images.length ? index : -1;
  }
  const title = text.toLowerCase();
  for ( let i = 0; i < images.length; i++ ) {
    if ( images[ i ].title.trim().toLowerCase() === title ) return i;
  }
  return -1;
}

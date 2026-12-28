# Bar Card

Bar Card shows a value as a horizontal bar that fills between a minimum and a maximum, on a card with rounded corners. A description and the value with its unit are written above the bar. Use it for a level, a temperature, a load, or any value with a known range.

## Value and range

- **Value**: the value shown by the card. Connect it to a tag or a formula, or type a fixed number.
- **Unit**: the text after the value, for example *°C* or *pcs*. It can be translated, or connected to a tag.
- **Min** and **Max**: the range of the bar. At **Min** the bar is empty, at **Max** it is full. Both can be connected to a tag.
- **Description**: the text that says what the value is, for example *Water temperature*. It can be translated, or connected to a tag.

A value below **Min** shows an empty bar, a value above **Max** a full bar: the number is still the real value. The bar is also empty when **Max** is not greater than **Min**.

When the value is missing or not a number, for example a tag that has not received data yet, the card shows `---` and an empty bar.

## Numeric Format

**Numeric Format** sets the decimals and the symbols of the number. `0` is a digit that is always shown, `#` a digit shown only when needed.

| Format | 1234.5 is shown as | 7 is shown as |
|---|---|---|
| `0` | 1235 | 7 |
| `#.##` | 1234.5 | 7 |
| `0.00` | 1234.50 | 7.00 |
| `0,0` | 1234,5 | 7,0 |
| `#,##0.00` | 1,234.50 | 7.00 |
| `#.##0,00` | 1.234,50 | 7,00 |

## Appearance of the bar

- **Reverse**: fills the bar from right to left. It can be connected to a tag.
- **Bar Fill Color**: the color of the filled part.
- **Bar Background Color**: the color of the bar behind it.
- **Bar Height**: the thickness of the bar, in pixels.
- **Bar Animation Speed**: how fast the bar moves to a new value: **Off**, **Fast** (0.25 s), **Medium** (0.5 s) or **Slow** (1 s).
- **Bar End Type**: **Round** gives the bar rounded ends, **Square** straight ends.

The colors can be connected to a tag or a formula, for example to turn the bar red when the value is too high.

## Font

Size and weight can be set separately for the value with its unit (**Value Font Size**, **Value Font Weight**) and for the description (**Description Font Size**, **Description Font Weight**). Sizes are in pixels. For the weight, `400` is normal and `700` is bold. **Font Color** is the color of all the texts.

## Card

- **Card Color**: the color of the card behind the texts and the bar.
- **Card Corner Radius**: how round the corners of the card are, in pixels. `0` gives square corners.

## Fitting the texts

On a card at least 250 pixels wide, the description is on the left and the value on the right. On a narrower card, the description is above the value.

The texts do not grow or shrink with the card. A description that is too long is cut off with "…": rest the mouse on it to read it in full. A long number is not cut off and can go outside the card: use a smaller **Value Font Size**, fewer decimals or a wider card. When the card is too low for its content, make it higher or reduce the font sizes.

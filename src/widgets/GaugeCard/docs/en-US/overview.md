# Gauge Card

Gauge Card shows a value as an arc that fills between a minimum and a maximum, on a card with rounded corners. The value is written in the middle with a label below it, and an optional icon above it. Use it for a power, a speed, a temperature, or any value with a known range.

## Value and range

- **Value**: the value shown by the gauge. Connect it to a tag or a formula, or type a fixed number.
- **Label**: the text below the value, for example the unit (*kW*, *°C*) or a name (*Pump 1*). It can be translated, or connected to a tag.
- **Min** and **Max**: the range of the gauge. At **Min** the arc is empty, at **Max** it is full. Both can be connected to a tag.

A value below **Min** shows an empty arc, a value above **Max** a full arc: the number in the middle is still the real value. The arc is also empty when **Max** is not greater than **Min**.

When the value is missing or not a number, for example a tag that has not received data yet, the gauge shows `---` and an empty arc.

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

## Shape of the arc

**Start Angle** and **Stop Angle** set where the arc begins and ends, in degrees: `0` is at the top, `90` on the right, `-90` on the left, `180` at the bottom.

| Shape | Start Angle | Stop Angle |
|---|---|---|
| Open at the bottom (default) | `-135` | `135` |
| Half circle | `-90` | `90` |
| Full circle | `0` | `360` |

The arc fills from the start angle to the stop angle: clockwise, or counterclockwise when **Stop Angle** is less than **Start Angle**. **Reverse** fills it from the stop angle instead.

## Appearance of the arc

- **Arc Fill Color** and **Arc Fill Width**: the color and the thickness of the filled part.
- **Arc Background Color** and **Arc Background Width**: the color and the thickness of the arc behind it. Make it thinner than the fill to highlight the value.
- **Arc Animation Speed**: how fast the arc moves to a new value: **Off**, **Fast** (0.25 s), **Medium** (0.5 s) or **Slow** (1 s).
- **Arc End Type**: **Round** gives the arc rounded ends, **Square** straight ends.

The colors can be connected to a tag or a formula, for example to turn the arc red when the value is too high.

## Icon

- **Show Icon**: shows the icon above the value. The value and the label move down a little to make room.
- **Icon**: the icon to show.
- **Icon Size** and **Icon Color**: its size and color.

## Font

Size, weight and color can be set separately for the value (**Value Font Size**, **Value Font Weight**, **Value Font Color**) and for the label (**Label Font Size**, **Label Font Weight**, **Label Font Color**). For the weight, `400` is normal and `700` is bold.

Texts, icon and arc grow and shrink with the widget. A long number or label is not made smaller to fit: if it touches the arc, reduce its font size or use fewer decimals.

## Card

- **Card Color**: the color of the card behind the gauge.
- **Card Corner Radius**: how round the corners of the card are. `0` gives square corners.

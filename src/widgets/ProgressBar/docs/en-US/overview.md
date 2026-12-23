# Progress Bar

Progress Bar shows a value as a bar that fills between a minimum and a maximum. Use it for a tank level, the progress of a batch, the load of a motor, or any value with a known range.

## Value and range

- **Value**: the value shown by the bar. Connect it to a tag or a formula, or type a fixed number.
- **Min** and **Max**: the range of the bar. At **Min** the bar is empty, at **Max** it is full. Both can be connected to a tag, for example a setpoint.

A value below **Min** shows an empty bar, a value above **Max** a full bar. The bar is also empty when the value is missing or not a number (for example a tag that has not received data yet), or when **Max** is not greater than **Min**.

## Direction

- **Bar Orientation**: **Horizontal** fills from left to right, **Vertical** from bottom to top.
- **Reverse**: fills from the opposite end: right to left when horizontal, top to bottom when vertical.

## Appearance

- **Bar Fill Color**: the color of the filled part.
- **Bar Background Color**: the color of the empty part.
- **Bar End Type**: **Round** gives the bar rounded ends, **Square** straight ends.
- **Bar Animation Speed**: how fast the bar moves to a new value: **Off**, **Fast** (0.25 s), **Medium** (0.5 s) or **Slow** (1 s).

Both colors can be connected to a tag or a formula, for example to turn the bar red when the value is too high.

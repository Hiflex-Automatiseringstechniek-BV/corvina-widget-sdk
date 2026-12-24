# Delimiter Data Table

Delimiter Data Table shows the history of a text tag as a table. Each stored text holds several values with a separator between them, for example `Batch 12;Red;250`. The widget splits it into columns and puts the date and time in front.

With the separator `;` and three data columns, two stored texts become:

| Date and time | Product | Color | Quantity |
|---|---|---|---|
| 12/24/2026, 10:15:00 AM | Batch 12 | Red | 250 |
| 12/24/2026, 10:05:00 AM | Batch 11 | Blue | 180 |

## Quick start

1. Connect **Historical data** to the text tag. Its history must be stored in Corvina.
2. Set **List separator** to the character between the values.
3. Set **Data columns** to the number of values in each text.
4. Add a name for each column in **Column Headers**.
5. Choose the period with **Start Date** and **End Date**.

## Data

- **Historical data**: the tag whose history is shown. Each stored text is one row.
- **Data columns**: the number of columns, not counting the date and time. Extra values in a text are not shown; missing values leave empty cells.
- **List separator**: the character, or characters, between the values. Type `\t` for a tab and `\n` for a new line. When it is empty, the whole text is shown in the first column.
- **Data Time Sort Order**: **Descending** shows the newest row first, **Ascending** the oldest.
- **Max. Samples**: the maximum number of stored texts to load. The default is 1000.

## Column names

- **Timestamp Header**: the name of the date and time column. It can be translated.
- **Column Headers**: click **Add Header** for each data column and type its name. **✕** removes a name, and the names after it move one column to the left. A column without a name is shown as *Column 1*, *Column 2*, …

You can't add more names than there are data columns, so set **Data columns** first.

## Period

**Start Date** and **End Date** set the period shown. When the dashboard already has a Data Window widget, a new table is connected to it automatically, so users can choose the period there. You can also connect them to other widgets or tags.

When **End Date** is not later than **Start Date**, the table shows the data up to now.

## Refreshing the table

The table loads its data when the dashboard opens and when the period, the tag or **Max. Samples** changes. New data does not appear by itself.

To refresh it automatically, connect **Refresh Trigger** to a tag that changes when there is new data, for example a counter. Every change loads the data again, from **Start Date** up to now, even when **End Date** is earlier.

## Messages

- **Empty Text**: shown when there is no data in the period, when no tag is connected, and while the first data is loading.
- **Error Text**: shown in red when the data can't be loaded.

Both can be translated.

## Appearance

- **Table Style**: the size and color of the cell borders. A size of `0` removes them.
- **Header Style**: background color, font color, font size, font weight and text alignment of the column names.
- **Row Style**: the same settings for the rows.

For the weight, `400` is normal and `700` is bold.

All columns have the same width. A text that is too long is cut off with "…": rest the mouse on it to read it in full. When there are many rows the table scrolls, and the column names stay visible.

The date and time follow the language settings of the user's browser.

## Troubleshooting

- **Everything is in the first column**: **List separator** is not the character used in the texts.
- **The last values are missing**: increase **Data columns**.
- **The table is empty**: check that the tag has stored data in the chosen period.

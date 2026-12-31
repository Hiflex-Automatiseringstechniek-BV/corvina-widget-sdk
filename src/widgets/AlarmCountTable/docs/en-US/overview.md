# Alarm Count Table

Alarm Count Table shows which alarms occur most often. It counts the alarms that Corvina stored in a period and lists them with the most frequent alarm at the top. Use it to find the problems that deserve attention first.

| First occurrence | Last occurrence | Count | Severity | Device | Alarm | Alarm text |
|---|---|---|---|---|---|---|
| 12/24/2026, 10:15:00 AM | 12/25/2026, 11:15:00 AM | 148 | 6 | Press line 1 | AL_100 | Emergency stop pressed |
| 12/24/2026, 11:21:40 AM | 12/25/2026, 12:21:40 PM | 61 | 4 | Press line 2 | AL_101 | Motor temperature too high |

In the widget the severity is a colored icon instead of a number.

## Quick start

1. Add the widget to the dashboard. It finds the alarms of your organization by itself: you don't need to connect a tag.
2. Choose the period with **Start Date** and **End Date**.
3. If needed, show only some of the alarms with the properties in the **Filter** section.
4. Choose in **Columns** which columns you want to see.

## Reading the table

- Each row is one alarm of one device. The same alarm on two devices gives two rows, also when the Device column is hidden.
- When two alarms have the same count, the one that occurred last comes first.
- The first and last occurrence are those within the chosen period.
- The severity is that of the last occurrence. Rest the mouse on the icon to see its number.
- When there are many rows the table scrolls, and the column names stay visible.

The date and time follow the language settings of the user's browser.

## Columns

**Columns** lists all the columns. Clear a checkbox to hide a column, and use ▲ and ▼ to change the order. The column at the top of the list is the first one on the left. At least one column always stays visible.

## Period

**Start Date** and **End Date** set the period in which the alarms are counted. When the dashboard already has a Data Window widget, a new table is connected to it automatically, so users can choose the period there. You can also connect them to other widgets or tags.

Without a connection the dates are fixed: a new table starts with the 24 hours before it was added. When **End Date** is not later than **Start Date**, the table counts the alarms up to now.

## Filter

- **Alarm Name**, **Device Name** and **Description**: show only the alarms that contain this text. **Description** searches in the alarm text.
- **Severity**: show all alarms, or only those with a low (0–2), medium (3–4) or high (5–6) severity.

Upper and lower case make no difference. A `*` stands for any characters: `motor*high` finds "Motor temperature too high". An empty filter shows all alarms. When you use more than one filter, an alarm must match all of them.

You can connect the filters to tags, so that users can change them on the dashboard. For **Severity** the tag must contain `all`, `low`, `medium` or `high`.

## Maximum number of alarms

**Maximum Alarms** is the maximum number of alarms to load and count, from 1 to 10000. The default is 5000. It does not set the number of rows: 5000 alarms can give a table of 40 rows.

When there are more alarms, only the newest are counted and a message appears above the list. The counts are then too low, and the first occurrence can be later than it really was. To count all alarms:

- choose a shorter period;
- increase **Maximum Alarms**, although loading then takes longer;
- filter on **Alarm Name** or **Severity**. Filtering on **Device Name** or **Description** does not help, because the table does that after loading.

## Refreshing the table

The table loads the alarms when the dashboard opens and when the period, a filter or **Maximum Alarms** changes. New alarms do not appear by themselves.

To refresh it automatically, connect **Refresh Trigger** to a tag that changes regularly or when there is a new alarm, for example a counter. Every change counts the alarms again, from **Start Date** up to now, even when **End Date** is earlier.

## Severity icon

**Icon** is the icon in the Severity column. Its color shows how severe the alarm is:

| Severity | Property | Default color |
|---|---|---|
| 0 | **Severity 0 Color** | Green |
| 1–2 | **Low Color** | Yellow |
| 3–4 | **Medium Color** | Orange |
| 5–6 | **High Color** | Red |

The icon grows with the **Font Size** of the rows. An alarm without a severity has no icon.

## Appearance

- **Table Style**: the thickness and color of the horizontal lines. A **Border Size** of `0` removes them.
- **Header Style**: background color, font color, font size, font weight and text alignment of the column names.
- **Row Style**: the same settings for the rows. The messages of the table use them too, but are always centered.

Sizes are in pixels. For the weight, `400` is normal and `700` is bold.

## Troubleshooting

- **"No alarms in this period"**: check the period and the filters.
- **"Failed to load the alarms"**: Corvina did not return the alarms. Try again later, and check that your organization still has IoT credits.
- **"Not all alarms are counted: choose a shorter period"**: there are more alarms than **Maximum Alarms**. See *Maximum number of alarms*.
- **The same alarm appears twice**: it comes from two devices, or its text is different. Show the Device and Alarm text columns to see the difference.

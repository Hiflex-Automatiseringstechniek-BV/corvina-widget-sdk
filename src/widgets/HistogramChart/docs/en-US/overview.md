# Histogram Chart

Histogram Chart shows how the stored values of a numeric tag are distributed. It divides the values into ranges and draws one bar for each range: the higher the bar, the more samples fall in it. Use it to see which values are normal for a machine, how much they vary, and whether there are unusual ones.

For example, a bar above 20 – 25 with a height of 320 means that 320 stored samples have a value in that range.

## Quick start

1. Connect **Tag** to a numeric tag. Its history must be stored in Corvina.
2. Choose the period with **Start Date** and **End Date**.
3. Type what is measured in **Horizontal Axis Title**, for example *Temperature (°C)*.
4. If needed, change **Bins** to get more or fewer bars.

## Reading the chart

- The horizontal axis shows the values of the tag, the vertical axis the number of samples.
- Rest the mouse on a bar to see its range and its number of samples.
- Drag over a part of the chart to zoom in. Double-click the chart to see all of it again.

The chart counts samples, not time. When a tag is stored only when it changes, a value that stayed the same for an hour can count as one sample.

## Period

**Start Date** and **End Date** set the period shown. When the dashboard already has a Data Window widget, a new chart is connected to it automatically, so users can choose the period there. You can also connect them to other widgets or tags.

Without a connection the dates are fixed: a new chart starts with the hour before it was added.

## Data settings

- **Bins**: the maximum number of bars, from 1 to 100. The chart chooses round ranges, such as 20 – 25, so it often shows fewer bars than this number.
- **Maximum Samples**: the maximum number of stored samples to load. The default is 1000. When the period contains more samples, not all of them are counted: increase this number or choose a shorter period.

## Refreshing the chart

The chart loads its data when the dashboard opens and when the period, the tag or **Maximum Samples** changes. New data does not appear by itself.

To refresh it automatically, connect **Refresh Trigger** to a tag that changes when there is new data, for example a counter. Every change loads the data again, from **Start Date** up to now, even when **End Date** is earlier.

## Axis titles

**Horizontal Axis Title** and **Vertical Axis Title** are the texts beside the axes. They can be translated. Leave one empty to show no title.

## Appearance

- **Bar Color**: the color of the bars.
- **Chart Background Color**: the color behind the bars. The area around it, with the texts of the axes, shows the background of the widget.

## Font

The settings apply to both axes. The titles and the numbers along the axes are set separately:

- **Axis Title Font Size**, **Axis Title Font Weight** and **Axis Title Font Color**: the titles.
- **Axis Label Font Size**, **Axis Label Font Weight** and **Axis Label Font Color**: the numbers along the axes.

Sizes are in pixels. For the weight, `400` is normal and `700` is bold. Larger texts leave less room for the bars. On a dark widget background, choose light colors.

## Troubleshooting

- **"Link a numeric tag to display its history"**: connect **Tag** to a tag.
- **"No numeric historical data in the selected time window"**: check that the tag has stored numbers in the chosen period. The message also appears briefly while the first data is loading.
- **"The end date must be after the start date."**: correct **Start Date** or **End Date**.
- **All the samples are in one or two bars**: increase **Bins**. A few values far from the others also make the ranges wider.

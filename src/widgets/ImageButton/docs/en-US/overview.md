# Image Button

Image Button is an on/off button drawn with two images of your choice: one for the **off** state and one for the **on** state. Use it to start and stop a pump, open and close a valve, or show the state of a device with your own pictures.

## Images

In **Images**, choose an **Off image** and an **On image** (PNG, JPEG, GIF, WebP or SVG, up to 2 MB). The images are stored with the dashboard. **Replace** puts in another image, the **✕** button removes it.

Without an image of your own, the button shows a default image for that state. The default image is also shown when an image cannot be loaded.

Images can be uploaded only when the asset storage is enabled for the organization.

## Value

**Value** decides which image is shown:

- **Off image**: 0, false or empty.
- **On image**: any other number, true, or the text `on`.

Connect **Value** to a boolean or numeric tag:

- **Read/write tag**: a click switches the tag between 0 and 1. The keyboard works too: select the button with Tab and press Enter or Space.
- **Read-only tag**: the button only shows the state of the tag and cannot be clicked.

Without a tag, a click switches the value of the widget itself, which other widgets can read.

The button does nothing in the editor: try it in the dashboard viewer.

## Tooltip

**Tooltip** is the text shown when the mouse rests on the button, for example *Pump 1*. Leave it empty for no tooltip. It can be translated in every language of the dashboard with the translate icon of the property.

## Appearance

**Image fit** sets how the image fills the button:

- **Contain**: the whole image is shown, with empty space when the shapes differ.
- **Cover**: the image fills the button and is cropped.
- **Fill**: the image is stretched to the size of the button.

## Permissions

With **Enable user permissions**, choose the user groups that see the button (**Visible for groups**) and the ones that can use it (**Enabled for groups**). A disabled button is dimmed and cannot be clicked.

# State Image

State Image shows one image from a list of your own images. **Value** chooses which one. Connect it to a tag or a formula to show the state of a machine with pictures: a motor that is stopped, running or in alarm, a valve that is open or closed, a tank level in steps.

## Images

In **Images**, click **Add images** to upload one or more files (PNG, JPEG, GIF, WebP or SVG, up to 2 MB each). The images are stored with the dashboard. Images can be uploaded only when the asset storage is enabled for the organization.

Each image in the list has:

- its **number**, counted from 0 and shown in the label of the field (*Image 0*, *Image 1*, …), used by **Value** to choose it;
- a **name**, taken from the file name. Change it in the text field: **Value** can choose the image by this name;
- **☆** to mark it as the [fallback image](#fallback-image), shown when **Value** matches no image. The marked image shows **★**;
- **↑** to move it up one place, which changes its number and the number of the image above;
- **✕** to remove it from the list.

Every change can be undone in the editor.

## Value

**Value** chooses the image in one of these ways:

| Value | Image shown | Example |
|---|---|---|
| A number | The image with that number, counted from 0 | `0` the first image, `2` the third |
| `true` or `false` (any case), or a boolean tag | `false` the first image, `true` the second | A digital input: off and on |
| Any other text | The first image whose name matches (any case) | `Running` |
| Empty | The first image | |

A number with decimals uses its whole part: `1.8` shows image `1`. Because numbers always choose by position, an image named only with a number, such as `2`, can't be chosen by its name: give it a name with letters.

When no image matches, for example `5` in a list of three images or a name that is not in the list, State Image shows the fallback image. Without a fallback image, it shows the text *No image for "…"*.

### Fallback image

Mark one image with **☆** in the list to make it the fallback image: for example a *Unknown state* or *No communication* picture. It's shown whenever **Value** matches no image, and it can still be chosen by its own number or name.

Only one image can be the fallback: marking another image moves the mark to it. Click **★** on the marked image to remove the mark.

### Examples

- **Motor state** (integer tag: 0 stopped, 1 running, 2 alarm): add three images in that order.
- **Valve** (boolean tag): add the *closed* image first and the *open* image second.
- **Text state** (string tag with values such as `Idle`, `Filling`, `Draining`): name the images exactly like the values.

## Fill Color

**Fill Color** recolors parts of SVG images, so one drawing can show different states by color, for example green when running and red in alarm. Connect it to a formula or a tag that gives a color.

It changes the elements of the SVG whose `id` is `bgColor` followed by digits: `bgColor00`, `bgColor01`, `bgColor1`, … (any case). Elements with another id keep their colors. On a group (`<g>`), only the group's own fill changes: shapes inside it with their own fill keep it, so put the id on the shapes themselves.

Other image formats (PNG, JPEG, GIF, WebP) are not recolored.

## Blink

**Blink** makes the image blink: visible, then hidden, like an alarm lamp. Use it to draw attention, for example to an alarm or a fault.

Connect it to a boolean tag or a formula, so it blinks only when needed:

- **Blinks**: true, a number other than 0, or the text `true` or `on`.
- **Doesn't blink**: false, 0, or empty.

**Blink Speed** sets how fast it blinks:

- **Slow**: one blink every 2 seconds.
- **Medium**: one blink every second.
- **Fast**: two blinks per second.

Blink works together with **Value**: for example, Value shows the *alarm* image and Blink, connected to the same alarm tag, makes it blink. The blinking is also shown in the editor.

## Appearance

**Image fit** sets how the image fills the widget:

- **Contain**: the whole image is shown, with empty space when the shapes differ.
- **Cover**: the image fills the widget and is cropped.
- **Fill**: the image is stretched to the size of the widget.

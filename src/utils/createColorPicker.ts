import ColorPicker from 'colorpicker/dist/colorpicker.js';

/**
 * Replaces a color input with a color picker (https://www.jscolorpicker.com/). The input stays in
 * the form, holding the color as `#rrggbb`, and fires a bubbling `input` event as the color
 * changes, like the browser's own picker.
 */
export default function createColorPicker(input: HTMLInputElement) {
  const picker = new ColorPicker(input, {
    toggleStyle: 'input',
    submitMode: 'instant',
    // The textmoji's colors are opaque.
    enableAlpha: false,
    dialogPlacement: 'bottom-start',
  });

  picker.on('pick', () => input.dispatchEvent(new Event('input', { bubbles: true })));
  // The dialog is removed when it closes, which would leave keyboard users at the top of the page.
  picker.on('closed', () => {
    if (document.activeElement === document.body) picker.element.focus();
  });

  return {
    /** Sets the color without firing `input`. Ignores anything but `#rrggbb`. */
    setColor(color: string) {
      if (/^#[0-9a-f]{6}$/i.test(color)) picker.setColor(color, false);
    },
  };
}

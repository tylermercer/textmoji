import FontPicker from 'fontpicker/dist/fontpicker.js';
import googleFontId from './googleFontId';

/** Used when the URL has no font, or one that isn't on Google Fonts. */
const DEFAULT_FONT_ID = 'oswald';

/**
 * Sets up the font picker (https://www.jsfontpicker.com/) on `button`. It keeps the chosen font's
 * id in `input`, which fires a bubbling `input` event when someone picks a font.
 */
export default function createFontPicker(button: HTMLButtonElement, input: HTMLInputElement) {
  const picker = new FontPicker(button, {
    // Only Google Fonts: a system font could look different for whoever opens a shared link.
    systemFonts: [],
  });
  const familiesById = new Map(
    [...picker.families.keys()].map((family) => [googleFontId(family), family]),
  );

  picker.on('pick', (font) => {
    if (!font) return;
    input.value = googleFontId(font.family.name);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  // The dialog is removed when it closes, which would leave keyboard users at the top of the page.
  // (`close` fires once it has closed; the library never emits the `closed` it documents.)
  picker.on('close', () => button.focus());

  return {
    /** Shows a font as the chosen one, without firing `input`. */
    setFontId(id: string | null) {
      const fontId = id && familiesById.has(id) ? id : DEFAULT_FONT_ID;
      input.value = fontId;
      picker.setFont(familiesById.get(fontId)!);
    },

    /** Sets the text the picker shows in each font. */
    setPreviewText(text: string) {
      picker.configure({ previewText: text.trim() || null });
    },

    /**
     * Loads the chosen font's bold, with the glyphs `text` needs, and returns its family name. If
     * it can't be loaded, the canvas falls back to the next font in its stack.
     */
    async loadFont(text: string): Promise<string> {
      const family = familiesById.get(input.value)!;
      // Adds the family's Google Fonts stylesheet, if it's not there yet. The promise it returns
      // doesn't wait for the stylesheet, so its fonts may not be known yet when it resolves.
      void FontPicker.FontLoader.load(family);
      await stylesheetLoaded(family);
      try {
        await document.fonts.load(`bold 128px "${family}"`, text);
      } catch (error) {
        console.error(`Failed to load font ${family}:`, error);
      }
      return family;
    },
  };
}

/** Resolves when the stylesheet the picker added for `family` has loaded, or has failed to. */
async function stylesheetLoaded(family: string): Promise<void> {
  const links = document.querySelectorAll<HTMLLinkElement>(
    'link[rel="stylesheet"][href^="https://fonts.googleapis.com/"]',
  );
  const link = [...links].find((el) =>
    new URL(el.href).searchParams.get('family')?.startsWith(`${family}:`),
  );
  if (!link || link.sheet || link.dataset.failed) return;
  await new Promise<void>((resolve) => {
    link.addEventListener('load', () => resolve(), { once: true });
    link.addEventListener(
      'error',
      () => {
        link.dataset.failed = 'true';
        resolve();
      },
      { once: true },
    );
  });
}

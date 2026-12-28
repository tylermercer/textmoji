import { describe, expect, it } from 'vitest';
import googleFontId from './googleFontId';

describe('googleFontId', () => {
  it('lowercases one-word names', () => {
    expect(googleFontId('Oswald')).toBe('oswald');
  });

  it('puts hyphens between words, as in URLs shared before the font picker', () => {
    expect(googleFontId('Share Tech Mono')).toBe('share-tech-mono');
    expect(googleFontId('EB Garamond')).toBe('eb-garamond');
  });
});

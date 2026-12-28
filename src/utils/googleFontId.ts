/**
 * The id the site uses for a Google Font in the form and in shared URLs, such as
 * `share-tech-mono` for "Share Tech Mono".
 */
export default function googleFontId(family: string): string {
  return family.toLowerCase().replaceAll(' ', '-');
}

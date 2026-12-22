# me

My portfolio: one HTML page and one CSS file. There is no JavaScript and no build step.

## Files

| File | What it is |
| :-- | :-- |
| `public/index.html` | All the text and drawings |
| `public/styles.css` | All the styles and animations |
| `public/avatar.*` | Profile picture: AVIF first, then WebP, then PNG |
| `public/fonts/` | Geist Mono, hosted here |
| `wrangler.jsonc` | Cloudflare Workers settings |

## Change the content

Edit `public/index.html`. Each achievement is one `<div class="row">` with a label (`<dt>`) and a drawing (`<dd>`).

For a bar, `--part` on `<p class="win">` is the new value divided by the old value. For example, 3 days instead of 14 days is `--part: .214`.

The Resume link is in a comment near the top of the page. Add the PDF to `public/`, then remove the comment marks.

## Colours

All colours are at the top of `public/styles.css`. The dark theme follows the device setting. In a drawing, use the `stroke-*` and `fill-*` classes, not fixed colours, so that it works in both themes.

## Font

The font file has only English letters, digits, common punctuation, and weights 400 to 600. Any other character shows in the fallback font.

These tools made the files:

- `fonttools varLib.instancer` and `pyftsubset`: the font file
- [Capsize](https://seek-oss.github.io/capsize/) `createFontStack`: the fallback fonts in `styles.css`
- [sharp](https://sharp.pixelplumbing.com): the AVIF, WebP and PNG profile pictures

## Preview and deploy

```sh
npx wrangler dev
npx wrangler deploy
```

# me

My portfolio: one HTML page and one CSS file. There is no JavaScript and no build step.

## Files

| File | What it is |
| :-- | :-- |
| `public/index.html` | All the text and drawings |
| `public/styles.css` | All the styles and animations |
| `public/fonts/` | Geist Mono, hosted here |
| `wrangler.jsonc` | Cloudflare Workers settings |

## Change the content

Edit `public/index.html`. Each achievement is one `<div class="row">` with a label (`<dt>`) and a drawing (`<dd>`).

For a bar, `--part` is the new value divided by the old value. For example, 3 days instead of 14 days is `--part: .214`.

The Resume link is in a comment near the top of the page. Add the PDF to `public/`, then remove the comment marks.

## Preview and deploy

```sh
npx wrangler dev
npx wrangler deploy
```

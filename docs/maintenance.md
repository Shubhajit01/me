# How to change this site

The site is one HTML page and one CSS file. A small script, `build.sh`, prepares it for long browser caching. It has two one-line scripts (see Details of an achievement, and Recruiter question) and the visit counter (see Visits). The page works without all of them.

## Files

| File | What it is |
| :-- | :-- |
| `src/index.html` | All the text, drawings and logos |
| `src/styles.css` | All the styles and animations |
| `assets/avatar.*` | Profile picture: AVIF first, then WebP, then PNG |
| `assets/favicon.svg` | A blue squircle with the white "S" from Geist Mono, as paths |
| `assets/favicon.png`, `assets/favicon.ico` | The same icon for Google Search (PNG) and for tools that look for `/favicon.ico` |
| `src/robots.txt`, `src/sitemap.xml` | For search engines |
| `assets/fonts/` | Geist Mono, hosted here |
| `src/_headers` | The browser cache rules |
| `build.sh` | Makes `dist/`, the folder that goes live |
| `wrangler.jsonc` | Cloudflare Workers settings |

## Browser cache

`src/` holds the code and `assets/` holds the pictures and the font. `build.sh` needs [Bun](https://bun.com). It puts both folders side by side, so link a file by its name only (`avatar.webp`, not `../assets/avatar.webp`). Then `bun build` writes `dist/`: it minifies the CSS and adds a hash of the content to the name of the CSS, icons and profile pictures. It does not minify the HTML or the scripts in it.

The browser keeps the hashed files for 1 year (`src/_headers`). A changed file gets a new name. The font almost never changes, so it keeps its name and is also kept for 1 year: if you change the font file, give it a new name. The browser checks the page on each visit, so visitors get each change immediately.

Edit only `src/` and `assets/`. `wrangler` runs the build for you. Bun rewrites parts of the CSS, so after a change to the styles, check the page with `npx wrangler dev`.

## Change the content

For a new skill, copy a chip. If it has a logo, minify it with [SVGO](https://svgo.dev), add it as a `<symbol>` to `<svg class="logos">` at the top of the page, and use its `id`. The logos are in the page, not in a separate file, so that they show at the same time as the text. Use `currentColor` for a black logo.

The logos come from SVG Logos and Simple Icons (CC0) and Material Icon Theme (MIT).

Edit `src/index.html`. Each achievement is one `<div class="row">` with a label (`<dt>`) and a drawing (`<dd>`).

For a bar, `--part` on `<p class="win">` is the new value divided by the old value. For example, 3 days instead of 14 days is `--part: .214`.

### Details of an achievement

Each row also has a `<dd class="details">`: a title (`<h5>`), then Why (the situation), What (the task), How (the action) and Result (`<h6>`), with 1 short sentence each. Leave out a part that you do not know. It opens on hover, focus or tap.

It follows the mouse. A small script at the end of `src/index.html` gives the position of the mouse to CSS as `--x` and `--y`, at most one time for each frame (`requestAnimationFrame`). CSS does all the movement, with a spring curve that [Motion](https://motion.dev) calculated. Without JavaScript, the details open next to the label. For a new row, copy a full row and change the `id`, `popovertarget` and `interestfor` values.

The Resume link is in a comment near the top of the page. Add the PDF to `assets/`, then remove the comment marks.

## Recruiter question

A small card asks "Are you a recruiter?". "Yes" shows the reasons to hire me in the same place. The text is in `<dialog id="ask">` at the end of `src/index.html`.

HTML opens and closes the card, with no JavaScript: the dialog is open from the start, "Yes" opens a popover in it, × closes the popover, and "No" submits a `method="dialog"` form, which closes the dialog. CSS shows the card after 1.5 seconds and hides the question while the reasons are open.

One line of JavaScript remembers the answer. After "Yes", it also changes the question to a trigger, "Why hire me", which opens the reasons again:

- "No": `recruiter` is "no" in `localStorage`. The card does not come back.
- "Yes": `recruiter` is "yes" in `localStorage`. On the next visits, the reasons open by themselves, with a different title (`next-visit` in place of `first-visit`).
- × on the reasons: `recruiter` is "closed" in `sessionStorage`. Only the trigger shows, until the visitor comes back in a new tab.

To start again, run `localStorage.clear(); sessionStorage.clear()` in the browser console, then reload.

## Search engines

When your job, city or skills change, also change the `<head>` of `src/index.html`: the title, the description, the keywords and the structured data (JSON-LD).

Google shows a site name and an icon above each result. The name comes mainly from the `WebSite` structured data; keep it the same as `og:site_name`. The icon must be a PNG or ICO, because Google does not list SVG as supported. If you change `favicon.svg`, make the PNG and ICO again, and keep the file names. Google can take some weeks to show a change.

## Visits

[Cloudflare Web Analytics](https://dash.cloudflare.com/?to=/:account/web-analytics) counts the visits. The script is at the end of `src/index.html`. Its token is public, not a secret. It does not count clicks on links.

## Colours

All colours are at the top of `src/styles.css`. The dark theme follows the device setting. In a drawing, use the `stroke-*` and `fill-*` classes, not fixed colours, so that it works in both themes.

## Font

The font file has only English letters, digits, common punctuation, and weights 400 to 600. Any other character shows in the fallback font.

These tools made the files:

- `fonttools varLib.instancer` and `pyftsubset`: the font file
- [Capsize](https://seek-oss.github.io/capsize/) `createFontStack`: the fallback fonts in `styles.css`
- `fonttools` and [SVGO](https://svgo.dev): the favicon (SVG)
- [sharp](https://sharp.pixelplumbing.com) and [Pillow](https://python-pillow.org): the PNG and ICO favicons
- [sharp](https://sharp.pixelplumbing.com): the AVIF, WebP and PNG profile pictures

## Preview and deploy

To see the site on your computer:

```sh
npx wrangler dev
```

A merge to `master` puts the site live automatically. To do it by hand, run `npx wrangler deploy`.

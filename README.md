# RYG Fitness website

The site for **RYG Fitness**, Janet Slye's fitness classes for women in Tralee, Co. Kerry. Live at [rygfitness.ie](https://rygfitness.ie).

Plain HTML, CSS and a little JavaScript, with no build step. Every push to `main` publishes the site through GitHub Pages (`.github/workflows/pages.yml`). The domain is set in `CNAME`.

## When a new course opens

Edit `next-course.js` and nothing else: fill in the dates, prices and class times, then set `published` to `true`. The site works out the number of weeks, changes its wording once the course starts, and goes back to "Next dates coming soon" after the last class.

## Other changes

| What | Where |
|---|---|
| Text, testimonials, questions, contact details | `index.html` |
| Questions, as Google reads them | the `FAQPage` block at the top of `index.html` |
| Colours, type and layout | `style.css` |
| Photos | `images/`; a comment in the Classes section of `index.html` shows how to replace a drawing with a photo |

## Brand

| Colour | Hex |
|---|---|
| Deep water | `#0E4549` |
| Sea glass | `#D3E8E2` |
| Morning | `#F3E98F` |
| Sky | `#BFDCE3` |

Typeface: Albert Sans, stored in `fonts/` under the SIL Open Font License.

## Credits

Design and build: [Laís Golin](https://github.com/lgolin)

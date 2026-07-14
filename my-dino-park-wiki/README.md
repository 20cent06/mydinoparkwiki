# My Dino Park — Wiki

## Structure

```
index.html               → homepage
how-to-play.html          → game guide
dinosaurs-eggs.html        → combined dinosaur & egg tiles
css/style.css               → all styles
js/data.js                    → ⭐ THE ONLY FILE YOU NEED TO EDIT to add content
js/render.js                    → tile rendering logic (don't touch unless needed)
js/main.js                        → mobile menu, active link, closing dialogs
```

## Adding a dinosaur or an egg

Open `js/data.js`. Copy an existing object in `DINOSAURS` or `EGGS`, paste
it right after, and change the values. The site updates itself — nothing
else needs to change.

`dinosaurs-eggs.html` groups dinosaurs under the egg(s) they can hatch
from: each egg is its own section, and every dinosaur listed in its
`odds` array shows up as a row inside that section with its hatch
percentage. A dinosaur can appear in more than one egg's section if its
`hatchesFrom` array (in `DINOSAURS`) lists more than one egg id — just
make sure it's also listed in that egg's `odds` array, or it won't show
up under that section.

Valid rarities: `Common`, `Rare`, `Epic`, `Legendary`, `Mythic`
(these exact words drive the badge color and the filters).

## Changing icons

The `icon` field accepts an emoji (default) or a path to an image you
place in `img/`, e.g. `"img/dinos/trex.png"`. A top-left square slot is
reserved for that image on each tile — dinosaurs and eggs use the exact
same tile layout, filterable by type (All / Dinosaurs / Eggs), rarity,
and diet. If you use an image, you may want to check `.entry-tile-image img`
/ `.icon-big img` in `css/style.css` (object-fit: cover) so it crops nicely.

## Modern HTML/CSS features used

- native `<dialog>` for the detail card (no JS library)
- `<search>` for the search bar
- Popover API (`popover` / `popovertarget`) for the rarity legend
- `:has()` in CSS for the mobile menu
- `color-mix()`, `clamp()`, CSS nesting
- `prefers-reduced-motion` respected

## Opening the site

Double-click `index.html`, or host the folder as-is on GitHub Pages /
Netlify (no build step required, it's plain HTML/CSS/JS).

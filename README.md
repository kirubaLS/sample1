# Bidor River Railway Bridge visitor guide

Static tourism website for the PBW2073 Technical Writing final assessment.

## Pages
- `index.html` Home
- `about.html` About the Destination
- `things-to-do.html` Things to Do
- `local-cuisine.html` Local Cuisine
- `visitor-information.html` Visitor Information
- `credits.html` Media credits and references

## Adding your writing
The site is built on Bootstrap 5 (files in `vendor/`, no internet needed for them).

Every yellow dashed box on the site marks text that still has to be written.
Edit the matching file in `pages/`, replace the box text with your own, remove
`class="todo"`, then run `python3 build.py` to rebuild the pages.

Photos go in `images/`. Save a wide photo as `images/hero.jpg` and it replaces the
illustration in every page header automatically. For the other photo slots, put an
`<img>` inside the coloured `<div class="ph">` box. Rainfall figures go in `RAINFALL_MM` in `js/main.js`.

## Publishing
GitHub: Settings, Pages, deploy from the branch root. The site link then goes on the cover page.

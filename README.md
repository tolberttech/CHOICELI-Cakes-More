# Choicell Cakes & More

A plain HTML, CSS and JavaScript website. There is nothing to install or build.

- `index.html`, `about.html`, `cakes.html`, `courses.html`, `gallery.html`, `testimonials.html`, `contact.html`: the pages
- `404.html`: shown when someone follows a broken link
- `styles.css`: colours and layout
- `script.js`: menu, gallery filters, photo viewer and the WhatsApp form
- `images/`, `fonts/`: photos and typefaces, all served from this site

## Putting it online

In GitHub: Settings > Pages > Deploy from a branch, pick this branch and `/ (root)`.
The address will be https://tolberttech.github.io/CHOICELI-Cakes-More/. If you move to your own
domain, update `og:image` in every page and `<base href>` in `404.html`.

## Common changes

- **Phone / WhatsApp number:** replace `231778956979` in every `.html` file and `script.js`, and the displayed numbers too.
- **Menu:** the menu is repeated in each page, so change it in all of them.
- **New class:** search `index.html`, `courses.html` and `contact.html` for `March 1` and `250.00`.
- **New photo:** add it to `images/`, then copy one `<button class="shot">` line in `gallery.html`.
  `data-cat` is `wedding`, `birthday`, `graduation`, `character` or `food`; `alt` is the caption.

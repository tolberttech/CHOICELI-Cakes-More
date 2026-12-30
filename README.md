# Choicell Cakes & More

A plain HTML, CSS and JavaScript website. There is nothing to install or build.

- `index.html`: all the words, prices, class dates and photos
- `styles.css`: colours and layout
- `script.js`: menu, gallery filters, photo viewer and the WhatsApp form
- `images/`, `fonts/`: photos and typefaces, all served from this site

## Putting it online

In GitHub: Settings > Pages > Deploy from a branch, pick this branch and `/ (root)`.
Once you know the web address, change `og:image` in `index.html` to the full link
(for example `https://your-address/images/share.jpg`) so shared links show the picture.

## Common changes

- **Phone / WhatsApp number:** replace `231778956979` in `index.html` and `script.js`, and the displayed numbers in `index.html`.
- **New class:** search `index.html` for `March 1` and `250.00`.
- **New photo:** add it to `images/`, then copy one `<button class="shot">` line in `index.html`.
  `data-cat` is `wedding`, `birthday`, `graduation`, `character` or `food`; `alt` is the caption.

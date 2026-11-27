# Kestrel Luggage – static site
Open `index.html` directly, or run `python3 -m http.server` in this folder and visit http://localhost:8000.
Pages: index (home), shop (listing + filters/sort), card (product card component page), product, cart, checkout, support (shipping/returns/warranty/contact).
Shared: css/styles.css (tokens in :root), js/data.js (catalogue), js/app.js (header, footer, product card, cart).

Site map pages: index, shop, 10 category pages (fashion-clothing … pet-supplies), new-arrivals, best-sellers, sale, about, contact. Each page's look comes from its `.theme-*` class in css/styles.css.

Home hero is a slider (4 slides, auto-advance 6 s, pause button, honours reduced-motion). Brand colour is --brand in css/styles.css. Product photos: img/products/ (from product-images.zip).

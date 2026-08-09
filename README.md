# Shuchi — Cleaning Supplies & Accessories

A static, **GitHub Pages–ready** website for **Shuchi Hygiene Solutions Pvt. Ltd.**,
Basavangudi, Bengaluru — cleaning supplies and accessories for everyday Indian homes.

Plain HTML / CSS / JS. **No build step, no dependencies, no server needed.**

---

## What's inside

```
.
├── index.html          Home page
├── shop.html           Catalogue (category filter + sort)
├── product.html        Product detail page (uses ?id=<product-id>)
├── about.html          Brand story & values
├── brochure.html       Printable brochure (Print / Save as PDF button)
├── contact.html        Contact details + enquiry form
├── 404.html            Not-found page
├── README.md           This file
└── assets/
    ├── css/styles.css       Design tokens + all component styles
    ├── js/products.js       Product catalogue data (12 products)
    ├── js/main.js           Nav, filtering, product rendering, forms
    └── images/
        ├── logo.png         Shuchi logo mark
        └── icons/*.png      Flat product illustrations
```

The **Grass Broom** and **Cotton Mop Refill** product photos are embedded directly
inside `assets/js/products.js` (and on the About/Brochure pages) as base64 data URIs,
so there are no separate binary image files to manage.

---

## 1. Preview it locally

The fastest way — open a terminal in this folder and run any one of:

```bash
# Python (already on most machines)
python3 -m http.server 8000

# or Node
npx serve .

# or PHP
php -S localhost:8000
```

Then open **http://localhost:8000/** in your browser.

> Tip: opening `index.html` by double-clicking works too, but the JS-rendered
> product grids behave more reliably when served over `http://` as above.

---

## 2. Publish free on GitHub Pages

1. Create a repository on GitHub (e.g. `shuchi`) and push these files to it:

   ```bash
   git init
   git add .
   git commit -m "Shuchi cleaning supplies site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/shuchi.git
   git push -u origin main
   ```

2. On GitHub: **Settings → Pages → Build and deployment**
   - **Source:** *Deploy from a branch*
   - **Branch:** `main` · folder `/ (root)` → **Save**

3. Wait ~1 minute. Your site goes live at:

   ```
   https://<your-username>.github.io/shuchi/
   ```

All links and asset paths are **relative**, so the site works whether it's served
from a repo subpath (`/shuchi/`) or a custom domain.

---

## 3. Editing content

- **Add / change products** → edit `assets/js/products.js`. Each product is one
  object in the `SHUCHI_PRODUCTS` array (`id`, `name`, `category`, `size`,
  `fragrance`, `tagline`, `badge`, `img`, `blurb`, `bullets`, `specs`). Add a new
  object and it automatically appears in the shop, filters, and detail pages.
- **Colours / fonts / spacing** → edit the CSS variables at the top of
  `assets/css/styles.css` (`:root { ... }`).
- **Company details** (address, phone, email) → search for `Basavangudi`,
  `1800-123-4567`, or `info@shuchi.in` across the `.html` files and update.
- **Logo** → replace `assets/images/logo.png`.

---

## Contact

**Shuchi Hygiene Solutions Pvt. Ltd.** · Basavangudi, Bengaluru, Karnataka, India
📞 1800-123-4567 · ✉️ info@shuchi.in

*Clean Today, Green Tomorrow.*

# 🚆 FoodExpress – Your Food Journey

A train-themed food discovery and price comparison website built with HTML5, CSS3 and vanilla JavaScript.

> **Sample data only.** The delivery platforms, prices and delivery charges are fictional. Nothing is fetched live.

## Features
- Four clickable train coaches: meal → cuisine → dish → price comparison
- Dishes filtered by both cuisine and meal type
- Search and sorting for dishes and platforms
- Lowest total (price + delivery) highlighted
- Progress bar, ticket summary, validation, Back / Next / Reset
- Responsive layout, keyboard friendly, respects reduced-motion settings

## 1. Where each file goes
```
FoodExpress/
├── index.html          page structure
├── style.css           all styling
├── script.js           app logic
├── data/
│   └── food-data.js    meals, cuisines, dishes and sample offers
├── assets/
│   └── images/         logo and dish illustrations (SVG)
└── README.md
```
Keep the folder names and lowercase file names exactly as shown. GitHub Pages is case sensitive.

## 2. How the files connect
In `index.html`:
```html
<!-- inside <head> -->
<link rel="stylesheet" href="style.css">

<!-- just before </body>, in this order -->
<script src="data/food-data.js"></script>
<script src="script.js"></script>
```
The data file defines `window.FOOD_DATA`, so it must load first. Paths are relative (no leading `/`), so they work both locally and on GitHub Pages.

## 3. Run it locally
- **Easiest:** unzip, then double-click `index.html`.
- **Local server:** in the `FoodExpress` folder run `python -m http.server 8000` (or `python3`), then open <http://localhost:8000>.
- **VS Code:** install the Live Server extension, right-click `index.html`, choose *Open with Live Server*.

## 4. Upload to GitHub
Create an empty repository named `FoodExpress` on github.com (do not add a README there).

**With Git**, from inside the `FoodExpress` folder:
```bash
git init
git add .
git commit -m "Initial commit: FoodExpress"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/FoodExpress.git
git push -u origin main
```
**Without Git:** on the new repository page choose *uploading an existing file*, then drag in the *contents* of the folder (including `data` and `assets`) and commit. `index.html` must end up at the top level of the repository.

## 5. Deploy with GitHub Pages
1. Open the repository, then **Settings → Pages**.
2. Under *Build and deployment*, set Source to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then **Save**.
4. Wait a few minutes. Your site appears at `https://YOUR-USERNAME.github.io/FoodExpress/`.

On a free GitHub account the repository needs to be public.

## Customising
- **Add a dish:** copy an object in `data/food-data.js`, give it a unique `id`, a `cuisine`, `meals`, an `image` path and at least one offer with a delivery charge.
- **Use photos:** put your own or properly licensed images in `assets/images/` and change the `image` path.
- **Delivery not known:** set `delivery: null`.
- **Colours:** edit the variables at the top of `style.css`.

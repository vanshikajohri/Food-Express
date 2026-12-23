# 🚆 FoodExpress -- Your Food Journey

**FoodExpress** is a train-themed food discovery and price comparison
website built with HTML5, CSS3, and vanilla JavaScript. It guides users
through a simple food-selection journey---from choosing a meal
preference and cuisine to selecting a dish and comparing sample prices
across platforms.

> **Demo notice:** This project uses fictional sample platforms, prices,
> and delivery charges. It does not fetch live restaurant or
> delivery-platform data.

## ✨ Features

-   Interactive, train-inspired interface with four selection stages
-   Choose a meal preference: light food, heavy food, thali, snacks, and
    more
-   Explore cuisines and view dishes based on selected preferences
-   Search and sort available dishes and sample offers
-   Compare item prices and delivery charges
-   Highlight the lowest sample total (item price + delivery charge)
-   View a progress indicator and ticket-style selection summary
-   Navigate using Back, Next, and Reset controls
-   Responsive layout for desktop, tablet, and mobile
-   Keyboard-friendly interactions and reduced-motion support

## 🛠️ Technologies

-   **HTML5** -- page structure
-   **CSS3** -- layout, styling, responsiveness, and animations
-   **Vanilla JavaScript** -- selection flow, filtering, search,
    sorting, and price comparison

## 📁 Project Structure

``` text
FoodExpress/
├── index.html
├── style.css
├── script.js
├── data/
│   └── food-data.js
├── assets/
│   └── images/
└── README.md
```

## 🚀 Run Locally

1.  Download or clone this repository.
2.  Open the project folder.
3.  Open `index.html` in your browser.

Alternatively, run a local server from the project folder:

``` bash
python -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

## 🧭 How It Works

1.  **Choose a meal:** Select the type of food you are looking for.
2.  **Choose a cuisine:** Pick a cuisine such as North Indian, South
    Indian, Chinese, or Italian.
3.  **Select a dish:** Browse and choose from the dishes matching your
    preferences.
4.  **Compare prices:** View sample offers and compare the estimated
    total, including delivery charges where provided.

## 🔮 Future Improvements

-   Integrate reliable APIs for live restaurant menus and prices
-   Add location-based restaurant discovery
-   Include user accounts and saved food preferences
-   Add filters for ratings, distance, and dietary preferences
-   Improve price comparison with real-time availability and delivery
    fees

## ⚠️ Project Disclaimer

FoodExpress is a frontend demonstration project. All displayed platform
names, prices, and delivery charges are sample data and are not live
offers. Real-time comparisons would require appropriate APIs or verified
data sources.

------------------------------------------------------------------------

**FoodExpress -- Your Food Journey**\
*A simple way to discover food and compare options.*

/**
 * FoodExpress SAMPLE DATA
 * Every platform, price and delivery charge below is invented for demonstration.
 * Nothing here is a live or real-world price. Edit freely.
 */
window.FOOD_DATA = {
  // Coach 1
  mealTypes: [
    { id: "light", name: "Light Food", icon: "🥣", note: "Easy on the stomach" },
    { id: "heavy", name: "Heavy Food", icon: "🍛", note: "A filling, full meal" },
    { id: "thali", name: "Thali", icon: "🍱", note: "A bit of everything" },
    { id: "snacks", name: "Snacks", icon: "🥟", note: "Quick bites between meals" },
    { id: "healthy", name: "Healthy Food", icon: "🥗", note: "Wholesome picks" },
  ],
  // Coach 2
  cuisines: [
    { id: "north-indian", name: "North Indian", icon: "🫓", note: "Tandoor, dal and paneer" },
    { id: "south-indian", name: "South Indian", icon: "🥥", note: "Dosa, idli and sambar" },
    { id: "chinese", name: "Chinese", icon: "🥢", note: "Indo-Chinese wok favourites" },
    { id: "italian", name: "Italian", icon: "🍕", note: "Pizza, pasta and more" },
    { id: "continental", name: "Continental", icon: "🍽️", note: "Grills, salads and sandwiches" },
    { id: "street", name: "Street Food", icon: "🌶️", note: "Chaat stall classics" },
  ],
  // Fictional delivery platforms
  platforms: {
    tc: "TiffinCart",
    sb: "SwiftBite",
    mm: "MetroMeals",
    sr: "SpiceRoute Kitchen",
    pp: "PlatformPlate",
  },
  // Coach 3 and 4. Prices are in rupees; delivery: null means "not listed".
  foods: [
    {
      id: "masala-dosa", name: "Masala Dosa", cuisine: "south-indian", meals: ["light", "heavy"],
      image: "assets/images/masala-dosa.svg",
      description: "Crisp rice crêpe filled with spiced potato",
      offers: [
        { platform: "sb", price: 140, delivery: 0 },
        { platform: "sr", price: 160, delivery: 15 },
        { platform: "tc", price: 130, delivery: 35 },
        { platform: "mm", price: 130, delivery: 45 },
      ]
    },
    {
      id: "idli-sambar", name: "Idli Sambar", cuisine: "south-indian", meals: ["light", "healthy"],
      image: "assets/images/idli-sambar.svg",
      description: "Soft steamed rice cakes with sambar and chutney",
      offers: [
        { platform: "sr", price: 90, delivery: 10 },
        { platform: "tc", price: 80, delivery: 35 },
        { platform: "mm", price: 70, delivery: 45 },
      ]
    },
    {
      id: "uttapam", name: "Onion Uttapam", cuisine: "south-indian", meals: ["light", "heavy"],
      image: "assets/images/uttapam.svg",
      description: "Thick griddle pancake topped with onion and tomato",
      offers: [
        { platform: "sb", price: 130, delivery: 0 },
        { platform: "sr", price: 140, delivery: 15 },
        { platform: "mm", price: 115, delivery: 45 },
        { platform: "pp", price: 125, delivery: null },
      ]
    },
    {
      id: "medu-vada", name: "Medu Vada", cuisine: "south-indian", meals: ["snacks"],
      image: "assets/images/medu-vada.svg",
      description: "Golden lentil fritters with coconut chutney",
      offers: [
        { platform: "tc", price: 90, delivery: 25 },
        { platform: "mm", price: 85, delivery: 55 },
        { platform: "sr", price: 100, delivery: 15 },
        { platform: "sb", price: 100, delivery: 0 },
      ]
    },
    {
      id: "ragi-dosa", name: "Ragi Dosa", cuisine: "south-indian", meals: ["healthy"],
      image: "assets/images/ragi-dosa.svg",
      description: "Finger-millet dosa with fresh chutney",
      offers: [
        { platform: "sb", price: 165, delivery: 0 },
        { platform: "tc", price: 145, delivery: 20 },
        { platform: "sr", price: 160, delivery: 25 },
        { platform: "mm", price: 135, delivery: 45 },
      ]
    },
    {
      id: "south-thali", name: "South Indian Meals", cuisine: "south-indian", meals: ["thali", "heavy"],
      image: "assets/images/south-thali.svg",
      description: "Rice, sambar, rasam, poriyal, curd and payasam",
      offers: [
        { platform: "sr", price: 230, delivery: 15 },
        { platform: "sb", price: 230, delivery: 0 },
        { platform: "tc", price: 215, delivery: 35 },
      ]
    },
    {
      id: "banana-chips", name: "Banana Chips", cuisine: "south-indian", meals: ["snacks"],
      image: "assets/images/banana-chips.svg",
      description: "Thin Kerala-style chips fried crisp",
      offers: [
        { platform: "sr", price: 80, delivery: 10 },
        { platform: "tc", price: 75, delivery: 25 },
        { platform: "mm", price: 70, delivery: 55 },
        { platform: "sb", price: 75, delivery: 0 },
      ]
    },
    {
      id: "chole-bhature", name: "Chole Bhature", cuisine: "north-indian", meals: ["heavy"],
      image: "assets/images/chole-bhature.svg",
      description: "Puffed bhature with slow-cooked chickpeas",
      offers: [
        { platform: "mm", price: 145, delivery: 40 },
        { platform: "tc", price: 155, delivery: 25 },
        { platform: "sb", price: 165, delivery: 0 },
        { platform: "sr", price: 175, delivery: 25 },
        { platform: "pp", price: 165, delivery: null },
      ]
    },
    {
      id: "paneer-tikka", name: "Paneer Tikka", cuisine: "north-indian", meals: ["snacks", "healthy"],
      image: "assets/images/paneer-tikka.svg",
      description: "Char-grilled cottage cheese and peppers",
      offers: [
        { platform: "tc", price: 255, delivery: 35 },
        { platform: "sr", price: 285, delivery: 15 },
        { platform: "sb", price: 265, delivery: 0 },
        { platform: "mm", price: 245, delivery: 55 },
      ]
    },
    {
      id: "dal-makhani", name: "Dal Makhani", cuisine: "north-indian", meals: ["heavy"],
      image: "assets/images/dal-makhani.svg",
      description: "Black lentils simmered with butter and cream",
      offers: [
        { platform: "sb", price: 230, delivery: 0 },
        { platform: "tc", price: 195, delivery: 25 },
        { platform: "mm", price: 190, delivery: 40 },
        { platform: "pp", price: 195, delivery: null },
      ]
    },
    {
      id: "north-thali", name: "North Indian Thali", cuisine: "north-indian", meals: ["thali"],
      image: "assets/images/north-thali.svg",
      description: "Dal, paneer, sabzi, roti, rice and a sweet",
      offers: [
        { platform: "mm", price: 245, delivery: 40 },
        { platform: "sr", price: 290, delivery: 25 },
        { platform: "sb", price: 275, delivery: 0 },
        { platform: "tc", price: 255, delivery: 35 },
      ]
    },
    {
      id: "deluxe-thali", name: "Deluxe Punjabi Thali", cuisine: "north-indian", meals: ["thali", "heavy"],
      image: "assets/images/deluxe-thali.svg",
      description: "A bigger thali with two paneer dishes and lassi",
      offers: [
        { platform: "sr", price: 380, delivery: 10 },
        { platform: "tc", price: 335, delivery: 20 },
        { platform: "mm", price: 300, delivery: 45 },
        { platform: "sb", price: 370, delivery: 0 },
      ]
    },
    {
      id: "poha", name: "Kanda Poha", cuisine: "north-indian", meals: ["light", "healthy"],
      image: "assets/images/poha.svg",
      description: "Flattened rice with onion, peanuts and lemon",
      offers: [
        { platform: "tc", price: 70, delivery: 25 },
        { platform: "sr", price: 80, delivery: 25 },
        { platform: "mm", price: 60, delivery: 55 },
        { platform: "sb", price: 80, delivery: 0 },
        { platform: "pp", price: 70, delivery: null },
      ]
    },
    {
      id: "moong-chilla", name: "Moong Dal Chilla", cuisine: "north-indian", meals: ["light", "healthy"],
      image: "assets/images/moong-chilla.svg",
      description: "Protein-rich lentil pancakes with mint chutney",
      offers: [
        { platform: "mm", price: 110, delivery: 55 },
        { platform: "tc", price: 115, delivery: 25 },
        { platform: "sr", price: 125, delivery: 15 },
        { platform: "sb", price: 125, delivery: 0 },
      ]
    },
    {
      id: "samosa", name: "Punjabi Samosa", cuisine: "north-indian", meals: ["snacks"],
      image: "assets/images/samosa.svg",
      description: "Two flaky pastries with spiced potato and peas",
      offers: [
        { platform: "mm", price: 50, delivery: 45 },
        { platform: "tc", price: 50, delivery: 25 },
        { platform: "sr", price: 55, delivery: 15 },
        { platform: "sb", price: 55, delivery: 0 },
      ]
    },
    {
      id: "hakka-noodles", name: "Hakka Noodles", cuisine: "chinese", meals: ["light", "heavy"],
      image: "assets/images/hakka-noodles.svg",
      description: "Wok-tossed noodles with crunchy vegetables",
      offers: [
        { platform: "mm", price: 150, delivery: 45 },
        { platform: "sr", price: 160, delivery: 25 },
        { platform: "tc", price: 150, delivery: 20 },
        { platform: "sb", price: 175, delivery: 0 },
      ]
    },
    {
      id: "veg-momos", name: "Steamed Momos", cuisine: "chinese", meals: ["light", "snacks", "healthy"],
      image: "assets/images/veg-momos.svg",
      description: "Eight vegetable dumplings with chilli dip",
      offers: [
        { platform: "sr", price: 130, delivery: 15 },
        { platform: "sb", price: 125, delivery: 0 },
        { platform: "tc", price: 110, delivery: 25 },
        { platform: "mm", price: 100, delivery: 55 },
      ]
    },
    {
      id: "fried-rice", name: "Veg Fried Rice", cuisine: "chinese", meals: ["heavy"],
      image: "assets/images/fried-rice.svg",
      description: "Smoky rice with spring onion and vegetables",
      offers: [
        { platform: "mm", price: 170, delivery: 40 },
        { platform: "tc", price: 170, delivery: 25 },
        { platform: "sb", price: 190, delivery: 0 },
      ]
    },
    {
      id: "manchurian", name: "Veg Manchurian", cuisine: "chinese", meals: ["snacks", "heavy"],
      image: "assets/images/manchurian.svg",
      description: "Crisp vegetable balls in a tangy sauce",
      offers: [
        { platform: "tc", price: 170, delivery: 25 },
        { platform: "sb", price: 180, delivery: 0 },
        { platform: "sr", price: 215, delivery: 25 },
      ]
    },
    {
      id: "chinese-thali", name: "Chinese Combo Thali", cuisine: "chinese", meals: ["thali", "heavy"],
      image: "assets/images/chinese-thali.svg",
      description: "Fried rice, noodles, manchurian and a spring roll",
      offers: [
        { platform: "sr", price: 275, delivery: 15 },
        { platform: "mm", price: 250, delivery: 55 },
        { platform: "tc", price: 275, delivery: 25 },
        { platform: "sb", price: 285, delivery: 0 },
        { platform: "pp", price: 255, delivery: null },
      ]
    },
    {
      id: "hot-sour", name: "Hot and Sour Soup", cuisine: "chinese", meals: ["light", "healthy"],
      image: "assets/images/hot-sour.svg",
      description: "Peppery broth with mushrooms and greens",
      offers: [
        { platform: "mm", price: 100, delivery: 40 },
        { platform: "tc", price: 100, delivery: 25 },
        { platform: "sr", price: 110, delivery: 15 },
        { platform: "sb", price: 115, delivery: 0 },
        { platform: "pp", price: 95, delivery: null },
      ]
    },
    {
      id: "margherita", name: "Margherita Pizza", cuisine: "italian", meals: ["heavy"],
      image: "assets/images/margherita.svg",
      description: "Tomato, mozzarella and basil on a thin base",
      offers: [
        { platform: "sb", price: 265, delivery: 0 },
        { platform: "sr", price: 265, delivery: 15 },
        { platform: "tc", price: 265, delivery: 35 },
        { platform: "mm", price: 250, delivery: 45 },
        { platform: "pp", price: 245, delivery: null },
      ]
    },
    {
      id: "penne", name: "Penne Arrabbiata", cuisine: "italian", meals: ["heavy", "light"],
      image: "assets/images/penne.svg",
      description: "Penne in a garlicky tomato-chilli sauce",
      offers: [
        { platform: "tc", price: 210, delivery: 25 },
        { platform: "sb", price: 235, delivery: 0 },
        { platform: "sr", price: 255, delivery: 10 },
        { platform: "mm", price: 200, delivery: 55 },
      ]
    },
    {
      id: "garlic-bread", name: "Garlic Bread", cuisine: "italian", meals: ["snacks", "light"],
      image: "assets/images/garlic-bread.svg",
      description: "Toasted baguette with garlic butter and herbs",
      offers: [
        { platform: "tc", price: 135, delivery: 35 },
        { platform: "sr", price: 150, delivery: 10 },
        { platform: "mm", price: 120, delivery: 45 },
        { platform: "pp", price: 130, delivery: null },
      ]
    },
    {
      id: "italian-thali", name: "Italian Platter Meal", cuisine: "italian", meals: ["thali"],
      image: "assets/images/italian-thali.svg",
      description: "Pasta, pizza slices, garlic bread, salad and dessert",
      offers: [
        { platform: "sr", price: 455, delivery: 15 },
        { platform: "mm", price: 375, delivery: 45 },
        { platform: "tc", price: 375, delivery: 35 },
        { platform: "sb", price: 405, delivery: 0 },
      ]
    },
    {
      id: "minestrone", name: "Minestrone Soup", cuisine: "italian", meals: ["light", "healthy"],
      image: "assets/images/minestrone.svg",
      description: "Vegetable, bean and pasta soup",
      offers: [
        { platform: "sb", price: 165, delivery: 0 },
        { platform: "sr", price: 170, delivery: 15 },
        { platform: "tc", price: 170, delivery: 25 },
        { platform: "pp", price: 150, delivery: null },
      ]
    },
    {
      id: "caprese", name: "Caprese Salad", cuisine: "italian", meals: ["healthy"],
      image: "assets/images/caprese.svg",
      description: "Tomato, fresh mozzarella and basil",
      offers: [
        { platform: "sr", price: 235, delivery: 15 },
        { platform: "tc", price: 200, delivery: 35 },
        { platform: "mm", price: 215, delivery: 55 },
      ]
    },
    {
      id: "sandwich", name: "Grilled Veg Sandwich", cuisine: "continental", meals: ["light", "snacks"],
      image: "assets/images/sandwich.svg",
      description: "Toasted sandwich with vegetables and cheese",
      offers: [
        { platform: "sr", price: 130, delivery: 15 },
        { platform: "tc", price: 120, delivery: 35 },
        { platform: "sb", price: 135, delivery: 0 },
        { platform: "mm", price: 110, delivery: 45 },
        { platform: "pp", price: 115, delivery: null },
      ]
    },
    {
      id: "steak", name: "Cottage Cheese Steak", cuisine: "continental", meals: ["heavy"],
      image: "assets/images/steak.svg",
      description: "Seared paneer steak, mash and pepper sauce",
      offers: [
        { platform: "tc", price: 310, delivery: 25 },
        { platform: "sr", price: 350, delivery: 15 },
        { platform: "mm", price: 315, delivery: 45 },
        { platform: "pp", price: 310, delivery: null },
      ]
    },
    {
      id: "greek-salad", name: "Greek Salad", cuisine: "continental", meals: ["light", "healthy"],
      image: "assets/images/greek-salad.svg",
      description: "Cucumber, olives, feta and tomato",
      offers: [
        { platform: "sr", price: 270, delivery: 15 },
        { platform: "mm", price: 215, delivery: 40 },
        { platform: "sb", price: 240, delivery: 0 },
        { platform: "tc", price: 215, delivery: 20 },
        { platform: "pp", price: 235, delivery: null },
      ]
    },
    {
      id: "fries", name: "Peri Peri Fries", cuisine: "continental", meals: ["snacks"],
      image: "assets/images/fries.svg",
      description: "Crisp fries with a fiery seasoning",
      offers: [
        { platform: "sb", price: 130, delivery: 0 },
        { platform: "tc", price: 120, delivery: 35 },
        { platform: "sr", price: 145, delivery: 15 },
      ]
    },
    {
      id: "continental-thali", name: "Continental Platter", cuisine: "continental", meals: ["thali", "heavy"],
      image: "assets/images/continental-thali.svg",
      description: "Sizzler veg, herbed rice, soup, bread and dessert",
      offers: [
        { platform: "sb", price: 405, delivery: 0 },
        { platform: "tc", price: 375, delivery: 25 },
        { platform: "mm", price: 375, delivery: 45 },
        { platform: "sr", price: 425, delivery: 15 },
      ]
    },
    {
      id: "pav-bhaji", name: "Pav Bhaji", cuisine: "street", meals: ["heavy"],
      image: "assets/images/pav-bhaji.svg",
      description: "Buttery mashed vegetable curry with soft pav",
      offers: [
        { platform: "mm", price: 135, delivery: 45 },
        { platform: "tc", price: 140, delivery: 25 },
        { platform: "sb", price: 160, delivery: 0 },
        { platform: "sr", price: 150, delivery: 25 },
        { platform: "pp", price: 140, delivery: null },
      ]
    },
    {
      id: "pani-puri", name: "Pani Puri", cuisine: "street", meals: ["snacks", "light"],
      image: "assets/images/pani-puri.svg",
      description: "Crisp puris with tangy spiced water",
      offers: [
        { platform: "sr", price: 65, delivery: 15 },
        { platform: "mm", price: 55, delivery: 45 },
        { platform: "sb", price: 70, delivery: 0 },
        { platform: "tc", price: 65, delivery: 20 },
      ]
    },
    {
      id: "vada-pav", name: "Vada Pav", cuisine: "street", meals: ["snacks", "light"],
      image: "assets/images/vada-pav.svg",
      description: "Mumbai potato fritter in a soft bun",
      offers: [
        { platform: "mm", price: 45, delivery: 55 },
        { platform: "sb", price: 50, delivery: 0 },
        { platform: "tc", price: 45, delivery: 25 },
        { platform: "pp", price: 45, delivery: null },
      ]
    },
    {
      id: "sprout-chaat", name: "Sprouts Chaat", cuisine: "street", meals: ["healthy"],
      image: "assets/images/sprout-chaat.svg",
      description: "Sprouted moong, onion, tomato and lime",
      offers: [
        { platform: "mm", price: 85, delivery: 45 },
        { platform: "tc", price: 90, delivery: 25 },
        { platform: "sb", price: 105, delivery: 0 },
        { platform: "sr", price: 100, delivery: 15 },
        { platform: "pp", price: 80, delivery: null },
      ]
    },
    {
      id: "chaat-thali", name: "Chaat Platter Thali", cuisine: "street", meals: ["thali"],
      image: "assets/images/chaat-thali.svg",
      description: "Pani puri, tikki, dahi bhalla, pav and a sweet",
      offers: [
        { platform: "sb", price: 200, delivery: 0 },
        { platform: "sr", price: 220, delivery: 15 },
        { platform: "tc", price: 195, delivery: 20 },
        { platform: "mm", price: 175, delivery: 40 },
      ]
    },
  ]
};

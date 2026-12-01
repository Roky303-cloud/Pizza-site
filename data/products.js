// Size options for pizzas. `adj` is added to the product's base (Medium) price.
export const sizeOptions = [
  { name: "Small", adj: -2 },
  { name: "Medium", adj: 0 },
  { name: "Large", adj: 3 },
];

export const categoryList = [
  { slug: "pizza", name: "Pizza", emoji: "🍕", blurb: "Handmade dough, real cheese, baked to order." },
  { slug: "sides", name: "Sides", emoji: "🍗", blurb: "Wings, breads and fresh salads to share." },
  { slug: "pasta", name: "Pasta", emoji: "🍝", blurb: "Baked pasta bowls, hot and cheesy." },
  { slug: "desserts", name: "Desserts", emoji: "🍰", blurb: "Something sweet to finish the night." },
  { slug: "drinks", name: "Drinks", emoji: "🥤", blurb: "Cold drinks for every size of group." },
  { slug: "deals", name: "Deals", emoji: "🏷️", blurb: "Bundles and specials that save you money." },
];

export const categoryHref = (slug) => (slug === "deals" ? "/deals" : `/menu/${slug}`);

// category: slug above · variant: PizzaArt look (pizzas only) · emoji: picture for everything else
export const products = [
  // Pizza (price is Medium)
  { id: "classic-pepperoni", name: "Classic Pepperoni", category: "pizza", price: 11.99, sizes: true, variant: "pepperoni", featured: true, desc: "Loads of pepperoni, mozzarella and our signature tomato sauce." },
  { id: "garden-veggie", name: "Garden Veggie", category: "pizza", price: 12.99, sizes: true, variant: "veggie", featured: true, desc: "Mushrooms, peppers, onions, olives and fresh tomatoes." },
  { id: "cheesy-supreme", name: "Cheesy Supreme", category: "pizza", price: 13.99, sizes: true, variant: "supreme", featured: true, desc: "Triple cheese blend, sausage, peppers and onions." },
  { id: "bbq-chicken", name: "BBQ Chicken", category: "pizza", price: 13.49, sizes: true, variant: "bbq", featured: true, desc: "Grilled chicken, smoky BBQ sauce, red onion and cilantro." },
  { id: "margherita", name: "Margherita", category: "pizza", price: 10.99, sizes: true, variant: "plain", desc: "Fresh mozzarella, basil and a bright tomato sauce. Simple and perfect." },
  { id: "meat-feast", name: "Meat Feast", category: "pizza", price: 14.49, sizes: true, variant: "supreme", desc: "Pepperoni, sausage, bacon and seasoned beef for serious appetites." },

  // Sides
  { id: "garlic-bread", name: "Garlic Bread", category: "sides", price: 4.99, emoji: "🥖", desc: "Oven-toasted with garlic butter and herbs." },
  { id: "cheesy-bread", name: "Cheesy Bread", category: "sides", price: 5.99, emoji: "🧀", desc: "Garlic bread smothered in melted mozzarella." },
  { id: "chicken-wings", name: "Chicken Wings (8)", category: "sides", price: 8.99, emoji: "🍗", desc: "Crispy wings tossed in your choice of BBQ or hot sauce." },
  { id: "boneless-bites", name: "Boneless Bites (10)", category: "sides", price: 7.99, emoji: "🍗", desc: "Tender breaded chicken bites with dipping sauce." },
  { id: "potato-wedges", name: "Potato Wedges", category: "sides", price: 3.99, emoji: "🥔", desc: "Seasoned, golden and crispy." },
  { id: "garden-salad", name: "Garden Salad", category: "sides", price: 5.49, emoji: "🥗", desc: "Crisp greens, tomatoes, cucumber and house dressing." },

  // Pasta
  { id: "baked-alfredo", name: "Baked Alfredo", category: "pasta", price: 8.99, emoji: "🍝", desc: "Creamy alfredo pasta baked with a cheesy top." },
  { id: "baked-marinara", name: "Baked Marinara", category: "pasta", price: 7.99, emoji: "🍝", desc: "Tomato-basil pasta baked under bubbling mozzarella." },
  { id: "mac-and-cheese", name: "Mac & Cheese", category: "pasta", price: 7.49, emoji: "🧀", desc: "Three-cheese sauce, baked until golden." },

  // Desserts
  { id: "choc-lava-cake", name: "Chocolate Lava Cake", category: "desserts", price: 5.99, emoji: "🍫", desc: "Warm cake with a molten chocolate center." },
  { id: "cinnamon-twists", name: "Cinnamon Twists", category: "desserts", price: 4.99, emoji: "🥨", desc: "Sweet cinnamon sugar twists with icing dip." },
  { id: "fudge-brownie", name: "Fudge Brownie", category: "desserts", price: 4.49, emoji: "🍰", desc: "Rich, chewy and chocolatey." },
  { id: "choc-chip-cookie", name: "Chocolate Chip Cookie", category: "desserts", price: 3.99, emoji: "🍪", desc: "Giant, soft and fresh from the oven." },

  // Drinks
  { id: "cola", name: "Cola (20 oz)", category: "drinks", price: 2.49, emoji: "🥤", desc: "Ice cold and fizzy." },
  { id: "lemon-lime", name: "Lemon-Lime Soda (20 oz)", category: "drinks", price: 2.49, emoji: "🥤", desc: "Crisp, citrusy and refreshing." },
  { id: "orange-soda", name: "Orange Soda (20 oz)", category: "drinks", price: 2.49, emoji: "🍊", desc: "Sweet and bubbly." },
  { id: "iced-tea", name: "Iced Tea (20 oz)", category: "drinks", price: 2.49, emoji: "🍹", desc: "Fresh-brewed, lightly sweetened." },
  { id: "bottled-water", name: "Bottled Water", category: "drinks", price: 1.49, emoji: "💧", desc: "Pure and simple." },
  { id: "two-liter", name: "2-Liter Soda", category: "drinks", price: 3.99, emoji: "🥤", desc: "Big bottle for sharing. Cola, lemon-lime or orange." },

  // Deals
  { id: "deal-mix-match", name: "Mix & Match", category: "deals", price: 6.99, emoji: "🏷️", tag: "Most Popular", desc: "Pick any 2 or more items: medium pizzas, pasta, wings & more. Price is per item." },
  { id: "deal-family-feast", name: "Family Feast", category: "deals", price: 24.99, emoji: "👨‍👩‍👧‍👦", tag: "Great for 4+", desc: "2 large pizzas, garlic bread and a 2-liter drink." },
  { id: "deal-carryout", name: "Carryout Special", category: "deals", price: 7.99, emoji: "🛍️", tag: "Carryout", desc: "Any large 3-topping pizza. Carryout only." },
  { id: "deal-game-night", name: "Game Night Box", category: "deals", price: 29.99, emoji: "🎉", tag: "Best Value", desc: "2 medium pizzas, 10 boneless bites, cinnamon twists and two drinks." },
  { id: "deal-lunch-duo", name: "Lunch Duo", category: "deals", price: 9.99, emoji: "☀️", tag: "Weekdays", desc: "A small pizza and a drink. Perfect for one." },
];

export const productsByCategory = (slug) => products.filter((p) => p.category === slug);

export const TOPPING_PRICE = 1.5; // whole pizza; a single half costs half as much

export const sizes = [
  { id: "small", name: "Small", inches: 10, slices: 6, price: 8.99 },
  { id: "medium", name: "Medium", inches: 12, slices: 8, price: 10.99 },
  { id: "large", name: "Large", inches: 14, slices: 10, price: 13.99 },
];

// ring = how much crust shows around the edge (smaller number = thicker crust)
export const crusts = [
  { id: "hand", name: "Hand Tossed", desc: "Our classic. Soft, chewy and golden.", price: 0, sauceR: 82, color: "#d9954a" },
  { id: "thin", name: "Thin & Crispy", desc: "Light, crunchy and cracker-thin.", price: 0, sauceR: 87, color: "#e0a85e" },
  { id: "deep", name: "Deep Pan", desc: "Thick, fluffy and baked in a buttered pan.", price: 1.5, sauceR: 78, color: "#c8832f" },
  { id: "stuffed", name: "Cheese Stuffed", desc: "Mozzarella baked right into the crust.", price: 2.5, sauceR: 77, color: "#d9954a", stuffed: true },
];

export const sauces = [
  { id: "tomato", name: "Classic Tomato", desc: "Slow-simmered with garlic and herbs.", color: "#d6381f" },
  { id: "garlic", name: "Garlic Cream", desc: "Rich white sauce with roasted garlic.", color: "#f3e6c4" },
  { id: "bbq", name: "Smoky BBQ", desc: "Sweet, tangy and a little smoky.", color: "#8b3a1a" },
  { id: "buffalo", name: "Buffalo", desc: "Hot and zesty. Handle with care.", color: "#e8641b" },
  { id: "none", name: "No Sauce", desc: "Just olive oil and cheese.", color: "#e9b85a" },
];

export const sauceAmounts = [
  { id: "light", name: "Light" },
  { id: "normal", name: "Normal" },
  { id: "extra", name: "Extra" },
];

export const cheeseAmounts = [
  { id: "none", name: "No cheese", price: 0 },
  { id: "light", name: "Light", price: 0 },
  { id: "normal", name: "Normal", price: 0 },
  { id: "extra", name: "Extra", price: 1.5 },
];

export const toppingGroups = [
  { group: "Meats", items: ["Pepperoni", "Sausage", "Bacon", "Ham", "Grilled Chicken", "Beef"] },
  { group: "Veggies", items: ["Mushrooms", "Onions", "Green Peppers", "Black Olives", "Tomatoes", "Spinach", "Jalapeños", "Pineapple"] },
];

export const placements = [
  { id: "left", label: "Left" },
  { id: "whole", label: "Whole" },
  { id: "right", label: "Right" },
];

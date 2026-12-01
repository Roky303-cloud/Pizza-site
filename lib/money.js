export const money = (n) => `$${Number(n).toFixed(2)}`;

export const TAX_RATE = 0.08;
export const DELIVERY_FEE = 3.99;
export const FREE_DELIVERY_OVER = 20;

// Totals for the cart / checkout. `mode` is "delivery" or "carryout".
export function totals(subtotal, mode = "delivery") {
  const delivery = mode === "delivery" && subtotal > 0 && subtotal < FREE_DELIVERY_OVER ? DELIVERY_FEE : 0;
  const tax = +(subtotal * TAX_RATE).toFixed(2);
  return { subtotal, delivery, tax, total: +(subtotal + delivery + tax).toFixed(2) };
}

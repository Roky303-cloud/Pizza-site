"use client";
import { useState } from "react";
import PizzaArt from "./PizzaArt";
import { useCart } from "./CartProvider";
import { sizeOptions } from "@/data/products";
import { money } from "@/lib/money";

export default function ProductCard({ p }) {
  const { addItem } = useCart();
  const [size, setSize] = useState(1); // Medium
  const price = p.sizes ? p.price + sizeOptions[size].adj : p.price;

  function add() {
    addItem({ id: p.id, name: p.name, size: p.sizes ? sizeOptions[size].name : "", price });
  }

  return (
    <article className="relative flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-lg">
      {p.tag && <span className="absolute left-3 top-3 z-10 rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">{p.tag}</span>}
      <div className="flex h-44 items-center justify-center bg-orange-50 p-4">
        {p.sizes ? (
          <PizzaArt variant={p.variant} className="h-full transition hover:scale-105" />
        ) : (
          <span className="text-7xl" aria-hidden="true">{p.emoji}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold">{p.name}</h3>
        <p className="mt-1 flex-1 text-sm text-gray-600">{p.desc}</p>

        {p.sizes && (
          <div className="mt-3 flex gap-2" role="radiogroup" aria-label={`${p.name} size`}>
            {sizeOptions.map((s, n) => (
              <button
                key={s.name}
                role="radio"
                aria-checked={n === size}
                onClick={() => setSize(n)}
                className={`flex-1 rounded-full border-2 py-1 text-xs font-bold ${n === size ? "border-navy bg-navy text-white" : "border-gray-300"}`}
              >
                {s.name}
              </button>
            ))}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-extrabold">{money(price)}</span>
          <button onClick={add} className="rounded-full bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-brand-dark">
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

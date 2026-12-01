"use client";
import { useState } from "react";
import ProductCard from "./ProductCard";

// Shows a searchable grid of products. `groups` = [{ title, items }]
export default function MenuBrowser({ groups }) {
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const filtered = groups
    .map((g) => ({ ...g, items: g.items.filter((p) => !term || p.name.toLowerCase().includes(term) || p.desc.toLowerCase().includes(term)) }))
    .filter((g) => g.items.length);

  return (
    <div>
      <label htmlFor="menu-search" className="sr-only">Search the menu</label>
      <input
        id="menu-search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search the menu (try “cheese” or “chicken”)"
        className="mb-8 w-full rounded-full border-2 border-gray-300 px-5 py-3 outline-none focus:border-navy md:max-w-md"
      />
      {filtered.length === 0 && <p className="py-10 text-center text-gray-500">Nothing matches “{q}”. Try another word.</p>}
      {filtered.map((g) => (
        <section key={g.title} className="mb-12">
          {g.title && <h2 className="mb-5 text-2xl font-extrabold text-navy">{g.title}</h2>}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {g.items.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </section>
      ))}
    </div>
  );
}

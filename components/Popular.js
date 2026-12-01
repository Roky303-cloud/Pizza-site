import Link from "next/link";
import ProductCard from "./ProductCard";
import { products } from "@/data/products";

export default function Popular() {
  const featured = products.filter((p) => p.featured);
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <div className="mb-8 flex items-end justify-between">
        <h2 className="text-3xl font-extrabold text-navy">Customer Favorites</h2>
        <Link href="/menu/pizza" className="font-bold text-brand hover:underline">All pizzas →</Link>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
    </section>
  );
}

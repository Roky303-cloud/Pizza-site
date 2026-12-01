import Link from "next/link";
import { productsByCategory } from "@/data/products";
import { money } from "@/lib/money";

export default function Deals() {
  const deals = productsByCategory("deals").slice(0, 3);
  return (
    <section className="bg-gray-50 py-14">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-3xl font-extrabold text-navy">Today&apos;s Deals</h2>
          <Link href="/deals" className="font-bold text-brand hover:underline">See all deals →</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {deals.map((d) => (
            <div key={d.id} className="relative rounded-2xl bg-white p-6 shadow-md">
              <span className="absolute -top-3 left-6 rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">{d.tag}</span>
              <p className="mt-2 text-5xl font-extrabold text-brand">{money(d.price)}</p>
              <h3 className="mt-2 text-xl font-bold">{d.name}</h3>
              <p className="mt-2 text-gray-600">{d.desc}</p>
              <Link href="/deals" className="mt-5 inline-block rounded-full bg-brand px-6 py-2 font-bold text-white hover:bg-brand-dark">Order Now</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

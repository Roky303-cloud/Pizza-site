import Link from "next/link";
import { categoryList, categoryHref } from "@/data/products";

export default function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <h2 className="mb-8 text-3xl font-extrabold text-navy">What are you craving?</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {categoryList.map((c) => (
          <Link
            key={c.slug}
            href={categoryHref(c.slug)}
            className="group flex flex-col items-center rounded-2xl border-2 border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand hover:shadow-lg"
          >
            <span className="text-5xl transition group-hover:scale-110">{c.emoji}</span>
            <span className="mt-3 font-bold">{c.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

import Link from "next/link";
import { categoryList, categoryHref } from "@/data/products";

export default function CategoryNav({ active }) {
  return (
    <nav aria-label="Menu categories" className="border-b bg-white">
      <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3">
        <Link href="/menu" className={`whitespace-nowrap rounded-full px-5 py-2 font-bold ${!active ? "bg-navy text-white" : "bg-gray-100 hover:bg-gray-200"}`}>All</Link>
        {categoryList.map((c) => (
          <Link key={c.slug} href={categoryHref(c.slug)} className={`whitespace-nowrap rounded-full px-5 py-2 font-bold ${active === c.slug ? "bg-navy text-white" : "bg-gray-100 hover:bg-gray-200"}`}>
            {c.emoji} {c.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}

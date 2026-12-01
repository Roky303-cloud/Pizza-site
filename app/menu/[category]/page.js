import { notFound } from "next/navigation";
import PageHeading from "@/components/PageHeading";
import CategoryNav from "@/components/CategoryNav";
import MenuBrowser from "@/components/MenuBrowser";
import { categoryList, productsByCategory } from "@/data/products";

const pages = categoryList.filter((c) => c.slug !== "deals");

export function generateStaticParams() {
  return pages.map((c) => ({ category: c.slug }));
}

export function generateMetadata({ params }) {
  const c = pages.find((x) => x.slug === params.category);
  return { title: c ? `${c.name} | FriendlyPizzaria` : "Menu | FriendlyPizzaria" };
}

export default function CategoryPage({ params }) {
  const c = pages.find((x) => x.slug === params.category);
  if (!c) notFound();
  return (
    <>
      <PageHeading title={`${c.emoji} ${c.name}`} text={c.blurb} />
      <CategoryNav active={c.slug} />
      <div className="mx-auto max-w-7xl px-4 py-10">
        <MenuBrowser groups={[{ title: "", items: productsByCategory(c.slug) }]} />
      </div>
    </>
  );
}

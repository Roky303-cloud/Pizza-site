import PageHeading from "@/components/PageHeading";
import CategoryNav from "@/components/CategoryNav";
import MenuBrowser from "@/components/MenuBrowser";
import { categoryList, productsByCategory } from "@/data/products";

export const metadata = { title: "Menu | FriendlyPizzaria" };

export default function MenuPage() {
  const groups = categoryList.map((c) => ({ title: `${c.emoji} ${c.name}`, items: productsByCategory(c.slug) }));
  return (
    <>
      <PageHeading title="Our Menu" text="Pick what you love and add it to your cart." />
      <CategoryNav />
      <div className="mx-auto max-w-7xl px-4 py-10">
        <MenuBrowser groups={groups} />
      </div>
    </>
  );
}

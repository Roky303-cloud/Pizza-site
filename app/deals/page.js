import PageHeading from "@/components/PageHeading";
import CategoryNav from "@/components/CategoryNav";
import MenuBrowser from "@/components/MenuBrowser";
import { productsByCategory } from "@/data/products";

export const metadata = { title: "Deals | FriendlyPizzaria" };

export default function DealsPage() {
  return (
    <>
      <PageHeading title="🏷️ Deals" text="Bundles and specials that save you money. Free delivery on orders over $20." />
      <CategoryNav active="deals" />
      <div className="mx-auto max-w-7xl px-4 py-10">
        <MenuBrowser groups={[{ title: "", items: productsByCategory("deals") }]} />
        <p className="text-sm text-gray-500">Deals can&apos;t be combined. Prices may vary by location.</p>
      </div>
    </>
  );
}

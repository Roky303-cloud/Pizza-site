import Link from "next/link";
import PizzaArt from "./PizzaArt";

// Home page teaser. The full builder lives at /build.
export default function BuildYourOwn() {
  const steps = ["Size", "Crust", "Sauce", "Cheese", "Toppings"];
  return (
    <section className="bg-orange-50 py-14">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:grid-cols-2">
        <PizzaArt variant="supreme" className="mx-auto h-72 w-72 md:h-96 md:w-96" />
        <div>
          <h2 className="text-3xl font-extrabold text-navy">Build your own pizza</h2>
          <p className="mt-2 text-gray-600">Five easy steps, a live preview, and toppings on the whole pizza or just one half.</p>
          <ol className="mt-5 flex flex-wrap gap-2">
            {steps.map((s, n) => (
              <li key={s} className="rounded-full bg-white px-4 py-1.5 text-sm font-bold shadow-sm">{n + 1}. {s}</li>
            ))}
          </ol>
          <Link href="/build" className="mt-8 inline-block rounded-full bg-brand px-8 py-3 font-bold text-white hover:bg-brand-dark">Start building</Link>
        </div>
      </div>
    </section>
  );
}

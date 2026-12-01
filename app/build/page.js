import PageHeading from "@/components/PageHeading";
import PizzaBuilder from "@/components/PizzaBuilder";

export const metadata = { title: "Build Your Own | FriendlyPizzaria" };

export default function BuildPage() {
  return (
    <>
      <PageHeading title="Build Your Own Pizza" text="Choose your size, crust, sauce, cheese and toppings. Watch it come to life." />
      <PizzaBuilder />
    </>
  );
}

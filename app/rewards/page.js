import Link from "next/link";
import PageHeading from "@/components/PageHeading";
import Newsletter from "@/components/Newsletter";

export const metadata = { title: "Rewards | FriendlyPizzaria" };

const steps = [
  { icon: "📝", title: "Join free", text: "Sign up in under a minute. No fees, ever." },
  { icon: "🍕", title: "Order and earn", text: "Get 10 points for every order of $10 or more." },
  { icon: "🎁", title: "Redeem", text: "Reach 60 points and get a free medium pizza." },
];

const perks = ["Birthday treat every year", "Early access to new menu items", "Members-only coupons", "Faster checkout with saved favorites"];

export default function RewardsPage() {
  return (
    <>
      <PageHeading title="Friendly Rewards" text="The more you order, the more you save." />
      <section className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="mb-8 text-center text-3xl font-extrabold text-navy">How it works</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s, n) => (
            <div key={s.title} className="rounded-2xl bg-white p-8 text-center shadow-md">
              <div className="text-5xl">{s.icon}</div>
              <p className="mt-3 text-sm font-bold text-brand">STEP {n + 1}</p>
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="mt-1 text-gray-600">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-2xl bg-gray-50 p-8">
          <h3 className="mb-4 text-xl font-bold">Member perks</h3>
          <ul className="grid gap-2 sm:grid-cols-2">
            {perks.map((p) => <li key={p}><span className="mr-2 text-green-600">✓</span>{p}</li>)}
          </ul>
          <Link href="/menu" className="mt-6 inline-block rounded-full bg-brand px-8 py-3 font-bold text-white hover:bg-brand-dark">Start earning</Link>
        </div>
      </section>
      <Newsletter />
    </>
  );
}

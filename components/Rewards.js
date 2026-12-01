import Link from "next/link";

export default function Rewards() {
  return (
    <section id="rewards" className="bg-navy py-14 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 text-center md:flex-row md:text-left">
        <div className="flex-1">
          <h2 className="text-3xl font-extrabold">Join Friendly Rewards</h2>
          <p className="mt-2 text-blue-100">Earn 10 points for every order. 60 points = a free medium pizza. It&apos;s that easy.</p>
        </div>
        <Link href="/rewards" className="rounded-full bg-white px-8 py-3 font-bold text-navy hover:bg-gray-100">Learn More</Link>
      </div>
    </section>
  );
}

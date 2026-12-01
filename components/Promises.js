import { promises } from "@/data/menu";

export default function Promises() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <h2 className="mb-8 text-center text-3xl font-extrabold text-navy">Why people love us</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {promises.map((p) => (
          <div key={p.title} className="rounded-2xl bg-white p-6 text-center shadow-md">
            <div className="text-5xl">{p.icon}</div>
            <h3 className="mt-3 text-lg font-bold">{p.title}</h3>
            <p className="mt-1 text-sm text-gray-600">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

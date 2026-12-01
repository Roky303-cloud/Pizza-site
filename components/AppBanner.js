export default function AppBanner() {
  const perks = ["Reorder your favorites in one tap", "Live delivery tracking", "App-only deals every week"];
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <div className="grid items-center gap-8 rounded-3xl bg-gradient-to-r from-navy to-navy-dark p-8 text-white md:grid-cols-2 md:p-12">
        <div>
          <h2 className="text-3xl font-extrabold">Get the FriendlyPizzaria app</h2>
          <ul className="mt-4 space-y-2">
            {perks.map((p) => <li key={p} className="flex gap-2"><span className="text-green-300">✓</span>{p}</li>)}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#" className="rounded-xl bg-black px-5 py-3 font-bold ring-1 ring-white/30 hover:bg-gray-900">App Store</a>
            <a href="#" className="rounded-xl bg-black px-5 py-3 font-bold ring-1 ring-white/30 hover:bg-gray-900">Google Play</a>
          </div>
        </div>
        {/* Simple phone mockup */}
        <div className="mx-auto h-72 w-40 rounded-[2rem] border-8 border-gray-900 bg-white p-3 text-gray-900 shadow-2xl">
          <div className="mx-auto h-1.5 w-12 rounded-full bg-gray-300" />
          <p className="mt-4 text-center text-sm font-extrabold text-brand">FriendlyPizzaria</p>
          <div className="mt-3 h-20 rounded-xl bg-orange-100" />
          <div className="mt-3 h-3 rounded bg-gray-200" />
          <div className="mt-2 h-3 w-2/3 rounded bg-gray-200" />
          <div className="mt-4 rounded-full bg-brand py-2 text-center text-xs font-bold text-white">Order</div>
        </div>
      </div>
    </section>
  );
}

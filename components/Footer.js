import Link from "next/link";

const cols = {
  Order: [
    ["Menu", "/menu"],
    ["Deals", "/deals"],
    ["Build Your Own", "/build"],
    ["Track Order", "/track-order"],
  ],
  Menu: [
    ["Pizza", "/menu/pizza"],
    ["Sides", "/menu/sides"],
    ["Pasta", "/menu/pasta"],
    ["Desserts", "/menu/desserts"],
    ["Drinks", "/menu/drinks"],
  ],
  "Our Story": [
    ["Rewards", "/rewards"],
    ["Your Cart", "/cart"],
    ["Checkout", "/checkout"],
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <p className="text-2xl font-extrabold text-white">🍕 FriendlyPizzaria</p>
          <p className="mt-3 text-sm">Fresh pizza, friendly faces.</p>
        </div>
        {Object.entries(cols).map(([title, items]) => (
          <div key={title}>
            <h4 className="mb-3 font-bold text-white">{title}</h4>
            <ul className="space-y-2 text-sm">
              {items.map(([label, href]) => (
                <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-700 px-4 py-6 text-center text-xs">
        <div className="mb-3 flex flex-wrap justify-center gap-5">
          {["Facebook", "Instagram", "X", "YouTube", "TikTok"].map((s) => (
            <a key={s} href="#" className="font-semibold hover:text-white">{s}</a>
          ))}
        </div>
        <div className="mb-3 flex flex-wrap justify-center gap-5">
          {["Privacy Policy", "Terms of Use", "Accessibility"].map((s) => (
            <a key={s} href="#" className="hover:text-white">{s}</a>
          ))}
        </div>
        © {new Date().getFullYear()} FriendlyPizzaria. All rights reserved.
      </div>
    </footer>
  );
}

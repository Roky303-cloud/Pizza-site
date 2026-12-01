"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";

const links = [
  { label: "Menu", href: "/menu" },
  { label: "Deals", href: "/deals" },
  { label: "Build Your Own", href: "/build" },
  { label: "Rewards", href: "/rewards" },
  { label: "Track Order", href: "/track-order" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const path = usePathname();
  const active = (href) => path === href || path.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 bg-white shadow">
      <div className="bg-navy px-4 py-2 text-center text-sm text-white">
        Free delivery on orders over $20 — use code <b>FRIENDLY</b>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold text-brand">
          <span className="text-3xl">🍕</span> FriendlyPizzaria
        </Link>
        <nav className="hidden items-center gap-6 font-semibold lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`hover:text-brand ${active(l.href) ? "text-brand underline underline-offset-8" : ""}`}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button className="hidden rounded-full border-2 border-navy px-5 py-2 font-bold text-navy hover:bg-navy hover:text-white sm:block">Sign In</button>
          <Link href="/cart" className="rounded-full bg-brand px-5 py-2 font-bold text-white hover:bg-brand-dark">
            🛒 Cart ({count})
          </Link>
          <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className="text-3xl lg:hidden">
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t px-4 pb-4 lg:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 font-semibold">{l.label}</Link>
          ))}
          <button className="mt-2 w-full rounded-full border-2 border-navy py-2 font-bold text-navy sm:hidden">Sign In</button>
        </div>
      )}
    </header>
  );
}

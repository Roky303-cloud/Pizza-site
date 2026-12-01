"use client";
import Link from "next/link";
import PageHeading from "@/components/PageHeading";
import { useCart } from "@/components/CartProvider";
import { money, FREE_DELIVERY_OVER } from "@/lib/money";

export default function CartPage() {
  const { items, subtotal, setQty, removeItem, clear, ready } = useCart();
  const toFree = Math.max(0, FREE_DELIVERY_OVER - subtotal);

  return (
    <>
      <PageHeading title="🛒 Your Cart" />
      <div className="mx-auto max-w-5xl px-4 py-10">
        {!ready ? null : items.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-6xl">🍕</p>
            <h2 className="mt-4 text-2xl font-bold">Your cart is empty</h2>
            <p className="mt-1 text-gray-600">Hungry? Let&apos;s fix that.</p>
            <Link href="/menu" className="mt-6 inline-block rounded-full bg-brand px-8 py-3 font-bold text-white hover:bg-brand-dark">Browse the menu</Link>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-[1fr_320px]">
            <ul className="divide-y rounded-2xl border bg-white">
              {items.map((i) => (
                <li key={i.key} className="flex flex-wrap items-center gap-4 p-5">
                  <div className="min-w-0 flex-1">
                    <p className="font-bold">{i.name}</p>
                    {i.size && <p className="text-sm text-gray-500">{i.size}</p>}
                    {i.note && <p className="text-sm text-gray-500">{i.note}</p>}
                    <p className="text-sm text-gray-600">{money(i.price)} each</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button aria-label={`Decrease ${i.name}`} onClick={() => setQty(i.key, i.qty - 1)} className="h-9 w-9 rounded-full border-2 font-bold hover:border-brand">−</button>
                    <span className="w-6 text-center font-bold" aria-live="polite">{i.qty}</span>
                    <button aria-label={`Increase ${i.name}`} onClick={() => setQty(i.key, i.qty + 1)} className="h-9 w-9 rounded-full border-2 font-bold hover:border-brand">+</button>
                  </div>
                  <p className="w-20 text-right font-extrabold">{money(i.price * i.qty)}</p>
                  <button onClick={() => removeItem(i.key)} className="text-sm font-semibold text-brand hover:underline">Remove</button>
                </li>
              ))}
            </ul>

            <aside className="h-fit rounded-2xl border bg-white p-6">
              <h2 className="text-xl font-bold">Summary</h2>
              <div className="mt-4 flex justify-between"><span>Subtotal</span><span className="font-bold">{money(subtotal)}</span></div>
              <p className="mt-2 text-sm text-gray-500">Tax and delivery are added at checkout.</p>
              {toFree > 0 ? (
                <p className="mt-3 rounded-lg bg-orange-50 p-3 text-sm">Add <b>{money(toFree)}</b> more for free delivery!</p>
              ) : (
                <p className="mt-3 rounded-lg bg-green-50 p-3 text-sm font-semibold text-green-700">🎉 You&apos;ve unlocked free delivery</p>
              )}
              <Link href="/checkout" className="mt-5 block rounded-full bg-brand py-3 text-center font-bold text-white hover:bg-brand-dark">Checkout</Link>
              <Link href="/menu" className="mt-3 block text-center text-sm font-semibold text-navy hover:underline">Keep shopping</Link>
              <button onClick={clear} className="mt-3 w-full text-center text-sm text-gray-500 hover:underline">Empty cart</button>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}

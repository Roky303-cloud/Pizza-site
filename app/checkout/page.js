"use client";
import { useState } from "react";
import Link from "next/link";
import PageHeading from "@/components/PageHeading";
import { useCart } from "@/components/CartProvider";
import { money, totals } from "@/lib/money";

const empty = { name: "", phone: "", address: "", notes: "" };

export default function CheckoutPage() {
  const { items, subtotal, clear, ready } = useCart();
  const [mode, setMode] = useState("delivery");
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  const t = totals(subtotal, mode);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (form.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a valid 10-digit phone number.";
    if (mode === "delivery" && !form.address.trim()) e.address = "Please enter a delivery address.";
    return e;
  }

  function submit(ev) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    // Demo only: no real payment or server. We just create an order number.
    setOrder({ id: "FP-" + Math.floor(100000 + Math.random() * 900000), total: t.total, mode, name: form.name, phone: form.phone });
    clear();
  }

  if (order) {
    return (
      <>
        <PageHeading title="Order confirmed 🎉" />
        <div className="mx-auto max-w-xl px-4 py-14 text-center">
          <p className="text-6xl">🍕</p>
          <h2 className="mt-4 text-2xl font-extrabold">Thanks, {order.name}!</h2>
          <p className="mt-2 text-gray-600">Your order <b>{order.id}</b> ({money(order.total)}) is being prepared for {order.mode}.</p>
          <p className="mt-1 text-sm text-gray-500">Demo site: no payment was taken and no pizza will actually arrive.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/track-order" className="rounded-full bg-brand px-8 py-3 font-bold text-white hover:bg-brand-dark">Track order</Link>
            <Link href="/menu" className="rounded-full border-2 border-navy px-8 py-3 font-bold text-navy hover:bg-navy hover:text-white">Order more</Link>
          </div>
        </div>
      </>
    );
  }

  if (ready && items.length === 0) {
    return (
      <>
        <PageHeading title="Checkout" />
        <div className="py-16 text-center">
          <p className="text-gray-600">Your cart is empty.</p>
          <Link href="/menu" className="mt-4 inline-block rounded-full bg-brand px-8 py-3 font-bold text-white hover:bg-brand-dark">Browse the menu</Link>
        </div>
      </>
    );
  }

  const field = "w-full rounded-xl border-2 border-gray-300 px-4 py-3 outline-none focus:border-navy";
  const Err = ({ k }) => (errors[k] ? <p className="mt-1 text-sm text-brand" role="alert">{errors[k]}</p> : null);

  return (
    <>
      <PageHeading title="Checkout" />
      <form onSubmit={submit} noValidate className="mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          <div className="flex rounded-full bg-gray-100 p-1 font-bold">
            {["delivery", "carryout"].map((m) => (
              <button type="button" key={m} onClick={() => setMode(m)} className={`flex-1 rounded-full py-2 capitalize ${mode === m ? "bg-navy text-white" : "text-gray-600"}`}>{m}</button>
            ))}
          </div>
          <div>
            <label htmlFor="name" className="mb-1 block font-semibold">Name</label>
            <input id="name" className={field} value={form.name} onChange={set("name")} autoComplete="name" />
            <Err k="name" />
          </div>
          <div>
            <label htmlFor="phone" className="mb-1 block font-semibold">Phone</label>
            <input id="phone" className={field} value={form.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel" placeholder="(555) 123-4567" />
            <Err k="phone" />
          </div>
          {mode === "delivery" && (
            <div>
              <label htmlFor="address" className="mb-1 block font-semibold">Delivery address</label>
              <input id="address" className={field} value={form.address} onChange={set("address")} autoComplete="street-address" />
              <Err k="address" />
            </div>
          )}
          <div>
            <label htmlFor="notes" className="mb-1 block font-semibold">Notes for the kitchen (optional)</label>
            <textarea id="notes" rows={3} className={field} value={form.notes} onChange={set("notes")} />
          </div>
          <p className="rounded-xl bg-orange-50 p-4 text-sm">💳 <b>Payment:</b> pay at the door or counter. This is a demo, so no card details are collected.</p>
        </div>

        <aside className="h-fit rounded-2xl border bg-white p-6">
          <h2 className="text-xl font-bold">Order summary</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {items.map((i) => (
              <li key={i.key} className="flex justify-between gap-3">
                <span>{i.qty}× {i.name}{i.size ? ` (${i.size})` : ""}</span>
                <span>{money(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-1 border-t pt-4 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>{money(t.subtotal)}</span></div>
            <div className="flex justify-between"><span>Delivery</span><span>{t.delivery ? money(t.delivery) : "Free"}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>{money(t.tax)}</span></div>
            <div className="flex justify-between border-t pt-2 text-lg font-extrabold"><span>Total</span><span>{money(t.total)}</span></div>
          </div>
          <button className="mt-5 w-full rounded-full bg-brand py-3 font-bold text-white hover:bg-brand-dark">Place order</button>
          <Link href="/cart" className="mt-3 block text-center text-sm font-semibold text-navy hover:underline">Edit cart</Link>
        </aside>
      </form>
    </>
  );
}

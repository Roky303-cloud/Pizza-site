"use client";
import { useState } from "react";

const steps = ["Order placed", "Preparing", "In the oven", "Out for delivery", "Delivered"];

export default function Tracker() {
  const [phone, setPhone] = useState("");
  const [stage, setStage] = useState(null);

  function track(e) {
    e.preventDefault();
    if (phone.replace(/\D/g, "").length < 10) return setStage(-1);
    // Demo only: pick a stage from the phone digits.
    setStage(Number(phone.replace(/\D/g, "").slice(-1)) % steps.length);
  }

  return (
    <section id="track-order" className="mx-auto max-w-7xl px-4 py-14">
      <div className="rounded-3xl bg-gray-900 p-8 text-white md:p-12">
        <h2 className="text-3xl font-extrabold">Track your order</h2>
        <p className="mt-2 text-gray-300">Enter the phone number you ordered with to see where your pizza is.</p>
        <form onSubmit={track} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="phone" className="sr-only">Phone number</label>
          <input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(555) 123-4567" inputMode="tel"
            className="flex-1 rounded-full px-5 py-3 text-gray-900 outline-none" />
          <button className="rounded-full bg-brand px-8 py-3 font-bold hover:bg-brand-dark">Track</button>
        </form>
        {stage === -1 && <p className="mt-4 text-yellow-300" role="alert">Please enter a valid 10-digit phone number.</p>}
        {stage !== null && stage >= 0 && (
          <ol className="mt-8 grid gap-4 sm:grid-cols-5">
            {steps.map((s, n) => (
              <li key={s} className="flex items-center gap-3 sm:flex-col sm:text-center">
                <span className={`flex h-10 w-10 items-center justify-center rounded-full font-bold ${n <= stage ? "bg-green-500" : "bg-gray-700"}`}>{n <= stage ? "✓" : n + 1}</span>
                <span className={n <= stage ? "font-bold" : "text-gray-400"}>{s}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

"use client";
import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("Please enter a valid email.");
    setErr("");
    setDone(true);
  }

  return (
    <section className="bg-brand py-12 text-white">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <h2 className="text-3xl font-extrabold">Get deals in your inbox</h2>
        <p className="mt-2 text-red-100">Join the Friendly Club for coupons and new menu news. No spam, promise.</p>
        {done ? (
          <p className="mt-6 text-xl font-bold" role="status">Thanks for joining! 🎉</p>
        ) : (
          <form onSubmit={submit} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="email" className="sr-only">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"
              className="flex-1 rounded-full px-5 py-3 text-gray-900 outline-none" />
            <button className="rounded-full bg-navy px-8 py-3 font-bold hover:bg-navy-dark">Sign me up</button>
          </form>
        )}
        {err && <p className="mt-3 text-yellow-200" role="alert">{err}</p>}
      </div>
    </section>
  );
}

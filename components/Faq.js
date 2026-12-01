"use client";
import { useState } from "react";
import { faqs } from "@/data/menu";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="mx-auto max-w-3xl px-4 py-14">
      <h2 className="mb-8 text-center text-3xl font-extrabold text-navy">Questions? We&apos;ve got answers</h2>
      <div className="divide-y rounded-2xl border bg-white">
        {faqs.map((f, n) => (
          <div key={f.q}>
            <button onClick={() => setOpen(open === n ? -1 : n)} aria-expanded={open === n}
              className="flex w-full items-center justify-between px-6 py-4 text-left font-bold">
              {f.q}
              <span className="text-2xl text-brand">{open === n ? "−" : "+"}</span>
            </button>
            {open === n && <p className="px-6 pb-4 text-gray-600">{f.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

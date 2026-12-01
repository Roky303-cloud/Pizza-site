"use client";
import { useEffect, useState } from "react";
import PizzaArt from "./PizzaArt";
import { slides } from "@/data/menu";

export default function PromoCarousel() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  const s = slides[i];
  return (
    <section className="mx-auto max-w-7xl px-4 py-10" aria-roledescription="carousel">
      <div className={`relative overflow-hidden rounded-3xl p-8 text-white transition-colors duration-500 md:p-14 ${s.bg}`}>
        <div className="grid items-center gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest opacity-80">{s.kicker}</p>
            <h2 className="mt-2 text-4xl font-extrabold md:text-5xl">{s.title}</h2>
            <p className="mt-3 max-w-md text-lg opacity-90">{s.text}</p>
            <button className="mt-6 rounded-full bg-white px-8 py-3 font-bold text-gray-900 hover:bg-gray-100">{s.cta}</button>
          </div>
          <PizzaArt variant={s.variant} className="mx-auto h-56 w-56 md:h-72 md:w-72" />
        </div>
        <div className="mt-6 flex items-center justify-center gap-3">
          <button aria-label="Previous slide" onClick={() => setI((i - 1 + slides.length) % slides.length)} className="rounded-full bg-white/20 px-3 py-1 hover:bg-white/30">‹</button>
          {slides.map((_, n) => (
            <button key={n} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className={`h-3 rounded-full transition-all ${n === i ? "w-8 bg-white" : "w-3 bg-white/50"}`} />
          ))}
          <button aria-label="Next slide" onClick={() => setI((i + 1) % slides.length)} className="rounded-full bg-white/20 px-3 py-1 hover:bg-white/30">›</button>
        </div>
      </div>
    </section>
  );
}

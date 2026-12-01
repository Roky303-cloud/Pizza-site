"use client";
import { useState } from "react";
import Link from "next/link";
import PizzaPreview from "./PizzaPreview";
import { useCart } from "./CartProvider";
import { money } from "@/lib/money";
import {
  TOPPING_PRICE, sizes, crusts, sauces, sauceAmounts, cheeseAmounts, toppingGroups, placements,
} from "@/data/builder";

const steps = ["Size", "Crust", "Sauce", "Cheese", "Toppings", "Review"];

function Choice({ selected, onClick, title, desc, right }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 p-4 text-left transition ${selected ? "border-navy bg-blue-50" : "border-gray-200 bg-white hover:border-brand"}`}
    >
      <span>
        <span className="block font-bold">{title}</span>
        {desc && <span className="block text-sm text-gray-600">{desc}</span>}
      </span>
      <span className="shrink-0 text-sm font-bold">{selected ? "✓ " : ""}{right}</span>
    </button>
  );
}

function Pills({ options, value, onChange, label }) {
  return (
    <div className="mt-5" role="radiogroup" aria-label={label}>
      <p className="mb-2 font-semibold">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o.id} type="button" role="radio" aria-checked={value === o.id} onClick={() => onChange(o.id)}
            className={`rounded-full border-2 px-5 py-2 font-bold ${value === o.id ? "border-navy bg-navy text-white" : "border-gray-300 bg-white hover:border-brand"}`}>
            {o.name}{o.price ? ` (+${money(o.price)})` : ""}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function PizzaBuilder() {
  const { addItem } = useCart();
  const [step, setStep] = useState(0);
  const [sizeId, setSizeId] = useState("medium");
  const [crustId, setCrustId] = useState("hand");
  const [sauceId, setSauceId] = useState("tomato");
  const [sauceAmt, setSauceAmt] = useState("normal");
  const [cheeseAmt, setCheeseAmt] = useState("normal");
  const [picks, setPicks] = useState({ Pepperoni: "whole" });
  const [qty, setQty] = useState(1);

  const size = sizes.find((s) => s.id === sizeId);
  const crust = crusts.find((c) => c.id === crustId);
  const sauce = sauces.find((s) => s.id === sauceId);
  const cheese = cheeseAmounts.find((c) => c.id === cheeseAmt);

  const toppingCost = Object.values(picks).reduce((sum, w) => sum + (w === "whole" ? TOPPING_PRICE : TOPPING_PRICE / 2), 0);
  const unit = +(size.price + crust.price + cheese.price + toppingCost).toFixed(2);
  const count = Object.keys(picks).length;

  function place(name, where) {
    setPicks((p) => {
      const next = { ...p };
      if (p[name] === where) delete next[name]; // tap again to remove
      else next[name] = where;
      return next;
    });
  }

  const toppingText = Object.entries(picks).map(([n, w]) => (w === "whole" ? n : `${n} (${w} half)`)).join(", ") || "No toppings";
  const summary = [
    `${crust.name} crust`,
    sauce.id === "none" ? "No sauce" : `${sauceAmt} ${sauce.name}`,
    cheeseAmt === "none" ? "No cheese" : `${cheeseAmt} cheese`,
    toppingText,
  ].join(" · ");

  function add() {
    addItem(
      {
        id: `byo-${crustId}-${sauceId}-${sauceAmt}-${cheeseAmt}-${toppingText}`,
        name: "Build Your Own Pizza",
        size: size.name,
        note: summary,
        price: unit,
      },
      qty
    );
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-2">
      {/* Live preview */}
      <div className="lg:sticky lg:top-36 lg:self-start">
        <div className="rounded-3xl bg-orange-50 p-6">
          <PizzaPreview crust={crust} sauce={sauce} sauceAmt={sauceAmt} cheeseAmt={cheeseAmt} picks={picks} className="mx-auto w-full max-w-md" />
          <p className="mt-4 text-center font-bold">{size.name} · {size.inches}" · {size.slices} slices</p>
          <p className="mt-1 text-center text-sm text-gray-600">{summary}</p>
          <p className="mt-3 text-center text-3xl font-extrabold">{money(unit)}</p>
        </div>
      </div>

      {/* Steps */}
      <div>
        <ol className="mb-6 flex flex-wrap gap-2" aria-label="Builder steps">
          {steps.map((s, n) => (
            <li key={s}>
              <button type="button" onClick={() => setStep(n)} aria-current={n === step ? "step" : undefined}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${n === step ? "bg-navy text-white" : n < step ? "bg-green-100 text-green-800" : "bg-gray-100"}`}>
                <span>{n < step ? "✓" : n + 1}</span>{s}
              </button>
            </li>
          ))}
        </ol>

        <div className="min-h-[22rem]">
          {step === 0 && (
            <div role="radiogroup" aria-label="Size" className="space-y-3">
              <h2 className="text-2xl font-extrabold text-navy">Choose your size</h2>
              {sizes.map((s) => (
                <Choice key={s.id} selected={s.id === sizeId} onClick={() => setSizeId(s.id)}
                  title={`${s.name} · ${s.inches}"`} desc={`${s.slices} slices`} right={`from ${money(s.price)}`} />
              ))}
            </div>
          )}

          {step === 1 && (
            <div role="radiogroup" aria-label="Crust" className="space-y-3">
              <h2 className="text-2xl font-extrabold text-navy">Pick a crust</h2>
              {crusts.map((c) => (
                <Choice key={c.id} selected={c.id === crustId} onClick={() => setCrustId(c.id)}
                  title={c.name} desc={c.desc} right={c.price ? `+${money(c.price)}` : "Included"} />
              ))}
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-extrabold text-navy">Choose a sauce</h2>
              <div role="radiogroup" aria-label="Sauce" className="mt-4 space-y-3">
                {sauces.map((s) => (
                  <Choice key={s.id} selected={s.id === sauceId} onClick={() => setSauceId(s.id)}
                    title={<span className="flex items-center gap-2"><span className="inline-block h-4 w-4 rounded-full border" style={{ background: s.color }} />{s.name}</span>}
                    desc={s.desc} right="Included" />
                ))}
              </div>
              {sauceId !== "none" && <Pills label="How much sauce?" options={sauceAmounts} value={sauceAmt} onChange={setSauceAmt} />}
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-2xl font-extrabold text-navy">How much cheese?</h2>
              <p className="mt-1 text-gray-600">Real mozzarella, shredded fresh every day.</p>
              <Pills label="Cheese amount" options={cheeseAmounts} value={cheeseAmt} onChange={setCheeseAmt} />
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="text-2xl font-extrabold text-navy">Add toppings</h2>
              <p className="mt-1 text-sm text-gray-600">
                {money(TOPPING_PRICE)} each on the whole pizza, or {money(TOPPING_PRICE / 2)} for one half. Tap again to remove. ({count} selected)
              </p>
              {toppingGroups.map((g) => (
                <div key={g.group} className="mt-5">
                  <h3 className="mb-2 font-bold">{g.group}</h3>
                  <ul className="divide-y rounded-2xl border bg-white">
                    {g.items.map((name) => (
                      <li key={name} className="flex flex-wrap items-center justify-between gap-2 px-4 py-2">
                        <span className="font-semibold">{name}</span>
                        <span className="flex gap-1" role="group" aria-label={`${name} placement`}>
                          {placements.map((pl) => (
                            <button key={pl.id} type="button" aria-pressed={picks[name] === pl.id} onClick={() => place(name, pl.id)}
                              className={`rounded-full border px-3 py-1 text-xs font-bold ${picks[name] === pl.id ? "border-brand bg-brand text-white" : "border-gray-300 hover:border-brand"}`}>
                              {pl.label}
                            </button>
                          ))}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {step === 5 && (
            <div>
              <h2 className="text-2xl font-extrabold text-navy">Review your pizza</h2>
              <dl className="mt-4 divide-y rounded-2xl border bg-white text-sm">
                {[
                  ["Size", `${size.name} · ${size.inches}"`, money(size.price)],
                  ["Crust", crust.name, crust.price ? money(crust.price) : "Included"],
                  ["Sauce", sauce.id === "none" ? "No sauce" : `${sauce.name} (${sauceAmt})`, "Included"],
                  ["Cheese", cheeseAmt === "none" ? "No cheese" : `Mozzarella (${cheeseAmt})`, cheese.price ? money(cheese.price) : "Included"],
                  ["Toppings", toppingText, count ? money(toppingCost) : "—"],
                ].map(([k, v, p]) => (
                  <div key={k} className="flex justify-between gap-4 px-4 py-3">
                    <dt className="font-bold">{k}</dt>
                    <dd className="flex-1 text-right text-gray-700">{v}</dd>
                    <dd className="w-20 text-right font-semibold">{p}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-5">
                <div className="flex items-center gap-2">
                  <button type="button" aria-label="Fewer pizzas" onClick={() => setQty(Math.max(1, qty - 1))} className="h-10 w-10 rounded-full border-2 font-bold hover:border-brand">−</button>
                  <span className="w-8 text-center text-lg font-bold" aria-live="polite">{qty}</span>
                  <button type="button" aria-label="More pizzas" onClick={() => setQty(qty + 1)} className="h-10 w-10 rounded-full border-2 font-bold hover:border-brand">+</button>
                </div>
                <span className="text-3xl font-extrabold">{money(unit * qty)}</span>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button type="button" onClick={add} className="rounded-full bg-brand px-8 py-3 font-bold text-white hover:bg-brand-dark">Add to cart</button>
                <Link href="/cart" className="rounded-full border-2 border-navy px-8 py-3 font-bold text-navy hover:bg-navy hover:text-white">View cart</Link>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 flex justify-between border-t pt-5">
          <button type="button" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}
            className="rounded-full border-2 border-gray-300 px-6 py-2 font-bold disabled:opacity-40">Back</button>
          {step < steps.length - 1 && (
            <button type="button" onClick={() => setStep(step + 1)} className="rounded-full bg-navy px-8 py-2 font-bold text-white hover:bg-navy-dark">
              Next: {steps[step + 1]}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

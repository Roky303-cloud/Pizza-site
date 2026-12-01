"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import PizzaArt from "./PizzaArt";

export default function Hero() {
  const router = useRouter();
  const [mode, setMode] = useState("delivery");
  const [address, setAddress] = useState("");
  const [msg, setMsg] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!address.trim()) {
      setMsg(mode === "delivery" ? "Please enter your address." : "Please enter a city or zip code.");
      return;
    }
    setMsg(`Great! Finding ${mode} options near "${address}"…`);
    router.push("/menu");
  }

  return (
    <section className="bg-gradient-to-br from-brand to-brand-dark text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">Hot, fresh pizza, made with a smile.</h1>
          <p className="mt-4 text-lg text-red-100">Handmade dough, real cheese, and a team that treats you like family. Order in under 2 minutes.</p>
          <form onSubmit={submit} className="mt-8 rounded-2xl bg-white p-5 text-gray-900 shadow-xl">
            <div className="mb-4 flex rounded-full bg-gray-100 p-1 font-bold">
              {["delivery", "carryout"].map((m) => (
                <button
                  type="button"
                  key={m}
                  onClick={() => { setMode(m); setMsg(""); }}
                  className={`flex-1 rounded-full py-2 capitalize transition ${mode === m ? "bg-navy text-white" : "text-gray-600"}`}
                >
                  {m}
                </button>
              ))}
            </div>
            <label htmlFor="addr" className="sr-only">Address</label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="addr"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={mode === "delivery" ? "Enter your delivery address" : "Enter city or zip code"}
                className="flex-1 rounded-full border-2 border-gray-300 px-5 py-3 outline-none focus:border-navy"
              />
              <button className="rounded-full bg-brand px-8 py-3 font-bold text-white hover:bg-brand-dark">Start Order</button>
            </div>
            {msg && <p className="mt-3 text-sm font-semibold text-navy" role="status">{msg}</p>}
          </form>
        </div>
        <div className="flex justify-center">
          <div className="flex h-72 w-72 items-center justify-center rounded-full bg-white/10 p-6 md:h-96 md:w-96">
            <PizzaArt variant="pepperoni" className="h-full w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

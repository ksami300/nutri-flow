"use client";

import Link from "next/link";
import { useState } from "react";
import BackendWarmup from "../components/BackendWarmup";

type Language = "sr" | "en";

export default function NutriFlowDemoPage() {
  const [language, setLanguage] = useState<Language>("sr");
  const english = language === "en";

  return (
    <div lang={language} className="min-h-screen bg-slate-950 text-white p-4 sm:p-8">
      <BackendWarmup />
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex justify-end" role="group" aria-label="Choose language / Izaberite jezik">
          {(["sr", "en"] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setLanguage(value)}
              aria-label={value === "sr" ? "Srpski" : "English"}
              aria-pressed={language === value}
              className={`px-4 py-2 text-sm font-bold ${language === value ? "bg-emerald-500 text-slate-950" : "bg-slate-800 text-slate-300"} ${value === "sr" ? "rounded-l-xl" : "rounded-r-xl"}`}
            >
              {value.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-5 rounded-3xl bg-slate-900 border border-emerald-500/30">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">NutriFlow • {english ? "Free demo" : "Besplatni demo pregled"}</span>
            <h1 className="text-2xl font-black mt-1">{english ? "Day 1 meal plan (2,450 kcal)" : "Primer jelovnika za Dan 1 (2.450 kcal)"}</h1>
          </div>
          <Link href="/register" className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs text-center">
            {english ? "Unlock the full plan (free signup)" : "Otključaj ceo plan (besplatna registracija)"}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-emerald-400">✓ {english ? "Breakfast (unlocked)" : "Doručak (otključano)"}</span>
              <span className="text-xs text-slate-400">680 kcal</span>
            </div>
            <ul className="space-y-2 text-xs">
              <li className="flex justify-between bg-slate-950 px-3 py-2 rounded-xl"><span>{english ? "Whole eggs" : "Cela jaja"}</span><span className="text-slate-400">{english ? "3 (180g)" : "3 kom (180g)"} • P:22g</span></li>
              <li className="flex justify-between bg-slate-950 px-3 py-2 rounded-xl"><span>{english ? "Rolled oats" : "Ovsene pahuljice"}</span><span className="text-slate-400">80g • P:10g</span></li>
              <li className="flex justify-between bg-slate-950 px-3 py-2 rounded-xl"><span>{english ? "Greek yogurt" : "Grčki jogurt"}</span><span className="text-slate-400">150g • P:15g</span></li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-emerald-400">✓ {english ? "Lunch (unlocked)" : "Ručak (otključano)"}</span>
              <span className="text-xs text-slate-400">820 kcal</span>
            </div>
            <ul className="space-y-2 text-xs">
              <li className="flex justify-between bg-slate-950 px-3 py-2 rounded-xl"><span>{english ? "Chicken breast" : "Pileći file"}</span><span className="text-slate-400">220g • P:48g</span></li>
              <li className="flex justify-between bg-slate-950 px-3 py-2 rounded-xl"><span>{english ? "Rice / potatoes" : "Pirinač / krompir"}</span><span className="text-slate-400">200g • P:6g</span></li>
              <li className="flex justify-between bg-slate-950 px-3 py-2 rounded-xl"><span>{english ? "Fresh salad + olive oil" : "Sveža salata + maslinovo ulje"}</span><span className="text-slate-400">150g</span></li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-amber-500/30 space-y-2 relative overflow-hidden">
            <div className="text-sm font-bold text-amber-300">🔒 {english ? "Snack & dinner (locked in demo)" : "Užina i večera (zaključano u demo režimu)"}</div>
            <p className="text-xs text-slate-300">{english ? "Free signup unlocks the complete daily meal plan and portions tailored to your profile." : "Besplatna registracija otključava kompletan dnevni jelovnik i porcije prilagođene tvom profilu."}</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-amber-500/30 space-y-2">
            <div className="text-sm font-bold text-amber-300">🔒 {english ? "Health filters (locked)" : "Zdravstveni filteri (zaključano)"}</div>
            <p className="text-xs text-slate-300">{english ? "Blood sugar, blood pressure, and cholesterol filters require a free account." : "Filteri za šećer u krvi, krvni pritisak i holesterol dostupni su uz besplatan nalog."}</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-amber-500/30 space-y-2 md:col-span-2">
            <div className="text-sm font-bold text-amber-300">🔒 {english ? "Days 2–7 (locked)" : "Dani 2–7 (zaključano)"}</div>
            <p className="text-xs text-slate-300">{english ? "The demo includes only Day 1 breakfast and lunch. Register free to unlock the full 7-day plan." : "Demo prikazuje samo doručak i ručak za Dan 1. Besplatno se registruj za kompletan plan za 7 dana."}</p>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-950/80 to-slate-900 border border-emerald-500/40 text-center space-y-3">
          <h2 className="text-lg font-black">{english ? "Ready for your personal plan and hydration tracking?" : "Želiš svoj lični plan i praćenje vode?"}</h2>
          <p className="text-xs text-slate-300">{english ? "Create a free account in seconds — no card required." : "Napravi besplatan nalog za nekoliko sekundi — bez kartice."}</p>
          <div className="flex justify-center gap-3 pt-1">
            <Link href="/register" className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs">{english ? "Create free account" : "Napravi besplatan nalog"}</Link>
            <Link href="/login" className="px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs">{english ? "Log in" : "Prijavi se"}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";

export default function NutriFlowDemoPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 sm:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-5 rounded-3xl bg-slate-900 border border-emerald-500/30">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">NutriFlow • Besplatni Demo Pregled</span>
            <h1 className="text-2xl font-black mt-1">Primer jelovnika za Dan 1 (2.450 kcal)</h1>
          </div>
          <Link href="/register" className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs text-center">
            Otključaj ceo plan (Besplatna registracija)
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-emerald-400">✓ Doručak (Otključano)</span>
              <span className="text-xs text-slate-400">680 kcal</span>
            </div>
            <ul className="space-y-2 text-xs">
              <li className="flex justify-between bg-slate-950 px-3 py-2 rounded-xl"><span>Cela jaja</span><span className="text-slate-400">3 kom (180g) • P:22g</span></li>
              <li className="flex justify-between bg-slate-950 px-3 py-2 rounded-xl"><span>Ovsene pahuljice</span><span className="text-slate-400">80g • P:10g</span></li>
              <li className="flex justify-between bg-slate-950 px-3 py-2 rounded-xl"><span>Grčki jogurt</span><span className="text-slate-400">150g • P:15g</span></li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-emerald-400">✓ Ručak (Otključano)</span>
              <span className="text-xs text-slate-400">820 kcal</span>
            </div>
            <ul className="space-y-2 text-xs">
              <li className="flex justify-between bg-slate-950 px-3 py-2 rounded-xl"><span>Pileći file</span><span className="text-slate-400">220g • P:48g</span></li>
              <li className="flex justify-between bg-slate-950 px-3 py-2 rounded-xl"><span>Pirinač / Krompir</span><span className="text-slate-400">200g • P:6g</span></li>
              <li className="flex justify-between bg-slate-950 px-3 py-2 rounded-xl"><span>Sveža salata + maslinovo ulje</span><span className="text-slate-400">150g</span></li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-amber-500/30 space-y-2 relative overflow-hidden">
            <div className="text-sm font-bold text-amber-300">🔒 Užina & Večera (Zaključano u Demo režimu)</div>
            <p className="text-xs text-slate-300">Potrebna je besplatna registracija da vidiš kompletan dnevni jelovnik (Doručak, Ručak, Užina, Večera) i tačne gramaže za tvoju kilažu.</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-amber-500/30 space-y-2">
            <div className="text-sm font-bold text-amber-300">🔒 Zdravstveni filteri & AI Coach (Pro / Nalazi)</div>
            <p className="text-xs text-slate-300">Automatsko prilagođavanje za povišen šećer, pritisak, holesterol, sportske planove do 5.200+ kcal i AI Coach analiza dostupni su nakon prijave.</p>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-950/80 to-slate-900 border border-emerald-500/40 text-center space-y-3">
          <h2 className="text-lg font-black">Želiš svoj lični plan sa sva 4 obroka i praćenjem vode?</h2>
          <p className="text-xs text-slate-300">Napravi besplatan nalog za 15 sekundi — bez kartice.</p>
          <div className="flex justify-center gap-3 pt-1">
            <Link href="/register" className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs">Napravi besplatan nalog</Link>
            <Link href="/login" className="px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs">Prijavi se</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

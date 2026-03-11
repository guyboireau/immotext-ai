"use client";

import { useState } from "react";
import PropertyForm from "@/components/PropertyForm";
import ResultDisplay from "@/components/ResultDisplay";
import type { PropertyData, GenerationResult } from "@/lib/types";

const FEATURES = [
  { icon: "⚡", title: "30 secondes", desc: "Annonce pro générée instantanément" },
  { icon: "🎯", title: "Optimisé SEO", desc: "Mots-clés immobiliers intégrés" },
  { icon: "✍️", title: "3 tons", desc: "Luxe, standard ou dynamique" },
  { icon: "🆓", title: "3 essais gratuits", desc: "Puis 19 €/mois illimité" },
];

const EXAMPLES = [
  "Un appartement T3 en plein cœur de Lyon → annonce de 150 mots en 30s",
  "Une maison avec piscine à Montpellier → description détaillée avec accroches",
  "Un studio étudiant à Paris 5e → annonce optimisée pour Leboncoin",
];

export default function Home() {
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [creditsLeft, setCreditsLeft] = useState<number | null>(null);

  async function handleGenerate(data: PropertyData) {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        if (res.status === 429) {
          setError("Vous avez utilisé vos 3 essais gratuits. Passez en Pro pour un accès illimité !");
        } else {
          setError(json.error || "Erreur lors de la génération.");
        }
        return;
      }

      setResult(json);
      setCreditsLeft(json.creditsLeft);
    } catch {
      setError("Erreur de connexion. Réessayez.");
    } finally {
      setLoading(false);
    }
  }

  async function handleUpgrade() {
    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      const json = await res.json();
      if (json.url) {
        window.location.href = json.url;
      }
    } catch {
      setError("Erreur lors de la redirection vers le paiement.");
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-purple-600/20" />
        <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏠</span>
            <span className="text-xl font-bold tracking-tight">
              Immo<span className="text-blue-400">Text</span> AI
            </span>
          </div>
          <button
            onClick={handleUpgrade}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold transition hover:bg-blue-500"
          >
            Pro — 19 €/mois
          </button>
        </nav>

        <div className="relative mx-auto max-w-4xl px-6 pb-16 pt-12 text-center">
          <div className="mb-4 inline-block rounded-full bg-blue-600/20 px-4 py-1 text-sm font-medium text-blue-300">
            ✨ Utilisé par 200+ agents immobiliers
          </div>
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Rédigez vos annonces immo{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              en 30 secondes
            </span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-400">
            Entrez les caractéristiques du bien, choisissez le ton, et
            l&apos;IA génère une annonce professionnelle prête à publier sur
            SeLoger, Leboncoin ou votre site.
          </p>

          {creditsLeft !== null && creditsLeft > 0 && (
            <p className="mb-4 text-sm text-slate-500">
              {creditsLeft} essai{creditsLeft > 1 ? "s" : ""} gratuit
              {creditsLeft > 1 ? "s" : ""} restant{creditsLeft > 1 ? "s" : ""}
            </p>
          )}
        </div>
      </header>

      {/* Main app */}
      <main className="mx-auto max-w-4xl px-6 pb-24">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl backdrop-blur sm:p-8">
          {!result ? (
            <PropertyForm onSubmit={handleGenerate} loading={loading} />
          ) : (
            <ResultDisplay
              result={result}
              onBack={() => setResult(null)}
              onUpgrade={handleUpgrade}
            />
          )}

          {error && (
            <div className="mt-4 rounded-lg border border-red-800 bg-red-950/50 p-4 text-sm text-red-300">
              {error}
              {error.includes("essais gratuits") && (
                <button
                  onClick={handleUpgrade}
                  className="ml-2 font-semibold text-blue-400 underline"
                >
                  Passer en Pro →
                </button>
              )}
            </div>
          )}
        </div>

        {/* Features */}
        <section className="mt-20">
          <h2 className="mb-10 text-center text-2xl font-bold">
            Pourquoi ImmoText AI ?
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 text-center"
              >
                <div className="mb-3 text-3xl">{f.icon}</div>
                <h3 className="mb-1 font-semibold">{f.title}</h3>
                <p className="text-sm text-slate-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Examples */}
        <section className="mt-20">
          <h2 className="mb-6 text-center text-2xl font-bold">Exemples</h2>
          <div className="space-y-3">
            {EXAMPLES.map((ex) => (
              <div
                key={ex}
                className="rounded-lg border border-slate-800 bg-slate-900/60 px-5 py-3 text-sm text-slate-300"
              >
                {ex}
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section className="mt-20 text-center">
          <h2 className="mb-4 text-2xl font-bold">Tarifs simples</h2>
          <div className="mx-auto grid max-w-2xl gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
              <h3 className="mb-2 text-lg font-semibold">Gratuit</h3>
              <p className="mb-4 text-3xl font-bold">
                0 €<span className="text-base font-normal text-slate-500">/mois</span>
              </p>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>✓ 3 générations</li>
                <li>✓ Tous les tons</li>
                <li>✓ Copier en 1 clic</li>
              </ul>
            </div>
            <div className="rounded-xl border-2 border-blue-500 bg-slate-900/60 p-6">
              <h3 className="mb-2 text-lg font-semibold text-blue-400">Pro</h3>
              <p className="mb-4 text-3xl font-bold">
                19 €<span className="text-base font-normal text-slate-500">/mois</span>
              </p>
              <ul className="mb-6 space-y-2 text-sm text-slate-400">
                <li>✓ Générations illimitées</li>
                <li>✓ Tous les tons</li>
                <li>✓ Export PDF</li>
                <li>✓ Support prioritaire</li>
              </ul>
              <button
                onClick={handleUpgrade}
                className="w-full rounded-lg bg-blue-600 py-2 font-semibold transition hover:bg-blue-500"
              >
                Commencer
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} ImmoText AI — Fait avec ❤️ en France
      </footer>
    </div>
  );
}

"use client";

import { useState } from "react";
import type { PropertyData } from "@/lib/types";

const TYPES = [
  { value: "appartement", label: "Appartement" },
  { value: "maison", label: "Maison" },
  { value: "studio", label: "Studio" },
  { value: "loft", label: "Loft" },
  { value: "terrain", label: "Terrain" },
  { value: "commerce", label: "Commerce" },
  { value: "bureau", label: "Bureau" },
] as const;

const TONS = [
  { value: "standard", label: "📝 Standard", desc: "Clair et professionnel" },
  { value: "luxe", label: "✨ Luxe", desc: "Haut de gamme, prestige" },
  { value: "dynamique", label: "🚀 Dynamique", desc: "Accrocheur, percutant" },
] as const;

interface Props {
  onSubmit: (data: PropertyData) => void;
  loading: boolean;
}

export default function PropertyForm({ onSubmit, loading }: Props) {
  const [form, setForm] = useState<PropertyData>({
    type: "appartement",
    transaction: "vente",
    surface: "",
    pieces: "",
    prix: "",
    ville: "",
    quartier: "",
    atouts: "",
    ton: "standard",
  });

  function update(field: keyof PropertyData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit(form);
  }

  const inputClass =
    "w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition";
  const labelClass = "mb-1 block text-sm font-medium text-slate-300";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {/* Type */}
        <div>
          <label className={labelClass}>Type de bien</label>
          <select
            value={form.type}
            onChange={(e) => update("type", e.target.value)}
            className={inputClass}
          >
            {TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        {/* Transaction */}
        <div>
          <label className={labelClass}>Transaction</label>
          <div className="flex gap-2">
            {(["vente", "location"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => update("transaction", t)}
                className={`flex-1 rounded-lg border px-3 py-2.5 text-sm font-medium transition ${
                  form.transaction === t
                    ? "border-blue-500 bg-blue-600/20 text-blue-300"
                    : "border-slate-700 bg-slate-800 text-slate-400 hover:border-slate-600"
                }`}
              >
                {t === "vente" ? "🏷️ Vente" : "🔑 Location"}
              </button>
            ))}
          </div>
        </div>

        {/* Surface */}
        <div>
          <label className={labelClass}>Surface (m²)</label>
          <input
            type="number"
            min="1"
            max="99999"
            placeholder="75"
            value={form.surface}
            onChange={(e) => update("surface", e.target.value)}
            className={inputClass}
            required
          />
        </div>

        {/* Pièces */}
        <div>
          <label className={labelClass}>Nombre de pièces</label>
          <input
            type="number"
            min="1"
            max="99"
            placeholder="3"
            value={form.pieces}
            onChange={(e) => update("pieces", e.target.value)}
            className={inputClass}
            required
          />
        </div>

        {/* Prix */}
        <div>
          <label className={labelClass}>
            Prix ({form.transaction === "location" ? "€/mois" : "€"})
          </label>
          <input
            type="number"
            min="1"
            placeholder={form.transaction === "location" ? "850" : "250000"}
            value={form.prix}
            onChange={(e) => update("prix", e.target.value)}
            className={inputClass}
            required
          />
        </div>

        {/* Ville */}
        <div>
          <label className={labelClass}>Ville</label>
          <input
            type="text"
            maxLength={100}
            placeholder="Lyon"
            value={form.ville}
            onChange={(e) => update("ville", e.target.value)}
            className={inputClass}
            required
          />
        </div>
      </div>

      {/* Quartier */}
      <div>
        <label className={labelClass}>Quartier / adresse (optionnel)</label>
        <input
          type="text"
          maxLength={200}
          placeholder="Presqu'île, proche Part-Dieu..."
          value={form.quartier}
          onChange={(e) => update("quartier", e.target.value)}
          className={inputClass}
        />
      </div>

      {/* Atouts */}
      <div>
        <label className={labelClass}>
          Points forts et détails (balcon, parking, refait à neuf...)
        </label>
        <textarea
          maxLength={1000}
          rows={3}
          placeholder="Lumineux, parquet ancien, vue dégagée, cave, gardien, proche métro..."
          value={form.atouts}
          onChange={(e) => update("atouts", e.target.value)}
          className={inputClass}
        />
      </div>

      {/* Ton */}
      <div>
        <label className={labelClass}>Ton de l&apos;annonce</label>
        <div className="grid gap-2 sm:grid-cols-3">
          {TONS.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => update("ton", t.value)}
              className={`rounded-lg border px-3 py-3 text-left transition ${
                form.ton === t.value
                  ? "border-blue-500 bg-blue-600/20"
                  : "border-slate-700 bg-slate-800 hover:border-slate-600"
              }`}
            >
              <span className="block text-sm font-medium">{t.label}</span>
              <span className="block text-xs text-slate-400">{t.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 text-base font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <>
            <svg
              className="h-5 w-5 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
                className="opacity-25"
              />
              <path
                d="M4 12a8 8 0 018-8"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            Génération en cours...
          </>
        ) : (
          "✨ Générer l'annonce"
        )}
      </button>
    </form>
  );
}

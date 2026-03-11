"use client";

import { useState } from "react";
import type { GenerationResult } from "@/lib/types";

interface Props {
  result: GenerationResult;
  onBack: () => void;
  onUpgrade: () => void;
}

export default function ResultDisplay({ result, onBack, onUpgrade }: Props) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const text = `${result.titre}\n\n${result.annonce}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-400">
          Titre de l&apos;annonce
        </label>
        <div className="rounded-lg border border-slate-700 bg-slate-800 p-4">
          <h3 className="text-lg font-bold text-slate-100">{result.titre}</h3>
        </div>
      </div>

      {/* Body */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-400">
          Description
        </label>
        <div className="rounded-lg border border-slate-700 bg-slate-800 p-4">
          <p className="whitespace-pre-line text-sm leading-relaxed text-slate-200">
            {result.annonce}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-blue-500"
        >
          {copied ? "✓ Copié !" : "📋 Copier l'annonce"}
        </button>

        <button
          onClick={onBack}
          className="rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800"
        >
          ← Nouvelle annonce
        </button>
      </div>

      {/* Credits notice */}
      {result.creditsLeft >= 0 && result.creditsLeft <= 3 && (
        <div className="rounded-lg border border-amber-800/50 bg-amber-950/30 p-4 text-sm text-amber-300">
          {result.creditsLeft === 0 ? (
            <>
              Vous avez utilisé tous vos essais gratuits.{" "}
              <button
                onClick={onUpgrade}
                className="font-semibold text-blue-400 underline"
              >
                Passez en Pro →
              </button>
            </>
          ) : (
            <>
              {result.creditsLeft} essai{result.creditsLeft > 1 ? "s" : ""}{" "}
              gratuit{result.creditsLeft > 1 ? "s" : ""} restant
              {result.creditsLeft > 1 ? "s" : ""}.
            </>
          )}
        </div>
      )}
    </div>
  );
}

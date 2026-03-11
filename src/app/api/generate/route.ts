import { NextRequest, NextResponse } from "next/server";
import type { PropertyData, GenerationResult } from "@/lib/types";

const FREE_LIMIT = 3;
const COOKIE_NAME = "immotext_credits_used";

function buildPrompt(data: PropertyData): string {
  const transaction = data.transaction === "vente" ? "à vendre" : "à louer";
  const tons: Record<string, string> = {
    standard: "professionnel et informatif",
    luxe: "haut de gamme, élégant et raffiné",
    dynamique: "enthousiaste, moderne et accrocheur",
  };
  const ton = tons[data.ton] || tons.standard;

  return `Tu es un rédacteur immobilier professionnel français. Génère une annonce immobilière ${transaction} avec un ton ${ton}.

Propriété :
- Type : ${data.type}
- Surface : ${data.surface} m²
${data.pieces ? `- Pièces : ${data.pieces}` : ""}
${data.prix ? `- Prix : ${data.prix} €` : ""}
- Ville : ${data.ville}
${data.quartier ? `- Quartier : ${data.quartier}` : ""}
${data.atouts ? `- Points forts : ${data.atouts}` : ""}

Réponds UNIQUEMENT avec un JSON valide, sans markdown, sans backticks :
{"titre": "...", "annonce": "..."}

Le titre doit faire 8-15 mots max, accrocheur.
L'annonce doit faire 150-250 mots, structurée et vendeuse.`;
}

export async function POST(request: NextRequest) {
  try {
    const data: PropertyData = await request.json();

    // Validate required fields
    if (!data.type || !data.surface || !data.ville || !data.transaction) {
      return NextResponse.json(
        { error: "Champs obligatoires manquants" },
        { status: 400 }
      );
    }

    // Check free credits
    const apiKey = process.env.OPENAI_API_KEY;
    const isPro = false; // TODO: check Stripe subscription

    if (!isPro) {
      const usedRaw = request.cookies.get(COOKIE_NAME)?.value;
      const used = usedRaw ? parseInt(usedRaw, 10) : 0;
      if (used >= FREE_LIMIT) {
        return NextResponse.json(
          { error: "Essais gratuits épuisés. Passez en Pro !" },
          { status: 403 }
        );
      }
    }

    if (!apiKey) {
      return NextResponse.json(
        { error: "Clé API OpenAI non configurée" },
        { status: 500 }
      );
    }

    const prompt = buildPrompt(data);

    const openaiRes = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.8,
          max_tokens: 800,
        }),
      }
    );

    if (!openaiRes.ok) {
      const err = await openaiRes.text();
      console.error("OpenAI error:", err);
      return NextResponse.json(
        { error: "Erreur de génération. Réessayez." },
        { status: 502 }
      );
    }

    const openaiData = await openaiRes.json();
    const content: string =
      openaiData.choices?.[0]?.message?.content?.trim() ?? "";

    let parsed: { titre: string; annonce: string };
    try {
      parsed = JSON.parse(content);
    } catch {
      console.error("Failed to parse OpenAI response:", content);
      return NextResponse.json(
        { error: "Réponse invalide du modèle. Réessayez." },
        { status: 502 }
      );
    }

    // Update credits
    const usedRaw = request.cookies.get(COOKIE_NAME)?.value;
    const used = usedRaw ? parseInt(usedRaw, 10) : 0;
    const newUsed = used + 1;
    const creditsLeft = isPro ? -1 : FREE_LIMIT - newUsed;

    const result: GenerationResult = {
      titre: parsed.titre,
      annonce: parsed.annonce,
      creditsLeft,
    };

    const response = NextResponse.json(result);

    if (!isPro) {
      response.cookies.set(COOKIE_NAME, String(newUsed), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 30, // 30 days
        path: "/",
      });
    }

    return response;
  } catch (error) {
    console.error("Generate error:", error);
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}

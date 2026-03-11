import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ImmoText AI — Générateur d'annonces immobilières par IA",
  description:
    "Créez des annonces immobilières professionnelles en 30 secondes grâce à l'intelligence artificielle. Essai gratuit.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}

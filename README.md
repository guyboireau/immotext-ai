<p align="center">
  <h1 align="center">🏠 ImmoText AI</h1>
  <p align="center">
    <strong>Générateur d'annonces immobilières par intelligence artificielle</strong>
  </p>
  <p align="center">
    Rédigez des annonces professionnelles en 30 secondes — prêtes à publier sur SeLoger, Leboncoin ou votre site.
  </p>
</p>

<p align="center">
  <a href="#démo">Démo</a> •
  <a href="#fonctionnalités">Fonctionnalités</a> •
  <a href="#stack-technique">Stack</a> •
  <a href="#installation">Installation</a> •
  <a href="#déploiement">Déploiement</a> •
  <a href="#api">API</a> •
  <a href="#licence">Licence</a>
</p>

---

## Démo

| Formulaire | Résultat généré |
|:---:|:---:|
| Remplissez les caractéristiques du bien | L'IA génère titre + description en 30s |

> **Essayez gratuitement** — 3 annonces offertes, sans inscription.

---

## Fonctionnalités

- ⚡ **Génération en 30 secondes** — Annonce professionnelle prête à copier-coller
- 🎯 **Optimisé SEO** — Mots-clés immobiliers intégrés automatiquement
- ✍️ **3 tons au choix** — Standard, Luxe ou Dynamique selon votre cible
- 🏘️ **7 types de biens** — Appartement, maison, studio, villa, loft, terrain, commerce
- 💰 **Vente & Location** — Adapté aux deux types de transactions
- 📋 **Copie en un clic** — Titre + description copiés directement dans le presse-papier
- 🆓 **Freemium** — 3 essais gratuits, puis 19 €/mois illimité
- 💳 **Paiement Stripe** — Checkout sécurisé pour l'abonnement Pro
- 🌙 **Dark mode** — Interface élégante, adaptée mobile et desktop

---

## Stack technique

| Technologie | Usage |
|---|---|
| [Next.js 16](https://nextjs.org/) | Framework React full-stack |
| [TypeScript](https://www.typescriptlang.org/) | Typage statique |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styles utilitaires |
| [OpenAI GPT-4o-mini](https://platform.openai.com/) | Génération de texte |
| [Stripe Checkout](https://stripe.com/docs/checkout) | Paiement par abonnement |
| [Vercel](https://vercel.com/) | Déploiement recommandé |

---

## Architecture

```
immotext-ai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── generate/route.ts   # POST — Génère une annonce via OpenAI
│   │   │   └── checkout/route.ts   # POST — Crée une session Stripe Checkout
│   │   ├── globals.css              # Styles globaux + Tailwind
│   │   ├── layout.tsx               # Layout racine (metadata, fonts)
│   │   └── page.tsx                 # Page principale (hero, form, résultat)
│   ├── components/
│   │   ├── PropertyForm.tsx         # Formulaire de saisie du bien
│   │   └── ResultDisplay.tsx        # Affichage du résultat + copie
│   └── lib/
│       └── types.ts                 # Types TypeScript partagés
├── .env.example                     # Variables d'environnement (template)
├── .gitignore
├── next.config.mjs
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

---

## Installation

### Prérequis

- **Node.js** ≥ 18
- Un compte [OpenAI](https://platform.openai.com/api-keys) avec une clé API
- Un compte [Stripe](https://dashboard.stripe.com/) (pour le paiement Pro)

### 1. Cloner le dépôt

```bash
git clone https://github.com/guyboireau/immotext-ai.git
cd immotext-ai
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer les variables d'environnement

```bash
cp .env.example .env.local
```

Puis remplissez `.env.local` :

```env
OPENAI_API_KEY=sk-...               # Votre clé API OpenAI
STRIPE_SECRET_KEY=sk_test_...       # Clé secrète Stripe
STRIPE_PRICE_ID=price_...           # ID du prix d'abonnement Stripe
NEXT_PUBLIC_URL=http://localhost:3000
```

<details>
<summary>💡 Comment obtenir le <code>STRIPE_PRICE_ID</code> ?</summary>

1. Allez sur [Stripe Dashboard → Products](https://dashboard.stripe.com/products)
2. Créez un produit « ImmoText Pro » avec un prix récurrent de **19 €/mois**
3. Copiez l'ID du prix (commence par `price_`)

</details>

### 4. Lancer en développement

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

---

## Scripts disponibles

| Commande | Description |
|---|---|
| `npm run dev` | Serveur de développement (hot reload) |
| `npm run build` | Build de production optimisé |
| `npm run start` | Serveur de production |

---

## API

### `POST /api/generate`

Génère une annonce immobilière à partir des caractéristiques du bien.

**Body (JSON) :**

```json
{
  "type": "appartement",
  "transaction": "vente",
  "surface": 75,
  "pieces": 3,
  "prix": 320000,
  "ville": "Lyon",
  "quartier": "Part-Dieu",
  "atouts": "balcon, parquet, lumineux",
  "ton": "luxe"
}
```

| Champ | Type | Requis | Description |
|---|---|---|---|
| `type` | string | ✅ | appartement, maison, studio, villa, loft, terrain, commerce |
| `transaction` | string | ✅ | vente ou location |
| `surface` | number | ✅ | Surface en m² |
| `ville` | string | ✅ | Ville du bien |
| `pieces` | number | — | Nombre de pièces |
| `prix` | number | — | Prix en euros |
| `quartier` | string | — | Quartier / secteur |
| `atouts` | string | — | Points forts (texte libre) |
| `ton` | string | — | standard, luxe ou dynamique |

**Réponse (200) :**

```json
{
  "titre": "Superbe T3 lumineux au cœur de Lyon Part-Dieu",
  "annonce": "Découvrez ce magnifique appartement de 75 m²...",
  "creditsLeft": 2
}
```

**Erreurs :**

| Code | Signification |
|---|---|
| 400 | Champs obligatoires manquants |
| 403 | Essais gratuits épuisés |
| 500 | Clé API non configurée |
| 502 | Erreur OpenAI |

---

### `POST /api/checkout`

Crée une session Stripe Checkout pour l'abonnement Pro (19 €/mois).

**Réponse (200) :**

```json
{
  "url": "https://checkout.stripe.com/c/pay/..."
}
```

Redirigez l'utilisateur vers cette URL pour compléter le paiement.

---

## Déploiement

### Vercel (recommandé)

1. Importez le repo sur [vercel.com/new](https://vercel.com/new)
2. Ajoutez les variables d'environnement dans **Settings → Environment Variables** :
   - `OPENAI_API_KEY`
   - `STRIPE_SECRET_KEY`
   - `STRIPE_PRICE_ID`
   - `NEXT_PUBLIC_URL` → votre domaine Vercel (ex: `https://immotext-ai.vercel.app`)
3. Déployez — c'est en ligne !

### Autres plateformes

Le projet fonctionne sur toute plateforme compatible Next.js : **Railway**, **Render**, **Fly.io**, **Docker**, etc.

```bash
npm run build
npm run start
```

---

## Modèle économique

| Plan | Prix | Fonctionnalités |
|---|---|---|
| **Gratuit** | 0 € | 3 annonces générées |
| **Pro** | 19 €/mois | Annonces illimitées, tous les tons, support prioritaire |

Le système de crédits fonctionne via un cookie HTTP sécurisé (`httpOnly`, `secure`, `sameSite: lax`).

---

## Roadmap

- [ ] Vérification d'abonnement Stripe via webhook
- [ ] Historique des annonces générées (dashboard utilisateur)
- [ ] Export PDF de l'annonce
- [ ] Génération de photos d'illustration par IA
- [ ] Mode multi-langue (EN, ES, DE)
- [ ] Intégration directe avec SeLoger / Leboncoin API

---

## Contribuer

Les contributions sont les bienvenues ! Pour contribuer :

1. Forkez le repo
2. Créez une branche (`git checkout -b feature/ma-feature`)
3. Committez vos changements (`git commit -m 'feat: ma nouvelle feature'`)
4. Pushez (`git push origin feature/ma-feature`)
5. Ouvrez une Pull Request

---

## Licence

MIT © [Guy Boireau](https://github.com/guyboireau)

---

<p align="center">
  Fait avec ❤️ en France — <a href="https://github.com/guyboireau/immotext-ai">github.com/guyboireau/immotext-ai</a>
</p>

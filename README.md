# Socle Site Express

Template **Site Express** avec design mode sombre, glassmorphism et gradients néon. Conçu pour des livraisons rapides : coachs, artisans, food trucks, thérapeutes.

## Design

- **Mode sombre** — fond navy profond, ambiance premium
- **Glassmorphism** — cartes semi-transparentes avec blur
- **Gradients néon** — textes dégradés teal → or
- **Effets glow** — halos lumineux sur les interactions
- **3 sections** — Hero, Services, Contact (essentiel uniquement)

## Fonctionnalités

- **Responsive** — mobile-first, menu burger
- **SEO optimisé** — métadonnées, Open Graph
- **Formulaire de contact** — API avec rate limiting et validation
- **Animations** — Framer Motion (scroll-triggered)
- **Personnalisation** — un seul fichier `src/config/site.ts`
- **Prix affichés** — badge sur chaque service

## Installation

```bash
git clone https://github.com/gilles-rusz/socle-site-express.git projet-client
cd projet-client
npm install
npm run dev
```

## Personnalisation

### 1. Contenu (`src/config/site.ts`)

```typescript
export const siteConfig = {
  name: "Boulangerie Martin",
  tagline: "Artisan boulanger depuis 1985",
  email: "contact@boulangerie-martin.fr",
  phone: "+33 3 88 12 34 56",

  hero: {
    overtitle: "Bienvenue chez",
    title: "Boulangerie Martin",
    subtitle: "Le goût de la tradition",
    // ...
  },

  services: {
    items: [
      { icon: "Sparkles", title: "Pains artisanaux", price: "1.20€ - 4.50€" },
      // ...
    ],
  },
};
```

### 2. Couleurs (`src/app/globals.css`)

```css
@theme inline {
  --color-neon-400: #2dd4bf;   /* Couleur principale (teal) */
  --color-warm-400: #fbbf24;   /* Couleur accent (or) */
  --color-base-950: #060a12;   /* Fond sombre */
}
```

### 3. Déployer

```bash
npm run build
npx vercel --prod
```

## Structure

```
src/
├── app/
│   ├── api/contact/route.ts   # API contact sécurisée
│   ├── globals.css            # Thème dark + glassmorphism
│   ├── layout.tsx             # Layout + SEO
│   └── page.tsx               # Page (3 sections)
├── components/
│   ├── Header.tsx             # Nav flottante glassmorphism
│   ├── Hero.tsx               # Hero plein écran + stats
│   ├── Services.tsx           # Cartes glass + prix
│   ├── Contact.tsx            # Formulaire minimal
│   └── Footer.tsx             # Réseaux sociaux
└── config/
    └── site.ts                # Configuration client
```

## Différences avec le socle Site Vitrine

| | Site Vitrine | Site Express |
|---|---|---|
| Design | Fond blanc, classique | Mode sombre, glassmorphism |
| Sections | 7 (Header→Footer) | 4 (Hero, Services, Contact, Footer) |
| Cible | Entreprises établies | Artisans, coachs, food trucks |
| Prix | Non affichés | Badges sur chaque service |
| Offre | 1 490€ | 690€ |

## Stack

- Next.js 16 (App Router) • Tailwind CSS v4 • Framer Motion • Lucide React • TypeScript

## Licence

Usage interne Web RG Est.

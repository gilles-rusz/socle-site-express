// ============================================================
// CONFIGURATION DU SITE EXPRESS
// Modifiez ce fichier pour personnaliser le site du client
// ============================================================

export const siteConfig = {
  // --- Informations générales ---
  name: "Mon Activité",
  tagline: "Expert dans mon domaine",
  description:
    "Votre description courte ici pour le SEO et les réseaux sociaux.",
  url: "https://www.monactivite.fr",
  email: "contact@monactivite.fr",
  phone: "+33 6 12 34 56 78",

  // --- Réseaux sociaux ---
  social: {
    instagram: "https://instagram.com/monactivite",
    facebook: "https://facebook.com/monactivite",
    linkedin: "",
  },

  // --- Hero ---
  hero: {
    overtitle: "Bienvenue chez",
    title: "Mon Activité",
    subtitle: "Artisan passionné depuis 15 ans",
    description:
      "Une phrase d'accroche percutante qui donne envie d'en savoir plus sur vos services et votre savoir-faire unique.",
    cta: "Me contacter",
    ctaHref: "#contact",
    secondaryCta: "Mes services",
    secondaryCtaHref: "#services",
    // Image de fond hero (URL ou chemin vers /public/)
    backgroundImage: "",
  },

  // --- Services (max 4 recommandé pour Site Express) ---
  services: {
    title: "Ce que je propose",
    items: [
      {
        icon: "Sparkles",
        title: "Service Premium",
        description: "Description courte et percutante de votre service phare.",
        price: "À partir de 99€",
      },
      {
        icon: "Clock",
        title: "Service Rapide",
        description: "Un service efficace avec des délais imbattables.",
        price: "À partir de 49€",
      },
      {
        icon: "Heart",
        title: "Sur Mesure",
        description: "Des prestations personnalisées selon vos envies.",
        price: "Sur devis",
      },
      {
        icon: "Award",
        title: "Accompagnement",
        description: "Un suivi complet du début à la fin de votre projet.",
        price: "Inclus",
      },
    ],
  },

  // --- Atouts / chiffres clés ---
  highlights: [
    { value: "15+", label: "Années d'expérience" },
    { value: "500+", label: "Clients satisfaits" },
    { value: "4.9/5", label: "Note moyenne" },
  ],

  // --- Contact ---
  contact: {
    title: "Parlons de votre projet",
    subtitle: "Réponse garantie sous 24h",
    fields: {
      name: "Votre nom",
      email: "Votre email",
      message: "Décrivez votre projet en quelques mots...",
      submit: "Envoyer",
    },
  },

  // --- Footer ---
  footer: {
    copyright: "© 2026 Mon Activité. Tous droits réservés.",
  },
} as const;

export type SiteConfig = typeof siteConfig;

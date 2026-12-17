interface JuegoImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

interface JuegoOg {
  url: string;
  width: number;
  height: number;
  alt: string;
}

interface JuegoStep {
  title: string;
  desc: string;
}

interface JuegoSteps {
  eyebrow: string;
  title: string;
  items: JuegoStep[];
}

interface JuegoStory {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  closing: string;
  image: JuegoImage;
}

interface Juego {
  slug: string;
  name: string;
  tone: "honey" | "ink";
  cover: { line1: string; line2: string; caption: string };
  category: string;
  tagline: string;
  cardTagline: string;
  summary: string;
  priceCents: number;
  stripeUrl: string;
  facts: string[];
  stats: { key: "players" | "time" | "cards" | "format"; value: string; label: string }[];
  compare: Record<string, string>;
  story: JuegoStory;
  steps: JuegoSteps;
  preview?: {
    eyebrow: string;
    title: string;
    cards: { code: string; text: string; points: string }[];
  };
  sample?: {
    title: string;
    prompt: string;
    placeholder: string;
    button: string;
    solutionLabel: string;
    solution: string;
    footer: string;
  };
  versions?: {
    eyebrow: string;
    title: string;
    items: { key: "standard" | "adult"; name: string; count: string; desc: string }[];
  };
  includes: { eyebrow: string; title: string; items: string[]; note: string; image: JuegoImage };
  midCta: { title: string; text: string; button: string };
  idealFor: { eyebrow: string; title: string; chips: string[]; image: JuegoImage };
  faq: { q: string; a: string }[];
  closing: { line1: string; line2: string; text: string };
  meta: { title: string; description: string };
  og: JuegoOg;
}

declare module "@/lib/juegos.mjs" {
  export const JUEGOS_PATH: string;
  export function juegoPath(slug: string): string;
  export function formatPrice(cents: number): string;
  export function priceValue(cents: number): string;
  export const CATALOGO: {
    meta: { title: string; description: string };
    og: JuegoOg;
    hero: {
      eyebrow: string;
      h1line1: string;
      h1line2: string;
      subtitle: string;
      lead: string;
      cta: string;
      stats: string[];
    };
    grid: { eyebrow: string; title: string; intro: string; cta: string };
    steps: JuegoSteps;
    story: JuegoStory;
    compare: {
      eyebrow: string;
      title: string;
      priceLabel: string;
      rows: { key: string; label: string }[];
    };
  };
  export const JUEGOS: Juego[];
  export function getJuego(slug: string): Juego | undefined;
  export const PRODUCTO: {
    breadcrumb: string;
    eyebrow: string;
    buy: string;
    trust: string[];
    faqEyebrow: string;
    faqTitle: string;
    closingNote: string;
  };
  export const PACK: {
    name: string;
    eyebrow: string;
    claim: string;
    description: string;
    slugs: string[];
    priceCents: number;
    stripeUrl: string;
    button: string;
    savingLabel: string;
    note: string;
  };
  export function packPricing(): {
    juegos: Juego[];
    fullCents: number;
    priceCents: number;
    savingCents: number;
  };
  export function juegosPaths(): string[];
}

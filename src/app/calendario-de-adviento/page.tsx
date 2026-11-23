import type { Metadata } from "next";
import { SITE_ORIGIN } from "@/lib/blog.mjs";
import {
  ADVIENTO_PATH,
  FAQ as FAQ_COPY,
  META,
  PRICE_VALUE,
  STRIPE_URL,
} from "@/components/adviento/content";
import {
  AdvientoFooter,
  AdvientoHeader,
  Calendar,
  Closing,
  Faq,
  Folders,
  Hero,
  Pricing,
  Showcase,
} from "@/components/adviento/sections";

const PAGE_URL = `${SITE_ORIGIN}${ADVIENTO_PATH}`;
const OG = {
  url: "/adviento/og.jpg",
  width: 1200,
  height: 630,
  alt: "Luminia, el Calendario de Adviento de Misterio de Colmena Experience",
};

export const metadata: Metadata = {
  title: META.title,
  description: META.description,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    siteName: "Colmena Experience",
    locale: "es_ES",
    url: PAGE_URL,
    title: META.title,
    description: META.description,
    images: [OG],
  },
  twitter: { card: "summary_large_image", images: [OG.url] },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Calendario de Adviento de Misterio · Luminia",
    description: META.description,
    image: `${SITE_ORIGIN}${OG.url}`,
    brand: { "@type": "Brand", name: "Colmena Experience" },
    offers: {
      "@type": "Offer",
      url: STRIPE_URL,
      price: PRICE_VALUE,
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_COPY.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  },
];

export default function CalendarioDeAdvientoPage() {
  return (
    <div className="lum-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <AdvientoHeader />
      <main>
        <Hero />
        <Showcase />
        <Calendar />
        <Folders />
        <Pricing />
        <Faq />
        <Closing />
      </main>
      <AdvientoFooter />
    </div>
  );
}

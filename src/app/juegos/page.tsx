import type { Metadata } from "next";
import { SITE_ORIGIN } from "@/lib/blog.mjs";
import {
  CATALOGO,
  JUEGOS,
  JUEGOS_PATH,
  PACK,
  juegoPath,
  priceValue,
} from "@/lib/juegos.mjs";
import { Catalogue } from "@/components/juegos/catalogue";

export const dynamic = "force-static";

const PAGE_URL = `${SITE_ORIGIN}${JUEGOS_PATH}`;

export const metadata: Metadata = {
  title: CATALOGO.meta.title,
  description: CATALOGO.meta.description,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    siteName: "Colmena Experience",
    locale: "es_ES",
    url: PAGE_URL,
    title: CATALOGO.meta.title,
    description: CATALOGO.meta.description,
    images: [CATALOGO.og],
  },
  twitter: { card: "summary_large_image", images: [CATALOGO.og.url] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: CATALOGO.hero.eyebrow,
  itemListElement: [
    ...JUEGOS.map((juego, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_ORIGIN}${juegoPath(juego.slug)}`,
      name: juego.name,
    })),
    {
      "@type": "ListItem",
      position: JUEGOS.length + 1,
      name: PACK.name,
      item: {
        "@type": "Product",
        name: PACK.name,
        description: PACK.description,
        image: `${SITE_ORIGIN}${CATALOGO.og.url}`,
        brand: { "@type": "Brand", name: "Colmena Experience" },
        offers: {
          "@type": "Offer",
          url: PACK.stripeUrl,
          price: priceValue(PACK.priceCents),
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
        },
      },
    },
  ],
};

export default function JuegosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Catalogue />
    </>
  );
}

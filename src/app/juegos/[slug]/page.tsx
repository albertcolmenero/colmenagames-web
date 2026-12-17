import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_ORIGIN } from "@/lib/blog.mjs";
import {
  JUEGOS,
  JUEGOS_PATH,
  PRODUCTO,
  getJuego,
  juegoPath,
  priceValue,
} from "@/lib/juegos.mjs";
import { ProductPage } from "@/components/juegos/product";

// One static page per game in JUEGOS. Any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return JUEGOS.map((juego) => ({ slug: juego.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const juego = getJuego(slug);
  if (!juego) return {};
  const url = `${SITE_ORIGIN}${juegoPath(juego.slug)}`;
  return {
    title: juego.meta.title,
    description: juego.meta.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "Colmena Experience",
      locale: "es_ES",
      url,
      title: juego.meta.title,
      description: juego.meta.description,
      images: [juego.og],
    },
    twitter: { card: "summary_large_image", images: [juego.og.url] },
  };
}

export default async function JuegoPage({ params }: Props) {
  const { slug } = await params;
  const juego = getJuego(slug);
  if (!juego) notFound();

  const url = `${SITE_ORIGIN}${juegoPath(juego.slug)}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: juego.name,
      description: juego.meta.description,
      image: `${SITE_ORIGIN}${juego.og.url}`,
      category: juego.category,
      brand: { "@type": "Brand", name: "Colmena Experience" },
      offers: {
        "@type": "Offer",
        url,
        price: priceValue(juego.priceCents),
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: juego.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: PRODUCTO.breadcrumb,
          item: `${SITE_ORIGIN}${JUEGOS_PATH}`,
        },
        { "@type": "ListItem", position: 2, name: juego.name, item: url },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ProductPage juego={juego} />
    </>
  );
}

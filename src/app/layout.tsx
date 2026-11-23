import type { Metadata } from "next";
import { Archivo, Figtree, Space_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { OG_IMAGE, SITE_ORIGIN, SITE_PUBLISHED, SITE_UPDATED } from "@/lib/blog.mjs";
import es from "@/i18n/es";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: es.meta.title,
  description: es.meta.description,
  openGraph: {
    type: "website",
    siteName: "Colmena Experience",
    title: es.meta.title,
    description: es.meta.description,
    images: [OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Font variables go on <html>: the theme tokens in globals.css
    // (--font-display, --font-body, --font-mono) are resolved at :root.
    <html
      lang="es"
      className={`${archivo.variable} ${figtree.variable} ${spaceMono.variable}`}
      // The ?noanim script below adds a class to <html> before hydration.
      suppressHydrationWarning
    >
      <body className="nw-root font-body text-ink antialiased">
        <script
          // Deterministic rendering for visual-QA captures (?noanim)
          dangerouslySetInnerHTML={{
            __html: `if(location.search.indexOf('noanim')>-1)document.documentElement.classList.add('nw-noanim');`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              url: `${SITE_ORIGIN}/`,
              datePublished: SITE_PUBLISHED,
              dateModified: SITE_UPDATED,
            }).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <Analytics />
        <GoogleAnalytics gaId="G-JY174GZ57Y" />
      </body>
    </html>
  );
}

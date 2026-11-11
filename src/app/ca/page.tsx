import type { Metadata } from "next";
import ca from "@/i18n/ca";
import { OG_IMAGE } from "@/lib/blog.mjs";
import { Site } from "@/components/site";

export const metadata: Metadata = {
  title: ca.meta.title,
  description: ca.meta.description,
  alternates: {
    canonical: "/ca",
  },
  openGraph: {
    type: "website",
    siteName: "Colmena Experience",
    title: ca.meta.title,
    description: ca.meta.description,
    url: "/ca",
    images: [OG_IMAGE],
  },
};

export default function CatalanPage() {
  return <Site copy={ca} locale="ca" />;
}

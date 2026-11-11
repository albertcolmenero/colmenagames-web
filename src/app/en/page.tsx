import type { Metadata } from "next";
import en from "@/i18n/en";
import { OG_IMAGE } from "@/lib/blog.mjs";
import { Site } from "@/components/site";

export const metadata: Metadata = {
  title: en.meta.title,
  description: en.meta.description,
  alternates: {
    canonical: "/en",
  },
  openGraph: {
    type: "website",
    siteName: "Colmena Experience",
    title: en.meta.title,
    description: en.meta.description,
    url: "/en",
    images: [OG_IMAGE],
  },
};

export default function EnglishPage() {
  return <Site copy={en} locale="en" />;
}

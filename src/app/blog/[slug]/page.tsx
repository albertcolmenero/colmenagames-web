import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  BLOG,
  OG_IMAGE,
  SITE_ORIGIN,
  absoluteHeroUrl,
  extractFaq,
  formatArticleDate,
  loadArticles,
} from "@/lib/blog.mjs";
import { renderArticleHtml } from "@/lib/blog-render.mjs";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return loadArticles().map((article) => ({ slug: article.slug }));
}

function findArticle(slug: string) {
  return loadArticles().find((article) => article.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) return {};

  const description = article.metaDescription || article.title;
  const url = `${SITE_ORIGIN}/blog/${article.slug}`;
  const hero = absoluteHeroUrl(article.heroImage);

  return {
    title: `${article.seoTitle || article.title} — ${BLOG.articleBrand}`,
    description,
    alternates: {
      canonical: url,
      types: { "application/rss+xml": `${SITE_ORIGIN}/blog/rss.xml` },
    },
    openGraph: {
      type: "article",
      siteName: BLOG.orgName,
      title: article.title,
      description,
      url,
      publishedTime: article.publishDate,
      authors: [article.author.name],
      // No hero: share the brand mark, so a shared link never shows blank.
      images: [hero ? { url: hero } : OG_IMAGE],
    },
    twitter: {
      card: hero ? "summary_large_image" : "summary",
      title: article.title,
      description,
      images: [hero || OG_IMAGE.url],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) notFound();

  const description = article.metaDescription || article.title;
  const url = `${SITE_ORIGIN}/blog/${article.slug}`;
  const hero = absoluteHeroUrl(article.heroImage);
  // First-party body from the authenticated webhook. Rendered as-is.
  const html = renderArticleHtml(article.body, article.title);
  const author = article.author;
  const authorImage = absoluteHeroUrl(author.image);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description,
    datePublished: article.publishDate,
    ...(hero ? { image: hero } : {}),
    mainEntityOfPage: url,
    author: {
      "@type": "Person",
      name: author.name,
      ...(author.url ? { url: author.url } : {}),
      ...(authorImage ? { image: authorImage } : {}),
      worksFor: { "@type": "Organization", "@id": `${SITE_ORIGIN}/#org`, name: BLOG.orgName },
    },
    publisher: { "@type": "Organization", "@id": `${SITE_ORIGIN}/#org`, name: BLOG.orgName },
  };
  const faq = extractFaq(html);
  const faqJsonLd = faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }
    : null;

  return (
    <main className="bg-bone px-5 pb-24 pt-32 sm:px-8">
      <article className="mx-auto w-full max-w-[760px]">
        <a href="/blog" className="text-sm text-ink/55 transition-colors hover:text-ember">
          ← Todos los artículos
        </a>
        <p className="mt-8">
          <time dateTime={article.publishDate} className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite">
            {formatArticleDate(article.publishDate)}
          </time>
        </p>
        <h1 className="mt-3 font-display text-4xl font-black leading-tight tracking-tight text-ink sm:text-5xl">
          {article.title}
        </h1>
        <div className="mt-6 flex items-center gap-3">
          {author.image ? (
            author.image.startsWith("/") ? (
              <Image
                src={author.image}
                alt=""
                width={44}
                height={44}
                sizes="44px"
                className="h-11 w-11 rounded-full border border-ink/10 object-cover object-top"
              />
            ) : (
              // Remote photo from the platform. Same rule as the hero: not downloaded at build.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={author.image}
                alt=""
                className="h-11 w-11 rounded-full border border-ink/10 object-cover object-top"
              />
            )
          ) : null}
          <p className="text-sm leading-snug text-ink/70">
            {author.url ? (
              <a
                href={author.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ink transition-colors hover:text-ember"
              >
                {author.name}
              </a>
            ) : (
              <span className="font-semibold text-ink">{author.name}</span>
            )}
            {author.role ? <span className="block text-ink/55">{author.role}</span> : null}
          </p>
        </div>
        {article.heroImage ? (
          <figure className="mt-8">
            {/* Remote hero. The build does not download it. src stays the stored value. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.heroImage}
              alt={article.heroImageAlt}
              className="w-full rounded-2xl border border-ink/10"
            />
            {article.heroImageCaption ? (
              <figcaption className="mt-2 text-sm text-ink/55">{article.heroImageCaption}</figcaption>
            ) : null}
          </figure>
        ) : null}
        <div className="post-body" dangerouslySetInnerHTML={{ __html: html }} />
        <p className="mt-12 border-t border-ink/10 pt-6">
          <a href="/blog" className="text-sm text-ink/55 transition-colors hover:text-ember">
            ← Todos los artículos
          </a>
        </p>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {faqJsonLd ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
          />
        ) : null}
      </article>
    </main>
  );
}

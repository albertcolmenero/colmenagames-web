interface BlogArticle {
  slug: string;
  title: string;
  metaDescription: string;
  seoTitle: string;
  publishDate: string;
  heroImage: string;
  heroImageAlt: string;
  heroImageCaption: string;
  author: BlogAuthor;
  body: string;
}

interface BlogAuthor {
  name: string;
  role: string;
  image: string;
  url: string;
}

declare module "@/lib/blog.mjs" {
  export const CONTENT_DIR: string;
  export const SITE_ORIGIN: string;
  export const SITE_PUBLISHED: string;
  export const SITE_UPDATED: string;
  export const OG_IMAGE: { url: string; width: number; height: number; alt: string };
  export const SITEMAP_PATHS: string[];
  export const AUTHOR: BlogAuthor;
  export function extractFaq(html: string): { question: string; answer: string }[];
  export const BLOG: {
    indexTitle: string;
    description: string;
    heading: string;
    rssTitle: string;
    language: string;
    orgName: string;
    articleBrand: string;
  };
  export function loadArticles(contentDir?: string): BlogArticle[];
  export function formatArticleDate(iso: string): string;
  export function absoluteHeroUrl(heroImage: string): string;
  export function renderRss(articles: BlogArticle[]): string;
  export function escapeHtml(s: string): string;
}

declare module "@/lib/blog-render.mjs" {
  export function renderArticleHtml(body: string, title: string): string;
}

declare module "@/lib/adviento-contact.mjs" {
  export const RECIPIENT: string;
  export const LIMITS: { name: number; email: number; message: number };
  export function sendQuestion(
    payload: unknown,
    fetchImpl?: typeof fetch
  ): Promise<{ status: number; body: { ok: boolean; error?: string } }>;
}

declare module "@/lib/blog-publish.mjs" {
  type NodeRes = {
    status(code: number): NodeRes;
    setHeader(key: string, value: string): void;
    json(payload: unknown): NodeRes;
  };
  export default function handler(
    req: { method?: string; headers?: Record<string, string | undefined>; body?: unknown },
    res: NodeRes,
  ): Promise<NodeRes | undefined>;
}

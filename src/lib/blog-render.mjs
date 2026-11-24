// Article bodies are first-party content from the authenticated webhook.
// marked leaves block HTML in place. This module does not sanitize.
import { Marked } from "marked";
import markedFootnote from "marked-footnote";
import { SITE_ORIGIN, escapeHtml, omitDuplicateTitleHeading } from "./blog.mjs";

const SITE_HOST = new URL(SITE_ORIGIN).host.replace(/^www\./, "");

// A link leaves the site when it is absolute and its host is not ours.
function isExternal(href) {
  if (!/^https?:\/\//i.test(href)) return false;
  try {
    return new URL(href).host.toLowerCase().replace(/^www\./, "") !== SITE_HOST;
  } catch {
    return false;
  }
}

function urlAttr(href) {
  try {
    return escapeHtml(encodeURI(href).replace(/%25/g, "%"));
  } catch {
    return "";
  }
}

const md = new Marked();
// `[^1]` notes. The list heading is visible and in Spanish, like the blog.
md.use(
  markedFootnote({ description: "Notas", headingClass: "", backRefLabel: "Volver a la referencia {0}" }),
);
md.use({
  renderer: {
    // External links open in a new tab. Internal links keep the default output.
    link({ href, title, tokens }) {
      if (!isExternal(href)) return false;
      const titleAttr = title ? ` title="${escapeHtml(title)}"` : "";
      return `<a href="${urlAttr(href)}"${titleAttr} target="_blank" rel="noopener noreferrer">${this.parser.parseInline(tokens)}</a>`;
    },
    // `![alt](url "caption")`: the title is shown as a caption.
    image({ href, title, text }) {
      if (!title) return false;
      return `<figure><img src="${urlAttr(href)}" alt="${escapeHtml(text)}"><figcaption>${escapeHtml(title)}</figcaption></figure>`;
    },
    // A figure cannot sit inside a <p>. An image with a caption on its own
    // line is written without the paragraph.
    paragraph({ tokens }) {
      if (tokens.length === 1 && tokens[0].type === "image" && tokens[0].title) {
        return `${this.parser.parseInline(tokens)}\n`;
      }
      return false;
    },
  },
});

export function renderArticleHtml(body, title) {
  const html = md.parse(body ?? "", { async: false });
  return omitDuplicateTitleHeading(html, title);
}

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { newsTags, type NewsPost, type NewsTag, type NewsTeaser } from "@/content/nieuws";

const DIR = path.join(process.cwd(), "content", "nieuws");
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Afbeeldingen uit het beheerscherm staan in /images/nieuws/. Op GitHub Pages moet het basispad ervoor. */
const withBase = (src: string) => (src.startsWith("/") && !src.startsWith(BASE + "/") ? BASE + src : src);

const toIso = (d: unknown) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d).slice(0, 10));

let cache: NewsPost[] | null = null;

/** Alle berichten, nieuwste eerst. Wordt alleen tijdens het bouwen van de site gelezen. */
export function getPosts(): NewsPost[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".md"));
  const posts = files.map((file): NewsPost => {
    const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
    const slug = file.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, "");
    const tag = (newsTags as readonly string[]).includes(data.tag) ? (data.tag as NewsTag) : "Seizoen";
    let html = marked.parse(content, { async: false }) as string;
    html = html.replace(/(<img[^>]*src=")(\/[^"]+)"/g, (_, a, src) => `${a}${withBase(src)}"`);
    html = html.replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');
    return {
      slug,
      date: toIso(data.date),
      title: String(data.title ?? slug),
      tag,
      summary: String(data.summary ?? ""),
      image: data.image ? withBase(String(data.image)) : undefined,
      imageAlt: data.imageAlt ? String(data.imageAlt) : undefined,
      links: Array.isArray(data.links) ? data.links.filter((l: { href?: string; label?: string }) => l?.href && l?.label) : undefined,
      html,
    };
  });
  posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
  cache = posts;
  return posts;
}

export function getTeasers(): NewsTeaser[] {
  return getPosts().map(({ html: _html, ...t }) => t);
}

import { defineConfig, type HtmlTagDescriptor } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./src/App.tsx";
import {
  languages,
  portfolios,
  site,
  type Language,
} from "./src/data/portfolioData.ts";

function metadata(lang: Language, home: boolean): HtmlTagDescriptor[] {
  const d = portfolios[lang];
  const title = d.name + " | " + d.role;
  const url = site + languages[lang];
  const image = site + "share-" + lang + ".png";
  const tags: HtmlTagDescriptor[] = [
    { tag: "title", children: title },
    { tag: "link", attrs: { rel: "canonical", href: home ? site : url } },
    { tag: "meta", attrs: { name: "description", content: d.summary } },
    { tag: "meta", attrs: { name: "author", content: d.name } },
    {
      tag: "script",
      attrs: { type: "application/ld+json" },
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": site + "#person",
        name: "José Henrique Pereira Gomes",
        alternateName: d.name,
        jobTitle: d.role,
        url: site,
        sameAs: [d.github, d.linkedin],
        knowsAbout: d.mainStack,
      }).replaceAll("<", "\\u003c"),
    },
  ];
  for (const [hreflang, path] of Object.entries({
    ...languages,
    "x-default": "",
  }))
    tags.push({
      tag: "link",
      attrs: { rel: "alternate", hreflang, href: site + path },
    });
  const fields = {
    "og:title": title,
    "og:description": d.summary,
    "og:type": "website",
    "og:url": home ? site : url,
    "og:locale": lang === "en" ? "en_US" : "pt_BR",
    "og:locale:alternate": lang === "en" ? "pt_BR" : "en_US",
    "og:image": image,
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:alt": title,
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": d.summary,
    "twitter:image": image,
    "twitter:image:alt": title,
  };
  for (const [key, content] of Object.entries(fields))
    tags.push({
      tag: "meta",
      attrs: { [key.startsWith("og:") ? "property" : "name"]: key, content },
    });
  return tags;
}
export default defineConfig({
  base: "./",
  build: { rolldownOptions: { input: ["index.html", "pt.html", "en.html"] } },
  plugins: [
    react(),
    tailwind(),
    {
      name: "portfolio-html",
      transformIndexHtml(html, ctx) {
        const lang = ctx.filename.endsWith("en.html") ? "en" : "pt-BR";
        const home = ctx.filename.endsWith("index.html");
        const body = renderToString(createElement(App, { lang }));
        return {
          html: html.replace(
            '<div id="root"></div>',
            () => '<div id="root">' + body + "</div>",
          ),
          tags: metadata(lang, home),
        };
      },
    },
  ],
});

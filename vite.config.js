import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
import site from "./site.config.js";

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const tag = (on) => (on ? '<span class="tbc" title="Placeholder — edit site.config.js">placeholder</span>' : "");

/** Replaces {{tokens}} in the HTML pages with values from site.config.js. */
function siteTokens() {
  const tokens = {
    name: esc(site.name),
    url: esc(site.url.replace(/\/$/, "")),
    "telegram.url": esc(`https://t.me/${site.telegram.username}`),
    "telegram.label": esc(`@${site.telegram.username}`),
    "telegram.tag": tag(site.telegram.placeholder),
    "phone.tel": esc(`tel:${site.phone.dial}`),
    "phone.display": esc(site.phone.display),
    "phone.dial": esc(site.phone.dial),
    "phone.tag": tag(site.phone.placeholder),
    "instagram.url": esc(site.instagram.url),
    "instagram.label": esc(`@${site.instagram.username}`),
    "instagram.tag": tag(site.instagram.placeholder),
    "instagram.handle": esc(site.instagram.username),
    "instagram.name": esc(site.instagram.name ?? ""),
    "instagram.bio": esc(site.instagram.bio ?? ""),
    "instagram.posts": esc(site.instagram.posts ?? ""),
    "instagram.followers": esc(site.instagram.followers ?? ""),
    "instagram.following": esc(site.instagram.following ?? ""),
  };
  return {
    name: "site-tokens",
    transformIndexHtml(html) {
      return html.replace(/\{\{([\w.]+)\}\}/g, (m, key) => (key in tokens ? tokens[key] : m));
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [siteTokens()],
  build: {
    target: "es2020",
    rollupOptions: {
      input: {
        identity: fileURLToPath(new URL("./index.html", import.meta.url)),
        contact: fileURLToPath(new URL("./contact.html", import.meta.url)),
      },
    },
  },
});

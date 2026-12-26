// Adds the owner's other GitHub Pages sites, which share this site's address
// (such as /counterdle/), to the sitemap Goodfellow wrote in dist/.
//
//   node scripts/sitemap.mjs          after a build: adds them to dist/sitemap.xml
//   node scripts/sitemap.mjs --check  and also says, as the step output "changed",
//                                     whether the live sitemap lists other pages
//
// If GitHub or a site can't be reached it fails and leaves the sitemap as it
// was, rather than leaving out a site that may only be down for a moment.
import { appendFile, readFile, writeFile } from "node:fs/promises";

const SITEMAP = "dist/sitemap.xml";
const { url } = JSON.parse(await readFile("content/site.json", "utf8"));
const site = new URL("/", url).href;
const owner = process.env.GITHUB_REPOSITORY_OWNER || new URL(site).hostname.split(".")[0];
const api = process.env.GITHUB_API_URL || "https://api.github.com";
const token = process.env.GH_TOKEN;

/** Requests an address, trying again when it can't be reached or the server fails. */
async function request(address, headers = {}) {
  for (let attempt = 1; ; attempt++) {
    let problem;
    try {
      const response = await fetch(address, { headers, signal: AbortSignal.timeout(20_000) });
      if (response.ok || response.status === 404) return response;
      problem = `it answered ${response.status}`;
    } catch (error) {
      problem = error.cause?.message ?? error.message;
    }
    if (attempt === 3) throw new Error(`Couldn't read ${address}: ${problem}`);
    await new Promise((resolve) => setTimeout(resolve, attempt * 2000));
  }
}

/** The public repositories with GitHub Pages turned on, besides this one. */
async function repositories() {
  const names = [];
  for (let page = 1; ; page++) {
    const response = await request(`${api}/users/${owner}/repos?per_page=100&page=${page}`, {
      accept: "application/vnd.github+json",
      ...(token && { authorization: `Bearer ${token}` }),
    });
    if (!response.ok) throw new Error(`GitHub has no account named ${owner}`);
    const repos = await response.json();
    names.push(...repos.filter((repo) => repo.has_pages && !repo.private).map((repo) => repo.name));
    if (repos.length < 100) break;
  }
  return names.filter((name) => name.toLowerCase() !== new URL(site).hostname);
}

/** A repository's site, unless nothing is published there or it has moved to its own domain. */
async function published(name) {
  const address = `${site}${encodeURIComponent(name)}/`;
  const response = await request(address);
  return response.ok && response.url.startsWith(site) ? address : undefined;
}

const locations = (xml) => [...xml.matchAll(/<loc>\s*(.*?)\s*<\/loc>/g)].map((match) => match[1]);

const built = await readFile(SITEMAP, "utf8");
const listed = new Set(locations(built));
const others = (await Promise.all((await repositories()).map(published)))
  .filter((address) => address && !listed.has(address))
  .sort();
const sitemap = built.replace("</urlset>", () => others.map((address) => `  <url><loc>${address}</loc></url>\n`).join("") + "</urlset>");
await writeFile(SITEMAP, sitemap);
console.log(`Added ${others.length} other sites to the sitemap:`, others);

if (process.argv.includes("--check")) {
  // The query skips GitHub Pages' cache.
  const response = await request(`${site}sitemap.xml?check=${Date.now()}`);
  const live = new Set(response.ok ? locations(await response.text()) : []);
  const wanted = new Set(locations(sitemap));
  const added = [...wanted].filter((address) => !live.has(address));
  const removed = [...live].filter((address) => !wanted.has(address));
  const changed = added.length + removed.length > 0;
  console.log(changed ? "The live sitemap is out of date." : "The live sitemap is up to date.", { added, removed });
  if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `changed=${changed}\n`);
}

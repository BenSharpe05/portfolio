/**
 * sitemap.xml: the list of public pages, so search engines find every one.
 * Project pages come from the content files, so new projects appear here
 * automatically. The design reference and 404 page are left out on purpose.
 *
 * Each page carries <lastmod>: the date of the last commit that changed the files
 * behind it, so Google notices updated pages sooner. If git history isn't available
 * at build time (a shallow copy would give every page today's date), the dates are
 * left out rather than guessed: a wrong date is worse than none.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

function git(args: string[]): string | undefined {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return undefined;
  }
}

// Cloudflare's build makes a shallow copy of the repo (latest commit only), so fetch
// the rest of the history once. The repo is public, so this needs no credentials.
// If it fails, the dates are simply left out.
if (git(['rev-parse', '--is-shallow-repository']) === 'true') {
  git(['fetch', '--unshallow', '--quiet']);
}
const fullHistory = git(['rev-parse', '--is-shallow-repository']) === 'false';

/** Date (YYYY-MM-DD) of the last commit touching any of these paths, if known. */
function lastChanged(paths: string[]): string | undefined {
  if (!fullHistory) return undefined;
  const existing = paths.filter((p) => existsSync(p));
  if (existing.length === 0) return undefined;
  const date = git(['log', '-1', '--format=%cI', '--', ...existing]);
  return date ? date.slice(0, 10) : undefined;
}

export const GET: APIRoute = async ({ site }) => {
  const projects = await getCollection('projects', ({ data }) => data.status === 'live');
  const pages: { path: string; sources: string[] }[] = [
    { path: '/', sources: ['src/pages/index.astro', 'src/content/projects', 'src/components/ProjectIndex.astro', 'src/components/previews'] },
    { path: '/about/', sources: ['src/pages/about.astro', 'src/content/pages/about.md'] },
    { path: '/cv/', sources: ['src/pages/cv.astro', 'src/data/profile.ts', 'src/components/CvEntry.astro'] },
    ...projects.map((p) => ({
      path: `/work/${p.id}/`,
      sources: [
        p.filePath ?? `src/content/projects/${p.id}.md`,
        `src/components/demos/${p.data.demo?.kind ?? p.id}`,
        `src/data/${p.id}`,
      ],
    })),
  ];
  const urls = pages
    .map(({ path, sources }) => {
      const lastmod = lastChanged(sources);
      const loc = new URL(path, site).href;
      return `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
    })
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

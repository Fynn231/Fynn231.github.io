import type { APIRoute } from 'astro';
import { getProjects, url } from '../lib/content';

/** Sitemap of the professional pages and every published case study (drafts never appear in the public build). */
export const GET: APIRoute = async ({ site }) => {
  const projects = await getProjects();
  const paths = ['', 'about/', 'experience/', 'projects/', 'skills/', 'resume/', 'contact/', ...projects.map((p) => `projects/${p.id}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${new URL(url(p), site).href}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};

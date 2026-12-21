import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const publicDir = path.join(rootDir, 'public');
const SITE_URL = 'https://www.bestsolution.ac.in';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectSEO(template, seo) {
  let out = template;

  out = out.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(seo.title)}</title>`
  );
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`
  );
  out = out.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="${escapeHtml(seo.robots)}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${escapeHtml(seo.ogType)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtml(seo.canonical)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeHtml(seo.image)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeHtml(seo.image)}" />`
  );

  const jsonLd =
    seo.schemas && seo.schemas.length > 0
      ? JSON.stringify(seo.schemas).replace(/<\/script/gi, '<\\/script')
      : '';
  out = out.replace(
    /<script\s+id="seo-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="seo-jsonld" type="application/ld+json">${jsonLd}</script>`
  );

  return out;
}

function getPriorityAndFreq(route) {
  if (route === '/') return { priority: '1.0', changefreq: 'weekly' };
  if (
    [
      '/iit-jee-coaching-indore',
      '/neet-coaching-indore',
      '/foundation-coaching-indore',
      '/olympiad-coaching-indore',
      '/courses',
      '/admissions',
      '/results',
    ].includes(route)
  ) {
    return { priority: '0.9', changefreq: 'weekly' };
  }
  if (['/about', '/contact', '/star-test', '/testimonials', '/blog'].includes(route)) {
    return { priority: '0.8', changefreq: 'weekly' };
  }
  if (route.startsWith('/blog/')) return { priority: '0.7', changefreq: 'monthly' };
  return { priority: '0.4', changefreq: 'yearly' };
}

function buildSitemap(routes) {
  const today = new Date().toISOString().split('T')[0];
  const entries = routes
    .map((route) => {
      const loc = `${SITE_URL}${route === '/' ? '/' : route}`;
      const { priority, changefreq } = getPriorityAndFreq(route);
      return `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf8');

  // Find built SSR bundle (supports .js or .mjs)
  const serverEntryName = fs
    .readdirSync(ssrDir)
    .find((f) => /^entry-server\.(mjs|js)$/.test(f));
  if (!serverEntryName) {
    throw new Error('SSR bundle not found in .ssr-build');
  }

  const { render, getPrerenderRoutes } = await import(
    pathToFileURL(path.join(ssrDir, serverEntryName)).href
  );

  const routes = getPrerenderRoutes();

  for (const route of routes) {
    const { html, seo } = render(route);
    let pageHtml = injectSEO(template, seo);
    pageHtml = pageHtml.replace(
      '<div id="root"></div>',
      `<div id="root">${html}</div>`
    );

    const outPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf8');
  }

  // Render true 404.html for Vercel HTTP 404 handling
  const { html: html404, seo: seo404 } = render('/404');
  const page404 = injectSEO(template, seo404).replace(
    '<div id="root"></div>',
    `<div id="root">${html404}</div>`
  );
  fs.writeFileSync(path.join(distDir, '404.html'), page404, 'utf8');

  // Generate sitemap.xml into both public/ and dist/
  const sitemapXml = buildSitemap(routes);
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

  // Clean up temporary SSR build folder (ignore Windows ESM file-lock EPERM)
  try {
    fs.rmSync(ssrDir, { recursive: true, force: true });
  } catch {
    // Non-fatal on Windows while imported module handle is open
  }

  console.log(`Prerendered ${routes.length} routes + 404.html and generated sitemap.xml`);
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});

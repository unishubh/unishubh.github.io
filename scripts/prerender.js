import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const distDir = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const ssrEntry = path.join(ssrDir, 'entry-ssr.js');

if (!fs.existsSync(ssrEntry)) {
  throw new Error(`SSR entry bundle not found at ${ssrEntry}`);
}

const { getPrerenderRoutes, renderRoute } = await import(pathToFileURL(ssrEntry).href);
const routes = getPrerenderRoutes();

for (const route of routes) {
  const htmlPath = path.join(distDir, route.file);
  if (!fs.existsSync(htmlPath)) {
    console.warn(`[prerender] Skipping missing file: ${htmlPath}`);
    continue;
  }

  let template = fs.readFileSync(htmlPath, 'utf-8');
  const { html, jsonLd } = renderRoute(route.id);

  // Inject pre-rendered semantic HTML inside <div id="root"></div>
  const rootMarker = '<div id="root"></div>';
  if (!template.includes(rootMarker)) {
    throw new Error(`[prerender] Could not find ${rootMarker} in ${route.file}`);
  }
  template = template.replace(rootMarker, `<div id="root">${html}</div>`);

  // Inject JSON-LD structured data before </head>
  const jsonLdScript = `    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n  </head>`;
  template = template.replace('</head>', jsonLdScript);

  fs.writeFileSync(htmlPath, template, 'utf-8');
  console.log(`[prerender] Prerendered ${route.file} (${route.canonical})`);
}

// Clean up temporary SSR build output
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log('[prerender] Completed static HTML prerendering for all calculator routes.');

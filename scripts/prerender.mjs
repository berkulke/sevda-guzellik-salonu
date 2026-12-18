import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

const ROUTES = [
  '/',
  '/hizmetler',
  '/lazer-epilasyon',
  '/cilt-bakimi',
  '/bolgesel-incelme',
  '/kalici-makyaj',
  '/protez-tirnak',
  '/kirpik-ve-kas-tasarimi',
  '/fiyat-listesi',
  '/hakkimizda',
  '/randevu',
  '/iletisim',
  '/kvkk',
  '/gizlilik-politikasi',
];

function escapeAttr(val) {
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeText(val) {
  return String(val).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

async function run() {
  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { render } = await import(ssrEntryUrl);

  for (const route of ROUTES) {
    const { html, seo } = render(route);
    let page = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    if (seo) {
      page = page
        .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeText(seo.title)}</title>`)
        .replace(
          /<meta\s+name="description"[\s\S]*?\/?>/i,
          `<meta name="description" content="${escapeAttr(seo.description)}" />`
        )
        .replace(
          /<meta\s+name="keywords"[\s\S]*?\/?>/i,
          `<meta name="keywords" content="${escapeAttr(seo.keywords)}" />`
        )
        .replace(
          /<link\s+rel="canonical"[\s\S]*?\/?>/i,
          `<link rel="canonical" href="${escapeAttr(seo.canonicalUrl)}" />`
        )
        .replace(
          /<meta\s+property="og:title"[\s\S]*?\/?>/i,
          `<meta property="og:title" content="${escapeAttr(seo.title)}" />`
        )
        .replace(
          /<meta\s+property="og:description"[\s\S]*?\/?>/i,
          `<meta property="og:description" content="${escapeAttr(seo.description)}" />`
        )
        .replace(
          /<meta\s+property="og:url"[\s\S]*?\/?>/i,
          `<meta property="og:url" content="${escapeAttr(seo.canonicalUrl)}" />`
        )
        .replace(
          /<meta\s+property="og:image"[\s\S]*?\/?>/i,
          `<meta property="og:image" content="${escapeAttr(seo.ogImage)}" />`
        )
        .replace(
          /<meta\s+name="twitter:title"[\s\S]*?\/?>/i,
          `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`
        )
        .replace(
          /<meta\s+name="twitter:description"[\s\S]*?\/?>/i,
          `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`
        )
        .replace(
          /<meta\s+name="twitter:image"[\s\S]*?\/?>/i,
          `<meta name="twitter:image" content="${escapeAttr(seo.ogImage)}" />`
        );

      const jsonLdScript = `    <script id="sevda-jsonld" type="application/ld+json">${seo.jsonLd}</script>\n  </head>`;
      page = page.replace('</head>', jsonLdScript);
    }

    const outPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.slice(1), 'index.html');
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, page, 'utf8');
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`Prerendered ${ROUTES.length} static SEO routes into dist/`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

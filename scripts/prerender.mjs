/**
 * Post-build prerender: renders SPA routes to static HTML inside dist/ so bots
 * and no-JS clients get full page content (comparison pages in public/ are
 * already static; this covers the routes served by the React app).
 *
 * Runs after `vite build` (see the "build" script in package.json).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const templatePath = path.join(distDir, 'index.html');

const ROOT_MARKER = '<div id="root"></div>';

const ROUTES = [
  { url: '/', outFile: 'index.html' },
  {
    url: '/privacy',
    outFile: 'privacy/index.html',
    title: 'Privacy Policy | Simple Screen Recorder',
    description: 'Privacy Policy for Simple Screen Recorder (Chrome extension) and marketing site.',
    canonical: '/privacy/',
  },
  {
    url: '/terms',
    outFile: 'terms/index.html',
    title: 'Terms of Service | Simple Screen Recorder',
    description: 'Terms of Service for Simple Screen Recorder (Chrome extension) and marketing site.',
    canonical: '/terms/',
  },
  { url: '/loom-alternative', outFile: 'loom-alternative/index.html', source: 'public/loom-alternative/index.html' },
  { url: '/screen-studio-alternative', outFile: 'screen-studio-alternative/index.html', source: 'public/screen-studio-alternative/index.html' },
  { url: '/cap-alternative', outFile: 'cap-alternative/index.html', source: 'public/cap-alternative/index.html' },
  { url: '/free-chrome-extension', outFile: 'free-chrome-extension/index.html', source: 'public/free-chrome-extension/index.html' },
  { url: '/blog', outFile: 'blog/index.html', source: 'public/blog/index.html' },
  {
    url: '/blog/when-ai-gets-you-to-working-too-fast',
    outFile: 'blog/when-ai-gets-you-to-working-too-fast/index.html',
    source: 'public/blog/when-ai-gets-you-to-working-too-fast/index.html',
  },
];

const template = fs.readFileSync(templatePath, 'utf8');
if (!template.includes(ROOT_MARKER)) {
  throw new Error(`prerender: ${ROOT_MARKER} not found in dist/index.html — did the build output change?`);
}

/** Vite SSR leaves imported media on source URLs. Map them to the hashed production files. */
function hashedAsset(prefix, ext) {
  const dir = path.join(distDir, 'assets');
  const match = fs.readdirSync(dir).find((name) => name.startsWith(prefix) && name.endsWith(ext));
  if (!match) throw new Error(`prerender: missing dist asset ${prefix}*${ext}`);
  return `/assets/${match}`;
}

function withProductionAssets(html) {
  let next = html.replaceAll('/src/pages/studio/presenter.mp4', hashedAsset('presenter-', '.mp4'));
  if (next.includes('/src/pages/studio/presenter.jpg')) {
    next = next.replaceAll('/src/pages/studio/presenter.jpg', hashedAsset('presenter-', '.jpg'));
  }
  return next;
}

function escapeHtml(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function stripInheritedHead(html) {
  return html
    .replace(/[ \t]*<meta\s+(?:property|name)="(?:og:[^"]+|twitter:[^"]+|keywords)"[^>]*>\n?/g, '')
    .replace(/[ \t]*<link rel="canonical"[^>]*>\n?/g, '')
    .replace(/[ \t]*<script type="application\/ld\+json"[\s\S]*?<\/script>\n?/g, '');
}

function socialExtras({ title, description, canonical, siteOrigin }) {
  return [
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${siteOrigin}/og-image.png" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${siteOrigin}/og-image.png" />`,
  ].join('\n    ');
}

function withDocumentMeta(html, { title, description, canonical, extras = '' }) {
  let next = stripInheritedHead(html).replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  if (description) {
    next = next.replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${escapeHtml(description)}" />`,
    );
  }
  const headBits = [
    canonical ? `<link rel="canonical" href="${canonical}" />` : '',
    extras,
  ]
    .filter(Boolean)
    .join('\n    ');
  return headBits ? next.replace('</head>', `    ${headBits}\n  </head>`) : next;
}

function sourceHead(source) {
  const html = fs.readFileSync(path.join(root, source), 'utf8');
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (!title || !description || !canonical) {
    throw new Error(`prerender: missing title, description or canonical in ${source}`);
  }
  const extras = [
    ...html.matchAll(/<meta\s+(?:property|name)="(?:og:[^"]+|twitter:[^"]+|keywords)"[^>]*>/g),
    ...html.matchAll(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g),
  ]
    .map((match) => match[0])
    .join('\n    ');
  return { title, description, canonical, extras };
}

const vite = await createServer({
  root,
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');
  const { buildLandingJsonLd } = await vite.ssrLoadModule('/src/seo/landingJsonLd.js');
  const { STUDIO_FAQ_ITEMS } = await vite.ssrLoadModule('/src/pages/studio/homeFaq.js');
  const config = await vite.ssrLoadModule('/src/config.js');

  // Same origin the deployed site uses (CNAME); env can override for previews.
  const siteOrigin = (process.env.VITE_SITE_ORIGIN || 'https://simple-screen-recorder.com').replace(/\/$/, '');

  // Entity graph + FAQPage for the homepage <head>. Uses id="landing-json-ld"
  // so the client-side effect in LandingPageV2 reuses this node instead of
  // appending a duplicate.
  const landingJsonLd = JSON.stringify(
    buildLandingJsonLd({
      siteOrigin,
      storeUrl: config.CHROME_WEB_STORE_URL,
      publisherName: config.LEGAL_ENTITY_PLACEHOLDER,
      ...config.ORGANIZATION_POSTAL,
      faqItems: STUDIO_FAQ_ITEMS,
    }),
  );
  const homeHeadExtras = [
    `<link rel="canonical" href="${siteOrigin}/" />`,
    `<script type="application/ld+json" id="landing-json-ld">${landingJsonLd}</script>`,
  ].join('\n    ');

  for (const route of ROUTES) {
    const { url, outFile } = route;
    const appHtml = render(url);
    if (!appHtml || appHtml.length < 500) {
      throw new Error(`prerender: suspiciously small output for ${url} (${appHtml.length} bytes)`);
    }
    let html = withProductionAssets(template.replace(ROOT_MARKER, `<div id="root">${appHtml}</div>`));
    if (url === '/') {
      html = html.replace('</head>', `    ${homeHeadExtras}\n  </head>`);
    } else if (route.source) {
      html = withDocumentMeta(html, sourceHead(route.source));
    } else if (route.title) {
      const canonical = `${siteOrigin}${route.canonical}`;
      html = withDocumentMeta(html, {
        title: route.title,
        description: route.description,
        canonical,
        extras: socialExtras({
          title: route.title,
          description: route.description,
          canonical,
          siteOrigin,
        }),
      });
    }
    const outPath = path.join(distDir, outFile);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html);
    console.log(`prerendered ${url} -> dist/${outFile} (${(html.length / 1024).toFixed(1)} KB)`);
  }
} finally {
  await vite.close();
}

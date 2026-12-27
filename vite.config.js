import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const PUBLIC_INDEXES = new Set([
  '/blog',
  '/blog/when-ai-gets-you-to-working-too-fast',
  '/loom-alternative',
  '/screen-studio-alternative',
  '/cap-alternative',
  '/free-chrome-extension',
]);

/** Local public URLs now render the Studio pages. Keep the old HTML files as the copy source. */
function serveStudioPublicPages() {
  const rewrite = (req, _res, next) => {
    const [pathname, search] = (req.url || '').split('?');
    const clean = pathname.replace(/\/$/, '') || '/';
    if (!PUBLIC_INDEXES.has(clean)) return next();
    req.url = `/index.html${search ? `?${search}` : ''}`;
    next();
  };
  return {
    name: 'serve-studio-public-pages',
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const origin = (env.VITE_SITE_ORIGIN || '').replace(/\/$/, '');

  return {
    plugins: [
      react(),
      tailwindcss(),
      serveStudioPublicPages(),
      {
        name: 'inject-og-absolute-urls',
        transformIndexHtml(html) {
          if (!origin) return html;
          const esc = origin.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
          const inject = `
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta name="googlebot" content="index, follow" />
    <meta property="og:url" content="${esc}/" />
    <meta property="og:site_name" content="Simple Screen Recorder" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:image" content="${esc}/og-image.png" />
    <meta property="og:image:alt" content="Simple Screen Recorder — free Chrome screen recorder with auto zoom, webcam and local MP4 export" />
    <meta name="twitter:image" content="${esc}/og-image.png" />`;
          return html.replace('</head>', `${inject}\n  </head>`);
        },
      },
    ],
    build: {
      assetsInlineLimit: 0,
    },
  };
});

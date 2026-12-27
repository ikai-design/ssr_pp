const pages = {
  '/': '/studio',
  '/privacy': '/studio/privacy',
  '/terms': '/studio/terms',
  '/blog': '/studio/blog',
  '/blog/': '/studio/blog',
  '/loom-alternative': '/studio/loom-alternative',
  '/screen-studio-alternative': '/studio/screen-studio-alternative',
  '/cap-alternative': '/studio/cap-alternative',
  '/free-chrome-extension': '/studio/free-chrome-extension',
  '/blog/when-ai-gets-you-to-working-too-fast': '/studio/blog/when-ai-gets-you-to-working-too-fast',
  '/blog/when-ai-gets-you-to-working-too-fast/': '/studio/blog/when-ai-gets-you-to-working-too-fast',
};

export function isStudioPath(pathname) {
  if (!import.meta.env.DEV) return false;
  return pathname === '/studio' || pathname.startsWith('/studio/');
}

export function studioHref(href) {
  if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:')) return href;
  const [path, hash] = href.split('#');
  const clean = path.replace(/\/$/, '') || '/';
  const mapped = pages[path] || pages[clean] || href;
  return hash ? `${mapped}#${hash}` : mapped;
}

const altPages = {
  '/': '/studio',
  '/privacy': '/studio/privacy',
  '/terms': '/studio/terms',
  '/blog': '/studio/alt/blog',
  '/blog/': '/studio/alt/blog',
  '/loom-alternative': '/studio/alt/loom-alternative',
  '/screen-studio-alternative': '/studio/alt/screen-studio-alternative',
  '/cap-alternative': '/studio/alt/cap-alternative',
  '/free-chrome-extension': '/studio/alt/free-chrome-extension',
  '/blog/when-ai-gets-you-to-working-too-fast': '/studio/alt/blog/when-ai-gets-you-to-working-too-fast',
  '/blog/when-ai-gets-you-to-working-too-fast/': '/studio/alt/blog/when-ai-gets-you-to-working-too-fast',
};

export function isStudioAltPath(pathname) {
  if (!import.meta.env.DEV) return false;
  return pathname === '/studio/alt' || pathname.startsWith('/studio/alt/');
}

function altHref(href) {
  if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:')) return href;
  const [path, hash] = href.split('#');
  const clean = path.replace(/\/$/, '') || '/';
  const mapped = altPages[path] || altPages[clean] || href;
  return hash ? `${mapped}#${hash}` : mapped;
}

/** Preview pages stay under /studio. The public homepage uses the live site paths. */
const publicDirectories = new Set([
  '/blog',
  '/blog/when-ai-gets-you-to-working-too-fast',
  '/loom-alternative',
  '/screen-studio-alternative',
  '/cap-alternative',
  '/free-chrome-extension',
]);

function publicHref(href) {
  const [path, hash] = href.split('#');
  const clean = path.replace(/\/$/, '') || '/';
  const next = publicDirectories.has(clean) ? `${clean}/` : clean;
  return hash ? `${next}#${hash}` : next;
}

export function siteHref(pathname, href) {
  if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:')) return href;
  if (isStudioAltPath(pathname)) return href.startsWith('/studio') ? href : altHref(href);
  if (isStudioPath(pathname)) return href.startsWith('/studio') ? href : studioHref(href);
  return publicHref(href);
}

export function homeHref(pathname, hash = '') {
  const base = isStudioPath(pathname) ? '/studio' : '/';
  return hash ? `${base}#${hash}` : base;
}

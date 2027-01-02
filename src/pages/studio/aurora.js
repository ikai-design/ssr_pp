const PHOTO = '/studio/aurora.webp';

export function markAuroraReady() {
  document.documentElement.dataset.aurora = 'ready';
}

export function loadAurora() {
  if (typeof document === 'undefined') return;
  if (document.documentElement.dataset.aurora === 'ready') return;
  const img = new Image();
  img.src = PHOTO;
  const done = () => markAuroraReady();
  if (img.decode) img.decode().then(done).catch(() => {});
  else {
    img.onload = done;
  }
}

if (typeof document !== 'undefined') loadAurora();

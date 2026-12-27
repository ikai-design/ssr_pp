// Both camera previews stay in their normal layout. Only the travelling copy is fixed.
export function travel(root, forward, complete) {
  const panel = root.querySelector('.st-panel');
  const editor = root.querySelector('#editor');
  const destination = forward ? editor : panel;
  const rect = destination.getBoundingClientRect();
  const start = window.scrollY;
  const intro = root.querySelector('.st-intro').getBoundingClientRect();
  const space = innerHeight - rect.height;
  const heading = rect.top - intro.top + 32;
  // Include the complete heading on tall screens, otherwise frame the controls.
  const inset = forward && space > heading + 84 ? heading : Math.min(36, Math.max(12, space / 2));
  const end = forward ? start + rect.top - inset : Math.max(0, start + rect.bottom + 12 - innerHeight);
  const finish = () => {
    (forward ? editor : panel.querySelector('.st-start')).focus({ preventScroll: true });
    complete();
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo({ top: end, behavior: 'instant' });
    finish();
    return;
  }

  const face = root.querySelector('.st-face[data-on=true] :is(img, video)');
  const bubble = root.querySelector('.st-bubble');
  const from = forward ? face : bubble;
  const to = forward ? bubble : face;
  const a = from?.getBoundingClientRect();
  const b = to?.getBoundingClientRect();
  const duration = 860;
  let copy;
  if (face && bubble && a.bottom > 0 && a.top < innerHeight) {
    // Travel uses a still: a cloned video would not keep the current frame.
    copy = document.createElement('img');
    copy.src =
      from.tagName === 'VIDEO' ? from.getAttribute('poster') || from.poster : from.currentSrc || from.src;
    copy.className = 'st-traveller';
    copy.alt = '';
    copy.style.cssText = `width:${a.width}px;left:${a.left}px;top:${a.top}px`;
    const radius = bubble.style.borderRadius;
    copy.animate([{ borderRadius: forward ? '50%' : radius }, { borderRadius: forward ? radius : '50%' }], {
      duration,
      fill: 'forwards',
      easing: 'ease-in-out',
    });
    root.append(copy);
    root.dataset.travelling = '';
  }
  const controller = new AbortController();
  let frame;
  const began = performance.now();
  function cancel() {
    controller.abort();
    cancelAnimationFrame(frame);
    copy?.remove();
    delete root.dataset.travelling;
    delete root.dataset.direction;
  }
  function tick(now) {
    const t = Math.min(1, Math.max(0, (now - began) / duration));
    const progress = t * t * t * (10 + t * (-15 + 6 * t));
    window.scrollTo({ top: start + (end - start) * progress, behavior: 'instant' });
    if (copy) {
      const arc = Math.sin(Math.PI * t);
      const x = (b.left - a.left) * progress;
      const y = (b.top - a.top + start - end) * progress - arc * Math.min(90, innerHeight * 0.09);
      const scale = 1 + (b.width / a.width - 1) * progress + 0.07 * arc;
      copy.style.transform = `translate3d(${x}px,${y}px,0) scale(${scale})`;
    }
    if (t < 1) frame = requestAnimationFrame(tick);
    else {
      cancel();
      finish();
    }
  }
  root.dataset.visited = '';
  root.dataset.direction = forward ? 'forward' : 'back';
  for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'resize']) {
    window.addEventListener(event, cancel, { signal: controller.signal, passive: true });
  }
  frame = requestAnimationFrame(tick);
  return cancel;
}
